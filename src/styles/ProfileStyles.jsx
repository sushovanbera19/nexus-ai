import { StyleSheet } from 'react-native';

import { radius, spacing } from './Layout';

// Styles for Profile, Edit Profile, Security and Active Sessions
const createStyles = (colors) => StyleSheet.create({

    // ---------- Card at the top of the profile ----------

    profileCard: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 18,
        padding: spacing.xl,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    profileCardMobile: {
        flexDirection: 'column',
        gap: 14,
        padding: 20,
    },

    profileText: {
        flex: 1,
        minWidth: 200,
        gap: 3,
    },

    profileTextMobile: {
        alignItems: 'center',
        width: '100%',
        gap: 3,
    },

    profileName: {
        color: colors.text,
        fontSize: 21,
        lineHeight: 28,
        fontWeight: '700',
        letterSpacing: -0.2,
    },

    profileEmail: {
        color: colors.textSecondary,
        fontSize: 14.5,
        lineHeight: 20,
        marginBottom: 6,
    },

    centerText: {
        textAlign: 'center',
    },

    // ---------- Forms ----------

    form: {
        gap: 18,
        padding: spacing.xl,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },

    formActions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-end',
        gap: 10,
        marginTop: 2,
    },

    photoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 18,
    },

    photoText: {
        flex: 1,
        minWidth: 0,
        gap: 8,
    },

    photoLabel: {
        color: colors.text,
        fontSize: 14,
        fontWeight: '600',
    },

    colorChoices: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginLeft: -4,
    },

    colorChoice: {
        width: 38,
        height: 38,
        borderRadius: 19,
        borderWidth: 2,
        borderColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
    },

    colorChoiceSelected: {
        borderColor: colors.accent,
    },

    colorDot: {
        width: 26,
        height: 26,
        borderRadius: 13,
    },

    // ---------- Password rules ----------

    rules: {
        gap: 6,
    },

    rule: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    ruleText: {
        color: colors.textMuted,
        fontSize: 14,
        lineHeight: 20,
    },

    ruleTextDone: {
        color: colors.text,
    },
});

export default createStyles;
