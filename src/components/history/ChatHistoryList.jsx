import React from 'react';

import {
    View,
    Text,
    Pressable,
} from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import useProjects from '../../hooks/useProjects';
import createStyles from '../../styles/HistoryStyles';
import createPageStyles from '../../styles/WorkspaceStyles';
import { lastMessageText, matchingText } from '../../utils/chats';
import { countLabel, formatWhen } from '../../utils/format';
import { findProject } from '../../utils/projects';
import ChatOptionsMenu from '../chat/ChatOptionsMenu';
import Icon from '../common/Icon';
import HighlightedText from './HighlightedText';

// A list of chats. With "search", the matching words are marked.
const ChatHistoryList = ({
    chats = [],
    search = '',
    hasMenu = true,
    hasProjectName = true,
    onSelectChat,
}) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const pageStyles = useThemedStyles(createPageStyles);
    const { projects } = useProjects();

    return (
        <View style={pageStyles.listCard}>

            {chats.map((chat, index) => {
                const details = [
                    formatWhen(chat.updatedAt),
                    countLabel(chat.messages.length, 'message'),
                    hasProjectName && findProject(projects, chat.project)?.name,
                    search && chat.isArchived ? 'Archived' : null,
                ].filter(Boolean).join(' · ');

                return (
                    <View
                        key={chat.id}
                        style={[styles.chatCard, index > 0 && pageStyles.rowDivider]}
                    >
                        <Pressable
                            style={styles.chatCardOpen}
                            onPress={() => onSelectChat?.(chat.id)}
                            role="link"
                            aria-label={`Open chat: ${chat.title}`}
                        >
                            <View style={styles.titleRow}>
                                {chat.isPinned && (
                                    <Icon name="pin" size={15} color={colors.accent} />
                                )}

                                <HighlightedText
                                    text={chat.title}
                                    search={search}
                                    style={styles.chatTitle}
                                    numberOfLines={1}
                                />
                            </View>

                            <HighlightedText
                                text={search ? matchingText(chat, search) : lastMessageText(chat)}
                                search={search}
                                style={styles.chatPreview}
                                numberOfLines={2}
                            />

                            <Text style={styles.chatMeta} numberOfLines={1}>
                                {details}
                            </Text>
                        </Pressable>

                        {hasMenu && <ChatOptionsMenu chat={chat} size={40} />}
                    </View>
                );
            })}

        </View>
    );
};

export default ChatHistoryList;
