import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';
import Icon from './Icon';
import IconButton from './IconButton';

const TextField = ({
    label,
    value,
    onChangeText,
    error,
    hint,
    icon,
    isPassword = false,
    isMultiline = false,
    minHeight = 120,
    ...inputProps
}) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    const [isFocused, setIsFocused] = useState(false);
    const [isHidden, setIsHidden] = useState(isPassword);

    return (
        <View style={styles.field}>
            {label && (
                <Text style={styles.fieldLabel}>
                    {label}
                </Text>
            )}

            <View
                style={[
                    styles.fieldBox,
                    isMultiline && styles.fieldBoxMultiline,
                    isFocused && styles.fieldBoxFocused,
                    error && styles.fieldBoxError,
                ]}
            >
                {icon && (
                    <Icon name={icon} size={18} color={colors.textMuted} />
                )}

                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholderTextColor={colors.textMuted}
                    multiline={isMultiline}
                    secureTextEntry={isHidden}
                    aria-label={label}
                    aria-invalid={Boolean(error)}
                    style={[
                        styles.fieldInput,
                        isMultiline && styles.fieldInputMultiline,
                        isMultiline && { minHeight },
                    ]}
                    {...inputProps}
                />

                {isPassword && (
                    <IconButton
                        icon={isHidden ? 'eye' : 'eye-off'}
                        label={isHidden ? 'Show password' : 'Hide password'}
                        size={36}
                        iconSize={18}
                        onPress={() => setIsHidden(!isHidden)}
                    />
                )}
            </View>

            {error ? (
                <Text style={styles.fieldError} role="alert">
                    {error}
                </Text>
            ) : hint ? (
                <Text style={styles.fieldHint}>
                    {hint}
                </Text>
            ) : null}
        </View>
    );
};

export default TextField;
