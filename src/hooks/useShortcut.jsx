import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';

// Runs a function for Ctrl + a letter (Cmd on a Mac). Only in the browser.
const useShortcut = ({ letter, isActive, onPress }) => {
    const latestOnPress = useRef(onPress);

    useEffect(() => {
        latestOnPress.current = onPress;
    }, [onPress]);

    useEffect(() => {
        if (Platform.OS !== 'web' || !isActive) {
            return undefined;
        }

        const handleKeyDown = (event) => {
            const isShortcut = (event.ctrlKey || event.metaKey)
                && !event.shiftKey
                && !event.altKey
                && event.key.toLowerCase() === letter;

            if (isShortcut) {
                event.preventDefault();
                latestOnPress.current();
            }
        };

        // "true": hear the key before the text box does, because it stops there
        document.addEventListener('keydown', handleKeyDown, true);

        return () => document.removeEventListener('keydown', handleKeyDown, true);
    }, [letter, isActive]);
};

export default useShortcut;
