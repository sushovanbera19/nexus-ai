import React from 'react';
import { Text, View } from 'react-native';

import Button from '../../components/common/Button';
import CardGrid from '../../components/common/CardGrid';
import Icon from '../../components/common/Icon';
import LoadingState from '../../components/common/LoadingState';
import PageLayout from '../../components/layout/PageLayout';
import ModelCard from '../../components/models/ModelCard';
import { useLayout } from '../../context/LayoutContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import useAppData from '../../hooks/useAppData';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/WorkspaceStyles';
import { countLabel } from '../../utils/format';
import { findModel } from '../../utils/models';

const ModelSelection = () => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { isMobile } = useResponsive();
    const { openPage } = useLayout();
    const { data: models } = useAppData('models');
    const { data: preferences, setData: setPreferences } = useAppData('preferences');

    const isLoading = !models || !preferences;

    const enabledModels = (models || []).filter((model) => model.isEnabled);
    const hiddenCount = (models || []).length - enabledModels.length;
    const selectedModel = findModel(enabledModels, preferences?.modelId);

    // The choice is saved right away and used for the next reply
    const selectModel = (modelId) => {
        setPreferences((previous) => ({ ...previous, modelId }));
    };

    return (
        <PageLayout
            title="Model Selection"
            subtitle="Choose the AI model you want to use for your conversations."
            isSample={true}
        >
            {isLoading ? <LoadingState type="cards" count={5} /> : (
                <>
                    <View style={[styles.listCard, styles.row, isMobile && { flexWrap: 'wrap' }]}>
                        <View style={styles.cardIcon}>
                            <Icon name={selectedModel.icon} size={22} color={colors.accent} />
                        </View>

                        <View style={[styles.rowText, isMobile && { minWidth: 180 }]}>
                            <Text style={styles.cardSubtitle}>
                                Currently selected
                            </Text>
                            <Text style={styles.cardTitle}>
                                {`${selectedModel.name} by ${selectedModel.provider}`}
                            </Text>
                        </View>

                        <Button
                            title={`Continue with ${selectedModel.name}`}
                            icon="message-circle"
                            onPress={() => openPage('/')}
                        />
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle} role="heading" aria-level={2}>
                            Available Models
                        </Text>

                        <View role="radiogroup" aria-label="AI model">
                            <CardGrid>
                                {enabledModels.map((model) => (
                                    <ModelCard
                                        key={model.id}
                                        model={model}
                                        selected={model.id === selectedModel.id}
                                        onSelect={selectModel}
                                    />
                                ))}
                            </CardGrid>
                        </View>
                    </View>

                    {hiddenCount > 0 && (
                        <View style={styles.badgeRow}>
                            <Text style={styles.sectionText}>
                                {`${countLabel(hiddenCount, 'model is', 'models are')} turned off.`}
                            </Text>
                            <Button
                                title="Manage models"
                                variant="ghost"
                                isSmall={true}
                                onPress={() => openPage('/model-management')}
                            />
                        </View>
                    )}
                </>
            )}
        </PageLayout>
    );
};

export default ModelSelection;
