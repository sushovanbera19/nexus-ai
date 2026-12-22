import React, { useState } from 'react';
import { Text, View } from 'react-native';

import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import ConfirmModal from '../../components/common/ConfirmModal';
import EmptyState from '../../components/common/EmptyState';
import Icon from '../../components/common/Icon';
import LoadingState from '../../components/common/LoadingState';
import PageLayout from '../../components/layout/PageLayout';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import useAppData from '../../hooks/useAppData';
import createStyles from '../../styles/WorkspaceStyles';
import { thisDevice } from '../../utils/device';
import { formatWhen } from '../../utils/format';

// One device in the list
const DeviceRow = ({ icon, title, description, children }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <View style={styles.row}>
            <View style={styles.rowIcon}>
                <Icon name={icon} size={19} color={colors.accent} />
            </View>

            <View style={styles.rowText}>
                <Text style={styles.rowTitle}>
                    {title}
                </Text>
                <Text style={styles.rowDescription}>
                    {description}
                </Text>
            </View>

            {children}
        </View>
    );
};

const Sessions = () => {
    const styles = useThemedStyles(createStyles);
    const showToast = useToast();
    const { data: sessions, setData: setSessions, isLoading } = useAppData('sessions');

    const [device] = useState(thisDevice);

    // The device to sign out, "all" for every other device, or null
    const [signingOut, setSigningOut] = useState(null);

    const isAll = signingOut === 'all';

    const signOut = () => {
        setSessions((previous) => (
            isAll ? [] : previous.filter((session) => session.id !== signingOut.id)
        ));
        showToast(isAll ? 'All other devices are signed out' : `${signingOut.device} is signed out`);
        setSigningOut(null);
    };

    return (
        <PageLayout
            title="Active Sessions"
            subtitle="Devices that are signed in to your account."
            backTo="/profile"
            isSample={true}
            width={760}
        >
            <View style={styles.section}>
                <Text style={styles.sectionTitle} role="heading" aria-level={2}>
                    This device
                </Text>
                <View style={styles.listCard}>
                    <DeviceRow
                        icon={device.icon}
                        title={device.device}
                        description={device.app}
                    >
                        <Badge title="Active now" tone="success" isCentered={true} />
                    </DeviceRow>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle} role="heading" aria-level={2}>
                    Other devices
                </Text>

                {isLoading && <LoadingState count={3} />}

                {!isLoading && sessions.length === 0 && (
                    <EmptyState
                        icon="shield-check"
                        title="No other devices"
                        message="Only this device is signed in."
                    />
                )}

                {!isLoading && sessions.length > 0 && (
                    <>
                        <View style={styles.listCard}>
                            {sessions.map((session, index) => (
                                <View key={session.id} style={index > 0 && styles.rowDivider}>
                                    <DeviceRow
                                        icon={session.icon}
                                        title={session.device}
                                        description={`${session.app} · ${session.place}\n${formatWhen(session.lastActive)}`}
                                    >
                                        <Button
                                            title="Sign out"
                                            variant="secondary"
                                            isSmall={true}
                                            accessibilityLabel={`Sign out ${session.device}`}
                                            onPress={() => setSigningOut(session)}
                                        />
                                    </DeviceRow>
                                </View>
                            ))}
                        </View>

                        <View style={styles.formActions}>
                            <Button
                                title="Sign out all other devices"
                                icon="log-out"
                                variant="dangerOutline"
                                onPress={() => setSigningOut('all')}
                            />
                        </View>
                    </>
                )}
            </View>

            <ConfirmModal
                isOpen={signingOut !== null}
                title={isAll ? 'Sign out all other devices?' : 'Sign out this device?'}
                message={isAll
                    ? 'Only this device stays signed in. The others need the password again.'
                    : `${signingOut?.device} needs the password to use your account again.`}
                confirmLabel="Sign out"
                isDanger={true}
                onConfirm={signOut}
                onClose={() => setSigningOut(null)}
            />
        </PageLayout>
    );
};

export default Sessions;
