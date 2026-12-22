import React, { Children } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/WorkspaceStyles';
import Icon from '../common/Icon';

// One line in a settings card that opens a page or does something
export const SettingsRow = ({ title, description, icon, value, isDanger = false, onPress }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <Pressable
            onPress={onPress}
            disabled={!onPress}
            role={onPress ? 'button' : undefined}
            aria-label={onPress ? title : undefined}
            style={({ hovered, pressed }) => [
                styles.row,
                onPress && (hovered || pressed) && styles.rowHover,
            ]}
        >
            <View style={[styles.rowIcon, isDanger && styles.rowIconDanger]}>
                <Icon name={icon} size={19} color={isDanger ? colors.danger : colors.accent} />
            </View>

            <View style={styles.rowText}>
                <Text style={[styles.rowTitle, isDanger && styles.rowTitleDanger]}>
                    {title}
                </Text>

                {description && (
                    <Text style={styles.rowDescription}>
                        {description}
                    </Text>
                )}
            </View>

            {value && (
                <Text style={styles.rowValue} numberOfLines={1}>
                    {value}
                </Text>
            )}

            {onPress && !isDanger && (
                <Icon name="chevron-right" size={19} color={colors.textMuted} />
            )}
        </Pressable>
    );
};

// A title with a card. Put SettingsRow or ToggleRow inside.
const SettingsSection = ({ title, children }) => {
    const styles = useThemedStyles(createStyles);

    return (
        <View style={styles.section}>
            {title && (
                <Text style={styles.sectionTitle} role="heading" aria-level={2}>
                    {title}
                </Text>
            )}

            <View style={styles.listCard}>
                {Children.toArray(children).map((child, index) => (
                    <View key={child.key} style={index > 0 && styles.rowDivider}>
                        {child}
                    </View>
                ))}
            </View>
        </View>
    );
};

export default SettingsSection;
