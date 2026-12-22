import { StyleSheet } from 'react-native';

import { spacing } from './Layout';

// Styles for Chat History and the chat search window
const createStyles = (colors) => StyleSheet.create({

    group: {
        gap: 10,
    },

    groupTitle: {
        color: colors.textMuted,
        fontSize: 13.5,
        fontWeight: '600',
        paddingLeft: 2,
    },

    chatCard: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 8,
    },

    chatCardOpen: {
        flex: 1,
        minWidth: 0,
        gap: 4,
        paddingVertical: 14,
        paddingLeft: spacing.lg,
        paddingRight: 8,
    },

    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
    },

    chatTitle: {
        color: colors.text,
        fontSize: 15.5,
        lineHeight: 21,
        fontWeight: '600',
        flexShrink: 1,
    },

    chatPreview: {
        color: colors.textSecondary,
        fontSize: 14,
        lineHeight: 20,
    },

    chatMeta: {
        color: colors.textMuted,
        fontSize: 12.5,
        lineHeight: 17,
    },

    match: {
        color: colors.accent,
        fontWeight: '700',
        backgroundColor: colors.accentSoftSolid,
    },
});

export default createStyles;
