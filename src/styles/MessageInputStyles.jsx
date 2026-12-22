import { StyleSheet } from 'react-native';

import { radius } from './Layout';

// Styles for the box where you type a message
const createStyles = (colors) => StyleSheet.create({

    // Main composer
    composer: {
        backgroundColor: colors.surfaceInput,
        borderRadius: radius.xl,
        borderWidth: 1,
        borderColor: colors.borderStrong,
        paddingTop: 14,
        paddingBottom: 10,
        gap: 8,
    },

    composerFocused: {
        borderColor: colors.accent,
        boxShadow: `0px 0px 0px 3px ${colors.accentSoft}`,
    },

    inputRow: {
        paddingHorizontal: 18,
    },

    // Input field
    input: {
        color: colors.text,
        fontSize: 16,
        lineHeight: 24,
        padding: 0,
        margin: 0,

        // Remove browser focus outline
        outlineStyle: 'solid',
        outlineWidth: 0,
        borderWidth: 0,
        backgroundColor: 'transparent',
        textAlignVertical: 'top',
    },

    dropHint: {
        color: colors.accent,
        fontSize: 14,
        fontWeight: '600',
        paddingHorizontal: 18,
    },

    // Buttons under the text
    toolbar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 10,
    },

    tool: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        flexShrink: 1,
        minHeight: 34,
        paddingHorizontal: 11,
        borderRadius: radius.pill,
        backgroundColor: colors.accentSoftSolid,
    },

    toolHover: {
        backgroundColor: colors.surfaceHover,
    },

    toolText: {
        color: colors.text,
        fontSize: 13.5,
        fontWeight: '600',
        flexShrink: 1,
    },

    toolbarSpace: {
        flex: 1,
    },

    toolbarHint: {
        color: colors.textMuted,
        fontSize: 12.5,
        marginRight: 8,
    },

    // ---------- Attached files ----------

    attachments: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        paddingHorizontal: 14,
    },

    attachmentsInMessage: {
        paddingHorizontal: 0,
        alignItems: 'flex-start',
    },

    attachment: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        maxWidth: 250,
        paddingVertical: 7,
        paddingLeft: 8,
        paddingRight: 12,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    attachmentRemovable: {
        paddingRight: 4,
    },

    attachmentIcon: {
        width: 36,
        height: 36,
        borderRadius: 9,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.accentSoftSolid,
        overflow: 'hidden',
    },

    attachmentImage: {
        width: 36,
        height: 36,
    },

    // A picture in a message that was sent
    sentPicture: {
        width: 200,
        height: 150,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    attachmentText: {
        flexShrink: 1,
        minWidth: 0,
    },

    attachmentName: {
        color: colors.text,
        fontSize: 13.5,
        fontWeight: '600',
    },

    attachmentSize: {
        color: colors.textMuted,
        fontSize: 12.5,
        marginTop: 1,
    },
});

export default createStyles;
