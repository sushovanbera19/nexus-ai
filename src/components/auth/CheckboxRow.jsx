import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/AuthStyles';
import Icon from '../common/Icon';

const CheckboxRow = ({ title, value, onChange }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <Pressable
            onPress={() => onChange(!value)}
            role="checkbox"
            aria-checked={value}
            aria-label={title}
            style={styles.checkboxRow}
        >
            <View style={[styles.checkbox, value && styles.checkboxChecked]}>
                {value && <Icon name="check" size={14} color={colors.onPrimary} />}
            </View>

            <Text style={styles.checkboxText}>
                {title}
            </Text>
        </Pressable>
    );
};

export default CheckboxRow;
