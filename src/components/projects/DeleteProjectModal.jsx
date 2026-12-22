import React from 'react';

import ConfirmModal from '../common/ConfirmModal';

// Asks before a project is deleted. project: null keeps it closed.
const DeleteProjectModal = ({ project, onConfirm, onClose }) => {
    return (
        <ConfirmModal
            isOpen={project !== null}
            title="Delete project?"
            message={`"${project?.name}" will be removed. Its chats stay in Chat History.`}
            confirmLabel="Delete"
            isDanger={true}
            onConfirm={onConfirm}
            onClose={onClose}
        />
    );
};

export default DeleteProjectModal;
