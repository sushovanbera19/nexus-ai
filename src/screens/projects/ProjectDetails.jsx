import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';
import ChatHistoryList from '../../components/history/ChatHistoryList';
import HeaderAction from '../../components/layout/HeaderAction';
import PageLayout from '../../components/layout/PageLayout';
import DeleteProjectModal from '../../components/projects/DeleteProjectModal';
import ProjectEditor from '../../components/projects/ProjectEditor';
import ProjectTile from '../../components/projects/ProjectTile';
import { useConversations } from '../../context/ConversationContext';
import { useLayout } from '../../context/LayoutContext';
import { useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import useProjects from '../../hooks/useProjects';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/ProjectStyles';
import createPageStyles from '../../styles/WorkspaceStyles';
import { sortChats } from '../../utils/chats';
import { findProject } from '../../utils/projects';

// One project: what it is about and all its chats
const ProjectDetails = () => {
    const styles = useThemedStyles(createStyles);
    const pageStyles = useThemedStyles(createPageStyles);
    const showToast = useToast();
    const { id } = useLocalSearchParams();
    const { isMobile } = useResponsive();
    const { openPage } = useLayout();
    const { isLoading: areChatsLoading, openChat, startNewChat } = useConversations();
    const { projects, isLoading, projectChats, changeProject, deleteProject } = useProjects();

    // "edit", "delete" or null
    const [openWindow, setOpenWindow] = useState(null);

    const project = findProject(projects, id);

    if (isLoading || areChatsLoading) {
        return (
            <PageLayout title="Project" backTo="/projects">
                <LoadingState type="cards" />
            </PageLayout>
        );
    }

    if (!project) {
        return (
            <PageLayout title="Project" backTo="/projects">
                <EmptyState
                    icon="folder-x"
                    title="This project does not exist"
                    message="It may have been deleted. Its chats are in Chat History."
                    actionLabel="All projects"
                    onAction={() => openPage('/projects')}
                />
            </PageLayout>
        );
    }

    const chats = sortChats(projectChats(project.id));
    const startChat = () => startNewChat({ projectId: project.id });

    return (
        <PageLayout
            title={project.name}
            subtitle={project.description}
            backTo="/projects"
            actions={<HeaderAction title="New chat here" icon="plus" onPress={startChat} />}
        >
            <View style={[styles.about, isMobile && styles.aboutMobile]}>
                <ProjectTile project={project} size={44} />

                <View style={[styles.aboutText, isMobile && styles.aboutTextMobile]}>
                    <Text style={styles.aboutLabel}>
                        Instructions for the AI
                    </Text>
                    <Text style={styles.aboutBody}>
                        {project.instructions
                            || 'None yet. Tell the AI how it should help you in this project.'}
                    </Text>

                    <View style={styles.aboutButtons}>
                        <Button
                            title="Edit project"
                            icon="pencil"
                            variant="secondary"
                            isSmall={true}
                            onPress={() => setOpenWindow('edit')}
                        />
                        <Button
                            title="Delete project"
                            icon="trash-2"
                            variant="dangerOutline"
                            isSmall={true}
                            onPress={() => setOpenWindow('delete')}
                        />
                    </View>
                </View>
            </View>

            <View style={pageStyles.section}>
                <Text style={pageStyles.sectionTitle} role="heading" aria-level={2}>
                    {`Chats (${chats.length})`}
                </Text>

                {chats.length > 0 ? (
                    <ChatHistoryList chats={chats} hasProjectName={false} onSelectChat={openChat} />
                ) : (
                    <EmptyState
                        icon="message-circle"
                        title="No chats in this project"
                        message="Start one here, or use Move to project in the menu of a chat."
                        actionLabel="New chat here"
                        actionIcon="plus"
                        onAction={startChat}
                    />
                )}
            </View>

            {openWindow === 'edit' && (
                <ProjectEditor
                    project={project}
                    onClose={() => setOpenWindow(null)}
                    onSave={(values) => {
                        changeProject(project, values);
                        setOpenWindow(null);
                        showToast('Project saved');
                    }}
                />
            )}

            <DeleteProjectModal
                project={openWindow === 'delete' ? project : null}
                onClose={() => setOpenWindow(null)}
                onConfirm={() => {
                    setOpenWindow(null);
                    deleteProject(project.id);
                    openPage('/projects');
                    showToast('Project deleted');
                }}
            />
        </PageLayout>
    );
};

export default ProjectDetails;
