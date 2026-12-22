import { Platform } from 'react-native';

// Screen widths where the layout changes
//   below 768      phone:  drawer menu, one column
//   768 to 1099    tablet: narrow icon sidebar
//   1100 and up    laptop: full sidebar
export const breakpoints = {
    tablet: 768,
    desktop: 1100,
};

export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
};

export const radius = {
    sm: 6,
    md: 8,
    lg: 10,
    xl: 12,
    pill: 999,
};

export const sidebarWidth = {
    full: 268,
    rail: 88,
};

// Widest that page content and chat messages may grow on a big screen
export const maxContentWidth = 1120;
export const maxChatWidth = 820;
export const maxHomeWidth = 1040;

// Every page header has the same height, so nothing jumps between pages
export const headerHeight = {
    mobile: 60,
    desktop: 72,
};

export const monoFont = Platform.select({
    ios: 'Menlo',
    android: 'monospace',
    default: "Consolas, 'Cascadia Mono', Menlo, monospace",
});

// Stretches a view over everything behind it
export const fill = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
};
