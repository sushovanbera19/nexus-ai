import { StyleSheet } from 'react-native';

import { fill, radius, spacing } from './Layout';

// Styles for the shared building blocks in src/components/common
const createStyles = (colors) => StyleSheet.create({

    // Used in many places
    pressed: {
        opacity: 0.75,
    },

    disabled: {
        opacity: 0.45,
    },

    dangerText: {
        color: colors.danger,
    },

    // ---------- Buttons ----------

    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.sm,
        minHeight: 44,
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: 'transparent',
    },

    buttonSmall: {
        minHeight: 36,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },

    buttonFullWidth: {
        alignSelf: 'stretch',
    },

    buttonText: {
        fontSize: 15,
        fontWeight: '600',
        flexShrink: 1,
    },

    buttonTextSmall: {
        fontSize: 13.5,
    },

    primaryButton: {
        backgroundColor: colors.primary,
    },

    primaryButtonHover: {
        backgroundColor: colors.primaryHover,
    },

    secondaryButton: {
        backgroundColor: colors.surface,
        borderColor: colors.borderStrong,
    },

    secondaryButtonHover: {
        backgroundColor: colors.surfaceHover,
    },

    ghostButton: {
        backgroundColor: 'transparent',
    },

    ghostButtonHover: {
        backgroundColor: colors.surfaceHover,
    },

    dangerButton: {
        backgroundColor: colors.dangerSolid,
    },

    dangerButtonHover: {
        opacity: 0.9,
    },

    dangerOutlineButton: {
        backgroundColor: 'transparent',
        borderColor: colors.borderStrong,
    },

    dangerOutlineButtonHover: {
        backgroundColor: colors.dangerSoft,
        borderColor: colors.danger,
    },

    iconButton: {
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        flexShrink: 0,
    },

    iconButtonHover: {
        backgroundColor: colors.surfaceHover,
    },

    iconButtonOutlined: {
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    iconButtonFilled: {
        backgroundColor: colors.primary,
    },

    // ---------- Text fields ----------

    field: {
        gap: 6,
        width: '100%',
    },

    fieldLabel: {
        color: colors.text,
        fontSize: 14,
        fontWeight: '600',
    },

    fieldBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 48,
        paddingHorizontal: 14,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.borderStrong,
        backgroundColor: colors.surfaceInput,
    },

    fieldBoxMultiline: {
        alignItems: 'flex-start',
    },

    fieldBoxFocused: {
        borderColor: colors.accent,
        boxShadow: `0px 0px 0px 3px ${colors.accentSoft}`,
    },

    fieldBoxError: {
        borderColor: colors.danger,
    },

    fieldInput: {
        flex: 1,
        minWidth: 0,
        color: colors.text,
        fontSize: 16,
        paddingVertical: 11,
        paddingHorizontal: 0,
        outlineStyle: 'solid',
        outlineWidth: 0,
    },

    fieldInputMultiline: {
        lineHeight: 23,
        textAlignVertical: 'top',
    },

    fieldHint: {
        color: colors.textMuted,
        fontSize: 13,
        lineHeight: 18,
    },

    fieldError: {
        color: colors.danger,
        fontSize: 13,
        lineHeight: 18,
    },

    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        height: 48,
        paddingLeft: 14,
        paddingRight: 8,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surfaceInput,
    },

    searchBarSmall: {
        height: 40,
        paddingLeft: 11,
        paddingRight: 5,
        gap: 8,
        borderRadius: 10,
    },

    searchInput: {
        flex: 1,
        minWidth: 0,
        height: '100%',
        color: colors.text,
        fontSize: 16,
        paddingVertical: 0,
        paddingHorizontal: 0,
        outlineStyle: 'solid',
        outlineWidth: 0,
    },

    searchInputSmall: {
        fontSize: 14,
    },

    // ---------- Pop-up cards ----------

    modalScreen: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.xl,
    },

    modalScreenMobile: {
        justifyContent: 'flex-end',
        padding: 0,
    },

    modalBackdrop: {
        ...fill,
        backgroundColor: colors.overlay,
    },

    modalCard: {
        width: '100%',
        flexShrink: 1,
        backgroundColor: colors.surface,
        borderRadius: radius.xl,
        borderWidth: 1,
        borderColor: colors.border,
        boxShadow: colors.shadow,
        overflow: 'hidden',
    },

    modalSheet: {
        maxWidth: '100%',
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        borderBottomWidth: 0,
    },

    modalHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: spacing.md,
        paddingTop: 20,
        paddingLeft: spacing.xl,
        paddingRight: spacing.lg,
        paddingBottom: spacing.sm,
    },

    modalTitleBox: {
        flex: 1,
        minWidth: 0,
        gap: 6,
        paddingTop: 4,
    },

    modalTitle: {
        color: colors.text,
        fontSize: 19,
        lineHeight: 25,
        fontWeight: '600',
    },

    modalSubtitle: {
        color: colors.textSecondary,
        fontSize: 14.5,
        lineHeight: 21,
    },

    modalTop: {
        gap: spacing.md,
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.sm,
        paddingBottom: spacing.sm,
    },

    modalBody: {
        flexGrow: 0,
        flexShrink: 1,
    },

    modalBodyTall: {
        flexGrow: 1,
    },

    modalBodyContent: {
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.sm,
        paddingBottom: spacing.sm,
        gap: spacing.lg,
    },

    modalBodyLast: {
        paddingBottom: 20,
    },

    modalFooter: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-end',
        gap: 10,
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.lg,
        paddingBottom: 20,
    },

    // ---------- Small menus ----------

    popoverBackdrop: {
        ...fill,
    },

    popover: {
        position: 'absolute',
        backgroundColor: colors.surface,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: colors.border,
        boxShadow: colors.shadow,
        overflow: 'hidden',
    },

    popoverContent: {
        padding: 6,
    },

    popoverTitle: {
        color: colors.textMuted,
        fontSize: 12.5,
        fontWeight: '600',
        paddingHorizontal: 10,
        paddingTop: 8,
        paddingBottom: 6,
    },

    popoverItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 11,
        minHeight: 42,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderRadius: 9,
    },

    popoverItemHover: {
        backgroundColor: colors.surfaceHover,
    },

    popoverItemSelected: {
        backgroundColor: colors.accentSoftSolid,
    },

    popoverItemText: {
        flex: 1,
        minWidth: 0,
    },

    popoverItemTitle: {
        color: colors.text,
        fontSize: 14.5,
        fontWeight: '500',
    },

    popoverItemSubtitle: {
        color: colors.textMuted,
        fontSize: 12.5,
        marginTop: 2,
    },

    popoverDivider: {
        height: 1,
        marginVertical: 6,
        marginHorizontal: 4,
        backgroundColor: colors.border,
    },

    // ---------- Nothing here yet ----------

    empty: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 44,
        paddingHorizontal: spacing.xl,
        gap: 6,
    },

    emptyIcon: {
        width: 60,
        height: 60,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.accentSoftSolid,
        marginBottom: 10,
    },

    emptyTitle: {
        color: colors.text,
        fontSize: 17,
        fontWeight: '600',
        textAlign: 'center',
    },

    emptyMessage: {
        color: colors.textSecondary,
        fontSize: 14.5,
        lineHeight: 21,
        textAlign: 'center',
        maxWidth: 380,
    },

    emptyAction: {
        marginTop: 14,
    },

    // ---------- Loading shapes ----------

    skeletonList: {
        gap: spacing.md,
    },

    skeletonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        padding: spacing.lg,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    skeletonRowText: {
        flex: 1,
        gap: 9,
    },

    skeletonCard: {
        gap: spacing.md,
        padding: 18,
        minHeight: 168,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    skeletonIcon: {
        width: 40,
        height: 40,
        borderRadius: radius.md,
        backgroundColor: colors.surfaceHover,
    },

    skeletonLine: {
        height: 11,
        borderRadius: 6,
        backgroundColor: colors.surfaceHover,
    },

    // ---------- Chips, badges and switches ----------

    chips: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },

    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
        minHeight: 38,
        paddingHorizontal: 14,
        borderRadius: radius.pill,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    chipHover: {
        borderColor: colors.borderStrong,
        backgroundColor: colors.surfaceHover,
    },

    chipSelected: {
        borderColor: colors.accentBorder,
        backgroundColor: colors.accentSoftSolid,
    },

    chipText: {
        color: colors.textSecondary,
        fontSize: 14,
        fontWeight: '500',
    },

    chipTextSelected: {
        color: colors.accent,
        fontWeight: '600',
    },

    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        gap: 5,
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: radius.pill,
        flexShrink: 0,
    },

    badgeText: {
        fontSize: 12.5,
        fontWeight: '600',
    },

    toggleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.lg,
        paddingVertical: 14,
        paddingHorizontal: spacing.lg,
    },

    toggleText: {
        flex: 1,
        minWidth: 0,
        gap: 3,
    },

    rowTitle: {
        color: colors.text,
        fontSize: 15,
        fontWeight: '600',
    },

    rowDescription: {
        color: colors.textSecondary,
        fontSize: 13.5,
        lineHeight: 19,
    },

    toggleTrack: {
        width: 46,
        height: 27,
        borderRadius: radius.pill,
        padding: 3,
        justifyContent: 'center',
        backgroundColor: colors.borderStrong,
        flexShrink: 0,
    },

    toggleTrackOn: {
        backgroundColor: colors.primary,
    },

    toggleKnob: {
        width: 21,
        height: 21,
        borderRadius: radius.pill,
        backgroundColor: '#FFFFFF',
    },

    toggleKnobOn: {
        alignSelf: 'flex-end',
    },

    segments: {
        flexDirection: 'row',
        padding: 4,
        gap: 4,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surfaceHover,
    },

    segment: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
        minHeight: 38,
        paddingHorizontal: 12,
        borderRadius: 9,
        borderWidth: 1,
        borderColor: 'transparent',
    },

    segmentHover: {
        backgroundColor: colors.surface,
    },

    segmentSelected: {
        backgroundColor: colors.surface,
        borderColor: colors.accentBorder,
    },

    segmentText: {
        color: colors.textSecondary,
        fontSize: 14,
        fontWeight: '500',
        flexShrink: 1,
    },

    segmentTextSelected: {
        color: colors.accent,
        fontWeight: '600',
    },

    // ---------- Profile picture ----------

    avatar: {
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },

    avatarText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});

export default createStyles;
