import React from 'react';
import {
    Modal,
    Platform,
    Pressable,
    ScrollView,
    Text,
    useWindowDimensions,
    View,
} from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';
import Icon from './Icon';

const GAP = 6;
const EDGE = 10;

// A small menu that opens next to a button. Use it together with useAnchor.
// items: [{ id, title, subtitle, icon, isSelected, isDanger, onPress }]
// An item like { id: 'line', isDivider: true } draws a thin line.
const PopoverMenu = ({ anchor, title, items, width = 230, align = 'right', onClose }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const screen = useWindowDimensions();

    if (!anchor) {
        return null;
    }

    // Keep the menu inside the screen
    const menuWidth = Math.min(width, screen.width - EDGE * 2);
    const wantedLeft = align === 'right'
        ? anchor.x + anchor.width - menuWidth
        : anchor.x;
    const left = Math.min(
        Math.max(wantedLeft, EDGE),
        screen.width - menuWidth - EDGE
    );

    // Open upwards when the button is in the lower half of the screen
    const opensUp = anchor.y + anchor.height / 2 > screen.height / 2;
    const bottomOfButton = anchor.y + anchor.height + GAP;

    const position = opensUp
        ? {
            bottom: screen.height - anchor.y + GAP,
            maxHeight: anchor.y - GAP - EDGE,
        }
        : {
            top: bottomOfButton,
            maxHeight: screen.height - bottomOfButton - EDGE,
        };

    const choose = (item) => {
        onClose();

        // iPhones need the first window to be gone before a second one opens
        if (Platform.OS === 'ios') {
            setTimeout(item.onPress, 350);
        } else {
            item.onPress();
        }
    };

    return (
        <Modal
            visible={true}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
            statusBarTranslucent={true}
            navigationBarTranslucent={true}
        >
            <Pressable
                style={styles.popoverBackdrop}
                onPress={onClose}
                tabIndex={-1}
                aria-label="Close menu"
            />

            <View role="menu" style={[styles.popover, { width: menuWidth, left }, position]}>
                <ScrollView contentContainerStyle={styles.popoverContent}>
                    {title && (
                        <Text style={styles.popoverTitle}>
                            {title}
                        </Text>
                    )}

                    {items.map((item) => (
                        item.isDivider ? (
                            <View key={item.id} style={styles.popoverDivider} />
                        ) : (
                            <Pressable
                                key={item.id}
                                role="menuitem"
                                aria-label={item.title}
                                onPress={() => choose(item)}
                                style={({ hovered, pressed }) => [
                                    styles.popoverItem,
                                    item.isSelected && styles.popoverItemSelected,
                                    hovered && styles.popoverItemHover,
                                    pressed && styles.pressed,
                                ]}
                            >
                                {item.icon && (
                                    <Icon
                                        name={item.icon}
                                        size={18}
                                        color={item.isDanger ? colors.danger : colors.textSecondary}
                                    />
                                )}

                                <View style={styles.popoverItemText}>
                                    <Text
                                        style={[
                                            styles.popoverItemTitle,
                                            item.isDanger && styles.dangerText,
                                        ]}
                                        numberOfLines={1}
                                    >
                                        {item.title}
                                    </Text>

                                    {item.subtitle && (
                                        <Text style={styles.popoverItemSubtitle} numberOfLines={1}>
                                            {item.subtitle}
                                        </Text>
                                    )}
                                </View>

                                {item.isSelected && (
                                    <Icon name="check" size={18} color={colors.accent} />
                                )}
                            </Pressable>
                        )
                    ))}
                </ScrollView>
            </View>
        </Modal>
    );
};

export default PopoverMenu;
