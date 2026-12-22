import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';
import { Animated, Platform, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Icon from '../components/common/Icon';
import createStyles from '../styles/ToastStyles';
import { createId } from '../utils/format';
import { useTheme, useThemedStyles } from './ThemeContext';

const ToastContext = createContext(null);

const TOAST_TIME = 3400;

const toastIcons = {
    success: 'circle-check',
    info: 'info',
    error: 'circle-alert',
};

const Toast = ({ toast }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const insets = useSafeAreaInsets();
    const [progress] = useState(() => new Animated.Value(0));

    // Slide in from the top
    useEffect(() => {
        Animated.timing(progress, {
            toValue: 1,
            duration: 180,
            useNativeDriver: Platform.OS !== 'web',
        }).start();
    }, [progress]);

    const iconColor = {
        success: colors.success,
        info: colors.accent,
        error: colors.danger,
    }[toast.type];

    return (
        <View style={[styles.toastArea, { top: insets.top + 14 }]}>
            <Animated.View
                role="status"
                aria-live="polite"
                style={[
                    styles.toast,
                    {
                        opacity: progress,
                        transform: [{
                            translateY: progress.interpolate({
                                inputRange: [0, 1],
                                outputRange: [-14, 0],
                            }),
                        }],
                    },
                ]}
            >
                <Icon name={toastIcons[toast.type]} size={19} color={iconColor} />

                <Text style={styles.toastText}>
                    {toast.message}
                </Text>
            </Animated.View>
        </View>
    );
};

// Short messages at the top of the screen, like "Copied"
export const ToastProvider = ({ children }) => {
    const [toast, setToast] = useState(null);
    const timerRef = useRef(null);

    // type: success, info or error
    const showToast = useCallback((message, type = 'success') => {
        clearTimeout(timerRef.current);
        setToast({ id: createId(), message, type });
        timerRef.current = setTimeout(() => setToast(null), TOAST_TIME);
    }, []);

    useEffect(() => () => clearTimeout(timerRef.current), []);

    return (
        <ToastContext.Provider value={showToast}>
            {children}
            {toast && <Toast key={toast.id} toast={toast} />}
        </ToastContext.Provider>
    );
};

// const showToast = useToast();  showToast('Copied');
export const useToast = () => {
    const showToast = useContext(ToastContext);

    if (!showToast) {
        throw new Error('useToast must be used inside ToastProvider');
    }

    return showToast;
};
