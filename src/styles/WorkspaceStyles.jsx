import { StyleSheet } from 'react-native';

import { radius, spacing } from './Layout';

// Styles that the workspace pages share: cards, rows, grids and forms
const createStyles = (colors) => StyleSheet.create({

    // ---------- Search and filters above a list ----------

    toolbar: {
        gap: spacing.md,
    },

    // ---------- Sections ----------

    section: {
        gap: spacing.md,
    },

    sectionTitle: {
        color: colors.text,
        fontSize: 17,
        lineHeight: 23,
        fontWeight: '600',
    },

    sectionText: {
        color: colors.textSecondary,
        fontSize: 14.5,
        lineHeight: 21,
    },

    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing.md,
    },

    // ---------- Cards ----------

    card: {
        flex: 1,
        gap: spacing.md,
        padding: 18,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    cardHover: {
        borderColor: colors.borderStrong,
    },

    cardSelected: {
        borderColor: colors.accent,
        backgroundColor: colors.accentSoftSolid,
    },

    cardOff: {
        opacity: 0.62,
    },

    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },

    cardHeaderText: {
        flex: 1,
        minWidth: 0,
        gap: 2,
    },

    cardIcon: {
        width: 44,
        height: 44,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.accentSoftSolid,
        flexShrink: 0,
    },

    cardIconOnSelected: {
        backgroundColor: colors.surface,
    },

    cardTitle: {
        color: colors.text,
        fontSize: 16,
        lineHeight: 22,
        fontWeight: '600',
    },

    cardSubtitle: {
        color: colors.textMuted,
        fontSize: 13.5,
        lineHeight: 18,
    },

    cardText: {
        color: colors.textSecondary,
        fontSize: 14.5,
        lineHeight: 21,
    },

    cardGrow: {
        flexGrow: 1,
    },

    cardFooter: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 4,
        marginTop: 2,
    },

    footerSpace: {
        flex: 1,
    },

    badgeRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 6,
    },

    // ---------- Lists with rows ----------

    listCard: {
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        overflow: 'hidden',
    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        minHeight: 64,
        paddingVertical: 12,
        paddingHorizontal: spacing.lg,
    },

    rowHover: {
        backgroundColor: colors.surfaceHover,
    },

    rowDivider: {
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },

    rowIcon: {
        width: 38,
        height: 38,
        borderRadius: 11,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.accentSoftSolid,
        flexShrink: 0,
    },

    rowIconDanger: {
        backgroundColor: colors.dangerSoft,
    },

    rowText: {
        flex: 1,
        minWidth: 0,
        gap: 2,
    },

    rowTitle: {
        color: colors.text,
        fontSize: 15,
        lineHeight: 21,
        fontWeight: '600',
    },

    rowTitleDanger: {
        color: colors.danger,
    },

    rowDescription: {
        color: colors.textSecondary,
        fontSize: 13.5,
        lineHeight: 19,
    },

    rowValue: {
        color: colors.textMuted,
        fontSize: 14,
        flexShrink: 1,
        maxWidth: '40%',
    },

    // ---------- Progress bar ----------

    progressTrack: {
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.surfaceHover,
        overflow: 'hidden',
    },

    progressFill: {
        height: '100%',
        borderRadius: 4,
        backgroundColor: colors.primary,
    },

    // ---------- Forms ----------

    form: {
        gap: spacing.lg,
    },

    formLabel: {
        color: colors.text,
        fontSize: 14,
        fontWeight: '600',
    },

    formGroup: {
        gap: spacing.sm,
    },

    formActions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-end',
        gap: 10,
    },

    // Icon choices in the agent window
    iconChoices: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },

    iconChoice: {
        width: 46,
        height: 46,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
    },

    iconChoiceSelected: {
        borderColor: colors.accent,
        backgroundColor: colors.accentSoftSolid,
    },

    // ---------- Notes that explain something ----------

    notice: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        padding: 14,
        borderRadius: radius.md,
        backgroundColor: colors.warningSoft,
    },

    noticeText: {
        flex: 1,
        color: colors.text,
        fontSize: 14,
        lineHeight: 20,
    },

    // ---------- Two columns on laptops, one on phones ----------

    columns: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing.xl,
    },

    columnsStacked: {
        flexDirection: 'column',
        alignItems: 'stretch',
    },

    column: {
        flex: 1,
        minWidth: 0,
        gap: spacing.xl,
    },

    columnStacked: {
        width: '100%',
        gap: spacing.xl,
    },
});

export default createStyles;
