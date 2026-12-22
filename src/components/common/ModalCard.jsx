import React from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Pressable,
    ScrollView,
    Text,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useThemedStyles } from '../../context/ThemeContext';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/CommonStyles';
import IconButton from './IconButton';

// A card in the middle of the screen, or a sheet at the bottom on phones.
// "topContent" stays in place while the rest scrolls.
// "isTall" keeps the same height when the content changes.
const ModalCard = ({
    isOpen,
    title,
    subtitle,
    width = 480,
    isTall = false,
    topContent,
    onClose,
    footer,
    children,
}) => {
    const styles = useThemedStyles(createStyles);
    const { isMobile, height } = useResponsive();
    const insets = useSafeAreaInsets();

    return (
        <Modal
            visible={isOpen}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
            statusBarTranslucent={true}
            navigationBarTranslucent={true}
        >
            <KeyboardAvoidingView
                behavior="padding"
                style={[styles.modalScreen, isMobile && styles.modalScreenMobile]}
            >
                {/* Tap outside to close */}
                <Pressable
                    style={styles.modalBackdrop}
                    onPress={onClose}
                    tabIndex={-1}
                    aria-label="Close"
                />

                <View
                    style={[
                        styles.modalCard,
                        { maxWidth: width, maxHeight: height * 0.88 },
                        isTall && { height: Math.min(height * 0.88, 640) },
                        isMobile && styles.modalSheet,
                        isMobile && { paddingBottom: Math.max(insets.bottom, 16) },
                    ]}
                >
                    <View style={styles.modalHeader}>
                        <View style={styles.modalTitleBox}>
                            <Text style={styles.modalTitle} role="heading" aria-level={2}>
                                {title}
                            </Text>

                            {subtitle && (
                                <Text style={styles.modalSubtitle}>
                                    {subtitle}
                                </Text>
                            )}
                        </View>

                        <IconButton icon="x" label="Close" onPress={onClose} size={36} />
                    </View>

                    {topContent && (
                        <View style={styles.modalTop}>
                            {topContent}
                        </View>
                    )}

                    {children && (
                        <ScrollView
                            style={[styles.modalBody, isTall && styles.modalBodyTall]}
                            contentContainerStyle={[
                                styles.modalBodyContent,
                                !footer && styles.modalBodyLast,
                            ]}
                            keyboardShouldPersistTaps="handled"
                        >
                            {children}
                        </ScrollView>
                    )}

                    {footer && (
                        <View style={styles.modalFooter}>
                            {footer}
                        </View>
                    )}
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

export default ModalCard;
