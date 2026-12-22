import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/PaneStyles';
import { formatWhen, plainText } from '../../utils/format';
import Icon from '../common/Icon';

// One note in the list
const NoteCard = ({ note, isActive, onOpen }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    const title = note.title.trim() || 'Untitled note';

    return (
        <Pressable
            onPress={onOpen}
            role="button"
            aria-label={`Open note: ${title}`}
            aria-current={isActive ? 'true' : undefined}
            style={({ hovered, pressed }) => [
                styles.listItem,
                (hovered || pressed) && styles.listItemHover,
                isActive && styles.listItemActive,
            ]}
        >
            <View style={styles.listItemText}>
                <View style={styles.listItemTitleRow}>
                    {note.isPinned && <Icon name="pin" size={14} color={colors.accent} />}
                    <Text style={styles.listItemTitle} numberOfLines={1}>
                        {title}
                    </Text>
                </View>

                <Text style={styles.listItemPreview} numberOfLines={1}>
                    {plainText(note.text) || 'No text yet'}
                </Text>

                <Text style={styles.listItemMeta}>
                    {formatWhen(note.updatedAt)}
                </Text>
            </View>
        </Pressable>
    );
};

export default NoteCard;
