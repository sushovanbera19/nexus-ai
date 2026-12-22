import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ConfirmModal from '../../components/common/ConfirmModal';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';
import SearchBar from '../../components/common/SearchBar';
import HeaderAction from '../../components/layout/HeaderAction';
import PageLayout from '../../components/layout/PageLayout';
import NoteCard from '../../components/notes/NoteCard';
import NoteEditor from '../../components/notes/NoteEditor';
import { useConversations } from '../../context/ConversationContext';
import { useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import useAppData from '../../hooks/useAppData';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/PaneStyles';
import { createId, now } from '../../utils/format';

const Notes = () => {
    const styles = useThemedStyles(createStyles);
    const insets = useSafeAreaInsets();
    const showToast = useToast();
    const { isMobile, isTablet } = useResponsive();
    const { startNewChat } = useConversations();
    const { data: notes, setData: setNotes, isLoading } = useAppData('notes');

    const [searchText, setSearchText] = useState('');
    const [selectedId, setSelectedId] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Pinned notes first, then the newest
    const sortedNotes = [...(notes || [])].sort((first, second) =>
        Number(second.isPinned) - Number(first.isPinned)
        || second.updatedAt - first.updatedAt
    );

    const words = searchText.trim().toLowerCase();
    const visibleNotes = sortedNotes.filter((note) =>
        `${note.title} ${note.text}`.toLowerCase().includes(words)
    );

    // Wide screens always show a note, phones start with the list
    const selected = sortedNotes.find((note) => note.id === selectedId)
        || (!isMobile && sortedNotes[0])
        || null;

    const showsList = !isMobile || !selected;

    const addNote = () => {
        const note = { id: createId(), title: '', text: '', isPinned: false, updatedAt: now() };

        setNotes((previous) => [note, ...previous]);
        setSelectedId(note.id);
        setSearchText('');
    };

    const changeNote = (id, changes) => {
        // Keep this note open, even if the order of the list changes
        setSelectedId(id);
        setNotes((previous) => previous.map((note) => (
            note.id === id ? { ...note, ...changes } : note
        )));
    };

    const deleteNote = () => {
        setIsDeleting(false);
        setSelectedId(null);
        setNotes((previous) => previous.filter((note) => note.id !== selected.id));
        showToast('Note deleted');
    };

    return (
        <PageLayout
            title={isMobile && selected ? 'Note' : 'Notes'}
            subtitle="Keep ideas and answers, and send them to a chat."
            isSample={true}
            isFullHeight={true}
            onBack={isMobile && selected ? () => setSelectedId(null) : undefined}
            actions={<HeaderAction title="New note" icon="plus" onPress={addNote} disabled={isLoading} />}
        >
            <View style={[styles.panes, { paddingBottom: insets.bottom }]}>

                {/* List of notes */}
                {showsList && (
                    <View
                        style={[
                            styles.listPane,
                            isTablet && styles.listPaneTablet,
                            isMobile && styles.listPaneMobile,
                        ]}
                    >
                        <View style={styles.listTop}>
                            <SearchBar
                                value={searchText}
                                onChangeText={setSearchText}
                                placeholder="Search notes..."
                                isSmall={!isMobile}
                            />
                        </View>

                        <ScrollView
                            style={styles.listScroll}
                            contentContainerStyle={[styles.listContent, { paddingBottom: 24 }]}
                            keyboardShouldPersistTaps="handled"
                        >
                            {isLoading && <LoadingState count={3} />}

                            {visibleNotes.map((note) => (
                                <NoteCard
                                    key={note.id}
                                    note={note}
                                    isActive={!isMobile && note.id === selected?.id}
                                    onOpen={() => setSelectedId(note.id)}
                                />
                            ))}

                            {!isLoading && visibleNotes.length === 0 && (
                                words ? (
                                    <EmptyState
                                        icon="search-x"
                                        title="No notes found"
                                        message="Try another word."
                                    />
                                ) : (
                                    <EmptyState
                                        icon="notebook-pen"
                                        title="No notes yet"
                                        message="Write down an idea or save a good answer."
                                        actionLabel="New note"
                                        actionIcon="plus"
                                        onAction={addNote}
                                    />
                                )
                            )}
                        </ScrollView>
                    </View>
                )}

                {/* Open note */}
                {selected && (
                    <NoteEditor
                        key={selected.id}
                        note={selected}
                        onChange={(changes) => changeNote(selected.id, { ...changes, updatedAt: now() })}
                        onTogglePin={() => changeNote(selected.id, { isPinned: !selected.isPinned })}
                        onUseInChat={() => startNewChat({ text: selected.text })}
                        onDelete={() => setIsDeleting(true)}
                    />
                )}
            </View>

            <ConfirmModal
                isOpen={isDeleting && selected !== null}
                title="Delete note?"
                message={`"${selected?.title || 'Untitled note'}" will be deleted. This cannot be undone.`}
                confirmLabel="Delete"
                isDanger={true}
                onConfirm={deleteNote}
                onClose={() => setIsDeleting(false)}
            />
        </PageLayout>
    );
};

export default Notes;
