import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    useWindowDimensions,
    View,
} from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/ComposerMenuStyles';
import { hasTouch } from '../../utils/device';
import Icon from '../common/Icon';

const GAP = 8;
const EDGE = 10;

const itemMatches = (item, search) =>
    `${item.title} ${item.description}`.toLowerCase().includes(search);

// The + menu. It is as wide as the message box and opens next to it.
// - anchor: where the message box is, from useAnchor
// - items: [{ id, title, description, icon, color, shortcut, isSelected, onPress }]
// - moreItems are only shown when they match the search
const ComposerMenu = ({ anchor, items, moreItems = [], onClose }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const screen = useWindowDimensions();
    const isTouch = hasTouch();

    const [searchText, setSearchText] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);

    const search = searchText.trim().toLowerCase();
    const shownItems = search === ''
        ? items
        : [...items, ...moreItems].filter((item) => itemMatches(item, search));

    const bottomOfBox = anchor.y + anchor.height + GAP;
    const roomBelow = screen.height - bottomOfBox - EDGE;
    const opensUp = anchor.y - GAP - EDGE >= roomBelow;

    const choose = (item) => {
        onClose();

        // iPhones need the first window to be gone before a second one opens
        if (Platform.OS === 'ios') {
            setTimeout(item.onPress, 350);
        } else {
            item.onPress();
        }
    };

    const changeSearch = (text) => {
        setSearchText(text);
        setActiveIndex(0);
    };

    // Arrow keys and Enter, for people with a keyboard
    const handleKeyPress = (event) => {
        const { key } = event.nativeEvent;
        const step = { ArrowDown: 1, ArrowUp: -1 }[key];

        if (step && shownItems.length > 0) {
            event.preventDefault();
            setActiveIndex((activeIndex + step + shownItems.length) % shownItems.length);
        }
    };

    const chooseActive = () => {
        if (shownItems[activeIndex]) {
            choose(shownItems[activeIndex]);
        }
    };

    const menu = (
        <View
            role="menu"
            aria-label="Add files and tools"
            style={[
                styles.menu,
                { marginLeft: anchor.x, width: anchor.width },
                !opensUp && { maxHeight: roomBelow },
            ]}
        >
            <ScrollView
                style={styles.list}
                contentContainerStyle={styles.listContent}
                keyboardShouldPersistTaps="handled"
            >
                {shownItems.map((item, index) => (
                    <Pressable
                        key={item.id}
                        role="menuitem"
                        aria-label={item.title}
                        onPress={() => choose(item)}
                        onHoverIn={() => setActiveIndex(index)}
                        style={({ pressed }) => [
                            styles.item,
                            isTouch && styles.itemTouch,
                            (pressed || (!isTouch && index === activeIndex)) && styles.itemActive,
                        ]}
                    >
                        <Icon name={item.icon} size={20} color={colors[item.color || 'textSecondary']} />

                        <View style={styles.itemText}>
                            <Text style={styles.itemTitle} numberOfLines={1}>
                                {item.title}
                            </Text>
                            <Text style={styles.itemDescription} numberOfLines={1}>
                                {item.description}
                            </Text>
                        </View>

                        {item.shortcut && !isTouch && (
                            <Text style={styles.shortcut}>
                                {item.shortcut}
                            </Text>
                        )}

                        {item.isSelected && (
                            <Icon name="check" size={18} color={colors.accent} />
                        )}
                    </Pressable>
                ))}

                {shownItems.length === 0 && (
                    <Text style={styles.nothing}>
                        Nothing found.
                    </Text>
                )}
            </ScrollView>

            <TextInput
                value={searchText}
                onChangeText={changeSearch}
                onKeyPress={handleKeyPress}
                onSubmitEditing={chooseActive}
                placeholder="Type to search tools and prompts"
                placeholderTextColor={colors.textMuted}
                aria-label="Search tools and prompts"
                autoFocus={!isTouch}
                autoCorrect={false}
                style={styles.search}
            />
        </View>
    );

    return (
        <Modal
            visible={true}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
            statusBarTranslucent={true}
            navigationBarTranslucent={true}
        >
            <KeyboardAvoidingView behavior="padding" style={styles.layer}>
                <Pressable
                    style={styles.backdrop}
                    onPress={onClose}
                    tabIndex={-1}
                    aria-label="Close menu"
                />

                <View
                    pointerEvents="box-none"
                    style={opensUp
                        ? [styles.above, { paddingBottom: screen.height - anchor.y + GAP }]
                        : { paddingTop: bottomOfBox }}
                >
                    {menu}
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

export default ComposerMenu;
