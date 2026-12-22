import { StyleSheet } from 'react-native';

import { headerHeight, spacing } from './Layout';

// Styles for the header and the frame that every page shares
const createStyles = (colors) => StyleSheet.create({

    page: {
        flex: 1,
        minHeight: 0,
        backgroundColor: colors.background,
    },

    // ---------- Header ----------

    header: {
        backgroundColor: colors.background,
    },

    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        width: '100%',
        alignSelf: 'center',
        minHeight: headerHeight.desktop,
        paddingHorizontal: spacing.xxl,
    },

    headerRowMobile: {
        minHeight: headerHeight.mobile,
        paddingHorizontal: 10,
        gap: 6,
    },

    headerText: {
        flex: 1,
        minWidth: 0,
    },

    headerTitle: {
        color: colors.text,
        fontSize: 21,
        lineHeight: 27,
        fontWeight: '600',
        letterSpacing: -0.2,
    },

    headerTitleMobile: {
        fontSize: 17.5,
        lineHeight: 23,
    },

    headerSubtitle: {
        color: colors.textSecondary,
        fontSize: 14,
        lineHeight: 19,
        marginTop: 1,
    },

    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        flexShrink: 0,
    },

    headerActionsMobile: {
        gap: 4,
    },

    // ---------- Content ----------

    scroll: {
        flex: 1,
    },

    content: {
        width: '100%',
        alignSelf: 'center',
        paddingHorizontal: spacing.xxl,
        paddingTop: spacing.xl,
        gap: spacing.xl,
    },

    contentMobile: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.lg,
        gap: spacing.lg,
    },

    fullHeight: {
        flex: 1,
        minHeight: 0,
    },

    // On phones the short explanation moves from the header into the page
    intro: {
        gap: 10,
    },

    introText: {
        color: colors.textSecondary,
        fontSize: 15,
        lineHeight: 22,
    },
});

export default createStyles;
