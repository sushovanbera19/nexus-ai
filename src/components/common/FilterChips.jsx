import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';
import Icon from './Icon';

// A row of small buttons where one is chosen.
// options: ['All', 'Work'] or [{ id, title, icon }]
const FilterChips = ({ options, value, onChange, label }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <View style={styles.chips} role="radiogroup" aria-label={label}>
            {options.map((option) => {
                const item = typeof option === 'string'
                    ? { id: option, title: option }
                    : option;
                const isSelected = item.id === value;

                return (
                    <Pressable
                        key={item.id}
                        onPress={() => onChange(item.id)}
                        role="radio"
                        aria-checked={isSelected}
                        aria-label={item.title}
                        style={({ hovered, pressed }) => [
                            styles.chip,
                            hovered && styles.chipHover,
                            isSelected && styles.chipSelected,
                            pressed && styles.pressed,
                        ]}
                    >
                        {item.icon && (
                            <Icon
                                name={item.icon}
                                size={15}
                                color={isSelected ? colors.accent : colors.textMuted}
                            />
                        )}

                        <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                            {item.title}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
};

export default FilterChips;
