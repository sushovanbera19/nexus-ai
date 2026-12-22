import React, { useState } from 'react';
import { View } from 'react-native';

import CardGrid from '../../components/common/CardGrid';
import ConfirmModal from '../../components/common/ConfirmModal';
import EmptyState from '../../components/common/EmptyState';
import FilterChips from '../../components/common/FilterChips';
import LoadingState from '../../components/common/LoadingState';
import SearchBar from '../../components/common/SearchBar';
import HeaderAction from '../../components/layout/HeaderAction';
import PageLayout from '../../components/layout/PageLayout';
import PromptCard from '../../components/prompts/PromptCard';
import PromptEditor from '../../components/prompts/PromptEditor';
import { useConversations } from '../../context/ConversationContext';
import { useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { promptCategories } from '../../data/sampleData';
import useAppData from '../../hooks/useAppData';
import createStyles from '../../styles/WorkspaceStyles';
import { createId } from '../../utils/format';

const Prompts = () => {
    const styles = useThemedStyles(createStyles);
    const showToast = useToast();
    const { startNewChat } = useConversations();
    const { data: prompts, setData: setPrompts, isLoading } = useAppData('prompts');

    const [searchText, setSearchText] = useState('');
    const [filter, setFilter] = useState('All');

    // The open editor: null, {} for a new prompt, or the prompt that is changed
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);

    const words = searchText.trim().toLowerCase();

    const visiblePrompts = (prompts || []).filter((prompt) => {
        const fitsFilter = filter === 'All'
            || (filter === 'Favourites' && prompt.isFavourite)
            || prompt.category === filter;
        const fitsSearch = `${prompt.title} ${prompt.prompt}`.toLowerCase().includes(words);

        return fitsFilter && fitsSearch;
    });

    const changePrompt = (id, changes) => {
        setPrompts((previous) => previous.map((prompt) => (
            prompt.id === id ? { ...prompt, ...changes } : prompt
        )));
    };

    const savePrompt = (values) => {
        if (editing.id) {
            changePrompt(editing.id, values);
            showToast('Prompt saved');
        } else {
            setPrompts((previous) => [
                { id: createId(), isFavourite: false, ...values },
                ...previous,
            ]);
            setFilter('All');
            setSearchText('');
            showToast('Prompt added');
        }

        setEditing(null);
    };

    const deletePrompt = () => {
        setPrompts((previous) => previous.filter((prompt) => prompt.id !== deleting.id));
        setDeleting(null);
        showToast('Prompt deleted');
    };

    const isFiltered = words !== '' || filter !== 'All';

    return (
        <PageLayout
            title="Prompt Library"
            subtitle="Save prompts you use often and start a chat with one click."
            isSample={true}
            actions={(
                <HeaderAction title="New prompt" icon="plus" onPress={() => setEditing({})} />
            )}
        >
            <View style={styles.toolbar}>
                <SearchBar
                    value={searchText}
                    onChangeText={setSearchText}
                    placeholder="Search prompts..."
                />
                <FilterChips
                    label="Filter prompts"
                    options={['All', 'Favourites', ...promptCategories]}
                    value={filter}
                    onChange={setFilter}
                />
            </View>

            {isLoading && <LoadingState type="cards" />}

            {!isLoading && visiblePrompts.length > 0 && (
                <CardGrid>
                    {visiblePrompts.map((prompt) => (
                        <PromptCard
                            key={prompt.id}
                            prompt={prompt}
                            onUse={() => startNewChat({ text: prompt.prompt })}
                            onToggleFavourite={() => changePrompt(prompt.id, {
                                isFavourite: !prompt.isFavourite,
                            })}
                            onEdit={() => setEditing(prompt)}
                            onDelete={() => setDeleting(prompt)}
                        />
                    ))}
                </CardGrid>
            )}

            {!isLoading && visiblePrompts.length === 0 && (
                isFiltered ? (
                    <EmptyState
                        icon="search-x"
                        title="No prompts found"
                        message="Try another word or choose a different category."
                        actionLabel="Show all prompts"
                        onAction={() => {
                            setSearchText('');
                            setFilter('All');
                        }}
                    />
                ) : (
                    <EmptyState
                        icon="library"
                        title="Your library is empty"
                        message="Save a prompt once and use it in any chat."
                        actionLabel="New prompt"
                        actionIcon="plus"
                        onAction={() => setEditing({})}
                    />
                )
            )}

            {editing && (
                <PromptEditor
                    prompt={editing.id ? editing : null}
                    onSave={savePrompt}
                    onClose={() => setEditing(null)}
                />
            )}

            <ConfirmModal
                isOpen={deleting !== null}
                title="Delete prompt?"
                message={`"${deleting?.title}" will be removed from your library.`}
                confirmLabel="Delete"
                isDanger={true}
                onConfirm={deletePrompt}
                onClose={() => setDeleting(null)}
            />
        </PageLayout>
    );
};

export default Prompts;
