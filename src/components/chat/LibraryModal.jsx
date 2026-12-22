import React, { useState } from 'react';

import useAppData from '../../hooks/useAppData';
import { documentToFile, noteToFile, pictureToFile } from '../../utils/files';
import Button from '../common/Button';
import FilterChips from '../common/FilterChips';
import ModalCard from '../common/ModalCard';
import SearchBar from '../common/SearchBar';
import AttachSavedItems from './AttachSavedItems';

const filters = ['All', 'Documents', 'Notes', 'Pictures'];

// Adds documents, notes and pictures that are already in Nexus AI.
// - attachedIds are not offered again
// - room is how many more files the message can have
const LibraryModal = ({ attachedIds, room, onAdd, onClose }) => {
    const { data: documents } = useAppData('documents');
    const { data: notes } = useAppData('notes');
    const { data: images } = useAppData('images');

    const [searchText, setSearchText] = useState('');
    const [filter, setFilter] = useState('All');
    const [chosenIds, setChosenIds] = useState([]);

    const groups = {
        Documents: (documents || []).map(documentToFile),
        Notes: (notes || []).map(noteToFile),
        Pictures: (images || []).map(pictureToFile),
    };
    const allFiles = Object.values(groups).flat();

    const files = (filter === 'All' ? allFiles : groups[filter]).filter((file) => (
        !attachedIds.includes(file.id)
        && file.name.toLowerCase().includes(searchText.trim().toLowerCase())
    ));

    const toggle = (id) => setChosenIds(chosenIds.includes(id)
        ? chosenIds.filter((chosenId) => chosenId !== id)
        : [...chosenIds, id]);

    const addChosen = () => {
        onAdd(allFiles.filter((file) => chosenIds.includes(file.id)));
        onClose();
    };

    return (
        <ModalCard
            isOpen={true}
            title="Add from library"
            subtitle={`Choose up to ${room}.`}
            width={560}
            isTall={true}
            onClose={onClose}
            topContent={(
                <>
                    <SearchBar
                        value={searchText}
                        onChangeText={setSearchText}
                        placeholder="Search your files..."
                    />
                    <FilterChips
                        label="Kind of file"
                        options={filters}
                        value={filter}
                        onChange={setFilter}
                    />
                </>
            )}
            footer={(
                <>
                    <Button title="Cancel" variant="secondary" onPress={onClose} />
                    <Button
                        title={chosenIds.length > 0 ? `Add ${chosenIds.length}` : 'Add'}
                        disabled={chosenIds.length === 0}
                        onPress={addChosen}
                    />
                </>
            )}
        >
            <AttachSavedItems
                files={files}
                chosenIds={chosenIds}
                isFull={chosenIds.length >= room}
                onToggle={toggle}
                emptyText="No file fits this search."
            />
        </ModalCard>
    );
};

export default LibraryModal;
