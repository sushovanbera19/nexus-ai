import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ConfirmModal from '../../components/common/ConfirmModal';
import EmptyState from '../../components/common/EmptyState';
import Icon from '../../components/common/Icon';
import IconButton from '../../components/common/IconButton';
import LoadingState from '../../components/common/LoadingState';
import SegmentedControl from '../../components/common/SegmentedControl';
import DocumentConversation from '../../components/documents/DocumentConversation';
import DocumentPreview from '../../components/documents/DocumentPreview';
import DocumentUpload from '../../components/documents/DocumentUpload';
import PageLayout from '../../components/layout/PageLayout';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import useAppData from '../../hooks/useAppData';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/PaneStyles';
import { fileIcon } from '../../utils/files';
import { formatFileSize, formatWhen } from '../../utils/format';

const views = [
    { id: 'chat', title: 'Chat', icon: 'message-circle' },
    { id: 'preview', title: 'Preview', icon: 'eye' },
];

const DocumentChat = () => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const insets = useSafeAreaInsets();
    const showToast = useToast();
    const { isMobile, isTablet } = useResponsive();
    const { data: documents, setData: setDocuments, isLoading } = useAppData('documents');

    const [selectedId, setSelectedId] = useState(null);
    const [view, setView] = useState('chat');
    const [isDeleting, setIsDeleting] = useState(false);

    // Wide screens always show a document, phones start with the list
    const selected = (documents || []).find((document) => document.id === selectedId)
        || (!isMobile && documents?.[0])
        || null;

    const showsList = !isMobile || !selected;

    const addDocument = (document) => {
        setDocuments((previous) => [document, ...previous]);
        setSelectedId(document.id);
        setView('chat');
        showToast(document.sections.length > 0
            ? 'Document added'
            : 'Document added. Reading this type needs a backend.');
    };

    const addMessage = (documentId, message) => {
        setDocuments((previous) => previous.map((document) => (
            document.id === documentId
                ? { ...document, messages: [...document.messages, message] }
                : document
        )));
    };

    const deleteDocument = () => {
        setIsDeleting(false);
        setSelectedId(null);
        setDocuments((previous) => previous.filter((document) => document.id !== selected.id));
        showToast('Document removed');
    };

    return (
        <PageLayout
            title={isMobile && selected ? selected.name : 'Document Chat'}
            subtitle="Ask questions about your files."
            isSample={true}
            isFullHeight={true}
            onBack={isMobile && selected ? () => setSelectedId(null) : undefined}
            actions={isMobile && selected ? (
                <IconButton
                    icon="trash-2"
                    label="Remove document"
                    size={44}
                    onPress={() => setIsDeleting(true)}
                />
            ) : null}
        >
            <View style={[styles.panes, { paddingBottom: insets.bottom }]}>

                {/* List of documents */}
                {showsList && (
                    <View
                        style={[
                            styles.listPane,
                            isTablet && styles.listPaneTablet,
                            isMobile && styles.listPaneMobile,
                        ]}
                    >
                        <View style={styles.listTop}>
                            <DocumentUpload onUpload={addDocument} />
                        </View>

                        <ScrollView
                            style={styles.listScroll}
                            contentContainerStyle={[styles.listContent, { paddingBottom: 24 }]}
                        >
                            {isLoading && <LoadingState count={3} />}

                            {(documents || []).map((document) => {
                                const isActive = document.id === selected?.id;

                                return (
                                    <Pressable
                                        key={document.id}
                                        onPress={() => setSelectedId(document.id)}
                                        role="button"
                                        aria-label={`Open ${document.name}`}
                                        aria-current={isActive ? 'true' : undefined}
                                        style={({ hovered, pressed }) => [
                                            styles.listItem,
                                            (hovered || pressed) && styles.listItemHover,
                                            isActive && styles.listItemActive,
                                        ]}
                                    >
                                        <View style={[styles.listIcon, isActive && styles.listIconActive]}>
                                            <Icon
                                                name={fileIcon(document)}
                                                size={19}
                                                color={colors.accent}
                                            />
                                        </View>

                                        <View style={styles.listItemText}>
                                            <Text
                                                style={styles.listItemTitle}
                                                numberOfLines={1}
                                                ellipsizeMode="middle"
                                            >
                                                {document.name}
                                            </Text>
                                            <Text style={styles.listItemMeta} numberOfLines={1}>
                                                {`${formatFileSize(document.size)} · ${formatWhen(document.addedAt)}`}
                                            </Text>
                                        </View>
                                    </Pressable>
                                );
                            })}
                        </ScrollView>
                    </View>
                )}

                {/* Open document */}
                {selected && (
                    <View style={styles.detailPane}>
                        <View style={[styles.detailHeader, isMobile && styles.detailHeaderMobile]}>
                            {!isMobile && (
                                <View style={styles.detailHeaderText}>
                                    <Text
                                        style={styles.detailTitle}
                                        numberOfLines={1}
                                        ellipsizeMode="middle"
                                    >
                                        {selected.name}
                                    </Text>
                                    <Text style={styles.detailMeta} numberOfLines={1}>
                                        {`${selected.type} · ${formatFileSize(selected.size)}`}
                                    </Text>
                                </View>
                            )}

                            <View style={[styles.switcher, isMobile && styles.switcherMobile]}>
                                <SegmentedControl
                                    label="Chat or preview"
                                    options={views}
                                    value={view}
                                    onChange={setView}
                                />
                            </View>

                            {!isMobile && (
                                <IconButton
                                    icon="trash-2"
                                    label={`Remove ${selected.name}`}
                                    onPress={() => setIsDeleting(true)}
                                />
                            )}
                        </View>

                        {view === 'chat' ? (
                            <DocumentConversation
                                key={selected.id}
                                document={selected}
                                onAddMessage={(message) => addMessage(selected.id, message)}
                            />
                        ) : (
                            <DocumentPreview document={selected} />
                        )}
                    </View>
                )}

                {!isLoading && !isMobile && !selected && (
                    <View style={[styles.detailPane, { justifyContent: 'center' }]}>
                        <EmptyState
                            icon="file-text"
                            title="No documents yet"
                            message="Upload a file on the left and ask questions about it."
                        />
                    </View>
                )}
            </View>

            <ConfirmModal
                isOpen={isDeleting && selected !== null}
                title="Remove document?"
                message={`"${selected?.name}" and its questions will be removed from this app. The file on your device stays.`}
                confirmLabel="Remove"
                isDanger={true}
                onConfirm={deleteDocument}
                onClose={() => setIsDeleting(false)}
            />
        </PageLayout>
    );
};

export default DocumentChat;
