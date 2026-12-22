import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { agentCategories, agentIcons } from '../../data/sampleData';
import createStyles from '../../styles/WorkspaceStyles';
import Button from '../common/Button';
import FilterChips from '../common/FilterChips';
import Icon from '../common/Icon';
import ModalCard from '../common/ModalCard';
import TextField from '../common/TextField';

// The window to make a new agent or change one
const AgentEditor = ({ agent, onSave, onClose }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    const [name, setName] = useState(agent?.name || '');
    const [description, setDescription] = useState(agent?.description || '');
    const [category, setCategory] = useState(agent?.category || agentCategories[0]);
    const [icon, setIcon] = useState(agent?.icon || agentIcons[0]);
    const [instructions, setInstructions] = useState(agent?.instructions || '');
    const [starters, setStarters] = useState((agent?.starters || []).join('\n'));
    const [showErrors, setShowErrors] = useState(false);

    const nameError = name.trim() === '' ? 'Give your agent a name.' : null;
    const descriptionError = description.trim() === '' ? 'Say in one sentence what it does.' : null;

    const save = () => {
        if (nameError || descriptionError) {
            setShowErrors(true);
            return;
        }

        const starterList = starters
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean)
            .slice(0, 4);

        onSave({
            name: name.trim(),
            description: description.trim(),
            category,
            icon,
            instructions: instructions.trim(),
            starters: starterList.length > 0 ? starterList : ['What can you help me with?'],
        });
    };

    return (
        <ModalCard
            isOpen={true}
            title={agent ? 'Edit agent' : 'New agent'}
            subtitle="An agent is a helper with one job. You can chat with it any time."
            width={580}
            onClose={onClose}
            footer={(
                <>
                    <Button title="Cancel" variant="secondary" onPress={onClose} />
                    <Button title="Save agent" onPress={save} />
                </>
            )}
        >
            <TextField
                label="Name"
                value={name}
                onChangeText={setName}
                placeholder="For example: Recipe Helper"
                error={showErrors ? nameError : null}
                maxLength={40}
                autoFocus={!agent}
            />

            <TextField
                label="What it does"
                value={description}
                onChangeText={setDescription}
                placeholder="For example: Finds quick recipes with what I have at home."
                error={showErrors ? descriptionError : null}
                maxLength={140}
            />

            <View style={styles.formGroup}>
                <Text style={styles.formLabel}>
                    Icon
                </Text>
                <View style={styles.iconChoices} role="radiogroup" aria-label="Icon">
                    {agentIcons.map((iconName) => {
                        const isSelected = iconName === icon;

                        return (
                            <Pressable
                                key={iconName}
                                onPress={() => setIcon(iconName)}
                                role="radio"
                                aria-checked={isSelected}
                                aria-label={iconName.replace(/-/g, ' ')}
                                style={[styles.iconChoice, isSelected && styles.iconChoiceSelected]}
                            >
                                <Icon
                                    name={iconName}
                                    size={21}
                                    color={isSelected ? colors.accent : colors.textMuted}
                                />
                            </Pressable>
                        );
                    })}
                </View>
            </View>

            <View style={styles.formGroup}>
                <Text style={styles.formLabel}>
                    Category
                </Text>
                <FilterChips
                    label="Category"
                    options={agentCategories}
                    value={category}
                    onChange={setCategory}
                />
            </View>

            <TextField
                label="Instructions"
                value={instructions}
                onChangeText={setInstructions}
                placeholder="How should it answer?"
                hint="Saved now and used later, when an AI model is connected."
                isMultiline={true}
                minHeight={90}
            />

            <TextField
                label="Example questions"
                value={starters}
                onChangeText={setStarters}
                placeholder="One question on each line"
                hint="Up to four. They are shown when a chat starts."
                isMultiline={true}
                minHeight={90}
            />
        </ModalCard>
    );
};

export default AgentEditor;
