import React, { useState } from 'react';
import { ActivityIndicator, Platform, Pressable, Text } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import createStyles from '../../styles/PaneStyles';
import { fileExtension, pickFiles, readSections } from '../../utils/files';
import { createId, now } from '../../utils/format';
import Icon from '../common/Icon';

const documentTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/*',
];

// Browsers also understand file endings
const webTypes = [...documentTypes, '.pdf', '.doc', '.docx', '.txt', '.md', '.csv'];

const DocumentUpload = ({ onUpload }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const showToast = useToast();
    const [isReading, setIsReading] = useState(false);

    const upload = async () => {
        const { files, problem } = await pickFiles({
            multiple: false,
            type: Platform.OS === 'web' ? webTypes : documentTypes,
        });

        if (problem) {
            showToast(problem, 'error');
        }

        if (files.length === 0) {
            return;
        }

        const [file] = files;

        setIsReading(true);
        const sections = await readSections(file);
        setIsReading(false);

        onUpload({
            id: createId(),
            name: file.name,
            type: (fileExtension(file.name) || 'file').toUpperCase(),
            mimeType: file.mimeType,
            size: file.size,
            addedAt: now(),
            isSample: false,
            sections,
            messages: [],
        });
    };

    return (
        <Pressable
            onPress={upload}
            disabled={isReading}
            role="button"
            aria-label="Upload a document"
            aria-busy={isReading}
            style={({ hovered, pressed }) => [
                styles.upload,
                (hovered || pressed) && styles.uploadHover,
            ]}
        >
            {isReading ? (
                <ActivityIndicator color={colors.accent} />
            ) : (
                <Icon name="cloud-upload" size={26} color={colors.accent} />
            )}

            <Text style={styles.uploadTitle}>
                {isReading ? 'Reading your file...' : 'Upload a document'}
            </Text>

            <Text style={styles.uploadText}>
                PDF, Word or text, up to 10 MB. It stays on this device.
            </Text>
        </Pressable>
    );
};

export default DocumentUpload;
