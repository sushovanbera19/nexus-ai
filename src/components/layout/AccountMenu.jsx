import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useLayout } from '../../context/LayoutContext';
import { AppTheme, useTheme, useThemedStyles } from '../../context/ThemeContext';
import { findPlan } from '../../data/plans';
import useAnchor from '../../hooks/useAnchor';
import useAppData from '../../hooks/useAppData';
import createStyles from '../../styles/SidebarStyles';
import Avatar from '../common/Avatar';
import Button from '../common/Button';
import Icon from '../common/Icon';
import IconButton from '../common/IconButton';
import PopoverMenu from '../common/PopoverMenu';
import LogoutModal from './LogoutModal';

// Your name at the bottom of the sidebar, with a menu to log out.
// isSmall shows only the picture, for the small icon bar.
const AccountMenu = ({ isSmall = false }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { pathname, openPage } = useLayout();
    const { data: account } = useAppData('account');
    const { anchorRef, anchor, openAnchor, closeAnchor } = useAnchor();

    const [isLogoutOpen, setIsLogoutOpen] = useState(false);

    if (!account) {
        return <View style={[isSmall ? styles.railAccount : styles.accountArea, { height: 74 }]} />;
    }

    const isSettingsOpen = ['/settings', '/appearance'].includes(pathname);

    const settingsButton = (
        <Pressable
            onPress={() => openPage('/settings')}
            role="link"
            aria-label="Settings"
            aria-current={isSettingsOpen ? 'page' : undefined}
            style={({ hovered, pressed }) => [
                styles.settingsButton,
                (hovered || pressed) && styles.navItemHover,
                isSettingsOpen && styles.navItemActive,
            ]}
        >
            <Icon
                name="settings"
                size={20}
                color={isSettingsOpen ? colors.accent : colors.textSecondary}
            />
        </Pressable>
    );

    if (!account.isSignedIn) {
        return isSmall ? (
            <View style={styles.railAccount}>
                <IconButton icon="log-in" label="Login" onPress={() => openPage('/login')} />
            </View>
        ) : (
            <View style={styles.accountArea}>
                <View style={styles.signInButtons}>
                    <View style={styles.signInButton}>
                        <Button
                            title="Login"
                            variant="secondary"
                            onPress={() => openPage('/login')}
                        />
                    </View>
                    <View style={styles.signInButton}>
                        <Button title="Sign up" onPress={() => openPage('/register')} />
                    </View>
                    {settingsButton}
                </View>
            </View>
        );
    }

    const items = [
        { id: 'profile', title: 'Profile', icon: 'circle-user-round', onPress: () => openPage('/profile') },
        { id: 'plans', title: 'Plans', icon: 'crown', onPress: () => openPage('/plans') },
        { id: 'appearance', title: 'Appearance', icon: 'palette', onPress: () => openPage('/appearance') },
        { id: 'line', isDivider: true },
        { id: 'logout', title: 'Log out', icon: 'log-out', isDanger: true, onPress: () => setIsLogoutOpen(true) },
    ];

    return (
        <View style={isSmall ? styles.railAccount : [styles.accountArea, styles.accountRow]}>
            <Pressable
                ref={anchorRef}
                onPress={openAnchor}
                role="button"
                aria-label={`Account menu for ${account.name}`}
                aria-expanded={anchor !== null}
                style={({ hovered, pressed }) => [
                    isSmall ? styles.railAccountButton : styles.accountButton,
                    (hovered || pressed) && styles.navItemHover,
                ]}
            >
                <Avatar name={account.name} color={account.photoColor} size={38} />

                {!isSmall && (
                    <>
                        <View style={styles.accountText}>
                            <Text style={styles.accountName} numberOfLines={1}>
                                {account.name}
                            </Text>
                            <Text style={styles.accountPlan} numberOfLines={1}>
                                {`${findPlan(account.planId).name} plan`}
                            </Text>
                        </View>

                        <Icon name="chevrons-up-down" size={17} color={colors.textMuted} />
                    </>
                )}
            </Pressable>

            {!isSmall && settingsButton}

            <AppTheme>
                <PopoverMenu
                    anchor={anchor}
                    title={account.email}
                    items={items}
                    align="left"
                    width={240}
                    onClose={closeAnchor}
                />

                <LogoutModal isOpen={isLogoutOpen} onClose={() => setIsLogoutOpen(false)} />
            </AppTheme>
        </View>
    );
};

export default AccountMenu;
