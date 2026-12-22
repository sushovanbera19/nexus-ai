import { StyleSheet } from 'react-native';

import { radius, spacing } from './Layout';

// Styles for the Image Generation page
const createStyles = (colors) => StyleSheet.create({

    layout: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing.xl,
    },

    layoutStacked: {
        flexDirection: 'column',
        alignItems: 'stretch',
    },

    // ---------- Form ----------

    form: {
        width: 350,
        gap: 18,
        padding: 18,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    formStacked: {
        width: '100%',
    },

    promptHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: -10,
        zIndex: 1,
    },

    label: {
        color: colors.text,
        fontSize: 14,
        fontWeight: '600',
    },

    group: {
        gap: spacing.sm,
    },

    // ---------- Pictures ----------

    gallery: {
        flex: 1,
        minWidth: 0,
        gap: spacing.lg,
    },

    galleryStacked: {
        width: '100%',
        gap: spacing.lg,
    },

    tile: {
        aspectRatio: 1,
        borderRadius: radius.lg,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surfaceHover,
    },

    tileImage: {
        width: '100%',
        height: '100%',
    },

    tileCaption: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        paddingHorizontal: 12,
        paddingVertical: 10,
        backgroundColor: 'rgba(8,9,16,0.66)',
    },

    tileText: {
        color: '#FFFFFF',
        fontSize: 13.5,
        lineHeight: 18,
        fontWeight: '500',
    },

    tileWaiting: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },

    tileWaitingText: {
        color: colors.textMuted,
        fontSize: 13.5,
    },

    // ---------- Big picture ----------

    viewerImageBox: {
        width: '100%',
        borderRadius: radius.md,
        overflow: 'hidden',
        backgroundColor: colors.surfaceHover,
        alignSelf: 'center',
    },

    viewerPrompt: {
        color: colors.text,
        fontSize: 15.5,
        lineHeight: 23,
    },

    viewerBadges: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
    },
});

export default createStyles;
