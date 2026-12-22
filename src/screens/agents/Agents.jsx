import React, { useState } from 'react';
import { View } from 'react-native';

import AgentCard from '../../components/agents/AgentCard';
import AgentEditor from '../../components/agents/AgentEditor';
import CardGrid from '../../components/common/CardGrid';
import ConfirmModal from '../../components/common/ConfirmModal';
import EmptyState from '../../components/common/EmptyState';
import FilterChips from '../../components/common/FilterChips';
import LoadingState from '../../components/common/LoadingState';
import SearchBar from '../../components/common/SearchBar';
import HeaderAction from '../../components/layout/HeaderAction';
import PageLayout from '../../components/layout/PageLayout';
import { useConversations } from '../../context/ConversationContext';
import { useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { agentCategories } from '../../data/sampleData';
import useAppData from '../../hooks/useAppData';
import createStyles from '../../styles/WorkspaceStyles';
import { createId } from '../../utils/format';

const Agents = () => {
    const styles = useThemedStyles(createStyles);
    const showToast = useToast();
    const { startNewChat } = useConversations();
    const { data: agents, setData: setAgents, isLoading } = useAppData('agents');

    const [searchText, setSearchText] = useState('');
    const [filter, setFilter] = useState('All');

    // The open editor: null, {} for a new agent, or the agent that is changed
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);

    const words = searchText.trim().toLowerCase();

    const visibleAgents = (agents || []).filter((agent) => {
        const fitsFilter = filter === 'All'
            || (filter === 'Made by you' && agent.isCustom)
            || agent.category === filter;
        const fitsSearch = `${agent.name} ${agent.description}`.toLowerCase().includes(words);

        return fitsFilter && fitsSearch;
    });

    const saveAgent = (values) => {
        if (editing.id) {
            setAgents((previous) => previous.map((agent) => (
                agent.id === editing.id ? { ...agent, ...values } : agent
            )));
            showToast('Agent saved');
        } else {
            setAgents((previous) => [
                { id: createId(), isCustom: true, ...values },
                ...previous,
            ]);
            setFilter('All');
            setSearchText('');
            showToast('Agent added');
        }

        setEditing(null);
    };

    const deleteAgent = () => {
        setAgents((previous) => previous.filter((agent) => agent.id !== deleting.id));
        setDeleting(null);
        showToast('Agent deleted');
    };

    return (
        <PageLayout
            title="AI Agents"
            subtitle="Helpers with one job. Pick one and start a chat."
            isSample={true}
            actions={(
                <HeaderAction title="New agent" icon="plus" onPress={() => setEditing({})} />
            )}
        >
            <View style={styles.toolbar}>
                <SearchBar
                    value={searchText}
                    onChangeText={setSearchText}
                    placeholder="Search agents..."
                />
                <FilterChips
                    label="Filter agents"
                    options={['All', 'Made by you', ...agentCategories]}
                    value={filter}
                    onChange={setFilter}
                />
            </View>

            {isLoading && <LoadingState type="cards" />}

            {!isLoading && visibleAgents.length > 0 && (
                <CardGrid>
                    {visibleAgents.map((agent) => (
                        <AgentCard
                            key={agent.id}
                            agent={agent}
                            onStart={() => startNewChat({ agentId: agent.id })}
                            onEdit={() => setEditing(agent)}
                            onDelete={() => setDeleting(agent)}
                        />
                    ))}
                </CardGrid>
            )}

            {!isLoading && visibleAgents.length === 0 && (
                filter === 'Made by you' && words === '' ? (
                    <EmptyState
                        icon="bot"
                        title="You have not made an agent yet"
                        message="Give it a name and one job. It takes a minute."
                        actionLabel="New agent"
                        actionIcon="plus"
                        onAction={() => setEditing({})}
                    />
                ) : (
                    <EmptyState
                        icon="search-x"
                        title="No agents found"
                        message="Try another word or choose a different category."
                        actionLabel="Show all agents"
                        onAction={() => {
                            setSearchText('');
                            setFilter('All');
                        }}
                    />
                )
            )}

            {editing && (
                <AgentEditor
                    agent={editing.id ? editing : null}
                    onSave={saveAgent}
                    onClose={() => setEditing(null)}
                />
            )}

            <ConfirmModal
                isOpen={deleting !== null}
                title="Delete agent?"
                message={`"${deleting?.name}" will be removed. Chats you had with it stay.`}
                confirmLabel="Delete"
                isDanger={true}
                onConfirm={deleteAgent}
                onClose={() => setDeleting(null)}
            />
        </PageLayout>
    );
};

export default Agents;
