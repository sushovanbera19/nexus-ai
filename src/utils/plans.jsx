import { MONTHS_PAID_PER_YEAR } from '../data/plans';
import { daysAgo } from './format';

// 150000 becomes 1,50,000
export const formatNumber = (number) =>
    String(number).replace(/\B(?=(?:\d{2})*\d{3}$)/g, ',');

export const formatRupees = (amount) => `₹${formatNumber(amount)}`;

export const planPrice = (plan, billing) =>
    plan.monthlyPrice * (billing === 'yearly' ? MONTHS_PAID_PER_YEAR : 1);

const isThisMonth = (time) => {
    const date = new Date(time);
    const today = new Date();

    return date.getMonth() === today.getMonth()
        && date.getFullYear() === today.getFullYear();
};

// Counts what is used, with the same names as the limits of a plan
export const countPlanUsage = ({ chats, documents, images }) => ({
    messages: chats
        .flatMap((chat) => chat.messages)
        .filter((message) => message.sender === 'user' && daysAgo(message.createdAt) === 0)
        .length,
    documents: documents.length,
    pictures: images.filter((image) => isThisMonth(image.createdAt)).length,
});
