import React from 'react';
import {
    View,
    Text,
    Pressable,
} from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/WorkspaceStyles';
import Badge from '../common/Badge';
import Icon from '../common/Icon';

const ModelCard = ({ model, selected, onSelect }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <Pressable
            onPress={() => onSelect(model.id)}
            role="radio"
            aria-checked={selected}
            aria-label={`${model.name} by ${model.provider}`}
            style={({ hovered, pressed }) => [
                styles.card,
                hovered && styles.cardHover,
                selected && styles.cardSelected,
                pressed && { opacity: 0.85 },
            ]}
        >
            <View style={styles.cardHeader}>
                <View style={[styles.cardIcon, selected && styles.cardIconOnSelected]}>
                    <Icon name={model.icon} size={22} color={colors.accent} />
                </View>

                <View style={styles.cardHeaderText}>
                    <Text style={styles.cardTitle}>
                        {model.name}
                    </Text>
                    <Text style={styles.cardSubtitle}>
                        {model.provider}
                    </Text>
                </View>

                <Icon
                    name={selected ? 'circle-check-big' : 'circle'}
                    size={22}
                    color={selected ? colors.accent : colors.borderStrong}
                />
            </View>

            <Text style={[styles.cardText, styles.cardGrow]}>
                {model.description}
            </Text>

            <View style={styles.badgeRow}>
                <Badge title={model.category} />
                {model.speed && <Badge title={model.speed} icon="gauge" />}
                {model.status && <Badge title={model.status} tone="warning" />}
            </View>
        </Pressable>
    );
};

export default ModelCard;
