import React from 'react';
import { Pressable } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';
import Icon from './Icon';

// A button with only an icon. "label" is read aloud by screen readers.
const IconButton = ({
    ref,
    icon,
    label,
    onPress,
    size = 40,
    iconSize = 20,
    color,
    isFilled = false,
    isOutlined = false,
    isExpanded,
    disabled = false,
}) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <Pressable
            ref={ref}
            onPress={onPress}
            disabled={disabled}
            hitSlop={4}
            role="button"
            aria-label={label}
            aria-disabled={disabled}
            aria-expanded={isExpanded}
            style={({ hovered, pressed }) => [
                styles.iconButton,
                { width: size, height: size },
                isOutlined && styles.iconButtonOutlined,
                hovered && !disabled && styles.iconButtonHover,
                isFilled && styles.iconButtonFilled,
                isFilled && hovered && !disabled && styles.primaryButtonHover,
                pressed && styles.pressed,
                disabled && styles.disabled,
            ]}
        >
            <Icon
                name={icon}
                size={iconSize}
                color={color || (isFilled ? colors.onPrimary : colors.textSecondary)}
            />
        </Pressable>
    );
};

export default IconButton;
