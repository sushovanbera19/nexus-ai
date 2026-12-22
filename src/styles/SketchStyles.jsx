import { StyleSheet } from 'react-native';

import { radius, spacing } from './Layout';

const createStyles = (colors) => StyleSheet.create({

    // The paper is white in both themes, like the picture that is attached
    paper: {
        height: 320,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.borderStrong,
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
        cursor: 'crosshair',
        touchAction: 'none',
        userSelect: 'none',
    },

    tools: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },

    pen: {
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 2,
        borderColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
    },

    penSelected: {
        borderColor: colors.accent,
    },

    penColor: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.textMuted,
    },

    space: {
        flex: 1,
    },
});

export default createStyles;
