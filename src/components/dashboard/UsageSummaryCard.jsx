import React from 'react';
import { Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/DashboardStyles';
import createPageStyles from '../../styles/WorkspaceStyles';
import Icon from '../common/Icon';

// One number with a title
const UsageSummaryCard = ({ title, value, description, icon }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const pageStyles = useThemedStyles(createPageStyles);

    return (
        <View style={[pageStyles.card, { gap: 6 }]}>
            <View style={styles.statHeader}>
                <Text style={styles.statTitle}>
                    {title}
                </Text>
                <Icon name={icon} size={19} color={colors.accent} />
            </View>

            <Text style={styles.statValue}>
                {value}
            </Text>

            <Text style={styles.statText}>
                {description}
            </Text>
        </View>
    );
};

export default UsageSummaryCard;
