import { daysAgo, plainText } from './format';

// Pinned chats first, then the newest
export const sortChats = (chats) =>
    [...chats].sort((first, second) =>
        Number(second.isPinned) - Number(first.isPinned)
        || second.updatedAt - first.updatedAt
    );

// Splits chats into Pinned, Today, Yesterday and so on
export const groupChats = (chats) => {
    const groups = [
        { title: 'Pinned', fits: (chat) => chat.isPinned },
        { title: 'Today', fits: (chat) => daysAgo(chat.updatedAt) <= 0 },
        { title: 'Yesterday', fits: (chat) => daysAgo(chat.updatedAt) === 1 },
        { title: 'Last 7 days', fits: (chat) => daysAgo(chat.updatedAt) < 7 },
        { title: 'Older', fits: () => true },
    ].map((group) => ({ ...group, chats: [] }));

    sortChats(chats).forEach((chat) => {
        groups.find((group) => group.fits(chat)).chats.push(chat);
    });

    return groups.filter((group) => group.chats.length > 0);
};

// The last message in one line
export const lastMessageText = (chat) => {
    const message = chat.messages[chat.messages.length - 1];

    if (!message) {
        return 'No messages yet';
    }

    if (message.text) {
        // Tables are hard to read in one line, so leave them out
        return plainText(message.text.replace(/^\s*\|.*$/gm, '')) || 'Table';
    }

    return message.sender === 'user' ? 'Sent a file' : 'Reply stopped';
};

// The whole chat as text, for Share and Copy
export const chatAsText = (chat) =>
    [
        chat.title,
        ...chat.messages.map((message) =>
            `${message.sender === 'user' ? 'You' : 'Nexus AI'}:\n${message.text}`
        ),
    ].join('\n\n');

// ---------- Search ----------

// true when the title or any message contains the searched words
export const chatMatches = (chat, search) => {
    const words = search.trim().toLowerCase();

    return chat.title.toLowerCase().includes(words)
        || chat.messages.some((message) =>
            plainText(message.text).toLowerCase().includes(words)
        );
};

// The part of the chat where the searched words are found
export const matchingText = (chat, search) => {
    const words = search.trim().toLowerCase();
    const texts = chat.messages.map((message) => plainText(message.text));
    const text = texts.find((item) => item.toLowerCase().includes(words));

    if (!text) {
        return lastMessageText(chat);
    }

    const start = Math.max(text.toLowerCase().indexOf(words) - 40, 0);

    return (start > 0 ? '…' : '') + text.slice(start, start + 220);
};
