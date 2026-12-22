import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { Stack, usePathname } from 'expo-router';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import iconFont from '@react-native-vector-icons/lucide/fonts/Lucide.ttf';

import AppLayout from '../src/components/layout/AppLayout';
import { ConversationProvider } from '../src/context/ConversationContext';
import { LayoutProvider } from '../src/context/LayoutContext';
import { ThemeProvider, useTheme } from '../src/context/ThemeContext';
import { ToastProvider } from '../src/context/ToastContext';

// Every page of the app, with the name shown in the browser tab
const pages = [
    /* Chat */
    { name: 'index', title: 'Chat' },
    { name: 'chat-history', title: 'Chat History' },
    { name: 'projects', title: 'Projects' },
    { name: 'project', title: 'Project' },

    /* Tools */
    { name: 'prompts', title: 'Prompt Library' },
    { name: 'agents', title: 'AI Agents' },
    { name: 'document-chat', title: 'Document Chat' },
    { name: 'images', title: 'Image Generation' },
    { name: 'notes', title: 'Notes' },

    /* AI Models */
    { name: 'model-selection', title: 'Model Selection' },
    { name: 'model-management', title: 'Model Management' },

    /* Account */
    { name: 'plans', title: 'Plans' },
    { name: 'usage-dashboard', title: 'Usage Dashboard' },
    { name: 'settings', title: 'Settings' },
    { name: 'appearance', title: 'Appearance' },
    { name: 'profile', title: 'Profile' },
    { name: 'edit-profile', title: 'Edit Profile' },
    { name: 'security', title: 'Security' },
    { name: 'sessions', title: 'Active Sessions' },

    /* Authentication */
    { name: 'login', title: 'Login' },
    { name: 'register', title: 'Sign up' },
    { name: 'forgot-password', title: 'Reset Password' },

    { name: '+not-found', title: 'Page not found' },
];

const Pages = () => {
    const { colors, isDark, isThemeLoaded } = useTheme();
    const pathname = usePathname();

    // Load the icons first. If that fails, the app still opens.
    const [areIconsLoaded, iconError] = useFonts({ Lucide: iconFont });
    const areIconsReady = areIconsLoaded || iconError !== null;

    // Show the page name in the browser tab
    useEffect(() => {
        if (Platform.OS === 'web') {
            const name = pathname === '/' ? 'index' : pathname.slice(1);
            const page = pages.find((item) => item.name === name);

            document.title = `${page ? page.title : 'Page not found'} · Nexus AI`;
        }
    }, [pathname]);

    // Wait for the saved theme, so the wrong colours never flash
    if (!isThemeLoaded || !areIconsReady) {
        return null;
    }

    return (
        <>
            <StatusBar style={isDark ? 'light' : 'dark'} />

            <AppLayout>
                <Stack
                    screenOptions={{
                        headerShown: false,
                        animation: 'slide_from_right',
                        contentStyle: { backgroundColor: colors.background },
                    }}
                >
                    {/* dangerouslySingular keeps one copy of each page, so
                        opening the same page again does not stack it twice */}
                    {pages.map((page) => (
                        <Stack.Screen
                            key={page.name}
                            name={page.name}
                            dangerouslySingular={true}
                        />
                    ))}
                </Stack>
            </AppLayout>
        </>
    );
};

const RootLayout = () => {
    return (
        <ThemeProvider>
            <ToastProvider>
                <LayoutProvider>
                    <ConversationProvider>
                        <Pages />
                    </ConversationProvider>
                </LayoutProvider>
            </ToastProvider>
        </ThemeProvider>
    );
};

export default RootLayout;
