import React from 'react';
import { Text, View } from 'react-native';

import { limitNames } from '../../data/plans';
import { useThemedStyles } from '../../context/ThemeContext';
import createPlanStyles from '../../styles/PlanStyles';
import createStyles from '../../styles/WorkspaceStyles';
import { formatNumber } from '../../utils/plans';

// Bars that show how much of the plan is used
const PlanUsage = ({ plan, used }) => {
    const styles = useThemedStyles(createStyles);
    const planStyles = useThemedStyles(createPlanStyles);

    return (
        <View style={[styles.listCard, planStyles.usageCard]}>
            {limitNames.map((limit) => {
                const most = plan.limits[limit.id];
                const count = used[limit.id];
                const text = most === null
                    ? `${formatNumber(count)} · unlimited`
                    : `${formatNumber(count)} of ${formatNumber(most)}`;

                return (
                    <View key={limit.id} style={planStyles.usageRow}>
                        <View style={planStyles.usageText}>
                            <Text style={styles.formLabel}>
                                {limit.title}
                            </Text>
                            <Text style={styles.cardSubtitle}>
                                {text}
                            </Text>
                        </View>

                        {most !== null && (
                            <View style={styles.progressTrack}>
                                <View
                                    style={[
                                        styles.progressFill,
                                        { width: `${Math.min((count / most) * 100, 100)}%` },
                                    ]}
                                />
                            </View>
                        )}
                    </View>
                );
            })}
        </View>
    );
};

export default PlanUsage;
