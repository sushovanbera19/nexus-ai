import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { useLayout } from '../../context/LayoutContext';
import { AppTheme, useTheme, useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import useProjects from '../../hooks/useProjects';
import useStoredState from '../../hooks/useStoredState';
import createStyles from '../../styles/SidebarStyles';
import { projectRoute } from '../../utils/projects';
import Icon from '../common/Icon';
import IconButton from '../common/IconButton';
import ProjectEditor from './ProjectEditor';
import ProjectTile from './ProjectTile';

// The sidebar has room for a few, the rest is on the Projects page
const MAX_SHOWN = 4;

// "Projects" in the sidebar. Click it to show your projects, click again to
// hide them. The app remembers which one it was.
const SidebarProjects = ({ isDrawer }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const showToast = useToast();
    const { pathname, openPage } = useLayout();
    const { id: openId } = useLocalSearchParams();
    const { projects, projectChats, addProject } = useProjects();

    const [isEditorOpen, setIsEditorOpen] = useState(false);

    const [isListOpen, setIsListOpen] = useStoredState('projects-open', false);

    const isAllOpen = pathname === '/projects';
    // When the list is hidden, "Projects" itself shows where you are
    const isActive = !isListOpen && (isAllOpen || pathname === '/project');

    return (
        <View>
            <View style={styles.projectsRow}>
                <Pressable
                    onPress={() => setIsListOpen(!isListOpen)}
                    role="button"
                    aria-label="Projects"
                    aria-expanded={isListOpen}
                    style={({ hovered, pressed }) => [
                        styles.navItem,
                        styles.projectsLink,
                        isDrawer && styles.navItemDrawer,
                        (hovered || pressed) && styles.navItemHover,
                        isActive && styles.navItemActive,
                    ]}
                >
                    <Icon
                        name="folders"
                        size={18}
                        color={isActive ? colors.accent : colors.textMuted}
                    />
                    <Text style={[styles.navText, styles.projectsTitle, isActive && styles.navTextActive]}>
                        Projects
                    </Text>
                    <Icon
                        name={isListOpen ? 'chevron-down' : 'chevron-right'}
                        size={16}
                        color={colors.textMuted}
                    />
                </Pressable>

                <IconButton
                    icon="plus"
                    label="New project"
                    size={isDrawer ? 44 : 34}
                    iconSize={18}
                    onPress={() => setIsEditorOpen(true)}
                />
            </View>

            {isListOpen && projects.slice(0, MAX_SHOWN).map((project) => {
                const isOpen = pathname === '/project' && openId === project.id;

                return (
                    <Pressable
                        key={project.id}
                        onPress={() => openPage(projectRoute(project.id))}
                        role="link"
                        aria-label={`Open project: ${project.name}`}
                        aria-current={isOpen ? 'page' : undefined}
                        style={({ hovered, pressed }) => [
                            styles.projectItem,
                            isDrawer && styles.projectItemDrawer,
                            (hovered || pressed) && styles.navItemHover,
                            isOpen && styles.navItemActive,
                        ]}
                    >
                        <ProjectTile project={project} size={22} />
                        <Text
                            style={[styles.projectName, isOpen && styles.navTextActive]}
                            numberOfLines={1}
                        >
                            {project.name}
                        </Text>
                        <Text style={styles.projectCount}>
                            {projectChats(project.id).length}
                        </Text>
                    </Pressable>
                );
            })}

            {isListOpen && (
                <Pressable
                    onPress={() => openPage('/projects')}
                    role="link"
                    aria-label="All projects"
                    aria-current={isAllOpen ? 'page' : undefined}
                    style={({ hovered, pressed }) => [
                        styles.projectItem,
                        isDrawer && styles.projectItemDrawer,
                        (hovered || pressed) && styles.navItemHover,
                        isAllOpen && styles.navItemActive,
                    ]}
                >
                    <Text style={[styles.projectMore, isAllOpen && styles.navTextActive]}>
                        All projects
                    </Text>
                </Pressable>
            )}

            {isEditorOpen && (
                <AppTheme>
                    <ProjectEditor
                        onClose={() => setIsEditorOpen(false)}
                        onSave={(values) => {
                            const projectId = addProject(values);

                            setIsEditorOpen(false);
                            setIsListOpen(true);
                            openPage(projectRoute(projectId));
                            showToast('Project added');
                        }}
                    />
                </AppTheme>
            )}
        </View>
    );
};

export default SidebarProjects;
