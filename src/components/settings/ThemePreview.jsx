import React from 'react';
import { View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/AppearanceStyles';
import { darkColors, lightColors, sidebarColors } from '../../styles/ThemeColors';

// A tiny drawing of the app in the given colours
const MiniApp = ({ colors }) => {
    const styles = useThemedStyles(createStyles);
    const line = (width, color) => (
        <View style={[styles.previewLine, { width, backgroundColor: color }]} />
    );

    return (
        <View style={[styles.half, { backgroundColor: colors.background }]}>
            <View
                style={[
                    styles.previewSidebar,
                    { backgroundColor: colors.sidebar, borderRightColor: colors.border },
                ]}
            >
                {line('90%', sidebarColors.primary)}
                {line('70%', sidebarColors.borderStrong)}
                {line('80%', sidebarColors.borderStrong)}
                {line('60%', sidebarColors.borderStrong)}
            </View>

            <View style={styles.previewMain}>
                <View style={[styles.previewBubble, { backgroundColor: colors.userBubble }]} />

                <View style={styles.previewReply}>
                    {line('88%', colors.textMuted)}
                    {line('64%', colors.textMuted)}
                </View>

                <View
                    style={[
                        styles.previewInput,
                        { backgroundColor: colors.surfaceInput, borderColor: colors.borderStrong },
                    ]}
                >
                    <View style={[styles.previewSend, { backgroundColor: colors.primary }]} />
                </View>
            </View>
        </View>
    );
};

// themeId: light, dark or system (half light, half dark)
const ThemePreview = ({ themeId }) => {
    const styles = useThemedStyles(createStyles);

    return (
        <View style={styles.preview} aria-hidden={true}>
            {themeId !== 'dark' && <MiniApp colors={lightColors} />}
            {themeId !== 'light' && <MiniApp colors={darkColors} />}
        </View>
    );
};

export default ThemePreview;
