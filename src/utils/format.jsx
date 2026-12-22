// Small helpers that turn raw values into readable text

const DAY = 24 * 60 * 60 * 1000;

const MONTHS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const now = () => Date.now();

// A short id that never repeats, even for two items made in the same moment
export const createId = () =>
    `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const startOfDay = (time) => {
    const date = new Date(time);
    date.setHours(0, 0, 0, 0);
    return date.getTime();
};

// How many calendar days ago something happened (0 means today)
export const daysAgo = (time) =>
    Math.round((startOfDay(Date.now()) - startOfDay(time)) / DAY);

// 10:42 AM
export const formatTime = (time) => {
    const date = new Date(time);
    const hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`;
};

// 14 Dec, or 14 Dec 2025 when it is not this year
export const formatDate = (time) => {
    const date = new Date(time);
    const text = `${date.getDate()} ${MONTHS[date.getMonth()]}`;

    return date.getFullYear() === new Date().getFullYear()
        ? text
        : `${text} ${date.getFullYear()}`;
};

// Today, 10:42 AM / Yesterday / Monday / 14 Dec
export const formatWhen = (time) => {
    const days = daysAgo(time);

    if (days <= 0) {
        return `Today, ${formatTime(time)}`;
    }

    if (days === 1) {
        return 'Yesterday';
    }

    return days < 7 ? `${days} days ago` : formatDate(time);
};

// 1.4 MB
export const formatFileSize = (bytes) => {
    if (typeof bytes !== 'number' || Number.isNaN(bytes)) {
        return 'Unknown size';
    }

    if (bytes < 1024) {
        return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
        return `${Math.round(bytes / 1024)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

// 1 chat, 2 chats
export const countLabel = (count, one, many = `${one}s`) =>
    `${count} ${count === 1 ? one : many}`;

export const shorten = (text, length) => {
    const clean = text.replace(/\s+/g, ' ').trim();

    return clean.length > length
        ? `${clean.slice(0, length).trimEnd()}…`
        : clean;
};

// Removes Markdown marks, for one-line previews
export const plainText = (text) =>
    text
        .replace(/```[\s\S]*?(```|$)/g, ' [code] ')
        .replace(/^\s*[|:\- ]+\s*$/gm, ' ')
        .replace(/^#{1,6}\s+/gm, '')
        .replace(/^\s*>\s?/gm, '')
        .replace(/^\s*[-*+]\s+(\[[ xX]\]\s+)?/gm, '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[*_`~|]/g, '')
        .replace(/\s+/g, ' ')
        .trim();

// First letters of a name, for the profile picture
export const initials = (name) => {
    const words = (name || '').trim().split(/\s+/).filter(Boolean);

    if (words.length === 0) {
        return '?';
    }

    const first = words[0][0];
    const last = words.length > 1 ? words[words.length - 1][0] : '';

    return (first + last).toUpperCase();
};

export const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
