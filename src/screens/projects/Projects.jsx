import React, { useState } from 'react';

import CardGrid from '../../components/common/CardGrid';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';
import HeaderAction from '../../components/layout/HeaderAction';
import PageLayout from '../../components/layout/PageLayout';
import DeleteProjectModal from '../../components/projects/DeleteProjectModal';
import ProjectCard from '../../components/projects/ProjectCard';
import ProjectEditor from '../../components/projects/ProjectEditor';
import { useConversations } from '../../context/ConversationContext';
import { useLayout } from '../../context/LayoutContext';
import { useToast } from '../../context/ToastContext';
import useProjects from '../../hooks/useProjects';
import { projectRoute } from '../../utils/projects';

const Projects = () => {
    const showToast = useToast();
    const { openPage } = useLayout();
    const { startNewChat } = useConversations();
    const {
        projects,
        isLoading,
        projectChats,
        addProject,
        changeProject,
        deleteProject,
    } = useProjects();

    // The open editor: null, {} for a new project, or the project that is changed
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);

    const saveProject = (values) => {
        if (editing.id) {
            changeProject(editing, values);
            showToast('Project saved');
        } else {
            addProject(values);
            showToast('Project added');
        }

        setEditing(null);
    };

    return (
        <PageLayout
            title="Projects"
            subtitle="Keep chats about one thing together."
            isSample={true}
            actions={(
                <HeaderAction title="New project" icon="plus" onPress={() => setEditing({})} />
            )}
        >
            {isLoading && <LoadingState type="cards" />}

            {!isLoading && projects.length > 0 && (
                <CardGrid>
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            chatCount={projectChats(project.id).length}
                            onOpen={() => openPage(projectRoute(project.id))}
                            onNewChat={() => startNewChat({ projectId: project.id })}
                            onEdit={() => setEditing(project)}
                            onDelete={() => setDeleting(project)}
                        />
                    ))}
                </CardGrid>
            )}

            {!isLoading && projects.length === 0 && (
                <EmptyState
                    icon="folder"
                    title="No projects yet"
                    message="Make one for your work, a course or a trip, and keep its chats together."
                    actionLabel="New project"
                    actionIcon="plus"
                    onAction={() => setEditing({})}
                />
            )}

            {editing && (
                <ProjectEditor
                    project={editing.id ? editing : null}
                    onSave={saveProject}
                    onClose={() => setEditing(null)}
                />
            )}

            <DeleteProjectModal
                project={deleting}
                onClose={() => setDeleting(null)}
                onConfirm={() => {
                    deleteProject(deleting.id);
                    setDeleting(null);
                    showToast('Project deleted');
                }}
            />
        </PageLayout>
    );
};

export default Projects;
