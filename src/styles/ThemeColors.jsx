// Every colour in Nexus AI comes from this file.
// To change how the app looks, change the values here and nowhere else.

export const darkColors = {
    // Backgrounds
    background: '#111514',
    surface: '#181D1C',
    surfaceHover: '#212827',
    surfaceInput: '#1A201F',
    sidebar: '#0C100F',

    // Lines
    border: '#29312F',
    borderStrong: '#3D4846',

    // Text
    text: '#ECEFEE',
    textSecondary: '#B2BBB8',
    textMuted: '#8A9592',

    // Brand colour: buttons and highlights
    primary: '#23796A',
    primaryHover: '#2A8776',
    onPrimary: '#FFFFFF',
    accent: '#74C2B1',
    accentSoft: '#74C2B12E',
    accentSoftSolid: '#1C2B28',
    navActive: '#1F2927',
    accentBorder: '#3A5F57',

    // The logo: the letter N
    logoLine: '#ECEFEE',
    logoAccent: '#74C2B1',

    // Messages
    userBubble: '#1B2321',
    userBubbleText: '#ECEFEE',

    // Feedback
    success: '#5BD68A',
    successSoft: '#15301F',
    warning: '#E5B061',
    warningSoft: '#2D2415',
    danger: '#F98080',
    dangerSoft: '#381C20',
    dangerSolid: '#D63A4A',

    // Icons in the + menu
    toolCyan: '#4CC9F0',
    toolBlue: '#5B9DFF',
    toolGreen: '#2CC295',

    // Icons of projects
    project: {
        green: '#5DBFA8',
        blue: '#7FB0E6',
        violet: '#AFA0E3',
        amber: '#D9AE6A',
        red: '#E39A96',
        grey: '#A9B4B1',
    },

    // Code blocks
    codeBackground: '#0C100F',
    codeHeader: '#161B1A',
    codeText: '#E1EAE5',
    codeKeyword: '#C5A5FF',
    codeString: '#8FD8A8',
    codeNumber: '#F4BA7D',
    codeComment: '#82948C',

    // Layers
    overlay: 'rgba(4,10,8,0.64)',
    shadow: '0px 12px 32px rgba(0,0,0,0.45)',
};

export const lightColors = {
    // Backgrounds
    background: '#F7F8F8',
    surface: '#FFFFFF',
    surfaceHover: '#ECEFEE',
    surfaceInput: '#FFFFFF',
    sidebar: '#16201E',

    // Lines
    border: '#DEE3E1',
    borderStrong: '#C0C9C6',

    // Text
    text: '#17201E',
    textSecondary: '#46524F',
    textMuted: '#5F6B68',

    // Brand colour: buttons and highlights
    primary: '#1B6558',
    primaryHover: '#155449',
    onPrimary: '#FFFFFF',
    accent: '#1B6558',
    accentSoft: '#1B655824',
    accentSoftSolid: '#E6EFED',
    navActive: '#E6EFED',
    accentBorder: '#A3C4BC',

    // The logo: the letter N
    logoLine: '#17201E',
    logoAccent: '#1B6558',

    // Messages
    userBubble: '#EDF1F0',
    userBubbleText: '#17201E',

    // Feedback
    success: '#157A3C',
    successSoft: '#E2F5E9',
    warning: '#9A4708',
    warningSoft: '#FDEBDC',
    danger: '#C22D3C',
    dangerSoft: '#FDE8EA',
    dangerSolid: '#CF2E3E',

    // Icons in the + menu
    toolCyan: '#0B7FA8',
    toolBlue: '#2563EB',
    toolGreen: '#0F8A5F',

    // Icons of projects
    project: {
        green: '#1B6558',
        blue: '#2A62A0',
        violet: '#5B4AA3',
        amber: '#85570F',
        red: '#A03E3A',
        grey: '#55615E',
    },

    // Code blocks
    codeBackground: '#F3F5F5',
    codeHeader: '#E6EAE9',
    codeText: '#1E2C27',
    codeKeyword: '#7639C0',
    codeString: '#1A7541',
    codeNumber: '#A35105',
    codeComment: '#5F7068',

    // Layers
    overlay: 'rgba(12,30,25,0.45)',
    shadow: '0px 12px 32px rgba(16,44,36,0.16)',
};

// The sidebar is dark in both themes, so it has its own colours.
// Everything that is not in this list comes from the dark theme.
export const sidebarColors = {
    ...darkColors,
    background: '#16201E',
    sidebar: '#16201E',
    surface: '#1D2927',
    surfaceHover: '#202D2A',
    navActive: '#293936',
    border: '#2A3835',
    borderStrong: '#435450',
    textSecondary: '#C2CBC8',
    textMuted: '#93A09C',
};
