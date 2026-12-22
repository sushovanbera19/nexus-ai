import React from 'react';

import Button from './Button';
import ModalCard from './ModalCard';

// Asks "Are you sure?" before something that is hard to undo
const ConfirmModal = ({
    isOpen,
    title,
    message,
    confirmLabel = 'Confirm',
    isDanger = false,
    onConfirm,
    onClose,
}) => (
    <ModalCard
        isOpen={isOpen}
        title={title}
        subtitle={message}
        width={420}
        onClose={onClose}
        footer={(
            <>
                <Button title="Cancel" variant="secondary" onPress={onClose} />
                <Button
                    title={confirmLabel}
                    variant={isDanger ? 'danger' : 'primary'}
                    onPress={onConfirm}
                />
            </>
        )}
    />
);

export default ConfirmModal;
