import React, {
    createContext,
    useContext,
    useRef,
    useState,
    useSyncExternalStore,
} from 'react';

import useAppData from '../hooks/useAppData';
import { streamReply } from '../services/nexusApi';
import createStore from '../utils/createStore';
import { createId, now, shorten } from '../utils/format';
import { findModel } from '../utils/models';
import { useLayout } from './LayoutContext';

const ConversationContext = createContext(null);

// Replies that are being written right now: { [chatId]: { modelId, text } }.
// They are kept apart from the saved chats, so only the message that is
// growing is redrawn and not the whole app.
const liveReplies = createStore({});

const NO_CHATS = [];

const makeTitle = (text, attachments) =>
    shorten(text || attachments[0]?.name || 'New Chat', 42);

export const ConversationProvider = ({ children }) => {
    const { openPage } = useLayout();

    const {
        data,
        setData: setConversations,
        isLoading,
    } = useAppData('conversations');
    const { data: preferences } = useAppData('preferences');
    const { data: agents } = useAppData('agents');
    const { data: models } = useAppData('models');

    const conversations = data || NO_CHATS;

    // null means a new, empty chat
    const [activeChatId, setActiveChatId] = useState(null);

    // What the message box starts with. A new key gives a fresh message box.
    const [composer, setComposer] = useState({
        key: 0,
        text: '',
        agentId: null,
        projectId: null,
    });

    // One "stop" function for each reply that is being written
    const stopFunctions = useRef({});

    const activeChat = conversations.find((chat) => chat.id === activeChatId) || null;

    const agentId = activeChat ? activeChat.agentId : composer.agentId;
    const activeAgent = (agents || []).find((agent) => agent.id === agentId) || null;

    const changeChat = (chatId, change) => {
        setConversations((previousChats) =>
            previousChats.map((chat) =>
                chat.id === chatId ? { ...chat, ...change(chat) } : chat
            )
        );
    };

    // ---------- Opening chats ----------

    const startNewChat = ({
        text = '',
        agentId: newAgentId = null,
        projectId = null,
    } = {}) => {
        setActiveChatId(null);
        setComposer((previous) => ({
            key: previous.key + 1,
            text,
            agentId: newAgentId,
            projectId,
        }));
        openPage('/');
    };

    const openChat = (chatId) => {
        setActiveChatId(chatId);
        openPage('/');
    };

    // ---------- Replies ----------

    const writeReply = ({ chatId, question, agent, variation = 0 }) => {
        const modelId = models ? findModel(models, preferences?.modelId).id : 'gpt';
        let text = '';

        // "extra" is more than text, like the picture of a reply
        const finish = (status, extra = {}) => {
            delete stopFunctions.current[chatId];

            liveReplies.set((previous) => {
                const others = { ...previous };
                delete others[chatId];
                return others;
            });

            changeChat(chatId, (chat) => ({
                updatedAt: now(),
                messages: [
                    ...chat.messages,
                    {
                        id: createId(),
                        sender: 'assistant',
                        text,
                        modelId,
                        status,
                        variation,
                        createdAt: now(),
                        ...extra,
                    },
                ],
            }));
        };

        liveReplies.set((previous) => ({
            ...previous,
            [chatId]: { modelId, text: '' },
        }));

        const stop = streamReply({
            question: question.text,
            attachments: question.attachments,
            tool: question.tool,
            agentName: agent?.name,
            length: preferences?.replyLength,
            variation,
            onText: (nextText) => {
                text = nextText;
                liveReplies.set((previous) => ({
                    ...previous,
                    [chatId]: { modelId, text },
                }));
            },
            onFinish: (extra) => finish('done', extra),
        });

        stopFunctions.current[chatId] = () => {
            stop();
            finish('stopped');
        };
    };

    const stopReply = (chatId) => {
        stopFunctions.current[chatId]?.();
    };

    const stopAllReplies = () => {
        Object.keys(stopFunctions.current).forEach(stopReply);
    };

    // ---------- Messages ----------

    const sendMessage = ({ text, attachments = [], tool = null }) => {
        const message = {
            id: createId(),
            sender: 'user',
            text,
            attachments,
            tool,
            createdAt: now(),
        };

        if (activeChat) {
            changeChat(activeChat.id, (chat) => ({
                updatedAt: now(),
                messages: [...chat.messages, message],
            }));
            writeReply({ chatId: activeChat.id, question: message, agent: activeAgent });
            return;
        }

        // The first message creates the chat
        const newChat = {
            id: createId(),
            title: makeTitle(text, attachments),
            createdAt: now(),
            updatedAt: now(),
            isPinned: false,
            isArchived: false,
            project: composer.projectId,
            agentId: composer.agentId,
            messages: [message],
        };

        setConversations((previousChats) => [newChat, ...previousChats]);
        setActiveChatId(newChat.id);
        writeReply({ chatId: newChat.id, question: message, agent: activeAgent });
    };

    // Changes one of your messages and asks again.
    // Everything after that message is removed, because it no longer fits.
    const editMessage = (messageId, text) => {
        const index = activeChat.messages.findIndex((message) => message.id === messageId);
        const oldMessage = activeChat.messages[index];
        const message = { ...oldMessage, text, isEdited: true };
        const hadAutomaticTitle = index === 0
            && activeChat.title === makeTitle(oldMessage.text, oldMessage.attachments);

        changeChat(activeChat.id, (chat) => ({
            title: hadAutomaticTitle ? makeTitle(text, message.attachments) : chat.title,
            updatedAt: now(),
            messages: [...chat.messages.slice(0, index), message],
        }));
        writeReply({ chatId: activeChat.id, question: message, agent: activeAgent });
    };

    // Replaces the last reply with a new one
    const regenerateReply = () => {
        const { messages } = activeChat;
        const index = messages.findLastIndex((message) => message.sender === 'user');
        const oldReply = messages[index + 1];

        changeChat(activeChat.id, (chat) => ({
            messages: chat.messages.slice(0, index + 1),
        }));
        writeReply({
            chatId: activeChat.id,
            question: messages[index],
            agent: activeAgent,
            variation: oldReply ? (oldReply.variation || 0) + 1 : 0,
        });
    };

    // ---------- Chat menu ----------

    const renameChat = (chatId, title) => changeChat(chatId, () => ({ title }));

    const togglePinChat = (chatId) =>
        changeChat(chatId, (chat) => ({ isPinned: !chat.isPinned }));

    const toggleArchiveChat = (chatId) =>
        changeChat(chatId, (chat) => ({ isArchived: !chat.isArchived }));

    const moveChatToProject = (chatId, projectId) =>
        changeChat(chatId, () => ({ project: projectId }));

    const deleteChat = (chatId) => {
        stopReply(chatId);
        setConversations((previousChats) =>
            previousChats.filter((chat) => chat.id !== chatId)
        );

        // Show an empty chat if the open one was deleted
        if (chatId === activeChatId) {
            setActiveChatId(null);
        }
    };

    return (
        <ConversationContext.Provider
            value={{
                conversations,
                setConversations,
                isLoading,
                activeChatId,
                setActiveChatId,
                activeChat,
                activeAgent,
                composer,
                startNewChat,
                openChat,
                sendMessage,
                editMessage,
                regenerateReply,
                stopReply,
                stopAllReplies,
                renameChat,
                togglePinChat,
                toggleArchiveChat,
                moveChatToProject,
                deleteChat,
            }}
        >
            {children}
        </ConversationContext.Provider>
    );
};

export const useConversations = () => {

    const context = useContext(ConversationContext);

    if (!context) {
        throw new Error(
            'useConversations must be used inside ConversationProvider'
        );
    }

    return context;
};

// The reply that is being written in this chat, or undefined
export const useLiveReply = (chatId) => {
    const getReply = () => liveReplies.get()[chatId];

    return useSyncExternalStore(liveReplies.subscribe, getReply, getReply);
};

// true while a reply is being written in this chat
export const useIsReplying = (chatId) => {
    const getIsReplying = () => chatId in liveReplies.get();

    return useSyncExternalStore(liveReplies.subscribe, getIsReplying, getIsReplying);
};
