import AsyncStorage from '@react-native-async-storage/async-storage';

// Remembers things on this device only, the way a browser remembers a setting.
// Nothing here is sent anywhere.

const PREFIX = 'nexus-ai/';

export const readStorage = async (key) => {
    try {
        const text = await AsyncStorage.getItem(PREFIX + key);
        return text === null ? null : JSON.parse(text);
    } catch {
        // Unreadable data is treated as "nothing saved"
        return null;
    }
};

export const writeStorage = async (key, value) => {
    try {
        await AsyncStorage.setItem(PREFIX + key, JSON.stringify(value));
        return true;
    } catch {
        // The device may be full or storage may be turned off.
        // The app still works, it just won't remember this change.
        return false;
    }
};

export const removeStorage = async (keys) => {
    try {
        await Promise.all(
            keys.map((key) => AsyncStorage.removeItem(PREFIX + key))
        );
        return true;
    } catch {
        return false;
    }
};
