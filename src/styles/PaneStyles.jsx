import { StyleSheet } from 'react-native';

import { maxChatWidth, radius, spacing } from './Layout';

// Styles for pages with a list on the left and one item on the right:
// Document Chat and Notes. Phones show one of the two at a time.
const createStyles = (colors) => StyleSheet.create({

    panes: {
        flex: 1,
        minHeight: 0,
        flexDirection: 'row',
    },

    // ---------- List ----------

    listPane: {
        width: 308,
        borderRightWidth: 1,
        borderRightColor: colors.border,
    },

    listPaneTablet: {
        width: 252,
    },

    listPaneMobile: {
        flex: 1,
        width: '100%',
        borderRightWidth: 0,
    },

    listTop: {
        gap: spacing.md,
        padding: spacing.lg,
        paddingBottom: spacing.md,
    },

    listScroll: {
        flex: 1,
    },

    listContent: {
        paddingHorizontal: spacing.md,
        gap: 4,
    },

    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        minHeight: 62,
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderRadius: radius.md,
    },

    listItemHover: {
        backgroundColor: colors.surfaceHover,
    },

    listItemActive: {
        backgroundColor: colors.accentSoftSolid,
    },

    listItemText: {
        flex: 1,
        minWidth: 0,
        gap: 2,
    },

    listItemTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    listItemTitle: {
        color: colors.text,
        fontSize: 15,
        lineHeight: 21,
        fontWeight: '600',
        flexShrink: 1,
    },

    listItemPreview: {
        color: colors.textSecondary,
        fontSize: 13.5,
        lineHeight: 19,
    },

    listItemMeta: {
        color: colors.textMuted,
        fontSize: 12.5,
        lineHeight: 17,
    },

    listIcon: {
        width: 38,
        height: 38,
        borderRadius: 11,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.accentSoftSolid,
        flexShrink: 0,
    },

    listIconActive: {
        backgroundColor: colors.surface,
    },

    // ---------- Upload box ----------

    upload: {
        alignItems: 'center',
        gap: 4,
        paddingVertical: 18,
        paddingHorizontal: spacing.md,
        borderRadius: radius.lg,
        borderWidth: 1.5,
        borderStyle: 'dashed',
        borderColor: colors.borderStrong,
        backgroundColor: colors.surface,
    },

    uploadHover: {
        borderColor: colors.accent,
        backgroundColor: colors.surfaceHover,
    },

    uploadTitle: {
        color: colors.text,
        fontSize: 15,
        fontWeight: '600',
        marginTop: 4,
    },

    uploadText: {
        color: colors.textMuted,
        fontSize: 13,
        lineHeight: 18,
        textAlign: 'center',
    },

    // ---------- Open item ----------

    detailPane: {
        flex: 1,
        minWidth: 0,
        minHeight: 0,
    },

    detailHeader: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 12,
        paddingHorizontal: spacing.xl,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },

    detailHeaderMobile: {
        paddingHorizontal: spacing.lg,
        paddingVertical: 10,
    },

    detailHeaderText: {
        flex: 1,
        minWidth: 90,
    },

    detailTitle: {
        color: colors.text,
        fontSize: 16,
        lineHeight: 22,
        fontWeight: '700',
    },

    detailMeta: {
        color: colors.textMuted,
        fontSize: 13,
        lineHeight: 18,
    },

    switcher: {
        width: 214,
    },

    switcherMobile: {
        width: '100%',
    },

    detailScroll: {
        flex: 1,
    },

    detailContent: {
        width: '100%',
        maxWidth: maxChatWidth,
        alignSelf: 'center',
        padding: spacing.xl,
        gap: spacing.xl,
    },

    detailContentMobile: {
        padding: spacing.lg,
        gap: spacing.lg,
    },

    detailBottom: {
        width: '100%',
        maxWidth: maxChatWidth,
        alignSelf: 'center',
        paddingHorizontal: spacing.xl,
        paddingBottom: spacing.md,
    },

    detailBottomMobile: {
        paddingHorizontal: spacing.md,
        paddingBottom: 8,
    },

    // ---------- Document page ----------

    paper: {
        gap: spacing.xl,
        padding: spacing.xl,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    paperSection: {
        gap: 6,
    },

    paperTitle: {
        color: colors.text,
        fontSize: 16.5,
        lineHeight: 23,
        fontWeight: '700',
    },

    paperText: {
        color: colors.textSecondary,
        fontSize: 15,
        lineHeight: 24,
    },

    questionIntro: {
        gap: spacing.md,
    },

    // ---------- Note editor ----------

    noteBody: {
        flex: 1,
        minHeight: 0,
        width: '100%',
        maxWidth: maxChatWidth,
        alignSelf: 'center',
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.xl,
        gap: spacing.md,
    },

    noteBodyMobile: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.lg,
    },

    noteTitle: {
        color: colors.text,
        fontSize: 25,
        lineHeight: 33,
        fontWeight: '700',
        letterSpacing: -0.4,
        paddingVertical: 4,
        paddingHorizontal: 0,
        outlineStyle: 'solid',
        outlineWidth: 0,
    },

    noteInput: {
        flex: 1,
        color: colors.text,
        fontSize: 16,
        lineHeight: 26,
        paddingVertical: 4,
        paddingHorizontal: 0,
        outlineStyle: 'solid',
        outlineWidth: 0,
        textAlignVertical: 'top',
    },

    noteScroll: {
        flex: 1,
    },

    noteFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing.md,
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
});

export default createStyles;
