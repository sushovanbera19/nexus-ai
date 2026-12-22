import React from 'react';
import { Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';
import Icon from './Icon';

// A tiny label. tone: neutral, accent, success or warning
// isCentered: for a label next to something higher, like a button
const Badge = ({ title, icon, tone = 'neutral', isCentered = false }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    const look = {
        neutral: { backgroundColor: colors.surfaceHover, color: colors.textSecondary },
        accent: { backgroundColor: colors.accentSoftSolid, color: colors.accent },
        success: { backgroundColor: colors.successSoft, color: colors.success },
        warning: { backgroundColor: colors.warningSoft, color: colors.warning },
    }[tone];

    return (
        <View
            style={[
                styles.badge,
                { backgroundColor: look.backgroundColor },
                isCentered && { alignSelf: 'center' },
            ]}
        >
            {icon && <Icon name={icon} size={13} color={look.color} />}

            <Text style={[styles.badgeText, { color: look.color }]} numberOfLines={1}>
                {title}
            </Text>
        </View>
    );
};

export default Badge;
