import { useEffect } from 'react';
import { BackHandler, Platform } from 'react-native';

// Closes something with the back button on Android or the Escape key on the web
const useCloseOnBack = (onClose) => {
    useEffect(() => {
        if (Platform.OS === 'web') {
            const handleKey = (event) => {
                if (event.key === 'Escape') {
                    onClose();
                }
            };

            document.addEventListener('keydown', handleKey);

            return () => document.removeEventListener('keydown', handleKey);
        }

        const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
            onClose();
            return true;
        });

        return () => subscription.remove();
    }, [onClose]);
};

export default useCloseOnBack;
