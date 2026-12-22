// SAMPLE DATA
//
// Everything on screen that would normally come from a server is made up here.
// When you have a backend, src/services/nexusApi.jsx asks the server instead
// and this file can be deleted.

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const ago = (days, hours = 0) => Date.now() - days * DAY - hours * HOUR;

// ---------- AI models ----------

// "nexus" is our own model. We build it ourselves, everyone can choose it.
// Change its name and texts here. Remove "status" when it is finished.
const createModels = () => [
    {
        id: 'nexus',
        name: 'Nexus',
        provider: 'Nexus AI',
        icon: 'brain-circuit',
        description: 'Our own AI model, made by Nexus AI. We are still developing it.',
        category: 'Our own model',
        status: 'In development',
        goodFor: [],
        isEnabled: true,
    },
    {
        id: 'gpt',
        name: 'GPT',
        provider: 'OpenAI',
        icon: 'sparkles',
        description: 'A versatile assistant for writing, coding, reasoning and everyday tasks.',
        category: 'General purpose',
        speed: 'Fast',
        goodFor: ['Everyday questions', 'Writing and editing', 'Coding help'],
        isEnabled: true,
    },
    {
        id: 'claude',
        name: 'Claude',
        provider: 'Anthropic',
        icon: 'book-open',
        description: 'Useful for writing, understanding long documents and complex reasoning.',
        category: 'Reasoning',
        speed: 'Fast',
        goodFor: ['Long documents', 'Careful reasoning', 'Clear writing'],
        isEnabled: true,
    },
    {
        id: 'gemini',
        name: 'Gemini',
        provider: 'Google',
        icon: 'layers',
        description: 'A multimodal AI assistant for text, research and creative tasks.',
        category: 'Multimodal',
        speed: 'Fast',
        goodFor: ['Text with pictures', 'Research', 'Creative ideas'],
        isEnabled: true,
    },
    {
        id: 'llama',
        name: 'Llama',
        provider: 'Meta',
        icon: 'code-xml',
        description: 'An open-model family suitable for experimentation and development.',
        category: 'Open models',
        speed: 'Flexible',
        goodFor: ['Experiments', 'Running your own model', 'Learning how models work'],
        isEnabled: true,
    },
    {
        id: 'mistral',
        name: 'Mistral',
        provider: 'Mistral AI',
        icon: 'zap',
        description: 'Models designed for efficient text generation and coding tasks.',
        category: 'General purpose',
        speed: 'Fast',
        goodFor: ['Quick replies', 'Short texts', 'Coding tasks'],
        isEnabled: false,
    },
];

// ---------- Chats ----------

const userSays = (id, text, createdAt) => ({
    id,
    sender: 'user',
    text,
    createdAt,
    attachments: [],
});

const assistantSays = (id, text, createdAt, modelId) => ({
    id,
    sender: 'assistant',
    text,
    createdAt,
    modelId,
    status: 'done',
});

const createConversations = () => [
    {
        id: 'sample-debounce',
        title: 'Search box that waits for typing',
        createdAt: ago(0, 2),
        updatedAt: ago(0, 2) + 3 * MINUTE,
        isPinned: false,
        isArchived: false,
        project: 'Learning',
        messages: [
            userSays(
                's1-1',
                'How do I stop my search box from running on every key press?',
                ago(0, 2)
            ),
            assistantSays(
                's1-2',
                'Wait for a short pause in the typing before you search. This is called **debouncing**.\n\n'
                + '```javascript\n'
                + '// Runs the callback only after the typing stops\n'
                + 'const debounce = (callback, delay = 300) => {\n'
                + '    let timer;\n\n'
                + '    return (...values) => {\n'
                + '        clearTimeout(timer);\n'
                + '        timer = setTimeout(() => callback(...values), delay);\n'
                + '    };\n'
                + '};\n'
                + '```\n\n'
                + 'Each key press cancels the old timer with `clearTimeout` and starts a new one.',
                ago(0, 2) + MINUTE,
                'gpt'
            ),
            userSays('s1-3', 'What delay should I use?', ago(0, 2) + 2 * MINUTE),
            assistantSays(
                's1-4',
                'Between **300** and **500** milliseconds feels natural for most people.\n\n'
                + '- Shorter feels faster, but runs more searches\n'
                + '- Longer runs fewer searches, but feels slow',
                ago(0, 2) + 3 * MINUTE,
                'gpt'
            ),
        ],
    },
    {
        id: 'sample-study-plan',
        title: 'Study plan for this week',
        createdAt: ago(1, 3),
        updatedAt: ago(1, 3) + MINUTE,
        isPinned: true,
        isArchived: false,
        project: 'Learning',
        messages: [
            userSays(
                's2-1',
                'Make a simple study plan for React Native, one hour a day.',
                ago(1, 3)
            ),
            assistantSays(
                's2-2',
                '## One hour a day\n\n'
                + '| Day | Topic | Practice |\n'
                + '|---|---|---|\n'
                + '| Monday | Views and styles | Build a profile card |\n'
                + '| Tuesday | State | Add a counter |\n'
                + '| Wednesday | Lists | Show ten items |\n'
                + '| Thursday | Navigation | Link two screens |\n'
                + '| Friday | Review | Fix one old bug |\n\n'
                + '**Before you start**\n\n'
                + '- [x] Install Expo Go on your phone\n'
                + '- [ ] Pick one small app idea\n'
                + '- [ ] Block the same hour every day',
                ago(1, 3) + MINUTE,
                'claude'
            ),
        ],
    },
    {
        id: 'sample-leave-email',
        title: 'Email asking for two days off',
        createdAt: ago(3, 5),
        updatedAt: ago(3, 5) + MINUTE,
        isPinned: false,
        isArchived: false,
        project: 'Work',
        messages: [
            userSays(
                's3-1',
                'Write a short, polite email asking my manager for two days off.',
                ago(3, 5)
            ),
            assistantSays(
                's3-2',
                '**Subject:** Leave request for Thursday and Friday\n\n'
                + '> Hello,\n'
                + '>\n'
                + '> I would like to take leave this Thursday and Friday for a family event.\n'
                + '> My current work will be finished by Wednesday, and I will share a short\n'
                + '> handover note before I leave.\n'
                + '>\n'
                + '> Please let me know if this works for you.\n'
                + '>\n'
                + '> Thank you\n\n'
                + 'Change the days and the reason before you send it.',
                ago(3, 5) + MINUTE,
                'gemini'
            ),
        ],
    },
    {
        id: 'sample-storage',
        title: 'Where should an app keep its data?',
        createdAt: ago(5, 1),
        updatedAt: ago(5, 1) + MINUTE,
        isPinned: false,
        isArchived: false,
        project: null,
        messages: [
            userSays(
                's4-1',
                'Compare keeping data on the phone with keeping it on a server.',
                ago(5, 1)
            ),
            assistantSays(
                's4-2',
                '| | On the phone | On a server |\n'
                + '|---|---|---|\n'
                + '| Works offline | Yes | No |\n'
                + '| Same on every device | No | Yes |\n'
                + '| Lost with the phone | Yes | No |\n'
                + '| Good for | Theme, drafts | Accounts, chats |\n\n'
                + 'Many apps use **both**: the server keeps the main copy and the phone keeps a small one.',
                ago(5, 1) + MINUTE,
                'gpt'
            ),
        ],
    },
    {
        id: 'sample-packing',
        title: 'Packing list for a hill trip',
        createdAt: ago(12, 4),
        updatedAt: ago(12, 4) + MINUTE,
        isPinned: false,
        isArchived: false,
        project: 'Personal',
        messages: [
            userSays('s5-1', 'What should I pack for three days in the hills?', ago(12, 4)),
            assistantSays(
                's5-2',
                '1. **Warm layers:** one jacket, two sweaters\n'
                + '2. **Rain cover** for you and your bag\n'
                + '3. **Shoes** with good grip\n'
                + '4. Basic medicines and a small torch\n'
                + '5. Printed copies of your bookings',
                ago(12, 4) + MINUTE,
                'llama'
            ),
        ],
    },
    {
        id: 'sample-budget',
        title: 'Old monthly budget idea',
        createdAt: ago(34, 2),
        updatedAt: ago(34, 2) + MINUTE,
        isPinned: false,
        isArchived: true,
        project: 'Personal',
        messages: [
            userSays('s6-1', 'Give me an easy way to split my monthly budget.', ago(34, 2)),
            assistantSays(
                's6-2',
                'A common starting point is **50 / 30 / 20**: half for needs, about a third for wants, '
                + 'and the rest for savings. Change the numbers until they fit your life.',
                ago(34, 2) + MINUTE,
                'gpt'
            ),
        ],
    },
];

// ---------- Prompt library ----------

export const promptCategories = ['Learning', 'Development', 'Writing', 'Work', 'Custom'];

const createPrompts = () => [
    {
        id: '1',
        title: 'Explain a Concept',
        category: 'Learning',
        prompt: 'Explain this concept step by step with simple examples.',
        isFavourite: true,
    },
    {
        id: '2',
        title: 'Code Review',
        category: 'Development',
        prompt: 'Review this code and explain bugs and improvements.',
        isFavourite: false,
    },
    {
        id: '3',
        title: 'Summarize Text',
        category: 'Writing',
        prompt: 'Summarize the following text into clear key points.',
        isFavourite: false,
    },
    {
        id: '4',
        title: 'Compare Two Options',
        category: 'Work',
        prompt: 'Compare these two options in a table. Show cost, time and risk, then recommend one.',
        isFavourite: false,
    },
    {
        id: '5',
        title: 'Fix My Error',
        category: 'Development',
        prompt: 'I get this error in my code. Explain what it means in simple words and show the fix.',
        isFavourite: false,
    },
    {
        id: '6',
        title: 'Polite Email',
        category: 'Writing',
        prompt: 'Write a short and polite email about the topic below. Keep it under 100 words.',
        isFavourite: false,
    },
    {
        id: '7',
        title: 'Practice Questions',
        category: 'Learning',
        prompt: 'Ask me five practice questions about this topic, one at a time, and check my answers.',
        isFavourite: false,
    },
];

// ---------- AI agents ----------

export const agentCategories = ['Writing', 'Development', 'Learning', 'Work', 'Lifestyle'];

export const agentIcons = [
    'bot', 'pen-line', 'code-xml', 'graduation-cap', 'chart-column',
    'mail', 'plane', 'languages', 'lightbulb', 'briefcase', 'heart', 'palette',
];

const createAgents = () => [
    {
        id: 'writing-coach',
        name: 'Writing Coach',
        category: 'Writing',
        icon: 'pen-line',
        description: 'Makes your writing clearer and shorter, and explains each change.',
        instructions: 'Improve the text. Keep the meaning. Explain the three biggest changes.',
        starters: ['Write a short thank-you message', 'Draft an email to a customer', 'Explain passive voice'],
        isCustom: false,
    },
    {
        id: 'code-helper',
        name: 'Code Helper',
        category: 'Development',
        icon: 'code-xml',
        description: 'Explains code, finds bugs and suggests simple fixes.',
        instructions: 'Answer with a short explanation first, then the code.',
        starters: ['Write a JavaScript function', 'Explain this error in simple words', 'Compare two ways to loop in Python code'],
        isCustom: false,
    },
    {
        id: 'study-buddy',
        name: 'Study Buddy',
        category: 'Learning',
        icon: 'graduation-cap',
        description: 'Turns any topic into a plan, simple notes and practice questions.',
        instructions: 'Teach step by step. Check understanding with one question at a time.',
        starters: ['Plan my study week', 'Explain what an API is', 'Compare reading and watching videos'],
        isCustom: false,
    },
    {
        id: 'data-explainer',
        name: 'Data Explainer',
        category: 'Work',
        icon: 'chart-column',
        description: 'Turns numbers into plain sentences and easy tables.',
        instructions: 'Describe what the numbers mean. Use a table when it helps.',
        starters: ['Compare two months in a table', 'Explain what an average hides', 'Plan the steps for a small report'],
        isCustom: false,
    },
    {
        id: 'email-assistant',
        name: 'Email Assistant',
        category: 'Work',
        icon: 'mail',
        description: 'Writes polite, short emails that are ready to edit.',
        instructions: 'Write under 120 words. Friendly and professional.',
        starters: ['Write a follow-up email', 'Draft a meeting invitation', 'Write a polite reminder'],
        isCustom: false,
    },
    {
        id: 'trip-planner',
        name: 'Trip Planner',
        category: 'Lifestyle',
        icon: 'plane',
        description: 'Builds day-by-day travel plans and packing lists.',
        instructions: 'Ask for dates and budget first. Then give a plan for each day.',
        starters: ['Plan a weekend trip', 'Make a packing checklist', 'Compare train and bus travel'],
        isCustom: false,
    },
];

// ---------- Notes ----------

const createNotes = () => [
    {
        id: 'note-1',
        title: 'App ideas',
        text: '## Ideas to try\n\n- A **habit tracker** with a weekly view\n- A recipe app that works offline\n- A small quiz about my city\n\n> Start with the smallest one.',
        isPinned: true,
        updatedAt: ago(0, 5),
    },
    {
        id: 'note-2',
        title: 'Questions for my next AI chat',
        text: '1. How do I test a React Native screen?\n2. What is the difference between `useMemo` and `useCallback`?\n3. How do I make a list faster?',
        isPinned: false,
        updatedAt: ago(2, 1),
    },
    {
        id: 'note-3',
        title: 'Meeting notes',
        text: '**Decided**\n\n- Launch the first version with chat only\n- Add images later\n\n**To do**\n\n- [x] Share the design\n- [ ] Write the help page',
        isPinned: false,
        updatedAt: ago(6, 3),
    },
];

// ---------- Documents ----------

const createDocuments = () => [
    {
        id: 'doc-1',
        name: 'Project brief.pdf',
        type: 'PDF',
        size: 248 * 1024,
        addedAt: ago(1, 2),
        isSample: true,
        messages: [],
        sections: [
            {
                title: 'Goal',
                text: 'Build a small app that helps people plan their week. The first version is for students. It must be simple enough to use without a guide.',
            },
            {
                title: 'Main features',
                text: 'People can add tasks, move them between days and mark them as done. A weekly view shows what is left. Reminders are optional.',
            },
            {
                title: 'Timeline',
                text: 'Design takes two weeks. Building takes six weeks. Testing takes two weeks. The launch is planned for the end of the tenth week.',
            },
            {
                title: 'Budget',
                text: 'The budget covers design, building and testing. Marketing is not included. Any extra feature needs approval first.',
            },
        ],
    },
    {
        id: 'doc-2',
        name: 'Rental agreement.docx',
        type: 'DOCX',
        size: 86 * 1024,
        addedAt: ago(4, 6),
        isSample: true,
        messages: [],
        sections: [
            {
                title: 'Rent',
                text: 'The rent is paid on or before the fifth day of every month. A late payment has a small extra charge after seven days.',
            },
            {
                title: 'Deposit',
                text: 'The deposit equals two months of rent. It is returned within thirty days after the home is handed back, minus the cost of any damage.',
            },
            {
                title: 'Notice period',
                text: 'Either side can end the agreement by giving one month of written notice.',
            },
            {
                title: 'Repairs',
                text: 'The owner pays for major repairs such as plumbing and wiring. The tenant pays for small daily repairs.',
            },
        ],
    },
    {
        id: 'doc-3',
        name: 'Class notes.txt',
        type: 'TXT',
        size: 6 * 1024,
        addedAt: ago(9, 1),
        isSample: true,
        messages: [],
        sections: [
            {
                title: 'Variables',
                text: 'A variable is a name for a value. Use const when the value never changes and let when it does.',
            },
            {
                title: 'Functions',
                text: 'A function is a reusable block of code. It can take values in and give one value back with return.',
            },
            {
                title: 'Arrays',
                text: 'An array keeps many values in order. Use map to change every item and filter to keep only some items.',
            },
        ],
    },
];

// ---------- Images ----------

const createImages = () => [
    {
        id: 'image-1',
        artId: 'mountains',
        prompt: 'Misty mountain layers at sunrise',
        style: 'Illustration',
        shape: 'landscape',
        createdAt: ago(1, 4),
    },
    {
        id: 'image-2',
        artId: 'city',
        prompt: 'A quiet city skyline at night',
        style: 'Digital art',
        shape: 'square',
        createdAt: ago(2, 6),
    },
    {
        id: 'image-3',
        artId: 'planet',
        prompt: 'A ringed planet above a field of stars',
        style: 'Digital art',
        shape: 'portrait',
        createdAt: ago(5, 2),
    },
];

// ---------- Account ----------

const createAccount = () => ({
    isSignedIn: true,
    name: 'User Name',
    email: 'user@example.com',
    phone: '',
    bio: '',
    planId: 'free',
    billing: 'monthly',
    photoColor: '#0E7681',
});

const createPreferences = () => ({
    modelId: 'gpt',
    replyLength: 'medium',
    enterToSend: true,
    showSuggestions: true,
    showMessageTime: true,
    twoStepSignIn: false,
    signInAlerts: true,
});

const createSessions = () => [
    {
        id: 'session-1',
        device: 'Android phone',
        app: 'Nexus AI app',
        icon: 'smartphone',
        place: 'Kolkata, India',
        lastActive: ago(0, 3),
    },
    {
        id: 'session-2',
        device: 'Windows laptop',
        app: 'Chrome',
        icon: 'laptop',
        place: 'Mumbai, India',
        lastActive: ago(2, 4),
    },
    {
        id: 'session-3',
        device: 'Android tablet',
        app: 'Nexus AI app',
        icon: 'tablet',
        place: 'Pune, India',
        lastActive: ago(18, 1),
    },
];

// The id is what chats remember in "project"
const createProjects = () => [
    {
        id: 'Learning',
        name: 'Learning',
        description: 'Code and new things I want to understand.',
        instructions: 'Explain step by step and give a small example.',
        icon: 'graduation-cap',
        color: 'green',
        createdAt: ago(20),
    },
    {
        id: 'Work',
        name: 'Work',
        description: 'Emails, plans and documents for my job.',
        instructions: 'Use a polite and short style.',
        icon: 'briefcase',
        color: 'blue',
        createdAt: ago(16),
    },
    {
        id: 'Personal',
        name: 'Personal',
        description: 'Trips, cooking and everything at home.',
        instructions: '',
        icon: 'house',
        color: 'violet',
        createdAt: ago(12),
    },
];

// Each name below is one "collection" that pages can ask for
const sampleData = {
    models: createModels,
    conversations: createConversations,
    projects: createProjects,
    prompts: createPrompts,
    agents: createAgents,
    notes: createNotes,
    documents: createDocuments,
    images: createImages,
    account: createAccount,
    preferences: createPreferences,
    sessions: createSessions,
};

export default sampleData;
