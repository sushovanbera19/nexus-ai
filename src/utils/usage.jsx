import { daysAgo } from './format';

const DAY = 24 * 60 * 60 * 1000;

// Counts everything the dashboard shows for the last 7 or 30 days.
// All numbers come from the chats, so they always fit together.
export const countUsage = (chats, dayCount) => {
    const isInPeriod = (message) => daysAgo(message.createdAt) < dayCount;

    const activeChats = chats.filter((chat) => chat.messages.some(isInPeriod));
    const messages = chats.flatMap((chat) => chat.messages).filter(isInPeriod);
    const sent = messages.filter((message) => message.sender === 'user');
    const replies = messages.filter((message) => message.sender !== 'user' && message.modelId);

    // One entry for each day, oldest first
    const days = Array.from({ length: dayCount }, (_, index) => ({
        time: Date.now() - (dayCount - 1 - index) * DAY,
        count: 0,
    }));

    sent.forEach((message) => {
        const index = dayCount - 1 - daysAgo(message.createdAt);

        // A wrong clock could give a time in the future: count it as today
        days[Math.min(index, dayCount - 1)].count += 1;
    });

    const repliesByModel = {};

    replies.forEach(({ modelId }) => {
        repliesByModel[modelId] = (repliesByModel[modelId] || 0) + 1;
    });

    return {
        days,
        sentCount: sent.length,
        replyCount: replies.length,
        chatCount: activeChats.length,
        activeDayCount: days.filter((day) => day.count > 0).length,
        models: Object.entries(repliesByModel)
            .map(([id, count]) => ({ id, count }))
            .sort((first, second) => second.count - first.count),
        recentChats: [...activeChats]
            .sort((first, second) => second.updatedAt - first.updatedAt)
            .slice(0, 5),
    };
};

// A round number for the top of the chart: 4, 10, 20, 40...
export const chartTop = (highest) => {
    const steps = [2, 4, 10, 20, 40, 100, 200, 400, 1000, 2000, 4000, 10000];

    return steps.find((step) => step >= highest) || highest;
};
