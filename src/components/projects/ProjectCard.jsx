import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import useAnchor from '../../hooks/useAnchor';
import createStyles from '../../styles/ProjectStyles';
import { countLabel } from '../../utils/format';
import IconButton from '../common/IconButton';
import PopoverMenu from '../common/PopoverMenu';
import ProjectTile from './ProjectTile';

const ProjectCard = ({ project, chatCount, onOpen, onNewChat, onEdit, onDelete }) => {
    const styles = useThemedStyles(createStyles);
    const { anchorRef, anchor, openAnchor, closeAnchor } = useAnchor();

    return (
        <View style={styles.card}>
            <Pressable
                onPress={onOpen}
                role="link"
                aria-label={`Open project: ${project.name}`}
                style={({ pressed }) => [styles.cardOpen, pressed && { opacity: 0.75 }]}
            >
                <ProjectTile project={project} size={40} />

                <Text style={styles.cardName} numberOfLines={1}>
                    {project.name}
                </Text>

                <Text style={styles.cardText} numberOfLines={2}>
                    {project.description || 'No description yet.'}
                </Text>
            </Pressable>

            <View style={styles.cardFooter}>
                <Text style={styles.count}>
                    {countLabel(chatCount, 'chat')}
                </Text>

                <IconButton
                    ref={anchorRef}
                    icon="ellipsis"
                    label={`Options for project ${project.name}`}
                    size={38}
                    isExpanded={anchor !== null}
                    onPress={openAnchor}
                />
            </View>

            <PopoverMenu
                anchor={anchor}
                width={200}
                onClose={closeAnchor}
                items={[
                    { id: 'chat', title: 'New chat here', icon: 'message-circle-plus', onPress: onNewChat },
                    { id: 'edit', title: 'Edit project', icon: 'pencil', onPress: onEdit },
                    { id: 'line', isDivider: true },
                    { id: 'delete', title: 'Delete project', icon: 'trash-2', isDanger: true, onPress: onDelete },
                ]}
            />
        </View>
    );
};

export default ProjectCard;
