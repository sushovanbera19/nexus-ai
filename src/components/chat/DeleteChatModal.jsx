import React from 'react';

import ConfirmModal from '../common/ConfirmModal';

const DeleteChatModal = ({
    visible,
    onClose,
    onConfirm,
}) => {

    return (
        <ConfirmModal
            isOpen={visible}
            title="Delete chat?"
            message="This will permanently delete this conversation and all its messages. This action cannot be undone."
            confirmLabel="Delete"
            isDanger={true}
            onConfirm={onConfirm}
            onClose={onClose}
        />
    );
};

export default DeleteChatModal;
