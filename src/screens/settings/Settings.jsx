import React, { useState } from 'react';
import { Platform, View } from 'react-native';

import Constants from 'expo-constants';

import ConfirmModal from '../../components/common/ConfirmModal';
import LoadingState from '../../components/common/LoadingState';
import ToggleRow from '../../components/common/ToggleRow';
import LogoutModal from '../../components/layout/LogoutModal';
import PageLayout from '../../components/layout/PageLayout';
import SettingsSection, { SettingsRow } from '../../components/settings/SettingsSection';
import { useConversations } from '../../context/ConversationContext';
import { useLayout } from '../../context/LayoutContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { findPlan } from '../../data/plans';
import useAppData, { resetAppData } from '../../hooks/useAppData';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/WorkspaceStyles';

const themeNames = { light: 'Light', dark: 'Dark', system: 'System' };

const Settings = () => {
    const styles = useThemedStyles(createStyles);
    const showToast = useToast();
    const { isDesktop } = useResponsive();
    const { themeChoice } = useTheme();
    const { openPage } = useLayout();
    const { stopAllReplies, setActiveChatId } = useConversations();

    const { data: preferences, setData: setPreferences } = useAppData('preferences');
    const { data: account } = useAppData('account');
    const { data: models } = useAppData('models');

    const [isLogoutOpen, setIsLogoutOpen] = useState(false);
    const [isResetOpen, setIsResetOpen] = useState(false);

    const isLoading = !preferences || !account || !models;
    const modelName = (models || []).find((model) => model.id === preferences?.modelId)?.name;

    const changePreference = (name) => (value) => {
        setPreferences((previous) => ({ ...previous, [name]: value }));
    };

    const resetSampleData = async () => {
        setIsResetOpen(false);
        stopAllReplies();
        setActiveChatId(null);
        await resetAppData();
        showToast('Sample data is back');
    };

    return (
        <PageLayout
            title="Settings"
            subtitle="Manage your Nexus AI preferences."
            isSample={true}
        >
            {isLoading ? <LoadingState count={6} /> : (
                <View style={[styles.columns, !isDesktop && styles.columnsStacked]}>

                    {/* Left side */}
                    <View style={isDesktop ? styles.column : styles.columnStacked}>
                        <SettingsSection title="General">
                            {Platform.OS === 'web' && (
                                <ToggleRow
                                    title="Send with Enter"
                                    description="Shift + Enter starts a new line. When this is off, use the send button."
                                    value={preferences.enterToSend}
                                    onChange={changePreference('enterToSend')}
                                />
                            )}
                            <ToggleRow
                                title="Show suggestions"
                                description="Example questions when you start a new chat."
                                value={preferences.showSuggestions}
                                onChange={changePreference('showSuggestions')}
                            />
                            <ToggleRow
                                title="Show message time"
                                description="When each message was sent."
                                value={preferences.showMessageTime}
                                onChange={changePreference('showMessageTime')}
                            />
                        </SettingsSection>

                        <SettingsSection title="Look and models">
                            <SettingsRow
                                title="Appearance"
                                description="Customize how Nexus AI looks."
                                icon="palette"
                                value={themeNames[themeChoice]}
                                onPress={() => openPage('/appearance')}
                            />
                            <SettingsRow
                                title="Model Preferences"
                                description="Choose your default AI model."
                                icon="cpu"
                                value={modelName}
                                onPress={() => openPage('/model-selection')}
                            />
                            <SettingsRow
                                title="Model Management"
                                description="Turn models on or off and set the reply length."
                                icon="sliders-horizontal"
                                onPress={() => openPage('/model-management')}
                            />
                        </SettingsSection>
                    </View>

                    {/* Right side */}
                    <View style={isDesktop ? styles.column : styles.columnStacked}>
                        <SettingsSection title="Account">
                            {account.isSignedIn ? [
                                <SettingsRow
                                    key="profile"
                                    title="Profile"
                                    description="Manage your account information."
                                    icon="circle-user-round"
                                    value={account.name}
                                    onPress={() => openPage('/profile')}
                                />,
                                <SettingsRow
                                    key="plan"
                                    title="Plan"
                                    description="See all plans and what you use."
                                    icon="crown"
                                    value={findPlan(account.planId).name}
                                    onPress={() => openPage('/plans')}
                                />,
                                <SettingsRow
                                    key="security"
                                    title="Security"
                                    description="Password and two-step sign-in."
                                    icon="shield-check"
                                    onPress={() => openPage('/security')}
                                />,
                                <SettingsRow
                                    key="sessions"
                                    title="Active Sessions"
                                    description="Devices that use your account."
                                    icon="monitor-smartphone"
                                    onPress={() => openPage('/sessions')}
                                />,
                                <SettingsRow
                                    key="logout"
                                    title="Log out"
                                    icon="log-out"
                                    isDanger={true}
                                    onPress={() => setIsLogoutOpen(true)}
                                />,
                            ] : [
                                <SettingsRow
                                    key="login"
                                    title="Login"
                                    description="You are using the app as a guest."
                                    icon="log-in"
                                    onPress={() => openPage('/login')}
                                />,
                            ]}
                        </SettingsSection>

                        <SettingsSection title="Your data">
                            <SettingsRow
                                title="Reset sample data"
                                description="Removes your changes and brings back the examples."
                                icon="rotate-ccw"
                                isDanger={true}
                                onPress={() => setIsResetOpen(true)}
                            />
                        </SettingsSection>

                        <SettingsSection title="About Nexus AI">
                            <SettingsRow
                                title="Version"
                                icon="info"
                                value={Constants.expoConfig?.version || '1.0.0'}
                            />
                            <SettingsRow
                                title="Demo mode"
                                description="The app uses sample data. Everything you do stays on this device, and no AI model or server is connected."
                                icon="flask-conical"
                            />
                        </SettingsSection>
                    </View>
                </View>
            )}

            <LogoutModal isOpen={isLogoutOpen} onClose={() => setIsLogoutOpen(false)} />

            <ConfirmModal
                isOpen={isResetOpen}
                title="Reset sample data?"
                message="Your chats, prompts, agents, notes, documents and pictures in this app will be deleted, and the examples come back. This cannot be undone."
                confirmLabel="Reset"
                isDanger={true}
                onConfirm={resetSampleData}
                onClose={() => setIsResetOpen(false)}
            />
        </PageLayout>
    );
};

export default Settings;
