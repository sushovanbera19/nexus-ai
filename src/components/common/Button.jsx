import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';
import Icon from './Icon';

// variant: primary, secondary, ghost, danger or dangerOutline
const Button = ({
    title,
    icon,
    variant = 'primary',
    isSmall = false,
    isFullWidth = false,
    isLoading = false,
    disabled = false,
    onPress,
    accessibilityLabel,
}) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    const isOff = disabled || isLoading;

    const textColor = {
        primary: colors.onPrimary,
        secondary: colors.text,
        ghost: colors.accent,
        danger: '#FFFFFF',
        dangerOutline: colors.danger,
    }[variant];

    return (
        <Pressable
            onPress={onPress}
            disabled={isOff}
            role="button"
            aria-label={accessibilityLabel || title}
            aria-disabled={isOff}
            aria-busy={isLoading}
            style={({ hovered, pressed }) => [
                styles.button,
                isSmall && styles.buttonSmall,
                isFullWidth && styles.buttonFullWidth,
                styles[`${variant}Button`],
                hovered && !isOff && styles[`${variant}ButtonHover`],
                pressed && styles.pressed,
                isOff && styles.disabled,
            ]}
        >
            {isLoading && (
                <ActivityIndicator size="small" color={textColor} />
            )}

            {!isLoading && icon && (
                <Icon name={icon} size={isSmall ? 16 : 18} color={textColor} />
            )}

            <Text
                style={[
                    styles.buttonText,
                    isSmall && styles.buttonTextSmall,
                    { color: textColor },
                ]}
                numberOfLines={1}
            >
                {title}
            </Text>
        </Pressable>
    );
};

export default Button;
