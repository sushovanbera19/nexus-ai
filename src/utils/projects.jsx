import { darkColors } from '../styles/ThemeColors';

export const projectIcons = [
    'folder', 'briefcase', 'graduation-cap', 'heart', 'code-xml', 'plane',
    'palette', 'chart-column', 'book-open', 'house', 'lightbulb', 'dumbbell',
];

export const projectColorNames = Object.keys(darkColors.project);

// Every project, also names that chats use but that were never saved here
export const allProjects = (projects, chats) => {
    const savedIds = new Set(projects.map((project) => project.id));
    const otherIds = new Set(
        chats.map((chat) => chat.project).filter((id) => id && !savedIds.has(id))
    );

    return [
        ...projects,
        ...[...otherIds].map((id) => ({
            id,
            name: id,
            description: '',
            instructions: '',
            icon: 'folder',
            color: 'grey',
        })),
    ];
};

export const findProject = (projects, projectId) =>
    projects.find((project) => project.id === projectId) || null;

// The address of one project page
export const projectRoute = (projectId) => `/project?id=${encodeURIComponent(projectId)}`;
