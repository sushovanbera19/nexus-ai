import React from 'react';
import { Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import useCopy from '../../hooks/useCopy';
import createStyles from '../../styles/WorkspaceStyles';
import Button from '../common/Button';
import IconButton from '../common/IconButton';

const PromptCard = ({ prompt, onUse, onToggleFavourite, onEdit, onDelete }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { isCopied, copy } = useCopy();

    return (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View style={styles.cardHeaderText}>
                    <Text style={styles.cardTitle} numberOfLines={1}>
                        {prompt.title}
                    </Text>
                    <Text style={styles.cardSubtitle}>
                        {prompt.category}
                    </Text>
                </View>

                <IconButton
                    icon="star"
                    label={prompt.isFavourite
                        ? `Remove ${prompt.title} from favourites`
                        : `Add ${prompt.title} to favourites`}
                    color={prompt.isFavourite ? colors.warning : colors.textMuted}
                    onPress={onToggleFavourite}
                />
            </View>

            <Text style={[styles.cardText, styles.cardGrow]} numberOfLines={4}>
                {prompt.prompt}
            </Text>

            <View style={styles.cardFooter}>
                <Button
                    title="Use in chat"
                    icon="message-circle"
                    variant="secondary"
                    isSmall={true}
                    accessibilityLabel={`Use ${prompt.title} in chat`}
                    onPress={onUse}
                />

                <View style={styles.footerSpace} />

                <IconButton
                    icon={isCopied ? 'check' : 'copy'}
                    label={isCopied ? 'Copied' : `Copy ${prompt.title}`}
                    size={36}
                    iconSize={17}
                    color={isCopied ? colors.success : undefined}
                    onPress={() => copy(prompt.prompt)}
                />
                <IconButton
                    icon="pencil"
                    label={`Edit ${prompt.title}`}
                    size={36}
                    iconSize={17}
                    onPress={onEdit}
                />
                <IconButton
                    icon="trash-2"
                    label={`Delete ${prompt.title}`}
                    size={36}
                    iconSize={17}
                    onPress={onDelete}
                />
            </View>
        </View>
    );
};

export default PromptCard;
