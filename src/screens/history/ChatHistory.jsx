import React, { useState } from 'react';

import {
    View,
    Text,
} from 'react-native';

import EmptyState from '../../components/common/EmptyState';
import FilterChips from '../../components/common/FilterChips';
import LoadingState from '../../components/common/LoadingState';
import ChatHistoryList from '../../components/history/ChatHistoryList';
import SearchChatBar from '../../components/history/SearchChatBar';
import HeaderAction from '../../components/layout/HeaderAction';
import PageLayout from '../../components/layout/PageLayout';
import { useConversations } from '../../context/ConversationContext';
import { useThemedStyles } from '../../context/ThemeContext';
import useProjects from '../../hooks/useProjects';
import createStyles from '../../styles/HistoryStyles';
import createPageStyles from '../../styles/WorkspaceStyles';
import { chatMatches, groupChats } from '../../utils/chats';

const ChatHistory = () => {
    const styles = useThemedStyles(createStyles);
    const pageStyles = useThemedStyles(createPageStyles);

    // Get shared conversations
    const { conversations, isLoading, openChat, startNewChat } = useConversations();
    const { projects } = useProjects();

    const [searchText, setSearchText] = useState('');
    const [filter, setFilter] = useState('all');

    const filters = [
        { id: 'all', title: 'All', icon: 'messages-square' },
        { id: 'pinned', title: 'Pinned', icon: 'pin' },
        ...projects.map((project) => ({
            id: `project:${project.id}`,
            title: project.name,
            icon: project.icon,
        })),
        { id: 'archived', title: 'Archived', icon: 'archive' },
    ];

    // A project can be deleted while it is chosen here
    const activeFilter = filters.some((item) => item.id === filter) ? filter : 'all';

    // Archived chats are only shown under "Archived"
    const filteredChats = conversations.filter((chat) => {
        const fitsFilter = activeFilter === 'archived'
            ? chat.isArchived
            : !chat.isArchived && (
                activeFilter === 'all'
                || (activeFilter === 'pinned' && chat.isPinned)
                || activeFilter === `project:${chat.project}`
            );

        return fitsFilter && chatMatches(chat, searchText);
    });

    const title = activeFilter === 'all'
        ? 'All Conversations'
        : filters.find((item) => item.id === activeFilter).title;

    const isFiltered = searchText.trim() !== '' || activeFilter !== 'all';

    return (
        <PageLayout
            title="Chat History"
            subtitle="Browse and manage your previous conversations."
            isSample={true}
            actions={(
                <HeaderAction title="New Chat" icon="plus" onPress={() => startNewChat()} />
            )}
        >
            {/* Search and filters */}
            <View style={pageStyles.toolbar}>
                <SearchChatBar
                    value={searchText}
                    onChangeText={setSearchText}
                    placeholder="Search your conversations..."
                />
                <FilterChips
                    label="Filter conversations"
                    options={filters}
                    value={activeFilter}
                    onChange={setFilter}
                />
            </View>

            {isLoading ? <LoadingState count={5} /> : (
                <>
                    {/* Conversation Count */}
                    <Text style={pageStyles.sectionTitle} role="heading" aria-level={2}>
                        {`${title} (${filteredChats.length})`}
                    </Text>

                    {/* Conversation List */}
                    {groupChats(filteredChats).map((group) => (
                        <View key={group.title} style={styles.group}>
                            <Text style={styles.groupTitle}>
                                {group.title}
                            </Text>
                            <ChatHistoryList
                                chats={group.chats}
                                search={searchText}
                                onSelectChat={openChat}
                            />
                        </View>
                    ))}

                    {filteredChats.length === 0 && (
                        isFiltered ? (
                            <EmptyState
                                icon="search-x"
                                title="No conversations found"
                                message="Try another word or choose a different filter."
                                actionLabel="Show all conversations"
                                onAction={() => {
                                    setSearchText('');
                                    setFilter('all');
                                }}
                            />
                        ) : (
                            <EmptyState
                                icon="history"
                                title="No conversations yet"
                                message="Your conversations will appear here."
                                actionLabel="New Chat"
                                actionIcon="plus"
                                onAction={() => startNewChat()}
                            />
                        )
                    )}
                </>
            )}
        </PageLayout>
    );
};

export default ChatHistory;
