// Links in the sidebar, the tablet icon bar and the phone menu.
// "shortTitle" is used under the icons, where there is little room.
// "childRoutes" are pages that keep the same link highlighted.
// "isGrid" shows a group in two columns in the sidebar.
// "isInAccountMenu" groups are at the bottom of the sidebar already.

const navigationGroups = [
    {
        id: 'workspace',
        title: null,
        items: [
            {
                id: 'chat',
                title: 'Chat',
                shortTitle: 'Chat',
                icon: 'message-circle',
                route: '/',
            },
            {
                id: 'history',
                title: 'Chat History',
                shortTitle: 'History',
                icon: 'history',
                route: '/chat-history',
            },
            {
                id: 'projects',
                title: 'Projects',
                shortTitle: 'Projects',
                icon: 'folders',
                route: '/projects',
                childRoutes: ['/project'],
            },
        ],
    },
    {
        id: 'tools',
        title: 'Tools',
        isGrid: true,
        items: [
            {
                id: 'prompts',
                title: 'Prompt Library',
                shortTitle: 'Prompts',
                icon: 'library',
                route: '/prompts',
            },
            {
                id: 'agents',
                title: 'AI Agents',
                shortTitle: 'Agents',
                icon: 'bot',
                route: '/agents',
            },
            {
                id: 'documents',
                title: 'Document Chat',
                shortTitle: 'Docs',
                icon: 'file-text',
                route: '/document-chat',
            },
            {
                id: 'images',
                title: 'Image Generation',
                shortTitle: 'Images',
                icon: 'image',
                route: '/images',
            },
            {
                id: 'notes',
                title: 'Notes',
                shortTitle: 'Notes',
                icon: 'notebook-pen',
                route: '/notes',
            },
            {
                id: 'model-selection',
                title: 'Model Selection',
                shortTitle: 'Models',
                icon: 'cpu',
                route: '/model-selection',
            },
            {
                id: 'model-management',
                title: 'Model Management',
                shortTitle: 'Manage',
                icon: 'sliders-horizontal',
                route: '/model-management',
            },
            {
                id: 'plans',
                title: 'Plans',
                shortTitle: 'Plans',
                icon: 'crown',
                route: '/plans',
            },
            {
                id: 'dashboard',
                title: 'Usage Dashboard',
                shortTitle: 'Usage',
                icon: 'chart-column',
                route: '/usage-dashboard',
            },
        ],
    },
    {
        id: 'account',
        title: 'Account',
        isInAccountMenu: true,
        items: [
            {
                id: 'settings',
                title: 'Settings',
                shortTitle: 'Settings',
                icon: 'settings',
                route: '/settings',
                childRoutes: ['/appearance'],
            },
            {
                id: 'profile',
                title: 'Profile',
                shortTitle: 'Profile',
                icon: 'circle-user-round',
                route: '/profile',
                childRoutes: ['/edit-profile', '/security', '/sessions'],
            },
        ],
    },
];

export const isActiveItem = (item, pathname) =>
    pathname === item.route
    || (item.childRoutes || []).includes(pathname);

export default navigationGroups;
