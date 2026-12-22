import React, { useEffect, useState } from 'react';
import { Animated, Platform, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BlurView } from 'expo-blur';

import { useLayout } from '../../context/LayoutContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import useCloseOnBack from '../../hooks/useCloseOnBack';
import { fill } from '../../styles/Layout';
import createStyles from '../../styles/SidebarStyles';
import ChatSidebar from '../chat/ChatSidebar';

// The menu that slides in from the left on phones and tablets
const MobileDrawer = () => {
    const { isDark } = useTheme();
    const styles = useThemedStyles(createStyles);
    const insets = useSafeAreaInsets();
    const { closeDrawer } = useLayout();
    const [progress] = useState(() => new Animated.Value(0));

    useCloseOnBack(closeDrawer);

    useEffect(() => {
        Animated.timing(progress, {
            toValue: 1,
            duration: 200,
            useNativeDriver: Platform.OS !== 'web',
        }).start();
    }, [progress]);

    return (
        <View style={styles.drawerLayer} role="dialog" aria-modal={true} aria-label="Menu">
            <Animated.View style={[fill, { opacity: progress }]}>
                <BlurView intensity={30} tint={isDark ? 'dark' : 'light'} style={fill} />

                {/* Tap outside to close */}
                <Pressable
                    style={styles.drawerBackdrop}
                    onPress={closeDrawer}
                    tabIndex={-1}
                    aria-label="Close menu"
                />
            </Animated.View>

            <Animated.View
                style={[
                    styles.drawer,
                    { paddingTop: insets.top, paddingBottom: insets.bottom },
                    {
                        transform: [{
                            translateX: progress.interpolate({
                                inputRange: [0, 1],
                                outputRange: [-330, 0],
                            }),
                        }],
                    },
                ]}
            >
                <ChatSidebar isDrawer={true} />
            </Animated.View>
        </View>
    );
};

export default MobileDrawer;
