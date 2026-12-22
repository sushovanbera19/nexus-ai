import React from 'react';
import { Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';
import Button from './Button';
import Icon from './Icon';

// Shown when a list has nothing in it yet
const EmptyState = ({ icon, title, message, actionLabel, actionIcon, onAction }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <View style={styles.empty}>
            <View style={styles.emptyIcon}>
                <Icon name={icon} size={26} color={colors.accent} />
            </View>

            <Text style={styles.emptyTitle}>
                {title}
            </Text>

            {message && (
                <Text style={styles.emptyMessage}>
                    {message}
                </Text>
            )}

            {actionLabel && (
                <View style={styles.emptyAction}>
                    <Button title={actionLabel} icon={actionIcon} onPress={onAction} />
                </View>
            )}
        </View>
    );
};

export default EmptyState;
