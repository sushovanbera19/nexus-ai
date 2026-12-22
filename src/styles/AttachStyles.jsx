import { StyleSheet } from 'react-native';

import { spacing } from './Layout';

// Styles for the list in "Add from library"
const createStyles = (colors) => StyleSheet.create({

    item: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        minHeight: 60,
        paddingVertical: 10,
        paddingHorizontal: 14,
    },

    itemHover: {
        backgroundColor: colors.surfaceHover,
    },

    itemDisabled: {
        opacity: 0.45,
    },

    itemIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.accentSoftSolid,
        overflow: 'hidden',
    },

    itemImage: {
        width: 40,
        height: 40,
    },
});

export default createStyles;
