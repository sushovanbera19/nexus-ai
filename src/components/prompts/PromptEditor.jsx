import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import { promptCategories } from '../../data/sampleData';
import createStyles from '../../styles/WorkspaceStyles';
import Button from '../common/Button';
import FilterChips from '../common/FilterChips';
import ModalCard from '../common/ModalCard';
import TextField from '../common/TextField';

// The window to make a new prompt or change one.
// "prompt" is empty for a new prompt.
const PromptEditor = ({ prompt, onSave, onClose }) => {
    const styles = useThemedStyles(createStyles);

    const [title, setTitle] = useState(prompt?.title || '');
    const [category, setCategory] = useState(prompt?.category || 'Custom');
    const [text, setText] = useState(prompt?.prompt || '');
    const [showErrors, setShowErrors] = useState(false);

    const titleError = title.trim() === '' ? 'Give your prompt a name.' : null;
    const textError = text.trim() === '' ? 'Write the prompt text.' : null;

    const save = () => {
        if (titleError || textError) {
            setShowErrors(true);
            return;
        }

        onSave({ title: title.trim(), category, prompt: text.trim() });
    };

    return (
        <ModalCard
            isOpen={true}
            title={prompt ? 'Edit prompt' : 'New prompt'}
            width={560}
            onClose={onClose}
            footer={(
                <>
                    <Button title="Cancel" variant="secondary" onPress={onClose} />
                    <Button title="Save prompt" onPress={save} />
                </>
            )}
        >
            <TextField
                label="Name"
                value={title}
                onChangeText={setTitle}
                placeholder="For example: Explain my error"
                error={showErrors ? titleError : null}
                maxLength={60}
                autoFocus={!prompt}
            />

            <View style={styles.formGroup}>
                <Text style={styles.formLabel}>
                    Category
                </Text>
                <FilterChips
                    label="Category"
                    options={promptCategories}
                    value={category}
                    onChange={setCategory}
                />
            </View>

            <TextField
                label="Prompt"
                value={text}
                onChangeText={setText}
                placeholder="What should the AI do?"
                error={showErrors ? textError : null}
                isMultiline={true}
                minHeight={130}
            />
        </ModalCard>
    );
};

export default PromptEditor;
