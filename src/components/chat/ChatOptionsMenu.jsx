import React, { useState } from 'react';
import { Platform, Share } from 'react-native';

import * as Clipboard from 'expo-clipboard';

import { useConversations } from '../../context/ConversationContext';
import { AppTheme, useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import useAnchor from '../../hooks/useAnchor';
import { chatAsText } from '../../utils/chats';
import IconButton from '../common/IconButton';
import PopoverMenu from '../common/PopoverMenu';
import DeleteChatModal from './DeleteChatModal';
import MoveChatModal from './MoveChatModal';
import RenameChatModal from './RenameChatModal';

// The three dots next to a chat, with everything you can do with that chat
const ChatOptionsMenu = ({ chat, size = 34 }) => {
    const { colors } = useTheme();
    const showToast = useToast();
    const { anchorRef, anchor, openAnchor, closeAnchor } = useAnchor();
    const {
        renameChat,
        togglePinChat,
        toggleArchiveChat,
        moveChatToProject,
        deleteChat,
    } = useConversations();

    // Which window is open: null, 'rename', 'move' or 'delete'
    const [openWindow, setOpenWindow] = useState(null);

    const closeWindow = () => setOpenWindow(null);

    const shareChat = async () => {
        const text = chatAsText(chat);

        if (Platform.OS === 'web') {
            await Clipboard.setStringAsync(text);
            showToast('Chat copied. Paste it anywhere to share it.');
            return;
        }

        try {
            await Share.share({ title: chat.title, message: text });
        } catch {
            showToast('This chat could not be shared.', 'error');
        }
    };

    const options = [
        {
            id: 'share',
            title: 'Share',
            icon: 'share-2',
            onPress: shareChat,
        },
        {
            id: 'rename',
            title: 'Rename',
            icon: 'pencil',
            onPress: () => setOpenWindow('rename'),
        },
        {
            id: 'pin',
            title: chat.isPinned ? 'Unpin' : 'Pin',
            icon: chat.isPinned ? 'pin-off' : 'pin',
            onPress: () => {
                togglePinChat(chat.id);
                showToast(chat.isPinned ? 'Chat unpinned' : 'Chat pinned to the top');
            },
        },
        {
            id: 'move',
            title: 'Move to project',
            icon: 'folder',
            onPress: () => setOpenWindow('move'),
        },
        {
            id: 'archive',
            title: chat.isArchived ? 'Move out of archive' : 'Archive',
            icon: chat.isArchived ? 'archive-restore' : 'archive',
            onPress: () => {
                toggleArchiveChat(chat.id);
                showToast(chat.isArchived
                    ? 'Chat is back in your list'
                    : 'Chat archived. Find it in Chat History.');
            },
        },
        { id: 'line', isDivider: true },
        {
            id: 'delete',
            title: 'Delete',
            icon: 'trash-2',
            isDanger: true,
            onPress: () => setOpenWindow('delete'),
        },
    ];

    return (
        <>
            <IconButton
                ref={anchorRef}
                icon="ellipsis"
                label={`Options for ${chat.title}`}
                size={size}
                iconSize={18}
                color={colors.textMuted}
                isExpanded={anchor !== null}
                onPress={openAnchor}
            />

            <AppTheme>
                <PopoverMenu
                    anchor={anchor}
                    items={options}
                    width={216}
                    onClose={closeAnchor}
                />

                {openWindow === 'rename' && (
                    <RenameChatModal
                        chat={chat}
                        onClose={closeWindow}
                        onSave={(title) => {
                            closeWindow();
                            renameChat(chat.id, title);
                            showToast('Chat renamed');
                        }}
                    />
                )}

                {openWindow === 'move' && (
                    <MoveChatModal
                        chat={chat}
                        onClose={closeWindow}
                        onMove={(project) => {
                            closeWindow();
                            moveChatToProject(chat.id, project ? project.id : null);
                            showToast(project ? `Moved to ${project.name}` : 'Removed from project');
                        }}
                    />
                )}

                <DeleteChatModal
                    visible={openWindow === 'delete'}
                    onClose={closeWindow}
                    onConfirm={() => {
                        closeWindow();
                        deleteChat(chat.id);
                        showToast('Chat deleted');
                    }}
                />
            </AppTheme>
        </>
    );
};

export default ChatOptionsMenu;
