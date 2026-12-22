import React from 'react';
import { Pressable, Text } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import useCopy from '../../hooks/useCopy';
import createStyles from '../../styles/ChatHomeStyles';
import Icon from '../common/Icon';

// A small button under a message, like Edit or Regenerate
export const MessageAction = ({ title, icon, iconColor, onPress }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <Pressable
            onPress={onPress}
            hitSlop={4}
            role="button"
            aria-label={title}
            style={({ hovered, pressed }) => [
                styles.action,
                (hovered || pressed) && styles.actionHover,
            ]}
        >
            <Icon name={icon} size={15} color={iconColor || colors.textMuted} />
            <Text style={styles.actionText}>
                {title}
            </Text>
        </Pressable>
    );
};

export const CopyAction = ({ text }) => {
    const { colors } = useTheme();
    const { isCopied, copy } = useCopy();

    return (
        <MessageAction
            title={isCopied ? 'Copied' : 'Copy'}
            icon={isCopied ? 'check' : 'copy'}
            iconColor={isCopied ? colors.success : undefined}
            onPress={() => copy(text)}
        />
    );
};
