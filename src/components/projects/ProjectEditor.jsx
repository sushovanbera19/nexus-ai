import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/ProjectStyles';
import createPageStyles from '../../styles/WorkspaceStyles';
import { projectColorNames, projectIcons } from '../../utils/projects';
import Button from '../common/Button';
import Icon from '../common/Icon';
import ModalCard from '../common/ModalCard';
import TextField from '../common/TextField';

// The window to make a new project or change one
const ProjectEditor = ({ project, onSave, onClose }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const pageStyles = useThemedStyles(createPageStyles);

    const [name, setName] = useState(project?.name || '');
    const [description, setDescription] = useState(project?.description || '');
    const [instructions, setInstructions] = useState(project?.instructions || '');
    const [color, setColor] = useState(project?.color || projectColorNames[0]);
    const [icon, setIcon] = useState(project?.icon || projectIcons[0]);
    const [showErrors, setShowErrors] = useState(false);

    const nameError = name.trim() === '' ? 'Give your project a name.' : null;

    const save = () => {
        if (nameError) {
            setShowErrors(true);
            return;
        }

        onSave({
            name: name.trim(),
            description: description.trim(),
            instructions: instructions.trim(),
            color,
            icon,
        });
    };

    return (
        <ModalCard
            isOpen={true}
            title={project ? 'Edit project' : 'New project'}
            subtitle="A project keeps chats about one thing together."
            width={560}
            onClose={onClose}
            footer={(
                <>
                    <Button title="Cancel" variant="secondary" onPress={onClose} />
                    <Button title="Save project" onPress={save} />
                </>
            )}
        >
            <TextField
                label="Project name"
                value={name}
                onChangeText={setName}
                placeholder="For example: My website"
                error={showErrors ? nameError : null}
                maxLength={30}
                autoFocus={!project}
            />

            <TextField
                label="What it is about"
                value={description}
                onChangeText={setDescription}
                placeholder="One short sentence"
                maxLength={120}
            />

            <View style={pageStyles.formGroup}>
                <Text style={pageStyles.formLabel}>
                    Colour
                </Text>
                <View style={styles.colorChoices} role="radiogroup" aria-label="Colour">
                    {projectColorNames.map((colorName) => (
                        <Pressable
                            key={colorName}
                            onPress={() => setColor(colorName)}
                            role="radio"
                            aria-checked={colorName === color}
                            aria-label={colorName}
                            style={[
                                styles.colorChoice,
                                colorName === color && styles.colorChoiceSelected,
                            ]}
                        >
                            <View
                                style={[
                                    styles.colorDot,
                                    { backgroundColor: colors.project[colorName] },
                                ]}
                            />
                        </Pressable>
                    ))}
                </View>
            </View>

            <View style={pageStyles.formGroup}>
                <Text style={pageStyles.formLabel}>
                    Icon
                </Text>
                <View style={pageStyles.iconChoices} role="radiogroup" aria-label="Icon">
                    {projectIcons.map((iconName) => {
                        const isSelected = iconName === icon;

                        return (
                            <Pressable
                                key={iconName}
                                onPress={() => setIcon(iconName)}
                                role="radio"
                                aria-checked={isSelected}
                                aria-label={iconName.replace(/-/g, ' ')}
                                style={[
                                    pageStyles.iconChoice,
                                    isSelected && pageStyles.iconChoiceSelected,
                                ]}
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

            <TextField
                label="Instructions for the AI"
                value={instructions}
                onChangeText={setInstructions}
                placeholder="For example: Keep answers short and use simple words."
                hint="Saved with the project. The AI will follow them once it is connected."
                isMultiline={true}
                minHeight={84}
                maxLength={1000}
            />
        </ModalCard>
    );
};

export default ProjectEditor;
