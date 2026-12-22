import { StyleSheet } from 'react-native';

import { radius, spacing } from './Layout';

// Styles for the Usage Dashboard
const createStyles = (colors) => StyleSheet.create({

    period: {
        width: 260,
        maxWidth: '100%',
    },

    // ---------- Numbers at the top ----------

    statHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing.sm,
    },

    statTitle: {
        color: colors.textSecondary,
        fontSize: 14,
        lineHeight: 19,
        flexShrink: 1,
    },

    statValue: {
        color: colors.text,
        fontSize: 31,
        lineHeight: 38,
        fontWeight: '700',
        letterSpacing: -0.5,
    },

    statText: {
        color: colors.textMuted,
        fontSize: 13,
        lineHeight: 18,
    },

    // ---------- Messages per day ----------

    chartHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: spacing.md,
    },

    chart: {
        flexDirection: 'row',
        marginTop: 34,
    },

    axis: {
        width: 28,
        height: 180,
    },

    axisText: {
        position: 'absolute',
        right: 8,
        color: colors.textMuted,
        fontSize: 12,
        lineHeight: 16,
    },

    plot: {
        flex: 1,
        minWidth: 0,
    },

    columns: {
        height: 180,
        flexDirection: 'row',
    },

    gridLine: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: colors.border,
    },

    baseLine: {
        backgroundColor: colors.borderStrong,
    },

    column: {
        flex: 1,
        height: '100%',
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingHorizontal: 1,
        outlineStyle: 'solid',
        outlineWidth: 0,
    },

    columnActive: {
        backgroundColor: colors.surfaceHover,
    },

    bar: {
        width: '100%',
        maxWidth: 24,
        borderTopLeftRadius: 4,
        borderTopRightRadius: 4,
        backgroundColor: colors.primary,
    },

    dayLabels: {
        height: 24,
        marginTop: 6,
    },

    dayLabel: {
        position: 'absolute',
        width: 56,
        color: colors.textMuted,
        fontSize: 12,
        lineHeight: 16,
        textAlign: 'center',
    },

    tooltip: {
        position: 'absolute',
        top: -40,
        width: 142,
        paddingVertical: 7,
        paddingHorizontal: 10,
        borderRadius: radius.sm,
        backgroundColor: colors.text,
        alignItems: 'center',
    },

    tooltipText: {
        color: colors.background,
        fontSize: 13,
        lineHeight: 17,
    },

    tooltipValue: {
        fontWeight: '700',
    },

    // ---------- Table instead of the chart ----------

    table: {
        maxHeight: 250,
    },

    tableRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: spacing.md,
        paddingVertical: 9,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        marginRight: spacing.sm,
    },

    tableText: {
        color: colors.textSecondary,
        fontSize: 14,
    },

    tableValue: {
        color: colors.text,
        fontSize: 14,
        fontWeight: '600',
        fontVariant: ['tabular-nums'],
    },

    // ---------- Replies by model ----------

    modelRow: {
        gap: 7,
    },

    modelBarRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    modelBarSpace: {
        flex: 1,
        height: 12,
    },

    modelBar: {
        height: 12,
        minWidth: 4,
        borderTopRightRadius: 4,
        borderBottomRightRadius: 4,
        backgroundColor: colors.primary,
    },

    modelValue: {
        width: 34,
        color: colors.text,
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'right',
        fontVariant: ['tabular-nums'],
    },
});

export default createStyles;
