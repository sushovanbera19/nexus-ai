import React from 'react';
import { Text, View } from 'react-native';

import LoadingState from '../../components/common/LoadingState';
import Notice from '../../components/common/Notice';
import ToggleRow from '../../components/common/ToggleRow';
import PageLayout from '../../components/layout/PageLayout';
import PasswordForm from '../../components/profile/PasswordForm';
import SettingsSection, { SettingsRow } from '../../components/settings/SettingsSection';
import { useLayout } from '../../context/LayoutContext';
import { useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import useAppData from '../../hooks/useAppData';
import createStyles from '../../styles/WorkspaceStyles';

const Security = () => {
    const styles = useThemedStyles(createStyles);
    const showToast = useToast();
    const { openPage } = useLayout();
    const { data: preferences, setData: setPreferences } = useAppData('preferences');

    const changePreference = (name) => (value) => {
        setPreferences((previous) => ({ ...previous, [name]: value }));
    };

    return (
        <PageLayout
            title="Security"
            subtitle="Keep your account safe."
            backTo="/profile"
            isSample={true}
            width={680}
        >
            <Notice text="This page only shows how it will look. Without a backend there is no real password to change, and nothing you type is saved or sent." />

            <View style={styles.section}>
                <Text style={styles.sectionTitle} role="heading" aria-level={2}>
                    Change password
                </Text>
                <PasswordForm
                    onDone={() => showToast('The form works. Nothing was changed, because this is a demo.', 'info')}
                />
            </View>

            {preferences ? (
                <SettingsSection title="Signing in">
                    <ToggleRow
                        title="Two-step sign-in"
                        description="Ask for a code from your phone after your password."
                        value={preferences.twoStepSignIn}
                        onChange={changePreference('twoStepSignIn')}
                    />
                    <ToggleRow
                        title="Sign-in alerts"
                        description="Get an email when a new device signs in."
                        value={preferences.signInAlerts}
                        onChange={changePreference('signInAlerts')}
                    />
                    <SettingsRow
                        title="Active Sessions"
                        description="See your devices and sign them out."
                        icon="monitor-smartphone"
                        onPress={() => openPage('/sessions')}
                    />
                </SettingsSection>
            ) : (
                <LoadingState count={3} />
            )}
        </PageLayout>
    );
};

export default Security;
