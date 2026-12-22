import React, { createContext, useContext, useState } from 'react';
import { router, usePathname } from 'expo-router';

import useStoredState from '../hooks/useStoredState';

const LayoutContext = createContext(null);

// Remembers if the phone menu or the chat search is open,
// and if the laptop sidebar is small
export const LayoutProvider = ({ children }) => {
    const pathname = usePathname();

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isSidebarSmall, setIsSidebarSmall] = useStoredState('sidebar-small', false);

    const openDrawer = () => setIsDrawerOpen(true);

    const closeDrawer = () => setIsDrawerOpen(false);

    // The search window takes the place of the phone menu
    const openSearch = () => {
        closeDrawer();
        setIsSearchOpen(true);
    };

    const closeSearch = () => setIsSearchOpen(false);

    const toggleSidebar = () => setIsSidebarSmall(!isSidebarSmall);

    // Every menu link uses this, so the phone menu always closes
    const openPage = (route) => {
        closeDrawer();

        if (route !== pathname) {
            router.navigate(route);
        }
    };

    return (
        <LayoutContext.Provider
            value={{
                pathname,
                isDrawerOpen,
                openDrawer,
                closeDrawer,
                isSearchOpen,
                openSearch,
                closeSearch,
                isSidebarSmall,
                toggleSidebar,
                openPage,
            }}
        >
            {children}
        </LayoutContext.Provider>
    );
};

export const useLayout = () => {
    const context = useContext(LayoutContext);

    if (!context) {
        throw new Error('useLayout must be used inside LayoutProvider');
    }

    return context;
};
