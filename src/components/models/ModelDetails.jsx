import React from 'react';
import { Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/WorkspaceStyles';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Icon from '../common/Icon';
import ModalCard from '../common/ModalCard';

// Everything about one model
const ModelDetails = ({ model, isDefault, onMakeDefault, onClose }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <ModalCard
            isOpen={true}
            title={model.name}
            subtitle={`Made by ${model.provider}`}
            onClose={onClose}
            footer={(
                <>
                    <Button title="Close" variant="secondary" onPress={onClose} />
                    <Button
                        title={isDefault ? 'This is your default' : 'Make default'}
                        disabled={isDefault}
                        onPress={onMakeDefault}
                    />
                </>
            )}
        >
            <View style={styles.badgeRow}>
                <Badge title={model.category} />
                {model.speed && <Badge title={model.speed} icon="gauge" />}
                {model.status && <Badge title={model.status} tone="warning" />}
                <Badge title="Not connected yet" icon="unplug" tone="warning" />
            </View>

            <Text style={styles.cardText}>
                {model.description}
            </Text>

            {model.goodFor.length > 0 && (
                <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>
                        Good for
                    </Text>

                    {model.goodFor.map((text) => (
                        <View key={text} style={styles.cardHeader}>
                            <Icon name="check" size={17} color={colors.success} />
                            <Text style={styles.cardText}>
                                {text}
                            </Text>
                        </View>
                    ))}
                </View>
            )}
        </ModalCard>
    );
};

export default ModelDetails;
