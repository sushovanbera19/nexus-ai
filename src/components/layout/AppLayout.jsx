import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLayout } from '../../context/LayoutContext';
import { SidebarTheme, useThemedStyles } from '../../context/ThemeContext';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/SidebarStyles';
import ChatSidebar from '../chat/ChatSidebar';
import SearchChatsModal from '../history/SearchChatsModal';
import MobileDrawer from './MobileDrawer';
import SidebarRail from './SidebarRail';

// Pages without a sidebar
const authPages = ['/login', '/register', '/forgot-password'];

// Its own component, so the styles get the sidebar colours
const FullSidebar = () => {
    const styles = useThemedStyles(createStyles);
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.sidebar, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            <ChatSidebar />
        </View>
    );
};

// The frame around every page: sidebar on the left, page on the right.
// Phones get the menu that slides in instead.
const AppLayout = ({ children }) => {
    const styles = useThemedStyles(createStyles);
    const { isMobile, isDesktop } = useResponsive();
    const { pathname, isDrawerOpen, isSearchOpen, isSidebarSmall } = useLayout();

    const hasSidebar = !authPages.includes(pathname);
    const showsFullSidebar = isDesktop && !isSidebarSmall;

    return (
        <View style={styles.app}>
            {hasSidebar && !isMobile && (
                <SidebarTheme>
                    {showsFullSidebar ? <FullSidebar /> : <SidebarRail />}
                </SidebarTheme>
            )}

            <View style={styles.main}>
                {children}
            </View>

            {hasSidebar && !showsFullSidebar && isDrawerOpen && (
                <SidebarTheme>
                    <MobileDrawer />
                </SidebarTheme>
            )}

            {hasSidebar && isSearchOpen && <SearchChatsModal />}
        </View>
    );
};

export default AppLayout;
