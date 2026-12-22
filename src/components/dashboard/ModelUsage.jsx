import React from 'react';
import { Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/DashboardStyles';
import createPageStyles from '../../styles/WorkspaceStyles';
import { countLabel } from '../../utils/format';

// How many replies each model wrote
const ModelUsage = ({ usage, total, getModelName }) => {
    const styles = useThemedStyles(createStyles);
    const pageStyles = useThemedStyles(createPageStyles);

    return (
        <View style={pageStyles.card}>
            <View style={{ gap: 2 }}>
                <Text style={pageStyles.sectionTitle} role="heading" aria-level={2}>
                    Replies by model
                </Text>
                <Text style={pageStyles.cardSubtitle}>
                    {`${countLabel(total, 'reply', 'replies')} in this period`}
                </Text>
            </View>

            {usage.map((model) => (
                <View key={model.id} style={styles.modelRow}>
                    <Text style={styles.tableText}>
                        {getModelName(model.id)}
                    </Text>

                    <View style={styles.modelBarRow}>
                        <View style={styles.modelBarSpace}>
                            <View
                                style={[
                                    styles.modelBar,
                                    { width: `${(model.count / usage[0].count) * 100}%` },
                                ]}
                            />
                        </View>
                        <Text style={styles.modelValue}>
                            {model.count}
                        </Text>
                    </View>
                </View>
            ))}
        </View>
    );
};

export default ModelUsage;
