import React from 'react';
import { ScrollView, Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/PaneStyles';
import EmptyState from '../common/EmptyState';

// Shows the text of a document
const DocumentPreview = ({ document }) => {
    const styles = useThemedStyles(createStyles);
    const { isMobile } = useResponsive();

    return (
        <ScrollView
            style={styles.detailScroll}
            contentContainerStyle={[styles.detailContent, isMobile && styles.detailContentMobile]}
        >
            {document.sections.length > 0 ? (
                <View style={styles.paper}>
                    {document.sections.map((section, index) => (
                        <View key={index} style={styles.paperSection}>
                            <Text style={styles.paperTitle} role="heading" aria-level={3}>
                                {section.title}
                            </Text>
                            <Text style={styles.paperText} selectable={true}>
                                {section.text}
                            </Text>
                        </View>
                    ))}
                </View>
            ) : (
                <EmptyState
                    icon="file-question-mark"
                    title="No preview for this file yet"
                    message="Reading PDF and Word files needs a backend. Text files such as .txt, .md and .csv already work."
                />
            )}
        </ScrollView>
    );
};

export default DocumentPreview;
