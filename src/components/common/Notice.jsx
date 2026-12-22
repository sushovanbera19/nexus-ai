import React from 'react';
import { Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/WorkspaceStyles';
import Icon from './Icon';

// A coloured box that explains what is only a sample
const Notice = ({ text, icon = 'flask-conical' }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <View style={styles.notice}>
            <Icon name={icon} size={19} color={colors.warning} />
            <Text style={styles.noticeText}>
                {text}
            </Text>
        </View>
    );
};

export default Notice;
