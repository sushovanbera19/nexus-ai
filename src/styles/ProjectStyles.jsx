import { StyleSheet } from 'react-native';

import { radius, spacing } from './Layout';

// Styles for the Projects page, one project and the project lists
const createStyles = (colors) => StyleSheet.create({
    tile: {
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surfaceHover,
    },

    // ---------- Cards on the Projects page ----------

    card: {
        flex: 1,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        overflow: 'hidden',
    },

    cardHover: {
        borderColor: colors.borderStrong,
    },

    cardOpen: {
        flex: 1,
        gap: 12,
        padding: 18,
        paddingBottom: 10,
    },

    cardName: {
        color: colors.text,
        fontSize: 16.5,
        lineHeight: 23,
        fontWeight: '600',
    },

    cardText: {
        color: colors.textSecondary,
        fontSize: 14.5,
        lineHeight: 21,
    },

    cardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 18,
        paddingRight: 10,
        paddingBottom: 10,
    },

    count: {
        color: colors.textMuted,
        fontSize: 13.5,
    },

    // ---------- One project ----------

    about: {
        flexDirection: 'row',
        gap: spacing.lg,
        padding: spacing.xl,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    aboutMobile: {
        flexDirection: 'column',
        padding: spacing.lg,
    },

    aboutText: {
        flex: 1,
        minWidth: 0,
        gap: 6,
    },

    aboutTextMobile: {
        flex: undefined,
    },

    aboutLabel: {
        color: colors.textMuted,
        fontSize: 13.5,
        fontWeight: '600',
    },

    aboutBody: {
        color: colors.text,
        fontSize: 15.5,
        lineHeight: 24,
    },

    aboutButtons: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 8,
    },

    // ---------- Colour choice in the editor ----------

    colorChoices: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },

    colorChoice: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 2,
        borderColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
    },

    colorChoiceSelected: {
        borderColor: colors.text,
    },

    colorDot: {
        width: 32,
        height: 32,
        borderRadius: 16,
    },
});

export default createStyles;
