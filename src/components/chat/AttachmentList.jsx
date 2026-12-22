import React from 'react';
import { Image, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/MessageInputStyles';
import { attachmentImage, fileIcon } from '../../utils/files';
import { formatFileSize } from '../../utils/format';
import Icon from '../common/Icon';
import IconButton from '../common/IconButton';

// Shows attached files. With onRemove, each file gets a small x.
// Pictures in a sent message are shown bigger.
const AttachmentList = ({ files, onRemove }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    if (!files || files.length === 0) {
        return null;
    }

    return (
        <View style={[styles.attachments, !onRemove && styles.attachmentsInMessage]}>
            {files.map((file) => (!onRemove && attachmentImage(file) ? (
                <Image
                    key={file.id}
                    source={attachmentImage(file)}
                    style={styles.sentPicture}
                    resizeMode="cover"
                    role="img"
                    aria-label={file.name}
                />
            ) : (
                <View
                    key={file.id}
                    style={[styles.attachment, onRemove && styles.attachmentRemovable]}
                >
                    <View style={styles.attachmentIcon}>
                        {attachmentImage(file) ? (
                            <Image
                                source={attachmentImage(file)}
                                style={styles.attachmentImage}
                                alt=""
                            />
                        ) : (
                            <Icon name={fileIcon(file)} size={19} color={colors.accent} />
                        )}
                    </View>

                    <View style={styles.attachmentText}>
                        <Text style={styles.attachmentName} numberOfLines={1} ellipsizeMode="middle">
                            {file.name}
                        </Text>
                        <Text style={styles.attachmentSize}>
                            {file.detail || formatFileSize(file.size)}
                        </Text>
                    </View>

                    {onRemove && (
                        <IconButton
                            icon="x"
                            label={`Remove ${file.name}`}
                            size={30}
                            iconSize={16}
                            onPress={() => onRemove(file.id)}
                        />
                    )}
                </View>
            )))}
        </View>
    );
};

export default AttachmentList;
