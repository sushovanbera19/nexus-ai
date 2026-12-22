import { StyleSheet } from 'react-native';

import { maxHomeWidth, radius, spacing } from './Layout';

// Styles for a new chat: greeting, starters, last chats and projects
const createStyles = (colors) => StyleSheet.create({

    // ---------- Greeting ----------

    welcome: {
        width: '100%',
        maxWidth: maxHomeWidth,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 18,
        paddingHorizontal: spacing.xxl,
        paddingTop: 20,
        paddingBottom: spacing.xl,
    },

    welcomeMobile: {
        paddingHorizontal: 0,
        paddingTop: 0,
        paddingBottom: 0,
        gap: 14,
    },

    welcomeText: {
        flex: 1,
        minWidth: 0,
    },

    title: {
        color: colors.text,
        fontSize: 30,
        lineHeight: 38,
        fontWeight: '600',
        letterSpacing: -0.5,
    },

    titleMobile: {
        fontSize: 25,
        lineHeight: 32,
        letterSpacing: -0.3,
    },

    subtitle: {
        color: colors.textSecondary,
        fontSize: 16,
        lineHeight: 24,
        marginTop: 2,
    },

    subtitleMobile: {
        fontSize: 15.5,
        lineHeight: 23,
    },

    // ---------- Under the message box ----------

    scroll: {
        flex: 1,
    },

    scrollContent: {
        width: '100%',
        maxWidth: maxHomeWidth,
        alignSelf: 'center',
        paddingHorizontal: spacing.xxl,
        paddingTop: spacing.lg,
        paddingBottom: spacing.xxl,
    },

    scrollContentMobile: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.md,
        paddingBottom: spacing.xl,
        gap: spacing.xl,
    },

    content: {
        gap: 28,
    },

    starters: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },

    starter: {
        flexGrow: 1,
        flexBasis: '22%',
        minHeight: 62,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: radius.lg,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },

    starterTwoInRow: {
        flexBasis: '46%',
    },

    starterMobile: {
        minHeight: 64,
        gap: 10,
        paddingHorizontal: 12,
    },

    starterHover: {
        borderColor: colors.borderStrong,
        backgroundColor: colors.surfaceHover,
    },

    starterText: {
        flex: 1,
        color: colors.text,
        fontSize: 14.5,
        lineHeight: 20,
        fontWeight: '500',
    },

    // ---------- Last chats and projects ----------

    columns: {
        flexDirection: 'row',
        gap: 36,
    },

    columnsMobile: {
        flexDirection: 'column',
        gap: spacing.xl,
    },

    column: {
        flex: 1,
        minWidth: 0,
    },

    columnMobile: {
        flex: undefined,
    },

    // Titles of chats are longer than names of projects
    chatColumn: {
        flexGrow: 1.7,
    },

    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: spacing.md,
        paddingBottom: 6,
    },

    sectionTitle: {
        color: colors.text,
        fontSize: 15.5,
        lineHeight: 22,
        fontWeight: '600',
        flexShrink: 1,
    },

    sectionLink: {
        color: colors.accent,
        fontSize: 14,
        fontWeight: '600',
    },

    sectionLinkHover: {
        textDecorationLine: 'underline',
    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 13,
        minHeight: 56,
        paddingHorizontal: 10,
        marginHorizontal: -10,
        borderRadius: radius.md,
    },

    rowHover: {
        backgroundColor: colors.surfaceHover,
    },

    rowText: {
        flex: 1,
        minWidth: 0,
        gap: 1,
    },

    rowTitle: {
        color: colors.text,
        fontSize: 15,
        lineHeight: 21,
        fontWeight: '500',
    },

    rowDetail: {
        color: colors.textMuted,
        fontSize: 13.5,
        lineHeight: 19,
    },

    rowTime: {
        color: colors.textMuted,
        fontSize: 13,
        flexShrink: 0,
    },
});

export default createStyles;
