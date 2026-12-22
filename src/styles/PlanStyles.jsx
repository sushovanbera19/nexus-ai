import { StyleSheet } from 'react-native';

import { spacing } from './Layout';

const createStyles = (colors) => StyleSheet.create({
    priceRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        gap: 6,
    },

    price: {
        color: colors.text,
        fontSize: 28,
        lineHeight: 36,
        fontWeight: '800',
    },

    featureList: {
        flexGrow: 1,
        gap: spacing.sm,
    },

    feature: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing.sm,
    },

    featureIcon: {
        marginTop: 2,
    },

    featureText: {
        flex: 1,
        color: colors.textSecondary,
        fontSize: 14.5,
        lineHeight: 21,
    },

    // ---------- How much is used ----------

    usageCard: {
        gap: spacing.lg,
        padding: 18,
    },

    usageRow: {
        gap: 6,
    },

    usageText: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: spacing.md,
    },
});

export default createStyles;
