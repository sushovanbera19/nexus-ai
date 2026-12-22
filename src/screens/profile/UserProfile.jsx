import React, { useState } from 'react';
import { Text, View } from 'react-native';

import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';
import LogoutModal from '../../components/layout/LogoutModal';
import PageLayout from '../../components/layout/PageLayout';
import SettingsSection, { SettingsRow } from '../../components/settings/SettingsSection';
import { useLayout } from '../../context/LayoutContext';
import { useThemedStyles } from '../../context/ThemeContext';
import { findPlan } from '../../data/plans';
import useAppData from '../../hooks/useAppData';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/ProfileStyles';
import { countLabel } from '../../utils/format';

const UserProfile = () => {
    const styles = useThemedStyles(createStyles);
    const { isMobile } = useResponsive();
    const { openPage } = useLayout();
    const { data: account } = useAppData('account');
    const { data: sessions } = useAppData('sessions');

    const [isLogoutOpen, setIsLogoutOpen] = useState(false);

    const isLoading = !account || !sessions;

    return (
        <PageLayout
            title="Profile"
            subtitle="Manage your personal information and account."
            isSample={true}
            width={860}
        >
            {isLoading && <LoadingState count={4} />}

            {!isLoading && !account.isSignedIn && (
                <EmptyState
                    icon="circle-user-round"
                    title="You are not logged in"
                    message="Log in to see your profile."
                    actionLabel="Login"
                    actionIcon="log-in"
                    onAction={() => openPage('/login')}
                />
            )}

            {!isLoading && account.isSignedIn && (
                <>
                    <View style={[styles.profileCard, isMobile && styles.profileCardMobile]}>
                        <Avatar name={account.name} color={account.photoColor} size={76} />

                        <View style={isMobile ? styles.profileTextMobile : styles.profileText}>
                            <Text
                                style={[styles.profileName, isMobile && styles.centerText]}
                                role="heading"
                                aria-level={2}
                            >
                                {account.name}
                            </Text>
                            <Text
                                style={[styles.profileEmail, isMobile && styles.centerText]}
                                numberOfLines={1}
                            >
                                {account.email}
                            </Text>
                            <View style={isMobile && { alignItems: 'center' }}>
                                <Badge title={`${findPlan(account.planId).name} plan`} tone="accent" />
                            </View>
                        </View>

                        <Button
                            title="Edit profile"
                            icon="pencil"
                            variant="secondary"
                            onPress={() => openPage('/edit-profile')}
                        />
                    </View>

                    <SettingsSection title="Personal Information">
                        <SettingsRow title="Name" icon="user-round" value={account.name} />
                        <SettingsRow title="Email" icon="mail" value={account.email} />
                        <SettingsRow
                            title="Phone"
                            icon="phone"
                            value={account.phone || 'Not added'}
                        />
                        <SettingsRow
                            title="About you"
                            icon="text-quote"
                            description={account.bio || 'Not added'}
                        />
                    </SettingsSection>

                    <SettingsSection title="Account">
                        <SettingsRow
                            title="Plan"
                            description="See all plans and what you use."
                            icon="crown"
                            value={findPlan(account.planId).name}
                            onPress={() => openPage('/plans')}
                        />
                        <SettingsRow
                            title="Security"
                            description="Password and two-step sign-in."
                            icon="shield-check"
                            onPress={() => openPage('/security')}
                        />
                        <SettingsRow
                            title="Active Sessions"
                            description={`${countLabel(sessions.length + 1, 'device')} signed in, including this one.`}
                            icon="monitor-smartphone"
                            onPress={() => openPage('/sessions')}
                        />
                        <SettingsRow
                            title="Log out"
                            icon="log-out"
                            isDanger={true}
                            onPress={() => setIsLogoutOpen(true)}
                        />
                    </SettingsSection>
                </>
            )}

            <LogoutModal isOpen={isLogoutOpen} onClose={() => setIsLogoutOpen(false)} />
        </PageLayout>
    );
};

export default UserProfile;
