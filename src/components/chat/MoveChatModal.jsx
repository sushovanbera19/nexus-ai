import React, { useState } from 'react';

import useProjects from '../../hooks/useProjects';
import { findProject } from '../../utils/projects';
import Button from '../common/Button';
import FilterChips from '../common/FilterChips';
import ModalCard from '../common/ModalCard';
import TextField from '../common/TextField';

const NO_PROJECT = 'none';

// Puts a chat in a project. onMove gets { id, name }, or null for no project.
const MoveChatModal = ({ chat, onMove, onClose }) => {
    const { projects, addProject } = useProjects();

    const [projectId, setProjectId] = useState(chat.project || NO_PROJECT);
    const [newName, setNewName] = useState('');

    const move = () => {
        const name = newName.trim();

        // A typed name wins over the chosen project
        if (name === '') {
            onMove(findProject(projects, projectId));
            return;
        }

        const existing = projects.find((project) =>
            project.name.toLowerCase() === name.toLowerCase()
        );

        onMove(existing || { id: addProject({ name }), name });
    };

    return (
        <ModalCard
            isOpen={true}
            title="Move to project"
            subtitle="A project keeps chats about one thing together."
            onClose={onClose}
            footer={(
                <>
                    <Button title="Cancel" variant="secondary" onPress={onClose} />
                    <Button title="Move" onPress={move} />
                </>
            )}
        >
            <FilterChips
                label="Project"
                options={[
                    { id: NO_PROJECT, title: 'No project' },
                    ...projects.map((project) => ({
                        id: project.id,
                        title: project.name,
                        icon: project.icon,
                    })),
                ]}
                value={newName.trim() ? null : projectId}
                onChange={(id) => {
                    setProjectId(id);
                    setNewName('');
                }}
            />

            <TextField
                label="Or make a new project"
                value={newName}
                onChangeText={setNewName}
                placeholder="Project name"
                maxLength={30}
            />
        </ModalCard>
    );
};

export default MoveChatModal;
