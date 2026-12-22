import { StyleSheet } from 'react-native';

import { radius, spacing } from './Layout';

const createStyles = (colors) => StyleSheet.create({
    toastArea: {
        position: 'absolute',
        left: 0,
        right: 0,
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
        pointerEvents: 'none',
        zIndex: 200,
    },

    toast: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        maxWidth: 480,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.borderStrong,
        backgroundColor: colors.surface,
        boxShadow: colors.shadow,
    },

    toastText: {
        color: colors.text,
        fontSize: 14.5,
        lineHeight: 20,
        fontWeight: '500',
        flexShrink: 1,
    },
});

export default createStyles;
