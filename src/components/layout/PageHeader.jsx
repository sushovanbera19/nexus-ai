import React from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLayout } from '../../context/LayoutContext';
import { useThemedStyles } from '../../context/ThemeContext';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/PageStyles';
import IconButton from '../common/IconButton';

// The bar at the top of every page.
// - backTo: the page the back arrow opens. Without it, phones show the menu.
// - children: replaces the title, for example in the chat
const PageHeader = ({ title, subtitle, backTo, onBack, actions, width, children }) => {
    const styles = useThemedStyles(createStyles);
    const insets = useSafeAreaInsets();
    const { isMobile } = useResponsive();
    const { openDrawer, openPage } = useLayout();

    const hasBack = Boolean(backTo || onBack);

    return (
        <View style={[styles.header, { paddingTop: insets.top }]}>
            <View
                style={[
                    styles.headerRow,
                    isMobile && styles.headerRowMobile,
                    width && !isMobile && { maxWidth: width },
                ]}
            >
                {hasBack && (
                    <IconButton
                        icon="arrow-left"
                        label="Go back"
                        size={isMobile ? 44 : 40}
                        iconSize={22}
                        onPress={onBack || (() => openPage(backTo))}
                    />
                )}

                {isMobile && !hasBack && (
                    <IconButton
                        icon="menu"
                        label="Open menu"
                        size={44}
                        iconSize={23}
                        onPress={openDrawer}
                    />
                )}

                {children || (
                    <View style={styles.headerText}>
                        <Text
                            style={[styles.headerTitle, isMobile && styles.headerTitleMobile]}
                            role="heading"
                            aria-level={1}
                            numberOfLines={1}
                        >
                            {title}
                        </Text>

                        {subtitle && !isMobile && (
                            <Text style={styles.headerSubtitle} numberOfLines={1}>
                                {subtitle}
                            </Text>
                        )}
                    </View>
                )}

                {actions && (
                    <View style={[styles.headerActions, isMobile && styles.headerActionsMobile]}>
                        {actions}
                    </View>
                )}
            </View>
        </View>
    );
};

export default PageHeader;
