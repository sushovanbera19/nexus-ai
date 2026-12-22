import React from 'react';
import { Pressable, Text } from 'react-native';

import { useLayout } from '../../context/LayoutContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import useAnchor from '../../hooks/useAnchor';
import useAppData from '../../hooks/useAppData';
import createStyles from '../../styles/ChatHomeStyles';
import { findModel } from '../../utils/models';
import Icon from '../common/Icon';
import PopoverMenu from '../common/PopoverMenu';

// Chooses the AI model for the next replies
const ModelSelector = ({ isSmall = false }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { openPage } = useLayout();
    const { data: models } = useAppData('models');
    const { data: preferences, setData: setPreferences } = useAppData('preferences');
    const { anchorRef, anchor, openAnchor, closeAnchor } = useAnchor();

    if (!models || !preferences) {
        return null;
    }

    const selectedModel = findModel(models, preferences.modelId);

    const items = models
        .filter((model) => model.isEnabled)
        .map((model) => ({
            id: model.id,
            title: model.name,
            subtitle: `${model.provider} · ${model.category}`,
            icon: model.icon,
            isSelected: model.id === selectedModel.id,
            onPress: () => setPreferences((previous) => ({
                ...previous,
                modelId: model.id,
            })),
        }));

    return (
        <>
            <Pressable
                ref={anchorRef}
                onPress={openAnchor}
                hitSlop={isSmall ? 8 : 0}
                role="button"
                aria-label={`AI model: ${selectedModel.name}. Change model`}
                aria-expanded={anchor !== null}
                style={({ hovered, pressed }) => [
                    isSmall ? styles.modelButtonSmall : styles.modelButton,
                    !isSmall && (hovered || pressed) && styles.modelButtonHover,
                ]}
            >
                {!isSmall && (
                    <Icon name={selectedModel.icon} size={17} color={colors.accent} />
                )}

                <Text style={isSmall ? styles.modelTextSmall : styles.modelText}>
                    {selectedModel.name}
                </Text>

                <Icon name="chevron-down" size={isSmall ? 14 : 16} color={colors.textMuted} />
            </Pressable>

            <PopoverMenu
                anchor={anchor}
                title="Choose a model"
                align={isSmall ? 'left' : 'right'}
                width={270}
                onClose={closeAnchor}
                items={[
                    ...items,
                    { id: 'line', isDivider: true },
                    {
                        id: 'manage',
                        title: 'Manage models',
                        icon: 'sliders-horizontal',
                        onPress: () => openPage('/model-management'),
                    },
                ]}
            />
        </>
    );
};

export default ModelSelector;
