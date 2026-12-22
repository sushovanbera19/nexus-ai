import React from 'react';
import { Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';
import { initials } from '../../utils/format';

// Round profile picture made from the first letters of a name
const Avatar = ({ name, color, size = 40 }) => {
    const styles = useThemedStyles(createStyles);

    return (
        <View
            aria-hidden={true}
            style={[
                styles.avatar,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    backgroundColor: color,
                },
            ]}
        >
            <Text style={[styles.avatarText, { fontSize: Math.round(size * 0.38) }]}>
                {initials(name)}
            </Text>
        </View>
    );
};

export default Avatar;
