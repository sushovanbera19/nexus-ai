import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import Badge from '../../components/common/Badge';
import Icon from '../../components/common/Icon';
import LoadingState from '../../components/common/LoadingState';
import Notice from '../../components/common/Notice';
import SegmentedControl from '../../components/common/SegmentedControl';
import { Toggle } from '../../components/common/ToggleRow';
import PageLayout from '../../components/layout/PageLayout';
import ModelDetails from '../../components/models/ModelDetails';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import useAppData from '../../hooks/useAppData';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/WorkspaceStyles';

const replyLengths = [
    { id: 'short', title: 'Short' },
    { id: 'medium', title: 'Medium' },
    { id: 'long', title: 'Long' },
];

const ModelManagement = () => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const showToast = useToast();
    const { isMobile } = useResponsive();
    const { data: models, setData: setModels } = useAppData('models');
    const { data: preferences, setData: setPreferences } = useAppData('preferences');

    const [openModelId, setOpenModelId] = useState(null);

    const isLoading = !models || !preferences;
    const openModel = (models || []).find((model) => model.id === openModelId);

    const setEnabled = (modelId, isEnabled) => {
        setModels((previous) => previous.map((model) => (
            model.id === modelId ? { ...model, isEnabled } : model
        )));
    };

    const setDefault = (modelId) => {
        setPreferences((previous) => ({ ...previous, modelId }));
    };

    const toggleModel = (model) => {
        if (!model.isEnabled) {
            setEnabled(model.id, true);
            showToast(`${model.name} is on`);
            return;
        }

        const others = models.filter((item) => item.isEnabled && item.id !== model.id);

        if (others.length === 0) {
            showToast('Keep at least one model on.', 'info');
            return;
        }

        setEnabled(model.id, false);

        // The default model must be one that is on
        if (model.id === preferences.modelId) {
            setDefault(others[0].id);
            showToast(`${model.name} is off. ${others[0].name} is your default now.`);
        } else {
            showToast(`${model.name} is off`);
        }
    };

    const makeDefault = (model) => {
        setEnabled(model.id, true);
        setDefault(model.id);
        setOpenModelId(null);
        showToast(`${model.name} is your default model`);
    };

    return (
        <PageLayout
            title="Model Management"
            subtitle="Turn models on or off and choose how replies are written."
            isSample={true}
            width={860}
        >
            <Notice text="No AI model is connected yet. Your choices are saved on this device and used by the sample replies." />

            {isLoading ? <LoadingState count={5} /> : (
                <>
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle} role="heading" aria-level={2}>
                            Models
                        </Text>

                        <View style={styles.listCard}>
                            {models.map((model, index) => (
                                <View key={model.id} style={[styles.row, index > 0 && styles.rowDivider]}>
                                    <Pressable
                                        onPress={() => setOpenModelId(model.id)}
                                        role="button"
                                        aria-label={`Details of ${model.name}`}
                                        style={({ pressed }) => [
                                            styles.cardHeader,
                                            { flex: 1, minWidth: 0 },
                                            !model.isEnabled && styles.cardOff,
                                            pressed && { opacity: 0.7 },
                                        ]}
                                    >
                                        <View style={styles.cardIcon}>
                                            <Icon name={model.icon} size={21} color={colors.accent} />
                                        </View>

                                        <View style={styles.rowText}>
                                            <View style={styles.badgeRow}>
                                                <Text style={styles.rowTitle}>
                                                    {model.name}
                                                </Text>
                                                {model.id === preferences.modelId && (
                                                    <Badge title="Default" tone="accent" />
                                                )}
                                            </View>
                                            <Text style={styles.rowDescription} numberOfLines={1}>
                                                {isMobile
                                                    ? model.provider
                                                    : `${model.provider} · ${model.category}`}
                                            </Text>
                                        </View>

                                        <Icon name="info" size={19} color={colors.textMuted} />
                                    </Pressable>

                                    <Toggle
                                        value={model.isEnabled}
                                        label={`Use ${model.name}`}
                                        onChange={() => toggleModel(model)}
                                    />
                                </View>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle} role="heading" aria-level={2}>
                            Reply length
                        </Text>
                        <Text style={styles.sectionText}>
                            How long the next replies should be.
                        </Text>
                        <SegmentedControl
                            label="Reply length"
                            options={replyLengths}
                            value={preferences.replyLength}
                            onChange={(replyLength) => setPreferences((previous) => ({
                                ...previous,
                                replyLength,
                            }))}
                        />
                    </View>
                </>
            )}

            {openModel && (
                <ModelDetails
                    model={openModel}
                    isDefault={openModel.id === preferences.modelId}
                    onMakeDefault={() => makeDefault(openModel)}
                    onClose={() => setOpenModelId(null)}
                />
            )}
        </PageLayout>
    );
};

export default ModelManagement;
