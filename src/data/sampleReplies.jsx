// SAMPLE REPLIES
//
// There is no AI connected yet. These texts are chosen by looking for simple
// words in the question, so that every kind of formatting can be seen.
//
// Each reply has three parts: "short" is always shown, "medium" and "long"
// are added when the reply length on the Model Management page asks for them.

const greeting = [
    {
        short: 'Hello! I\'m **Nexus AI**, and I\'m running in demo mode right now.',
        medium: '\n\nTry one of these to see what a reply can look like:\n\n'
            + '- Ask for **code**, like *write a JavaScript function*\n'
            + '- Ask for a **table**, like *compare tea and coffee*\n'
            + '- Ask for a **plan**, like *plan my study week*',
        long: '\n\nYou can also attach a file, edit your message, or stop a reply halfway.',
    },
    {
        short: 'Hi there! Good to see you in **Nexus AI**.',
        medium: '\n\nThis is demo mode, so my replies are samples. What would you like to try first?\n\n'
            + '1. A short piece of code\n'
            + '2. A comparison table\n'
            + '3. A simple weekly plan',
        long: '\n\nThe **Prompt Library** in the menu has more ideas to start from.',
    },
];

const code = [
    {
        short: 'This is a sample, so you can see how code looks in a reply.\n\n'
            + '```javascript\n'
            + '// Adds up the price of everything in the cart\n'
            + 'const cartTotal = (items) =>\n'
            + '    items.reduce((total, item) => total + item.price * item.quantity, 0);\n\n'
            + 'const cart = [\n'
            + '    { name: "Notebook", price: 60, quantity: 2 },\n'
            + '    { name: "Pen", price: 15, quantity: 4 },\n'
            + '];\n\n'
            + 'console.log(cartTotal(cart)); // 180\n'
            + '```',
        medium: '\n\n**How it works**\n\n'
            + '1. `reduce` goes through the items one by one.\n'
            + '2. Each item adds its `price` times its `quantity`.\n'
            + '3. The `0` at the end is the starting total.',
        long: '\n\n### Try it yourself\n\n'
            + '- [ ] Add a third item\n'
            + '- [ ] Give one item a quantity of `0`\n'
            + '- [ ] Show the total with two decimals',
    },
    {
        short: 'Here is another sample, this time in Python.\n\n'
            + '```python\n'
            + 'from collections import Counter\n\n\n'
            + 'def most_common_words(text, limit=3):\n'
            + '    """Return the words that are used most."""\n'
            + '    words = text.lower().split()\n'
            + '    return Counter(words).most_common(limit)\n\n\n'
            + 'print(most_common_words("to be or not to be"))\n'
            + '# [(\'to\', 2), (\'be\', 2), (\'or\', 1)]\n'
            + '```',
        medium: '\n\n- `lower()` treats *To* and *to* as the same word\n'
            + '- `Counter` counts each word for you\n'
            + '- `most_common` puts the biggest numbers first',
        long: '\n\n> Real text also has commas and full stops. Remove them first for a cleaner result.',
    },
];

const table = [
    {
        short: 'This is a sample table, so you can see how a comparison looks.\n\n'
            + '| Way to learn | Good for | Watch out for |\n'
            + '|---|---|---|\n'
            + '| Reading | Details and depth | Easy to skim |\n'
            + '| Videos | Seeing each step | Hard to search later |\n'
            + '| Small projects | Remembering it | Takes more time |',
        medium: '\n\n**In short:** read a little, watch when you are stuck, and build something small every week.',
        long: '\n\n### How to choose\n\n'
            + '- Short on time? Start with a **video**.\n'
            + '- Preparing for a test? **Read** and take notes.\n'
            + '- Want to remember it next month? **Build** something.',
    },
    {
        short: 'Here is another sample comparison.\n\n'
            + '| | Option A | Option B |\n'
            + '|---|:-:|:-:|\n'
            + '| Price | Lower | Higher |\n'
            + '| Setup time | 1 day | 3 days |\n'
            + '| Easy to change later | No | Yes |',
        medium: '\n\nPick **Option A** if you need it this week. Pick **Option B** if you expect changes.',
        long: '\n\nBefore you decide, write down the one thing that matters most to you. The table is easier to read after that.',
    },
];

const plan = [
    {
        short: 'This is a sample plan. You can use it as a starting point.\n\n'
            + '1. **Decide the goal.** Write it in one sentence.\n'
            + '2. **Split it into small steps.** Each step should fit in one hour.\n'
            + '3. **Do the hardest step first.** You have the most energy then.\n'
            + '4. **Review on Friday.** Keep what worked and drop the rest.',
        medium: '\n\n**Today**\n\n'
            + '- [ ] Write the goal\n'
            + '- [ ] List five small steps\n'
            + '- [ ] Choose a fixed time each day',
        long: '\n\n> Missing one day is fine. Try not to miss two days in a row.',
    },
    {
        short: 'Here is another sample plan, day by day.\n\n'
            + '| Day | Focus | Time |\n'
            + '|---|---|---|\n'
            + '| Monday | Learn the basics | 45 min |\n'
            + '| Wednesday | Practise | 60 min |\n'
            + '| Friday | Build something small | 60 min |\n'
            + '| Sunday | Look back and rest | 20 min |',
        medium: '\n\nStart with only two of these days. Add the others when it feels easy.',
        long: '\n\n### Helpful habits\n\n'
            + '- Keep your phone in another room\n'
            + '- Stop while you still want to continue\n'
            + '- Write one line about what you learned',
    },
];

const writing = [
    {
        short: 'Here is a sample draft:\n\n'
            + '> **Subject:** A quick follow-up\n'
            + '>\n'
            + '> Hello,\n'
            + '>\n'
            + '> I hope you are well. I wanted to follow up on my last message. Could you share an update when you have a moment?\n'
            + '>\n'
            + '> Thank you for your time.',
        medium: '\n\n**Before you send it**\n\n'
            + '- Add the person\'s name\n'
            + '- Say exactly what you need\n'
            + '- Mention a date if there is one',
        long: '\n\nWant it warmer? Start with one line about your last conversation. Want it shorter? Remove the first sentence.',
    },
    {
        short: 'Here is another sample draft, a little more friendly:\n\n'
            + '> Hi! Just checking in on this. No rush, but it would help me to know by Friday. Thanks so much!',
        medium: '\n\nThis version is good for a **message**. For a formal email, use full sentences and a subject line.',
        long: '\n\nRead it aloud once. If a sentence is hard to say, it is usually too long.',
    },
];

const explain = [
    {
        short: 'This is a sample explanation, so you can see how one looks.\n\n'
            + '## The short answer\n\n'
            + 'Think of an **API** as a waiter. You tell the waiter what you want, the kitchen prepares it, and the waiter brings it back. You never need to see the kitchen.',
        medium: '\n\n**Key points**\n\n'
            + '- You send a *request*\n'
            + '- The other side does the work\n'
            + '- You get a *response*, usually as `JSON`',
        long: '\n\n### Where you see it\n\n'
            + 'Weather apps, maps and payments all ask another service for data in this way.',
    },
    {
        short: 'Here is another sample, written as key points.\n\n'
            + '- **What it is:** one idea explained in a single sentence\n'
            + '- **Why it matters:** what changes for you\n'
            + '- **An example:** something from daily life',
        medium: '\n\nA good explanation stops when the reader can repeat it in their own words.',
        long: '\n\n> Ask yourself: could I explain this to a friend on a phone call?',
    },
];

const everythingElse = [
    {
        short: 'I received your message. I\'m Nexus AI, currently running in demo mode, so this is a sample reply.',
        medium: '\n\nReal answers will appear here when an AI model is connected. For now you can test the chat itself:\n\n'
            + '- **Copy** or **regenerate** this reply\n'
            + '- **Edit** your message and send it again\n'
            + '- Press **Stop** while a reply is being written',
        long: '\n\nWords like *code*, *table*, *plan*, *email* or *explain* in your question show other kinds of replies.',
    },
    {
        short: 'Here is a different sample reply to the same message.',
        medium: '\n\nThe text is made up, but everything around it works: the menu, the model selector, attachments and your chat history.',
        long: '\n\nOpen the **Prompt Library** for ready-made questions, or start a chat with one of the **AI Agents**.',
    },
];

// The first group whose words appear in the question is used
const topics = [
    {
        words: /\b(code|function|javascript|python|react|bug|error|sql|script|css|html|program|loop)\b/i,
        replies: code,
    },
    {
        words: /\b(table|compare|comparison|versus|vs|difference)\b/i,
        replies: table,
    },
    {
        words: /\b(plan|steps?|schedule|roadmap|checklist|routine|to-?do|how (do|to|can))\b/i,
        replies: plan,
    },
    {
        words: /\b(e-?mail|letter|draft|write|message|caption|invitation|reminder)\b/i,
        replies: writing,
    },
    {
        words: /\b(explain|summar\w*|what (is|are)|concept|meaning|key points|topic)\b/i,
        replies: explain,
    },
    {
        words: /^\s*(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/i,
        replies: greeting,
    },
];

const joinParts = (reply, length) => {
    if (length === 'short') {
        return reply.short;
    }

    return length === 'long'
        ? reply.short + reply.medium + reply.long
        : reply.short + reply.medium;
};

// Replies for the tools in the + menu. They show the shape of an answer and
// never pretend that something was searched or found.
const toolReplies = {
    image: 'Here is a **sample picture**. A picture that really follows your words needs an image AI.',
    search: '**Web search is not connected yet**, so nothing was searched. An answer will look like this:\n\n'
        + '> A short answer, with numbers that show where each fact comes from [1] [2].\n\n'
        + '**Sources**\n\n1. Name and link of the first website\n2. Name and link of the second website',
    research: '# Your report\n\n**Deep research is not connected yet.** A report will have these parts:\n\n'
        + '## Short answer\n\nThe result in a few sentences.\n\n'
        + '## What was found\n\n| Question | Answer | Source |\n|---|---|---|\n| First point | What the sources say | 1 |\n| Second point | Where they disagree | 2, 3 |\n\n'
        + '## Still open\n\n- What could not be answered\n\n'
        + '## Sources\n\n1. Every website and document that was used',
    thinking: '**Thinking (sample)**\n\n1. Read the question carefully\n2. Compare possible answers\n3. Check the best one for mistakes\n\n---\n\n',
};

export const pickSampleReply = ({
    question,
    attachments = [],
    tool = null,
    agentName = null,
    length = 'medium',
    variation = 0,
}) => {
    const intro = agentName ? `**${agentName}** here.\n\n` : '';

    if (tool && tool !== 'thinking') {
        return intro + toolReplies[tool];
    }

    if (attachments.length > 0) {
        const files = attachments.map((file) => `- \`${file.name}\``).join('\n');

        return `${intro}I can see ${attachments.length === 1 ? 'this file' : 'these files'}:\n\n`
            + `${files}\n\n`
            + 'Reading files needs a backend, so I can\'t open them in demo mode. '
            + 'Your files stayed on this device.';
    }

    const topic = topics.find((item) => item.words.test(question));
    const replies = topic ? topic.replies : everythingElse;

    // Thinking gives the longest answer
    return tool === 'thinking'
        ? intro + toolReplies.thinking + joinParts(replies[variation % replies.length], 'long')
        : intro + joinParts(replies[variation % replies.length], length);
};

// ---------- Document Chat ----------

const SMALL_WORDS = new Set((
    'a about an and any are as at be by can do does for from give has have how i in is it its '
    + 'me my of on or say says tell that the their there this to was what when where which who why '
    + 'will with you your document file much many long please'
).split(' '));

const importantWords = (text) =>
    text
        .toLowerCase()
        // \p{M} keeps the vowel signs of Hindi, Bengali and other languages
        .split(/[^\p{L}\p{M}\p{N}]+/u)
        .filter((word) => word.length > 1 && !SMALL_WORDS.has(word))
        // "payments" and "payment" should match each other
        .map((word) => word.replace(/(ing|ed|es|s)$/, ''));

const firstSentence = (text) => {
    const match = /^[\s\S]*?[.!?](?=\s|$)/.exec(text);

    return (match ? match[0] : text).replace(/\s+/g, ' ').trim().slice(0, 220);
};

// Looks for the part of the document that shares the most words with the question
export const pickDocumentReply = ({ document, question }) => {
    const sections = document.sections || [];

    if (sections.length === 0) {
        return `I can't read **${document.name}** in demo mode. PDF and Word files need a backend. `
            + 'Text files such as `.txt`, `.md` and `.csv` already work here.';
    }

    if (/\b(summar\w*|overview|main points|key points|about)\b/i.test(question)) {
        const points = sections
            .slice(0, 6)
            .map((section) => `- **${section.title}:** ${firstSentence(section.text)}`)
            .join('\n');

        return `Here are the main points of **${document.name}**:\n\n${points}`;
    }

    const words = importantWords(question);
    const matches = sections
        .map((section) => {
            const titleWords = importantWords(section.title);
            const textWords = importantWords(section.text);
            const score = words.reduce(
                (total, word) => total
                    + (titleWords.includes(word) ? 3 : 0)
                    + (textWords.includes(word) ? 1 : 0),
                0
            );

            return { section, score };
        })
        .filter((match) => match.score > 0)
        .sort((first, second) => second.score - first.score);

    if (matches.length === 0) {
        const titles = sections.slice(0, 4).map((section) => `**${section.title}**`).join(', ');

        return `I couldn't find that in **${document.name}**. Try asking about: ${titles}.`;
    }

    const [best, second] = matches;
    const quote = best.section.text.trim().slice(0, 600).replace(/\n+/g, '\n> ');
    const more = second && second.score >= 2
        ? `\n\nSee also the part called **${second.section.title}**.`
        : '';

    return `The part called **${best.section.title}** says:\n\n> ${quote}${more}`;
};
