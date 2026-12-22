import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import useCopy from '../../hooks/useCopy';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/PaneStyles';
import { countLabel } from '../../utils/format';
import Button from '../common/Button';
import IconButton from '../common/IconButton';
import Markdown from '../common/Markdown';
import SegmentedControl from '../common/SegmentedControl';

const modes = [
    { id: 'write', title: 'Write', icon: 'pencil' },
    { id: 'read', title: 'Preview', icon: 'eye' },
];

// Writes one note. Every change is saved right away.
const NoteEditor = ({ note, onChange, onTogglePin, onUseInChat, onDelete }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { isMobile } = useResponsive();
    const { isCopied, copy } = useCopy();

    const [mode, setMode] = useState('write');

    const words = note.text.split(/\s+/).filter(Boolean).length;
    const hasText = note.text.trim() !== '';

    return (
        <View style={styles.detailPane}>
            <View style={[styles.detailHeader, isMobile && styles.detailHeaderMobile]}>
                <View style={[styles.switcher, isMobile && { flex: 1, width: 'auto' }]}>
                    <SegmentedControl
                        label="Write or preview"
                        options={isMobile ? modes.map(({ id, title }) => ({ id, title })) : modes}
                        value={mode}
                        onChange={setMode}
                    />
                </View>

                {!isMobile && <View style={{ flex: 1 }} />}

                <IconButton
                    icon={note.isPinned ? 'pin-off' : 'pin'}
                    label={note.isPinned ? 'Unpin note' : 'Pin note'}
                    color={note.isPinned ? colors.accent : undefined}
                    onPress={onTogglePin}
                />
                <IconButton
                    icon={isCopied ? 'check' : 'copy'}
                    label={isCopied ? 'Copied' : 'Copy note'}
                    color={isCopied ? colors.success : undefined}
                    disabled={!hasText}
                    onPress={() => copy(note.text)}
                />
                <IconButton icon="trash-2" label="Delete note" onPress={onDelete} />
            </View>

            <View style={[styles.noteBody, isMobile && styles.noteBodyMobile]}>
                <TextInput
                    value={note.title}
                    onChangeText={(title) => onChange({ title })}
                    placeholder="Note title"
                    placeholderTextColor={colors.textMuted}
                    aria-label="Note title"
                    maxLength={100}
                    style={styles.noteTitle}
                />

                {mode === 'write' ? (
                    <TextInput
                        value={note.text}
                        onChangeText={(text) => onChange({ text })}
                        placeholder="Write your note. You can use **bold**, # headings and - lists."
                        placeholderTextColor={colors.textMuted}
                        aria-label="Note text"
                        multiline={true}
                        autoFocus={!hasText && !isMobile}
                        style={styles.noteInput}
                    />
                ) : (
                    <ScrollView
                        style={styles.noteScroll}
                        contentContainerStyle={{ paddingBottom: 24 }}
                    >
                        {hasText ? (
                            <Markdown text={note.text} />
                        ) : (
                            <Text style={styles.paperText}>
                                Nothing to show yet. Switch to Write and add some text.
                            </Text>
                        )}
                    </ScrollView>
                )}

                <View style={styles.noteFooter}>
                    <Text style={styles.detailMeta}>
                        {`${countLabel(words, 'word')} · Saved on this device`}
                    </Text>

                    <Button
                        title="Use in chat"
                        icon="message-circle"
                        variant="secondary"
                        isSmall={true}
                        disabled={!hasText}
                        onPress={onUseInChat}
                    />
                </View>
            </View>
        </View>
    );
};

export default NoteEditor;
