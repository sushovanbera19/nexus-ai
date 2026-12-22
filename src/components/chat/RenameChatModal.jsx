import React, { useState } from 'react';

import Button from '../common/Button';
import ModalCard from '../common/ModalCard';
import TextField from '../common/TextField';

const RenameChatModal = ({ chat, onSave, onClose }) => {
    const [title, setTitle] = useState(chat.title);

    const canSave = title.trim() !== '';

    const save = () => {
        if (canSave) {
            onSave(title.trim());
        }
    };

    return (
        <ModalCard
            isOpen={true}
            title="Rename chat"
            width={440}
            onClose={onClose}
            footer={(
                <>
                    <Button title="Cancel" variant="secondary" onPress={onClose} />
                    <Button title="Save" onPress={save} disabled={!canSave} />
                </>
            )}
        >
            <TextField
                label="Chat name"
                value={title}
                onChangeText={setTitle}
                onSubmitEditing={save}
                maxLength={80}
                autoFocus={true}
                selectTextOnFocus={true}
            />
        </ModalCard>
    );
};

export default RenameChatModal;
