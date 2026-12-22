import React, {
    createContext,
    useContext,
    useEffect,
    useMemo,
} from 'react';
import { Platform, useColorScheme } from 'react-native';

import * as SystemUI from 'expo-system-ui';

import useStoredState from '../hooks/useStoredState';
import { darkColors, lightColors, sidebarColors } from '../styles/ThemeColors';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
    // What the phone or computer is set to
    const deviceScheme = useColorScheme();

    // What the person picked on the Appearance page: light, dark or system
    const [themeChoice, setThemeChoice, isThemeLoaded] = useStoredState('theme', 'dark');

    const isDark = themeChoice === 'system'
        ? deviceScheme === 'dark'
        : themeChoice === 'dark';

    const colors = isDark ? darkColors : lightColors;

    // Colour the area behind the app too, so there is no white flash.
    // On the web this also switches the scrollbars to light or dark.
    useEffect(() => {
        SystemUI.setBackgroundColorAsync(colors.background).catch(() => {});

        if (Platform.OS === 'web') {
            document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
            document.documentElement.style.scrollbarColor = `${colors.borderStrong} transparent`;
            document.body.style.backgroundColor = colors.background;
        }
    }, [colors, isDark]);

    const value = useMemo(() => ({
        themeChoice,
        setThemeChoice,
        isThemeLoaded,
        isDark,
        colors,
    }), [themeChoice, setThemeChoice, isThemeLoaded, isDark, colors]);

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};

// Gives everything inside it the colours of the green sidebar
export const SidebarTheme = ({ children }) => {
    const theme = useTheme();

    const value = useMemo(() => ({
        ...theme,
        colors: sidebarColors,
        appTheme: theme.appTheme || theme,
    }), [theme]);

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};

// Goes back to the normal colours, for windows that open from the sidebar
export const AppTheme = ({ children }) => {
    const theme = useTheme();

    return (
        <ThemeContext.Provider value={theme.appTheme || theme}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error('useTheme must be used inside ThemeProvider');
    }

    return context;
};

// Each style file exports a function that takes the colours and returns styles.
// This keeps one copy per theme, so the styles are only built once.
const styleCache = new WeakMap();

const getStyles = (createStyles, colors) => {
    if (!styleCache.has(createStyles)) {
        styleCache.set(createStyles, new Map());
    }

    const stylesByTheme = styleCache.get(createStyles);

    if (!stylesByTheme.has(colors)) {
        stylesByTheme.set(colors, createStyles(colors));
    }

    return stylesByTheme.get(colors);
};

export const useThemedStyles = (createStyles) => {
    const { colors } = useTheme();

    return getStyles(createStyles, colors);
};
