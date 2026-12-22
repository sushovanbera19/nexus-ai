import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useLayout } from '../../context/LayoutContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import navigationGroups, { isActiveItem } from '../../data/navigationItems';
import createStyles from '../../styles/SidebarStyles';
import Icon from '../common/Icon';
import SidebarProjects from '../projects/SidebarProjects';

// In a low window the open page could be out of sight, so scroll to it (web)
const scrollToItem = (item) => {
    item?.scrollIntoView?.({ block: 'nearest' });
};

// One page link: a row, or half a row with a short name
const NavigationLink = ({ item, isTile, isDrawer }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { pathname, openPage } = useLayout();
    const isActive = isActiveItem(item, pathname);

    return (
        <Pressable
            ref={isActive && !isDrawer ? scrollToItem : undefined}
            onPress={() => openPage(item.route)}
            role="link"
            aria-label={item.title}
            aria-current={isActive ? 'page' : undefined}
            style={({ hovered, pressed }) => [
                isTile ? styles.navTile : styles.navItem,
                isDrawer && (isTile ? styles.navTileDrawer : styles.navItemDrawer),
                (hovered || pressed) && styles.navItemHover,
                isActive && styles.navItemActive,
            ]}
        >
            <Icon
                name={item.icon}
                size={18}
                color={isActive ? colors.accent : colors.textMuted}
            />

            <Text
                style={[
                    isTile ? styles.navTileText : styles.navText,
                    isActive && styles.navTextActive,
                ]}
                numberOfLines={1}
            >
                {isTile ? item.shortTitle : item.title}
            </Text>
        </Pressable>
    );
};

// The page links in the sidebar and the phone menu
const NavigationList = ({ isDrawer }) => {
    const styles = useThemedStyles(createStyles);
    const groups = navigationGroups.filter((group) => !group.isInAccountMenu);

    return (
        <View role="navigation" aria-label="Main menu">
            {groups.map((group) => (
                <View key={group.id} style={styles.navGroup}>
                    {group.title && (
                        <Text style={styles.navGroupTitle}>
                            {group.title}
                        </Text>
                    )}

                    <View style={group.isGrid ? styles.navGrid : styles.navRows}>
                        {group.items.map((item) => (item.id === 'projects' ? (
                            <SidebarProjects key={item.id} isDrawer={isDrawer} />
                        ) : (
                            <NavigationLink
                                key={item.id}
                                item={item}
                                isTile={group.isGrid}
                                isDrawer={isDrawer}
                            />
                        )))}
                    </View>
                </View>
            ))}
        </View>
    );
};

export default NavigationList;
