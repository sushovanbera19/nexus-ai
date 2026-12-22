import React, { useState } from 'react';
import { Text } from 'react-native';

import { useConversations } from '../../context/ConversationContext';
import { useLayout } from '../../context/LayoutContext';
import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/WorkspaceStyles';
import { chatMatches, sortChats } from '../../utils/chats';
import EmptyState from '../common/EmptyState';
import LoadingState from '../common/LoadingState';
import ModalCard from '../common/ModalCard';
import ChatHistoryList from './ChatHistoryList';
import SearchChatBar from './SearchChatBar';

// The window that opens from the search icon in the sidebar
const SearchChatsModal = () => {
    const styles = useThemedStyles(createStyles);
    const { closeSearch } = useLayout();
    const { conversations, isLoading, openChat } = useConversations();

    const [searchText, setSearchText] = useState('');

    const search = searchText.trim();

    // Archived chats are searched too
    const chats = sortChats(conversations).filter((chat) => (
        search === '' ? !chat.isArchived : chatMatches(chat, search)
    ));

    const selectChat = (chatId) => {
        closeSearch();
        openChat(chatId);
    };

    return (
        <ModalCard
            isOpen={true}
            title="Search Chats"
            width={620}
            isTall={true}
            onClose={closeSearch}
            topContent={(
                <SearchChatBar
                    value={searchText}
                    onChangeText={setSearchText}
                    placeholder="Search titles and messages..."
                    autoFocus={true}
                />
            )}
        >
            {isLoading ? <LoadingState count={4} /> : (
                <>
                    <Text style={styles.sectionText}>
                        {search ? `Search Results (${chats.length})` : 'Recent Chats'}
                    </Text>

                    {chats.length > 0 ? (
                        <ChatHistoryList
                            chats={chats}
                            search={search}
                            hasMenu={false}
                            onSelectChat={selectChat}
                        />
                    ) : (
                        <EmptyState
                            icon="search-x"
                            title="No chats found"
                            message={search
                                ? 'Try another word.'
                                : 'Your chats will appear here.'}
                        />
                    )}
                </>
            )}
        </ModalCard>
    );
};

export default SearchChatsModal;
