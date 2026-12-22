import { useMemo } from 'react';

import { useConversations } from '../context/ConversationContext';
import { createId, now } from '../utils/format';
import { allProjects } from '../utils/projects';
import useAppData from './useAppData';

const NO_PROJECTS = [];

// Projects and everything you can do with them.
// A chat remembers its project by id, in "chat.project".
const useProjects = () => {
    const { conversations, setConversations } = useConversations();
    const { data, setData, isLoading } = useAppData('projects');

    const projects = useMemo(
        () => (data ? allProjects(data, conversations) : NO_PROJECTS),
        [data, conversations]
    );

    // Archived chats are on Chat History, so they are not counted here
    const projectChats = (projectId) =>
        conversations.filter((chat) => chat.project === projectId && !chat.isArchived);

    // Returns the id of the new project
    const addProject = (values) => {
        const project = {
            id: createId(),
            description: '',
            instructions: '',
            icon: 'folder',
            color: 'green',
            createdAt: now(),
            ...values,
        };

        setData((previous) => [...previous, project]);

        return project.id;
    };

    const changeProject = (project, values) => {
        const changed = { ...project, ...values };

        setData((previous) => (
            previous.some((item) => item.id === project.id)
                ? previous.map((item) => (item.id === project.id ? changed : item))
                : [...previous, changed]
        ));
    };

    // The chats stay, they are just not in a project any more
    const deleteProject = (projectId) => {
        setData((previous) => previous.filter((item) => item.id !== projectId));
        setConversations((previous) => previous.map((chat) => (
            chat.project === projectId ? { ...chat, project: null } : chat
        )));
    };

    return {
        projects,
        isLoading,
        projectChats,
        addProject,
        changeProject,
        deleteProject,
    };
};

export default useProjects;
