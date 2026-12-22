import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';

// Only the on/off switch
export const Toggle = ({ value, onChange, label, disabled = false }) => {
    const styles = useThemedStyles(createStyles);

    return (
        <Pressable
            onPress={() => onChange(!value)}
            disabled={disabled}
            hitSlop={8}
            role="switch"
            aria-checked={value}
            aria-label={label}
            aria-disabled={disabled}
            style={[
                styles.toggleTrack,
                value && styles.toggleTrackOn,
                disabled && styles.disabled,
            ]}
        >
            <View style={[styles.toggleKnob, value && styles.toggleKnobOn]} />
        </Pressable>
    );
};

// A setting with a title, a short explanation and the switch
const ToggleRow = ({ title, description, value, onChange }) => {
    const styles = useThemedStyles(createStyles);

    return (
        <View style={styles.toggleRow}>
            <View style={styles.toggleText}>
                <Text style={styles.rowTitle}>
                    {title}
                </Text>

                {description && (
                    <Text style={styles.rowDescription}>
                        {description}
                    </Text>
                )}
            </View>

            <Toggle value={value} onChange={onChange} label={title} />
        </View>
    );
};

export default ToggleRow;
