import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';
import Icon from './Icon';

// Two to four choices joined in one bar. options: [{ id, title, icon }]
const SegmentedControl = ({ options, value, onChange, label }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <View style={styles.segments} role="radiogroup" aria-label={label}>
            {options.map((option) => {
                const isSelected = option.id === value;

                return (
                    <Pressable
                        key={option.id}
                        onPress={() => onChange(option.id)}
                        role="radio"
                        aria-checked={isSelected}
                        aria-label={option.title}
                        style={({ hovered, pressed }) => [
                            styles.segment,
                            hovered && !isSelected && styles.segmentHover,
                            isSelected && styles.segmentSelected,
                            pressed && styles.pressed,
                        ]}
                    >
                        {option.icon && (
                            <Icon
                                name={option.icon}
                                size={16}
                                color={isSelected ? colors.accent : colors.textMuted}
                            />
                        )}

                        <Text
                            style={[styles.segmentText, isSelected && styles.segmentTextSelected]}
                            numberOfLines={1}
                        >
                            {option.title}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
};

export default SegmentedControl;
