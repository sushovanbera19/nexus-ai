import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createAttachStyles from '../../styles/AttachStyles';
import createStyles from '../../styles/WorkspaceStyles';
import { attachmentImage, fileIcon } from '../../utils/files';
import { formatFileSize } from '../../utils/format';
import EmptyState from '../common/EmptyState';
import Icon from '../common/Icon';

// A list where you tick documents, notes or pictures from the app.
// "files" are ready to attach, "chosenIds" are the ticked ones.
// With isFull, only ticked ones can be changed.
const AttachSavedItems = ({ files, chosenIds, isFull, onToggle, emptyText }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const attachStyles = useThemedStyles(createAttachStyles);

    if (files.length === 0) {
        return <EmptyState icon="folder-open" title="Nothing to add" message={emptyText} />;
    }

    return (
        <View style={styles.listCard}>
            {files.map((file, index) => {
                const isChosen = chosenIds.includes(file.id);
                const isDisabled = isFull && !isChosen;
                const image = attachmentImage(file);

                return (
                    <Pressable
                        key={file.id}
                        onPress={() => onToggle(file.id)}
                        disabled={isDisabled}
                        role="checkbox"
                        aria-checked={isChosen}
                        aria-disabled={isDisabled}
                        aria-label={file.name}
                        style={({ hovered, pressed }) => [
                            attachStyles.item,
                            index > 0 && styles.rowDivider,
                            (hovered || pressed) && attachStyles.itemHover,
                            isDisabled && attachStyles.itemDisabled,
                        ]}
                    >
                        <View style={attachStyles.itemIcon}>
                            {image ? (
                                <Image source={image} style={attachStyles.itemImage} alt="" />
                            ) : (
                                <Icon name={fileIcon(file)} size={20} color={colors.accent} />
                            )}
                        </View>

                        <View style={styles.rowText}>
                            <Text style={styles.rowTitle} numberOfLines={1}>
                                {file.name}
                            </Text>
                            <Text style={styles.rowDescription} numberOfLines={1}>
                                {file.detail || formatFileSize(file.size)}
                            </Text>
                        </View>

                        <Icon
                            name={isChosen ? 'circle-check' : 'circle'}
                            size={22}
                            color={isChosen ? colors.accent : colors.textMuted}
                        />
                    </Pressable>
                );
            })}
        </View>
    );
};

export default AttachSavedItems;
