import React from 'react';
import { Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import useAnchor from '../../hooks/useAnchor';
import createStyles from '../../styles/WorkspaceStyles';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Icon from '../common/Icon';
import IconButton from '../common/IconButton';
import PopoverMenu from '../common/PopoverMenu';

const AgentCard = ({ agent, onStart, onEdit, onDelete }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { anchorRef, anchor, openAnchor, closeAnchor } = useAnchor();

    return (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View style={styles.cardIcon}>
                    <Icon name={agent.icon} size={22} color={colors.accent} />
                </View>

                <View style={styles.cardHeaderText}>
                    <Text style={styles.cardTitle} numberOfLines={1}>
                        {agent.name}
                    </Text>
                    <Text style={styles.cardSubtitle}>
                        {agent.category}
                    </Text>
                </View>

                {agent.isCustom && <Badge title="Made by you" tone="accent" />}
            </View>

            <Text style={[styles.cardText, styles.cardGrow]} numberOfLines={4}>
                {agent.description}
            </Text>

            <View style={styles.cardFooter}>
                <Button
                    title="Start chat"
                    icon="message-circle"
                    variant="secondary"
                    isSmall={true}
                    accessibilityLabel={`Start chat with ${agent.name}`}
                    onPress={onStart}
                />

                <View style={styles.footerSpace} />

                <IconButton
                    ref={anchorRef}
                    icon="ellipsis"
                    label={`Options for ${agent.name}`}
                    size={36}
                    isExpanded={anchor !== null}
                    onPress={openAnchor}
                />
            </View>

            <PopoverMenu
                anchor={anchor}
                width={180}
                onClose={closeAnchor}
                items={[
                    { id: 'edit', title: 'Edit', icon: 'pencil', onPress: onEdit },
                    { id: 'line', isDivider: true },
                    { id: 'delete', title: 'Delete', icon: 'trash-2', isDanger: true, onPress: onDelete },
                ]}
            />
        </View>
    );
};

export default AgentCard;
