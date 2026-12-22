import { StyleSheet } from 'react-native';

import { radius, spacing } from './Layout';

// Styles for Login, Sign up and Reset Password
const createStyles = (colors) => StyleSheet.create({

    // ---------- Page ----------

    container: {
        flex: 1,
        backgroundColor: colors.background,
    },

    scroll: {
        flex: 1,
    },

    pageContent: {
        flexGrow: 1,
        width: '100%',
        maxWidth: 1160,
        alignSelf: 'center',
        padding: 28,
        gap: spacing.xl,
    },

    pageContentMobile: {
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.lg,
        gap: 20,
    },

    brandHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    brandName: {
        flex: 1,
        color: colors.text,
        fontSize: 20,
        fontWeight: '600',
    },

    mainLayout: {
        flexGrow: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 56,
    },

    mainLayoutStacked: {
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 24,
    },

    // ---------- Text next to the form ----------

    introPanel: {
        flex: 1,
        maxWidth: 500,
    },

    introPanelStacked: {
        width: '100%',
        maxWidth: 460,
    },

    heroTitle: {
        color: colors.text,
        fontSize: 42,
        lineHeight: 51,
        fontWeight: '600',
        letterSpacing: -0.9,
    },

    heroTitleStacked: {
        fontSize: 25,
        lineHeight: 32,
        letterSpacing: -0.4,
        textAlign: 'center',
    },

    heroDescription: {
        color: colors.textSecondary,
        fontSize: 16.5,
        lineHeight: 26,
        marginTop: 18,
    },

    featureList: {
        marginTop: 32,
        gap: 16,
    },

    featureRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },

    featureIcon: {
        width: 38,
        height: 38,
        borderRadius: 11,
        backgroundColor: colors.accentSoftSolid,
        alignItems: 'center',
        justifyContent: 'center',
    },

    featureText: {
        flex: 1,
        color: colors.text,
        fontSize: 15,
    },

    // ---------- Form ----------

    authPanel: {
        width: '100%',
        maxWidth: 460,
        backgroundColor: colors.surface,
        borderRadius: radius.xl,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 30,
        gap: 20,
    },

    authPanelMobile: {
        padding: 20,
    },

    form: {
        gap: 18,
    },

    formHeading: {
        gap: 6,
    },

    demo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        padding: 14,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surfaceHover,
    },

    demoText: {
        flex: 1,
        minWidth: 0,
        gap: 2,
    },

    demoTitle: {
        color: colors.text,
        fontSize: 14,
        fontWeight: '600',
    },

    demoLine: {
        color: colors.textSecondary,
        fontSize: 14,
        lineHeight: 20,
    },

    formTitle: {
        color: colors.text,
        fontSize: 25,
        lineHeight: 33,
        fontWeight: '700',
        letterSpacing: -0.4,
    },

    formDescription: {
        color: colors.textSecondary,
        fontSize: 14.5,
        lineHeight: 21,
    },

    rememberRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        columnGap: 12,
    },

    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 40,
    },

    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 1.5,
        borderColor: colors.textMuted,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },

    checkboxChecked: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },

    checkboxText: {
        color: colors.textSecondary,
        fontSize: 14.5,
        flexShrink: 1,
    },

    errorText: {
        color: colors.danger,
        fontSize: 13.5,
        lineHeight: 19,
    },

    // ---------- Links ----------

    link: {
        minHeight: 40,
        justifyContent: 'center',
    },

    linkText: {
        color: colors.accent,
        fontSize: 14.5,
        fontWeight: '600',
    },

    footerRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        columnGap: 6,
    },

    footerText: {
        color: colors.textSecondary,
        fontSize: 14.5,
    },

    // ---------- Google ----------

    social: {
        gap: 18,
        marginTop: 12,
    },

    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },

    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: colors.border,
    },

    dividerText: {
        color: colors.textMuted,
        fontSize: 13.5,
    },

    // ---------- Email sent ----------

    sent: {
        alignItems: 'center',
        gap: 16,
    },

    sentIcon: {
        width: 64,
        height: 64,
        borderRadius: 20,
        backgroundColor: colors.successSoft,
        alignItems: 'center',
        justifyContent: 'center',
    },

    sentEmail: {
        color: colors.text,
        fontSize: 15,
        fontWeight: '600',
        textAlign: 'center',
    },

    centerText: {
        textAlign: 'center',
    },
});

export default createStyles;
