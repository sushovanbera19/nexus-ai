import React from 'react';

import {
    View,
    Text,
    Pressable,
    ScrollView,
} from 'react-native';

import { useConversations, useIsReplying } from '../../context/ConversationContext';
import { useLayout } from '../../context/LayoutContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/SidebarStyles';
import { sortChats } from '../../utils/chats';
import Button from '../common/Button';
import Icon from '../common/Icon';
import IconButton from '../common/IconButton';
import AccountMenu from '../layout/AccountMenu';
import Logo from '../layout/Logo';
import NavigationList from '../layout/NavigationList';
import ChatOptionsMenu from './ChatOptionsMenu';

// One chat in the "Recent Chats" list
const ChatRow = ({ chat, isActive, onOpen }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const isReplying = useIsReplying(chat.id);

    return (
        <View style={[styles.chatRow, isActive && styles.chatRowActive]}>

            {/* Chat Title */}
            <Pressable
                style={styles.chatTitleButton}
                onPress={() => onOpen(chat.id)}
                role="link"
                aria-label={`Open chat: ${chat.title}`}
                aria-current={isActive ? 'true' : undefined}
            >
                {isReplying && <View style={styles.replyingDot} />}

                {chat.isPinned && (
                    <Icon name="pin" size={14} color={colors.accent} />
                )}

                <Text
                    style={[styles.chatText, isActive && styles.chatTextActive]}
                    numberOfLines={1}
                >
                    {chat.title}
                </Text>
            </Pressable>

            {/* Three Dot Button */}
            <ChatOptionsMenu chat={chat} />

        </View>
    );
};

// The full sidebar. The phone menu shows the same thing with isDrawer.
const ChatSidebar = ({ isDrawer = false }) => {
    const styles = useThemedStyles(createStyles);
    const { pathname, openPage, openSearch, closeDrawer, toggleSidebar } = useLayout();
    const {
        conversations,
        isLoading,
        activeChatId,
        startNewChat,
        openChat,
    } = useConversations();

    // Pinned chats first, then the newest. Archived chats are on Chat History.
    const recentChats = sortChats(
        conversations.filter((chat) => !chat.isArchived)
    );

    return (
        <View style={styles.sidebarContent}>

            {/* Sidebar Header */}
            <View style={styles.sidebarHeader}>
                <Pressable
                    style={styles.brandRow}
                    onPress={() => openPage('/')}
                    role="link"
                    aria-label="Nexus AI, go to chat"
                >
                    <Logo />
                    <Text style={styles.brand}>
                        Nexus AI
                    </Text>
                </Pressable>

                <View style={styles.headerButtons}>
                    <IconButton
                        icon="search"
                        label="Search chats"
                        onPress={openSearch}
                    />

                    <IconButton
                        icon={isDrawer ? 'x' : 'panel-left-close'}
                        label={isDrawer ? 'Close menu' : 'Make sidebar smaller'}
                        onPress={isDrawer ? closeDrawer : toggleSidebar}
                    />
                </View>
            </View>

            <View style={styles.newChat}>
                <Button
                    title="New Chat"
                    icon="plus"
                    isFullWidth={true}
                    onPress={() => startNewChat()}
                />
            </View>

            <ScrollView
                style={styles.sidebarScroll}
                contentContainerStyle={styles.sidebarScrollContent}
                keyboardShouldPersistTaps="handled"
            >
                {/* Main Navigation */}
                <NavigationList isDrawer={isDrawer} />

                {/* Recent Chats */}
                <View style={styles.recentHeader}>
                    <Text style={styles.recentTitle}>
                        Recent chats
                    </Text>
                </View>

                {isLoading && [88, 64, 76].map((width) => (
                    <View key={width} style={[styles.recentLoadingLine, { width: `${width}%` }]} />
                ))}

                {!isLoading && recentChats.map((chat) => (
                    <ChatRow
                        key={chat.id}
                        chat={chat}
                        isActive={pathname === '/' && chat.id === activeChatId}
                        onOpen={openChat}
                    />
                ))}

                {!isLoading && recentChats.length === 0 && (
                    <Text style={styles.recentEmpty}>
                        Your chats will appear here.
                    </Text>
                )}
            </ScrollView>

            <AccountMenu />

        </View>
    );
};

export default ChatSidebar;
