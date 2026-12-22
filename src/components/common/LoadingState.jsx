import React, { useEffect, useState } from 'react';
import { Animated, Platform, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';
import CardGrid from './CardGrid';

// Grey shapes that softly blink while a page is loading.
// type: "list" for rows, "cards" for a grid
const LoadingState = ({ type = 'list', count = 6 }) => {
    const styles = useThemedStyles(createStyles);
    const [opacity] = useState(() => new Animated.Value(0.45));

    useEffect(() => {
        const useNativeDriver = Platform.OS !== 'web';
        const blink = Animated.loop(
            Animated.sequence([
                Animated.timing(opacity, { toValue: 1, duration: 650, useNativeDriver }),
                Animated.timing(opacity, { toValue: 0.45, duration: 650, useNativeDriver }),
            ])
        );

        blink.start();

        return () => blink.stop();
    }, [opacity]);

    const shapes = Array.from({ length: count }, (_, index) => index);

    return (
        <Animated.View
            style={{ opacity }}
            role="progressbar"
            aria-busy={true}
            aria-label="Loading"
        >
            {type === 'cards' ? (
                <CardGrid>
                    {shapes.map((index) => (
                        <View key={index} style={styles.skeletonCard}>
                            <View style={styles.skeletonIcon} />
                            <View style={[styles.skeletonLine, { width: '55%' }]} />
                            <View style={[styles.skeletonLine, { width: '92%' }]} />
                            <View style={[styles.skeletonLine, { width: '74%' }]} />
                        </View>
                    ))}
                </CardGrid>
            ) : (
                <View style={styles.skeletonList}>
                    {shapes.map((index) => (
                        <View key={index} style={styles.skeletonRow}>
                            <View style={styles.skeletonIcon} />
                            <View style={styles.skeletonRowText}>
                                <View style={[styles.skeletonLine, { width: '42%' }]} />
                                <View style={[styles.skeletonLine, { width: '78%' }]} />
                            </View>
                        </View>
                    ))}
                </View>
            )}
        </Animated.View>
    );
};

export default LoadingState;
