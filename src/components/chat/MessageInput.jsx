import React, { useRef, useState } from 'react';

import {
    View,
    Text,
    Platform,
    Pressable,
} from 'react-native';

import { useLayout } from '../../context/LayoutContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import chatTools, { findTool } from '../../data/chatTools';
import useAnchor from '../../hooks/useAnchor';
import useAppData from '../../hooks/useAppData';
import useFileDrop from '../../hooks/useFileDrop';
import useResponsive from '../../hooks/useResponsive';
import useShortcut from '../../hooks/useShortcut';
import createStyles from '../../styles/MessageInputStyles';
import { hasTouch } from '../../utils/device';
import {
    browserFilesToFiles,
    MAX_FILES,
    pickFiles,
    pickPhotos,
    takePhoto,
} from '../../utils/files';
import { shorten } from '../../utils/format';
import AutoGrowInput from '../common/AutoGrowInput';
import Button from '../common/Button';
import Icon from '../common/Icon';
import IconButton from '../common/IconButton';
import PopoverMenu from '../common/PopoverMenu';
import AttachmentList from './AttachmentList';
import ComposerMenu from './ComposerMenu';
import LibraryModal from './LibraryModal';
import SketchModal from './SketchModal';

// The box where you type. Used by the chat and by Document Chat.
// - onSend gets { text, attachments, tool }
// - isReplying shows the Stop button instead of Send
const MessageInput = ({
    initialText = '',
    onSend,
    onStop,
    isReplying = false,
    placeholder,
    hasTools = true,
    autoFocus = false,
    onOpenPrompts,
}) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const showToast = useToast();
    const { pathname } = useLayout();
    const { isMobile } = useResponsive();
    const { data: preferences } = useAppData('preferences');
    const { data: prompts } = useAppData('prompts');
    const { anchorRef, anchor, openAnchor, closeAnchor } = useAnchor();
    const {
        anchorRef: boxRef,
        anchor: menuAnchor,
        openAnchor: openMenu,
        closeAnchor: closeMenu,
    } = useAnchor();
    const inputRef = useRef(null);

    const [text, setText] = useState(initialText);
    const [files, setFiles] = useState([]);
    const [toolId, setToolId] = useState(null);
    // "library", "sketch" or null
    const [openWindow, setOpenWindow] = useState(null);
    const [isFocused, setIsFocused] = useState(false);

    const tool = findTool(toolId);
    const isChatOpen = hasTools && pathname === '/';
    const canSend = !isReplying && (text.trim() !== '' || files.length > 0);
    const sendsWithEnter = Platform.OS === 'web' && preferences?.enterToSend !== false;

    const send = () => {
        if (!canSend) {
            return;
        }

        // The browser forgets "uri" after a reload, so it is not saved there
        const attachments = Platform.OS === 'web'
            ? files.map(({ uri, ...file }) => file)
            : files;

        onSend({ text: text.trim(), attachments, tool: toolId });
        setText('');
        setFiles([]);
        setToolId(null);
        inputRef.current?.focus();
    };

    // Enter sends the message, Shift + Enter starts a new line
    const handleKeyPress = (event) => {
        const { key, shiftKey, isComposing } = event.nativeEvent;

        if (sendsWithEnter && key === 'Enter' && !shiftKey && !isComposing) {
            event.preventDefault();
            send();
        }
    };

    const addFiles = ({ files: newFiles, problem }) => {
        const allFiles = [...files, ...newFiles];

        setFiles(allFiles.slice(0, MAX_FILES));

        if (allFiles.length > MAX_FILES) {
            showToast(`You can attach up to ${MAX_FILES} files.`, 'info');
        } else if (problem) {
            showToast(problem, 'error');
        }
    };

    // Files that are dragged onto the chat page or pasted
    const isDragging = useFileDrop({
        isActive: isChatOpen,
        onFiles: async (browserFiles) => {
            closeMenu();
            setOpenWindow(null);
            addFiles(await browserFilesToFiles(browserFiles));
        },
    });

    // Tells you when there is no room for one more file
    const hasRoom = () => {
        if (files.length >= MAX_FILES) {
            showToast(`You can attach up to ${MAX_FILES} files.`, 'info');
            return false;
        }

        return true;
    };

    const pickWith = async (pick) => {
        closeMenu();

        if (hasRoom()) {
            addFiles(await pick({ limit: MAX_FILES - files.length }));
            inputRef.current?.focus();
        }
    };

    const openIfRoom = (name) => {
        if (hasRoom()) {
            setOpenWindow(name);
        }
    };

    useShortcut({
        letter: 'u',
        isActive: isChatOpen && openWindow === null,
        onPress: () => pickWith(pickFiles),
    });

    const chooseTool = (id) => {
        setToolId(id === toolId ? null : id);

        // The menu gives the focus back to its button first
        setTimeout(() => inputRef.current?.focus(), 50);
    };

    const addPrompt = (prompt) => {
        setText((previous) => (
            previous.trim() ? `${previous.trimEnd()}\n${prompt.prompt}` : prompt.prompt
        ));
        inputRef.current?.focus();
    };

    // Favourites first
    const promptItems = [...(prompts || [])]
        .sort((first, second) => Number(second.isFavourite) - Number(first.isFavourite))
        .slice(0, 6)
        .map((prompt) => ({
            id: prompt.id,
            title: prompt.title,
            subtitle: shorten(prompt.prompt, 60),
            icon: prompt.isFavourite ? 'star' : 'message-square-text',
            onPress: () => addPrompt(prompt),
        }));

    // Phones have a camera and a photo gallery, computers one file window
    const uploadItems = hasTouch() ? [
        {
            id: 'photos',
            title: 'Add photos',
            description: 'Choose from your gallery',
            icon: 'images',
            onPress: () => pickWith(pickPhotos),
        },
        {
            id: 'camera',
            title: 'Camera',
            description: 'Take a photo now',
            icon: 'camera',
            onPress: () => pickWith(takePhoto),
        },
        {
            id: 'files',
            title: 'Add files',
            description: 'PDF, Word, Excel and more',
            icon: 'paperclip',
            onPress: () => pickWith(pickFiles),
        },
    ] : [
        {
            id: 'files',
            title: 'Add photos & files',
            description: 'Upload from computer',
            icon: 'paperclip',
            shortcut: 'Ctrl+U',
            onPress: () => pickWith(pickFiles),
        },
    ];

    const [imageTool, searchTool, researchTool, thinkingTool] = chatTools.map((item) => ({
        ...item,
        isSelected: item.id === toolId,
        onPress: () => chooseTool(item.id),
    }));

    const menuItems = [
        ...uploadItems,
        {
            id: 'library',
            title: 'Add from library',
            description: 'Browse and search your files',
            icon: 'files',
            onPress: () => openIfRoom('library'),
        },
        imageTool,
        searchTool,
        researchTool,
        {
            id: 'sketch',
            title: 'Sketch',
            description: 'Draw and attach an image',
            icon: 'signature',
            color: 'toolGreen',
            onPress: () => openIfRoom('sketch'),
        },
        thinkingTool,
    ];

    // Saved prompts are found by typing in the menu
    const promptMenuItems = (prompts || []).map((prompt) => ({
        id: `prompt-${prompt.id}`,
        title: prompt.title,
        description: 'Saved prompt',
        icon: 'message-square-text',
        onPress: () => addPrompt(prompt),
    }));

    const boxPlaceholder = tool ? tool.placeholder : placeholder;

    return (
        <View ref={boxRef} style={[styles.composer, (isFocused || isDragging) && styles.composerFocused]}>

            {isDragging && (
                <Text style={styles.dropHint}>
                    Drop your files here
                </Text>
            )}

            <AttachmentList
                files={files}
                onRemove={(id) => setFiles(files.filter((file) => file.id !== id))}
            />

            <View style={styles.inputRow}>
                <AutoGrowInput
                    ref={inputRef}
                    style={styles.input}
                    value={text}
                    onChangeText={setText}
                    onKeyPress={handleKeyPress}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder={boxPlaceholder}
                    placeholderTextColor={styles.toolbarHint.color}
                    aria-label={boxPlaceholder}
                    autoFocus={autoFocus}
                    maxHeight={isMobile ? 144 : 216}
                />
            </View>

            <View style={styles.toolbar}>
                {hasTools && (
                    <>
                        <IconButton
                            icon="plus"
                            label="Add files and tools"
                            isExpanded={menuAnchor !== null}
                            onPress={openMenu}
                        />

                        {menuAnchor && (
                            <ComposerMenu
                                anchor={menuAnchor}
                                items={menuItems}
                                moreItems={promptMenuItems}
                                onClose={closeMenu}
                            />
                        )}

                        {openWindow === 'library' && (
                            <LibraryModal
                                attachedIds={files.map((file) => file.id)}
                                room={MAX_FILES - files.length}
                                onAdd={(newFiles) => addFiles({ files: newFiles })}
                                onClose={() => setOpenWindow(null)}
                            />
                        )}

                        {openWindow === 'sketch' && (
                            <SketchModal
                                onAdd={(newFiles) => addFiles({ files: newFiles })}
                                onClose={() => setOpenWindow(null)}
                            />
                        )}

                        <IconButton
                            ref={anchorRef}
                            icon="library"
                            label="Use a saved prompt"
                            isExpanded={anchor !== null}
                            onPress={openAnchor}
                        />

                        <PopoverMenu
                            anchor={anchor}
                            title="Saved prompts"
                            align="left"
                            width={320}
                            onClose={closeAnchor}
                            items={[
                                ...promptItems,
                                { id: 'line', isDivider: true },
                                {
                                    id: 'library',
                                    title: 'Open Prompt Library',
                                    icon: 'library',
                                    onPress: onOpenPrompts,
                                },
                            ]}
                        />
                    </>
                )}

                {/* The chosen tool. Press it to turn it off. */}
                {tool && (
                    <Pressable
                        onPress={() => chooseTool(tool.id)}
                        role="button"
                        aria-label={`Turn off ${tool.title}`}
                        hitSlop={6}
                        style={({ hovered, pressed }) => [
                            styles.tool,
                            (hovered || pressed) && styles.toolHover,
                        ]}
                    >
                        <Icon name={tool.icon} size={16} color={colors[tool.color]} />
                        <Text style={styles.toolText} numberOfLines={1}>
                            {tool.title}
                        </Text>
                        <Icon name="x" size={14} color={colors.textMuted} />
                    </Pressable>
                )}

                <View style={styles.toolbarSpace} />

                {!isMobile && !tool && sendsWithEnter && !isReplying && (
                    <Text style={styles.toolbarHint}>
                        Enter to send, Shift + Enter for a new line
                    </Text>
                )}

                {isReplying ? (
                    <Button
                        title="Stop"
                        icon="square"
                        variant="secondary"
                        isSmall={true}
                        accessibilityLabel="Stop generating"
                        onPress={onStop}
                    />
                ) : isMobile ? (
                    <IconButton
                        icon="send-horizontal"
                        label="Send message"
                        isFilled={true}
                        disabled={!canSend}
                        onPress={send}
                    />
                ) : (
                    <Button
                        title="Send"
                        icon="send-horizontal"
                        isSmall={true}
                        accessibilityLabel="Send message"
                        disabled={!canSend}
                        onPress={send}
                    />
                )}
            </View>

        </View>
    );
};

export default MessageInput;
