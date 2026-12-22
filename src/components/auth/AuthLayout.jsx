import React from 'react';

import {
    KeyboardAvoidingView,
    ScrollView,
    Text,
    View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/AuthStyles';
import Icon from '../common/Icon';
import Logo from '../layout/Logo';
import TextLink from './TextLink';

// Promotional features
const features = [
    { icon: 'sparkles', title: 'Intelligent AI Assistance' },
    { icon: 'layers', title: 'Multiple AI Capabilities' },
    { icon: 'layout-dashboard', title: 'One Unified Workspace' },
];

const AuthLayout = ({ children }) => {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { isMobile, isDesktop } = useResponsive();

    return (
        <KeyboardAvoidingView behavior="padding" style={styles.container}>
            <ScrollView
                style={styles.scroll}
                contentContainerStyle={[
                    styles.pageContent,
                    isMobile && styles.pageContentMobile,
                    {
                        marginTop: insets.top,
                        marginBottom: insets.bottom,
                    },
                ]}
                keyboardShouldPersistTaps="handled"
            >

                {/* Brand Header */}
                <View style={styles.brandHeader}>
                    <Logo size={36} />
                    <Text style={styles.brandName}>
                        Nexus AI
                    </Text>
                    <TextLink title="Continue as guest" onPress={() => router.replace('/')} />
                </View>

                {/* Main Layout */}
                <View style={[styles.mainLayout, !isDesktop && styles.mainLayoutStacked]}>

                    {/* Promotional Section */}
                    <View style={isDesktop ? styles.introPanel : styles.introPanelStacked}>
                        <Text style={[styles.heroTitle, !isDesktop && styles.heroTitleStacked]}>
                            {'Everything you need.\nOne intelligent space.'}
                        </Text>

                        {isDesktop && (
                            <>
                                <Text style={styles.heroDescription}>
                                    Experience a smarter way to work, create, explore and
                                    interact with AI. Everything comes together in Nexus AI.
                                </Text>

                                <View style={styles.featureList}>
                                    {features.map((feature) => (
                                        <View key={feature.title} style={styles.featureRow}>
                                            <View style={styles.featureIcon}>
                                                <Icon name={feature.icon} size={19} color={colors.accent} />
                                            </View>
                                            <Text style={styles.featureText}>
                                                {feature.title}
                                            </Text>
                                        </View>
                                    ))}
                                </View>
                            </>
                        )}
                    </View>

                    {/* Authentication Form Container */}
                    <View style={[styles.authPanel, isMobile && styles.authPanelMobile]}>
                        {children}
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default AuthLayout;
