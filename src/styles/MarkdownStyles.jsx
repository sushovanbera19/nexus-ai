import { StyleSheet } from 'react-native';

import { monoFont, radius, spacing } from './Layout';

// Styles for formatted text: headings, lists, tables and code
const createStyles = (colors) => StyleSheet.create({

    blocks: {
        gap: 14,
        minWidth: 0,
    },

    // Less space inside list items and quotes
    blocksNested: {
        flex: 1,
        gap: 8,
        minWidth: 0,
    },

    text: {
        color: colors.text,
        fontSize: 15.5,
        lineHeight: 25,
    },

    bold: {
        fontWeight: '700',
    },

    italic: {
        fontStyle: 'italic',
    },

    strike: {
        textDecorationLine: 'line-through',
        color: colors.textMuted,
    },

    link: {
        color: colors.accent,
        textDecorationLine: 'underline',
    },

    inlineCode: {
        fontFamily: monoFont,
        fontSize: 14,
        color: colors.text,
        backgroundColor: colors.codeHeader,
        borderRadius: 5,
        paddingHorizontal: 5,
        paddingVertical: 1,
    },

    // ---------- Headings ----------

    heading: {
        color: colors.text,
        fontWeight: '700',
        letterSpacing: -0.2,
        marginTop: 4,
    },

    heading1: {
        fontSize: 22,
        lineHeight: 29,
    },

    heading2: {
        fontSize: 19,
        lineHeight: 26,
    },

    heading3: {
        fontSize: 17,
        lineHeight: 24,
    },

    heading4: {
        fontSize: 15.5,
        lineHeight: 23,
    },

    // ---------- Lists ----------

    list: {
        gap: 7,
    },

    listItem: {
        flexDirection: 'row',
        gap: 10,
    },

    listMarker: {
        color: colors.textMuted,
        fontSize: 15.5,
        lineHeight: 25,
        minWidth: 16,
        textAlign: 'right',
        fontVariant: ['tabular-nums'],
    },

    listCheck: {
        height: 25,
        justifyContent: 'center',
    },

    // ---------- Quote and line ----------

    quote: {
        flexDirection: 'row',
        paddingLeft: 14,
        paddingVertical: 2,
        borderLeftWidth: 3,
        borderLeftColor: colors.accentBorder,
    },

    divider: {
        height: 1,
        marginVertical: 4,
        backgroundColor: colors.border,
    },

    // ---------- Tables ----------

    tableBox: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.md,
        backgroundColor: colors.surface,
        overflow: 'hidden',
    },

    tableContent: {
        minWidth: '100%',
    },

    table: {
        flexGrow: 1,
    },

    tableRow: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },

    tableHeaderRow: {
        borderTopWidth: 0,
        backgroundColor: colors.surfaceHover,
    },

    tableCell: {
        color: colors.text,
        fontSize: 14.5,
        lineHeight: 21,
        paddingVertical: 10,
        paddingHorizontal: 14,
    },

    tableHeaderCell: {
        fontWeight: '700',
    },

    // ---------- Code blocks ----------

    codeBox: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.md,
        backgroundColor: colors.codeBackground,
        overflow: 'hidden',
    },

    codeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 40,
        paddingLeft: 14,
        paddingRight: 6,
        backgroundColor: colors.codeHeader,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },

    codeLanguage: {
        color: colors.textSecondary,
        fontSize: 13,
        fontWeight: '600',
    },

    codeCopy: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        minHeight: 32,
        paddingHorizontal: 9,
        borderRadius: radius.sm,
    },

    codeCopyHover: {
        backgroundColor: colors.surfaceHover,
    },

    codeCopyText: {
        color: colors.textSecondary,
        fontSize: 13,
        fontWeight: '500',
    },

    codeContent: {
        padding: 14,
        paddingBottom: spacing.lg,
    },

    codeText: {
        fontFamily: monoFont,
        fontSize: 13.5,
        lineHeight: 21,
        color: colors.codeText,
    },

    codeKeyword: {
        color: colors.codeKeyword,
    },

    codeString: {
        color: colors.codeString,
    },

    codeNumber: {
        color: colors.codeNumber,
    },

    codeComment: {
        color: colors.codeComment,
        fontStyle: 'italic',
    },
});

export default createStyles;
