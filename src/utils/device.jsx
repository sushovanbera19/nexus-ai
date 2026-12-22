import { Platform } from 'react-native';

const firstMatch = (text, choices, fallback) =>
    (choices.find(([pattern]) => pattern.test(text)) || [null, fallback])[1];

// True on phones and tablets, also when they use the website
export const hasTouch = () =>
    Platform.OS !== 'web' || window.matchMedia('(pointer: coarse)').matches;

// A readable name for the device the app runs on now
export const thisDevice = () => {
    if (Platform.OS !== 'web') {
        return {
            device: Platform.OS === 'ios' ? 'iPhone or iPad' : 'Android device',
            app: 'Nexus AI app',
            icon: 'smartphone',
        };
    }

    const agent = navigator.userAgent;

    return {
        device: firstMatch(agent, [
            [/Android/, 'Android device'],
            [/iPhone|iPad/, 'iPhone or iPad'],
            [/Windows/, 'Windows computer'],
            [/Mac/, 'Mac'],
            [/Linux/, 'Linux computer'],
        ], 'This computer'),
        app: firstMatch(agent, [
            [/Edg/, 'Edge'],
            [/OPR/, 'Opera'],
            [/Firefox/, 'Firefox'],
            [/Chrome/, 'Chrome'],
            [/Safari/, 'Safari'],
        ], 'Browser'),
        icon: /Android|iPhone/.test(agent) ? 'smartphone' : 'laptop',
    };
};
