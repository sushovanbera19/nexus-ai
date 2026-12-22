import { StyleSheet } from 'react-native';

import { maxChatWidth, maxHomeWidth, radius, spacing } from './Layout';

// Styles for the chat page: header, welcome screen and messages
const createStyles = (colors) => StyleSheet.create({

    // Main screen
    container: {
        flex: 1,
        minHeight: 0,
        backgroundColor: colors.background,
    },

    body: {
        flex: 1,
        minHeight: 0,
    },

    // ---------- Header ----------

    headerLeft: {
        flex: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    headerTitleContainer: {
        flex: 1,
        minWidth: 0,
    },

    headerTitleRow: {
        flexShrink: 1,
        minWidth: 0,
    },

    headerText: {
        color: colors.text,
        fontSize: 18,
        lineHeight: 24,
        fontWeight: '600',
        letterSpacing: -0.2,
    },

    mobileHeaderText: {
        fontSize: 16,
        lineHeight: 21,
    },

    headerProject: {
        marginLeft: 6,
    },

    // ---------- Model selector ----------

    modelButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        minHeight: 40,
        paddingHorizontal: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    modelButtonHover: {
        backgroundColor: colors.surfaceHover,
    },

    modelText: {
        color: colors.text,
        fontSize: 14.5,
        fontWeight: '600',
    },

    // On phones the model sits under the chat name
    modelButtonSmall: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        gap: 4,
        minHeight: 30,
        minWidth: 60,
        borderRadius: 6,
    },

    modelTextSmall: {
        color: colors.textSecondary,
        fontSize: 13.5,
        fontWeight: '500',
    },

    // ---------- Messages ----------

    messagesArea: {
        flex: 1,
        minHeight: 0,
    },

    messagesScroll: {
        flex: 1,
    },

    messages: {
        width: '100%',
        maxWidth: maxChatWidth,
        alignSelf: 'center',
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.xl,
        paddingBottom: spacing.sm,
    },

    messagesMobile: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.lg,
    },

    jumpButton: {
        position: 'absolute',
        bottom: 12,
        alignSelf: 'center',
        borderRadius: radius.pill,
        backgroundColor: colors.surface,
        boxShadow: colors.shadow,
    },

    // The picture of "Create image"
    replyPictureFrame: {
        width: '100%',
        maxWidth: 420,
        aspectRatio: 4 / 3,
        borderRadius: 14,
        marginTop: 12,
        overflow: 'hidden',
    },

    replyPicture: {
        width: '100%',
        height: '100%',
    },

    // ---------- One message in the thread ----------
    // On the left is a dot, and a line that goes on to the next message

    threadRow: {
        flexDirection: 'row',
        gap: 18,
    },

    threadRowMobile: {
        gap: 11,
    },

    threadSide: {
        width: 28,
        alignItems: 'center',
    },

    threadSideMobile: {
        width: 22,
    },

    threadDotBox: {
        height: 28,
        justifyContent: 'center',
    },

    threadDot: {
        width: 9,
        height: 9,
        borderRadius: 5,
        backgroundColor: colors.textMuted,
    },

    threadLine: {
        flex: 1,
        width: 1,
        marginVertical: 6,
        backgroundColor: colors.border,
    },

    threadBody: {
        flex: 1,
        minWidth: 0,
        gap: 8,
        paddingBottom: 26,
    },

    threadHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        minHeight: 28,
    },

    threadName: {
        color: colors.text,
        fontSize: 14.5,
        fontWeight: '600',
    },

    threadDetail: {
        color: colors.textMuted,
        fontSize: 13.5,
        flexShrink: 1,
    },

    userText: {
        color: colors.text,
        fontSize: 16.5,
        lineHeight: 25,
        fontWeight: '600',
    },

    stoppedNote: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
    },

    stoppedText: {
        color: colors.textMuted,
        fontSize: 14,
    },

    // Copy, Edit and Regenerate under a message
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 2,
    },

    actionsLeft: {
        marginLeft: -8,
    },

    action: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        minHeight: 32,
        paddingHorizontal: 8,
        borderRadius: 8,
    },

    actionHover: {
        backgroundColor: colors.surfaceHover,
    },

    actionText: {
        color: colors.textMuted,
        fontSize: 13,
        fontWeight: '500',
    },

    // Changing a message you already sent
    editBox: {
        width: '100%',
        gap: 12,
        padding: 14,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.accentBorder,
        backgroundColor: colors.surface,
    },

    editInput: {
        color: colors.text,
        fontSize: 16,
        lineHeight: 24,
        padding: 0,
        outlineStyle: 'solid',
        outlineWidth: 0,
        textAlignVertical: 'top',
    },

    editFooter: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 8,
    },

    editNote: {
        flex: 1,
        minWidth: 180,
        color: colors.textMuted,
        fontSize: 13,
        lineHeight: 18,
    },

    // Three dots while the reply is being prepared
    typingDots: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        height: 25,
    },

    typingDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.accent,
    },

    noReply: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 12,
    },

    // ---------- Message box wrapper ----------

    bottom: {
        width: '100%',
        maxWidth: maxChatWidth,
        alignSelf: 'center',
        paddingHorizontal: spacing.xl,
        paddingBottom: spacing.md,
        gap: 8,
    },

    bottomMobile: {
        paddingHorizontal: spacing.md,
        paddingBottom: 8,
    },

    bottomHome: {
        maxWidth: maxHomeWidth,
        paddingHorizontal: spacing.xxl,
    },

    demoNote: {
        color: colors.textMuted,
        fontSize: 12.5,
        lineHeight: 17,
        textAlign: 'center',
    },

    // ---------- Loading ----------

    loadingArea: {
        flex: 1,
        width: '100%',
        maxWidth: maxChatWidth,
        alignSelf: 'center',
        padding: spacing.xl,
    },
});

export default createStyles;
