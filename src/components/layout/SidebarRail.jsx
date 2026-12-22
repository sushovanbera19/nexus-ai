import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useConversations } from '../../context/ConversationContext';
import { useLayout } from '../../context/LayoutContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import navigationGroups, { isActiveItem } from '../../data/navigationItems';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/SidebarStyles';
import Icon from '../common/Icon';
import IconButton from '../common/IconButton';
import AccountMenu from './AccountMenu';

// The narrow sidebar with icons, for tablets and for laptops that need space
const SidebarRail = () => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const insets = useSafeAreaInsets();
    const { isDesktop } = useResponsive();
    const { pathname, openPage, openSearch, openDrawer, toggleSidebar } = useLayout();
    const { startNewChat } = useConversations();

    return (
        <View style={[styles.rail, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            <View style={styles.railHeader}>
                {/* Laptops get the wide sidebar back, tablets open it on top */}
                <IconButton
                    icon={isDesktop ? 'panel-left-open' : 'menu'}
                    label={isDesktop ? 'Show full sidebar' : 'Open menu and recent chats'}
                    onPress={isDesktop ? toggleSidebar : openDrawer}
                />

                <IconButton
                    icon="plus"
                    label="New Chat"
                    size={46}
                    iconSize={22}
                    isFilled={true}
                    onPress={() => startNewChat()}
                />

                <IconButton icon="search" label="Search chats" onPress={openSearch} />
            </View>

            <ScrollView
                style={styles.railScroll}
                contentContainerStyle={styles.railScrollContent}
                showsVerticalScrollIndicator={false}
                role="navigation"
                aria-label="Main menu"
            >
                {navigationGroups.map((group, index) => (
                    <React.Fragment key={group.id}>
                        {index > 0 && <View style={styles.railDivider} />}

                        {group.items.map((item) => {
                            const isActive = isActiveItem(item, pathname);

                            return (
                                <Pressable
                                    key={item.id}
                                    onPress={() => openPage(item.route)}
                                    role="link"
                                    aria-label={item.title}
                                    aria-current={isActive ? 'page' : undefined}
                                    style={({ hovered, pressed }) => [
                                        styles.railItem,
                                        (hovered || pressed) && styles.navItemHover,
                                        isActive && styles.navItemActive,
                                    ]}
                                >
                                    <Icon
                                        name={item.icon}
                                        size={20}
                                        color={isActive ? colors.accent : colors.textMuted}
                                    />

                                    <Text
                                        style={[styles.railText, isActive && styles.navTextActive]}
                                        numberOfLines={1}
                                    >
                                        {item.shortTitle}
                                    </Text>
                                </Pressable>
                            );
                        })}
                    </React.Fragment>
                ))}
            </ScrollView>

            <AccountMenu isSmall={true} />
        </View>
    );
};

export default SidebarRail;
