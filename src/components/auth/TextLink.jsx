import React from 'react';
import { Pressable, Text } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/AuthStyles';

// A link inside the login pages
const TextLink = ({ title, onPress }) => {
    const styles = useThemedStyles(createStyles);

    return (
        <Pressable
            onPress={onPress}
            role="link"
            style={({ pressed }) => [styles.link, pressed && { opacity: 0.6 }]}
        >
            <Text style={styles.linkText}>
                {title}
            </Text>
        </Pressable>
    );
};

export default TextLink;
