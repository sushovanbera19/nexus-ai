import React from 'react';

import {
    KeyboardAvoidingView,
    ScrollView,
    Text,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Components
import ChatHeader from '../../components/chat/ChatHeader';
import MessageInput from '../../components/chat/MessageInput';
import MessageList from '../../components/chat/MessageList';
import WelcomeScreen, { HomeContent } from '../../components/chat/WelcomeScreen';

// Shared data
import { useConversations, useIsReplying } from '../../context/ConversationContext';
import { useLayout } from '../../context/LayoutContext';
import { useThemedStyles } from '../../context/ThemeContext';
import useAppData from '../../hooks/useAppData';
import useProjects from '../../hooks/useProjects';
import useResponsive from '../../hooks/useResponsive';

// Styles
import createStyles from '../../styles/ChatHomeStyles';
import createHomeStyles from '../../styles/HomeStyles';
import { findModelName } from '../../utils/models';
import { findProject } from '../../utils/projects';

const ChatHome = () => {
    const styles = useThemedStyles(createStyles);
    const homeStyles = useThemedStyles(createHomeStyles);
    const insets = useSafeAreaInsets();
    const { isMobile } = useResponsive();
    const { openPage } = useLayout();

    // Shared conversation states
    const {
        activeChat,
        activeAgent,
        composer,
        sendMessage,
        editMessage,
        regenerateReply,
        stopReply,
    } = useConversations();

    const { projects } = useProjects();
    const { data: models } = useAppData('models');
    const { data: preferences } = useAppData('preferences');

    const isReplying = useIsReplying(activeChat?.id);
    const hasMessages = activeChat !== null;
    const project = hasMessages ? null : findProject(projects, composer.projectId);

    // On a new chat the message box is under the greeting. Phones keep it at
    // the bottom, close to your thumb.
    const isHome = !hasMessages && !isMobile;

    const getModelName = (modelId) => findModelName(models, modelId);

    const homeContent = (
        <HomeContent
            agent={activeAgent}
            project={project}
            showStarters={Boolean(preferences?.showSuggestions)}
            onSelect={(text) => sendMessage({ text })}
        />
    );

    return (
        <View style={styles.container}>

            {/* Header */}
            <ChatHeader />

            <KeyboardAvoidingView
                behavior="padding"
                style={[styles.body, { marginBottom: insets.bottom }]}
            >

                {/* Conversation Messages */}
                {hasMessages && (
                    <MessageList
                        key={activeChat.id}
                        chat={activeChat}
                        isReplying={isReplying}
                        showTime={preferences?.showMessageTime !== false}
                        getModelName={getModelName}
                        onEdit={editMessage}
                        onRegenerate={regenerateReply}
                    />
                )}

                {/* Welcome Screen */}
                {isHome && <WelcomeScreen agent={activeAgent} project={project} />}

                {!hasMessages && isMobile && (
                    <ScrollView
                        style={homeStyles.scroll}
                        contentContainerStyle={homeStyles.scrollContentMobile}
                        keyboardShouldPersistTaps="handled"
                    >
                        <WelcomeScreen agent={activeAgent} project={project} />
                        {homeContent}
                    </ScrollView>
                )}

                {/* Reusable Message Input */}
                <View
                    style={[
                        styles.bottom,
                        isMobile && styles.bottomMobile,
                        isHome && styles.bottomHome,
                    ]}
                >
                    <MessageInput
                        key={composer.key}
                        initialText={composer.text}
                        onSend={sendMessage}
                        onStop={() => stopReply(activeChat.id)}
                        isReplying={isReplying}
                        placeholder={activeAgent
                            ? `Ask ${activeAgent.name}...`
                            : 'Ask Nexus AI anything...'}
                        autoFocus={!isMobile}
                        onOpenPrompts={() => openPage('/prompts')}
                    />

                    <Text style={styles.demoNote}>
                        Demo mode: replies are samples. No AI model is connected yet.
                    </Text>
                </View>

                {isHome && (
                    <ScrollView
                        style={homeStyles.scroll}
                        contentContainerStyle={homeStyles.scrollContent}
                        keyboardShouldPersistTaps="handled"
                    >
                        {homeContent}
                    </ScrollView>
                )}

            </KeyboardAvoidingView>

        </View>
    );
};

export default ChatHome;
