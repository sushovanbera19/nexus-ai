// The subscription plans.
// Prices and limits are examples: change them here and nowhere else.
//
// "limits" with null means unlimited. Prices are in rupees for one month.
// A year costs the same as MONTHS_PAID_PER_YEAR months.

export const MONTHS_PAID_PER_YEAR = 10;

const plans = [
    {
        id: 'free',
        name: 'Free',
        icon: 'leaf',
        description: 'To try Nexus AI.',
        monthlyPrice: 0,
        limits: { messages: 30, documents: 5, pictures: 10 },
        extras: ['All AI models in the list'],
    },
    {
        id: 'pro',
        name: 'Pro',
        icon: 'star',
        description: 'For studying and working every day.',
        monthlyPrice: 499,
        limits: { messages: 300, documents: 50, pictures: 200 },
        extras: ['Everything in Free', 'Help by email'],
    },
    {
        id: 'max',
        name: 'Max',
        icon: 'rocket',
        description: 'For big projects and long chats.',
        monthlyPrice: 1499,
        limits: { messages: 1500, documents: 300, pictures: 1000 },
        extras: ['Everything in Pro', 'Faster help'],
    },
    {
        id: 'high',
        name: 'High',
        icon: 'crown',
        description: 'For teams and very heavy use.',
        monthlyPrice: 3999,
        limits: { messages: null, documents: null, pictures: null },
        extras: ['Everything in Max', 'Help comes first'],
    },
];

export const limitNames = [
    { id: 'messages', title: 'Messages today', one: 'message a day', many: 'messages a day' },
    { id: 'documents', title: 'Documents', one: 'document', many: 'documents' },
    { id: 'pictures', title: 'Pictures this month', one: 'picture a month', many: 'pictures a month' },
];

// An unknown plan counts as Free
export const findPlan = (planId) => plans.find((plan) => plan.id === planId) || plans[0];

export default plans;
