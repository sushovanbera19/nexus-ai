import { StyleSheet } from 'react-native';

import { radius } from './Layout';

// Styles for the small app pictures on the Appearance page.
// Their colours come from the theme they show, not from the theme in use.
const createStyles = (colors) => StyleSheet.create({

    preview: {
        height: 132,
        flexDirection: 'row',
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: 'hidden',
    },

    half: {
        flex: 1,
        flexDirection: 'row',
        overflow: 'hidden',
    },

    previewSidebar: {
        width: '27%',
        padding: 9,
        gap: 7,
        borderRightWidth: 1,
    },

    previewLine: {
        height: 6,
        borderRadius: 3,
    },

    previewMain: {
        flex: 1,
        padding: 10,
        gap: 9,
    },

    previewBubble: {
        alignSelf: 'flex-end',
        width: '58%',
        height: 20,
        borderRadius: 9,
    },

    previewReply: {
        gap: 6,
    },

    previewInput: {
        marginTop: 'auto',
        height: 22,
        borderRadius: 9,
        borderWidth: 1,
        alignItems: 'flex-end',
        justifyContent: 'center',
        paddingRight: 4,
    },

    previewSend: {
        width: 14,
        height: 14,
        borderRadius: 5,
    },
});

export default createStyles;
