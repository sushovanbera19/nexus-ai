import { StyleSheet } from 'react-native';

import { fill, radius, sidebarWidth, spacing } from './Layout';

// Styles for the sidebar, the small icon bar and the phone menu
const createStyles = (colors) => StyleSheet.create({

    // ---------- Whole app ----------

    app: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: colors.background,
    },

    main: {
        flex: 1,
        minWidth: 0,
        backgroundColor: colors.background,
    },

    // ---------- Full sidebar ----------

    sidebar: {
        width: sidebarWidth.full,
        backgroundColor: colors.sidebar,
    },

    sidebarContent: {
        flex: 1,
        minHeight: 0,
    },

    sidebarHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 66,
        paddingLeft: 16,
        paddingRight: 10,
    },

    headerButtons: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    brandRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 9,
        borderRadius: radius.sm,
    },

    brand: {
        color: colors.text,
        fontSize: 17,
        fontWeight: '600',
        letterSpacing: -0.1,
    },

    newChat: {
        paddingHorizontal: spacing.md,
        paddingBottom: 10,
    },

    sidebarScroll: {
        flex: 1,
    },

    sidebarScrollContent: {
        paddingHorizontal: spacing.md,
        paddingBottom: spacing.lg,
    },

    navGroup: {
        marginBottom: 10,
    },

    navGroupTitle: {
        color: colors.textMuted,
        fontSize: 12,
        fontWeight: '600',
        paddingHorizontal: 10,
        paddingTop: 6,
        paddingBottom: 4,
    },

    navItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        minHeight: 36,
        paddingHorizontal: 10,
        borderRadius: radius.md,
    },

    navRows: {
        gap: 1,
    },

    // Two short links next to each other
    navGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        rowGap: 1,
    },

    navTile: {
        width: '50%',
        height: 35,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 10,
        borderRadius: radius.md,
    },

    navTileDrawer: {
        height: 44,
    },

    navTileText: {
        color: colors.textSecondary,
        fontSize: 14,
        fontWeight: '500',
    },

    navItemDrawer: {
        minHeight: 45,
    },

    navItemHover: {
        backgroundColor: colors.surfaceHover,
    },

    navItemActive: {
        backgroundColor: colors.navActive,
    },

    navText: {
        color: colors.textSecondary,
        fontSize: 14.5,
        fontWeight: '500',
        flexShrink: 1,
    },

    navTextActive: {
        color: colors.text,
        fontWeight: '600',
    },

    // ---------- Projects ----------

    projectsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },

    projectsLink: {
        flex: 1,
    },

    projectsTitle: {
        flex: 1,
    },

    projectItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 34,
        marginLeft: 20,
        paddingLeft: 11,
        paddingRight: 11,
        borderRadius: radius.md,
    },

    projectItemDrawer: {
        minHeight: 44,
    },

    projectName: {
        flex: 1,
        minWidth: 0,
        color: colors.textSecondary,
        fontSize: 14,
    },

    projectCount: {
        color: colors.textMuted,
        fontSize: 13,
    },

    projectMore: {
        color: colors.textMuted,
        fontSize: 13.5,
        fontWeight: '500',
    },

    // ---------- Recent chats ----------

    recentHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 34,
        paddingLeft: 10,
        marginTop: 2,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: 10,
    },

    recentTitle: {
        color: colors.textMuted,
        fontSize: 12,
        fontWeight: '600',
    },

    chatRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: radius.md,
        paddingRight: 2,
    },

    chatRowActive: {
        backgroundColor: colors.surfaceHover,
    },

    chatTitleButton: {
        flex: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        minHeight: 38,
        paddingLeft: 10,
    },

    chatText: {
        color: colors.textSecondary,
        fontSize: 14,
        flexShrink: 1,
    },

    chatTextActive: {
        color: colors.text,
        fontWeight: '600',
    },

    replyingDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: colors.success,
        flexShrink: 0,
    },

    recentEmpty: {
        color: colors.textMuted,
        fontSize: 13.5,
        lineHeight: 19,
        paddingHorizontal: 10,
        paddingVertical: 8,
    },

    recentLoadingLine: {
        height: 11,
        borderRadius: 6,
        marginHorizontal: 10,
        marginVertical: 13,
        backgroundColor: colors.surfaceHover,
    },

    // ---------- Account at the bottom ----------

    accountArea: {
        borderTopWidth: 1,
        borderTopColor: colors.border,
        padding: 10,
    },

    accountRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },

    settingsButton: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.md,
    },

    accountButton: {
        flex: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 11,
        padding: 8,
        borderRadius: radius.md,
    },

    accountText: {
        flex: 1,
        minWidth: 0,
    },

    accountName: {
        color: colors.text,
        fontSize: 14.5,
        fontWeight: '600',
    },

    accountPlan: {
        color: colors.textMuted,
        fontSize: 12.5,
        marginTop: 1,
    },

    signInButtons: {
        flexDirection: 'row',
        gap: spacing.sm,
        padding: 2,
    },

    signInButton: {
        flex: 1,
    },

    // ---------- Small icon bar ----------

    rail: {
        width: sidebarWidth.rail,
        backgroundColor: colors.sidebar,
        alignItems: 'center',
    },

    railHeader: {
        alignItems: 'center',
        gap: 12,
        paddingTop: 19,
        paddingBottom: 10,
    },

    railScroll: {
        flex: 1,
        alignSelf: 'stretch',
    },

    railScrollContent: {
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingBottom: spacing.md,
        gap: 2,
    },

    railItem: {
        width: 72,
        minHeight: 52,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        borderRadius: radius.md,
    },

    railText: {
        color: colors.textSecondary,
        fontSize: 11.5,
        fontWeight: '500',
    },

    railDivider: {
        width: 36,
        height: 1,
        marginVertical: 6,
        backgroundColor: colors.border,
    },

    railAccount: {
        alignSelf: 'stretch',
        alignItems: 'center',
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },

    railAccountButton: {
        padding: 4,
        borderRadius: radius.pill,
    },

    // ---------- Phone menu ----------

    drawerLayer: {
        ...fill,
        zIndex: 100,
    },

    drawerBackdrop: {
        ...fill,
        backgroundColor: colors.overlay,
    },

    drawer: {
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        width: '84%',
        maxWidth: 330,
        backgroundColor: colors.sidebar,
        boxShadow: colors.shadow,
    },
});

export default createStyles;
