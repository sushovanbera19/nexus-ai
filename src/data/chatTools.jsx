// Special ways to answer a message. They are in the + menu of the chat.
// "color" is a name from ThemeColors.jsx.
//
// All of them give sample replies until a real AI is connected.

const chatTools = [
    {
        id: 'image',
        title: 'Create image',
        description: 'Visualize anything',
        icon: 'image',
        color: 'toolCyan',
        placeholder: 'Describe the picture you want...',
    },
    {
        id: 'search',
        title: 'Web search',
        description: 'Find real-time news and info',
        icon: 'globe',
        color: 'toolCyan',
        placeholder: 'What should I look for?',
    },
    {
        id: 'research',
        title: 'Deep research',
        description: 'Get a detailed report',
        icon: 'telescope',
        color: 'toolBlue',
        placeholder: 'What should the report be about?',
    },
    {
        id: 'thinking',
        title: 'Thinking',
        description: 'For detailed answers',
        icon: 'brain',
        color: 'text',
        placeholder: 'Ask something difficult...',
    },
];

export const findTool = (toolId) => chatTools.find((tool) => tool.id === toolId) || null;

export default chatTools;
