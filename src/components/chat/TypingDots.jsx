import React, { useEffect, useState } from 'react';
import { Animated, Platform, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/ChatHomeStyles';

// Three dots that blink one after the other
const TypingDots = () => {
    const styles = useThemedStyles(createStyles);
    const [dots] = useState(() => [0, 1, 2].map(() => new Animated.Value(0.25)));

    useEffect(() => {
        const useNativeDriver = Platform.OS !== 'web';
        const blink = Animated.loop(
            Animated.stagger(160, dots.map((dot) =>
                Animated.sequence([
                    Animated.timing(dot, { toValue: 1, duration: 320, useNativeDriver }),
                    Animated.timing(dot, { toValue: 0.25, duration: 320, useNativeDriver }),
                ])
            ))
        );

        blink.start();

        return () => blink.stop();
    }, [dots]);

    return (
        <View style={styles.typingDots} role="status" aria-label="Nexus AI is writing">
            {dots.map((dot, index) => (
                <Animated.View key={index} style={[styles.typingDot, { opacity: dot }]} />
            ))}
        </View>
    );
};

export default TypingDots;
