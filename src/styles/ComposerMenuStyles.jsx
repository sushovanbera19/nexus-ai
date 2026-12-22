import { StyleSheet } from 'react-native';

import { fill, radius } from './Layout';

// Styles for the + menu above the message box
const createStyles = (colors) => StyleSheet.create({
    layer: {
        flex: 1,
    },

    backdrop: {
        ...fill,
    },

    // Keeps the menu above the message box, also when a keyboard is open
    above: {
        flex: 1,
        justifyContent: 'flex-end',
        paddingTop: 10,
    },

    menu: {
        flexShrink: 1,
        backgroundColor: colors.surface,
        borderRadius: radius.xl,
        borderWidth: 1,
        borderColor: colors.borderStrong,
        boxShadow: colors.shadow,
        overflow: 'hidden',
    },

    list: {
        flexGrow: 0,
        flexShrink: 1,
    },

    listContent: {
        padding: 6,
        paddingBottom: 2,
    },

    item: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        height: 40,
        paddingHorizontal: 12,
        borderRadius: radius.md,
    },

    // Fingers need more room than a mouse
    itemTouch: {
        height: 46,
    },

    itemActive: {
        backgroundColor: colors.surfaceHover,
    },

    itemText: {
        flex: 1,
        flexDirection: 'row',
        gap: 12,
        minWidth: 0,
    },

    itemTitle: {
        color: colors.text,
        fontSize: 15,
        fontWeight: '500',
        flexShrink: 0,
        maxWidth: '75%',
    },

    itemDescription: {
        color: colors.textMuted,
        fontSize: 15,
        flex: 1,
        minWidth: 0,
    },

    shortcut: {
        color: colors.text,
        fontSize: 12.5,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 7,
        backgroundColor: colors.border,
        overflow: 'hidden',
    },

    nothing: {
        color: colors.textMuted,
        fontSize: 15,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },

    search: {
        color: colors.text,
        fontSize: 15,
        height: 42,
        paddingHorizontal: 18,
        paddingBottom: 4,
        borderWidth: 0,
        outlineStyle: 'solid',
        outlineWidth: 0,
        backgroundColor: 'transparent',
    },
});

export default createStyles;
