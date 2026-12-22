// Turns Markdown text into a simple list of blocks that the app can draw.
//
// Supported: headings, paragraphs, bold, italic, strikethrough, inline code,
// code blocks, links, bullet lists, numbered lists, task lists, quotes,
// tables and divider lines.
//
// It also works on half-finished text, because replies arrive bit by bit.

const FENCE = /^ {0,3}(`{3,}|~{3,})\s*([\w+#.-]*)/;
const HEADING = /^ {0,3}(#{1,6})\s+(.*?)\s*#*\s*$/;
const DIVIDER = /^ {0,3}([-*_])(?:\s*\1){2,}\s*$/;
const QUOTE = /^ {0,3}>\s?/;
const LIST_ITEM = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/;
const TASK = /^\[([ xX])\]\s+(.*)$/;
const TABLE_DIVIDER = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/;

// ---------- Text inside a line ----------

const SAFE_LINK = /^(https?:\/\/|mailto:)/i;

// Finds the closing mark, for example the second ** of **bold**
const findClosing = (text, mark, from) => {
    let index = from;

    while (index < text.length) {
        const found = text.indexOf(mark, index);

        if (found === -1) {
            return -1;
        }

        const isEscaped = text[found - 1] === '\\';
        const hasSpaceBefore = /\s/.test(text[found - 1] || '');

        // A single * must not stop at the ** of some bold text inside it
        const isPartOfDouble = mark.length === 1
            && (text[found + 1] === mark || text[found - 1] === mark);

        if (!isEscaped && !hasSpaceBefore && !isPartOfDouble && found > from) {
            return found;
        }

        index = found + mark.length;
    }

    return -1;
};

const isWordCharacter = (character) => /[A-Za-z0-9]/.test(character || '');

export const parseInline = (text) => {
    const parts = [];
    let plain = '';
    let index = 0;

    const pushPlain = () => {
        if (plain) {
            parts.push({ type: 'text', text: plain });
            plain = '';
        }
    };

    const push = (part, nextIndex) => {
        pushPlain();
        parts.push(part);
        index = nextIndex;
    };

    while (index < text.length) {
        const character = text[index];

        // \* shows a real star
        if (character === '\\' && /[\\`*_~[\]()#+\-.!|>]/.test(text[index + 1] || '')) {
            plain += text[index + 1];
            index += 2;
            continue;
        }

        // `code`
        if (character === '`') {
            const marks = /^`+/.exec(text.slice(index, index + 8))[0];
            const end = text.indexOf(marks, index + marks.length);

            if (end !== -1) {
                push(
                    {
                        type: 'code',
                        text: text.slice(index + marks.length, end).trim(),
                    },
                    end + marks.length
                );
                continue;
            }
        }

        // ***bold and italic***
        const triple = character.repeat(3);

        if ((character === '*' || character === '_') && text.startsWith(triple, index)) {
            const end = findClosing(text, triple, index + 3);

            if (end !== -1) {
                push(
                    {
                        type: 'bold',
                        children: [{
                            type: 'italic',
                            children: parseInline(text.slice(index + 3, end)),
                        }],
                    },
                    end + 3
                );
                continue;
            }
        }

        // **bold**, *italic*, ~~crossed out~~
        if (character === '*' || character === '_' || character === '~') {
            const isDouble = text[index + 1] === character;
            const mark = isDouble ? character + character : character;
            const start = index + mark.length;

            // snake_case names are not italic
            const insideWord = character === '_' && isWordCharacter(text[index - 1]);
            const startsWithText = text[start] && !/\s/.test(text[start]);
            const isAllowed = character !== '~' || isDouble;

            if (startsWithText && !insideWord && isAllowed) {
                const end = findClosing(text, mark, start);

                if (end !== -1) {
                    const type = character === '~'
                        ? 'strike'
                        : isDouble ? 'bold' : 'italic';

                    push(
                        { type, children: parseInline(text.slice(start, end)) },
                        end + mark.length
                    );
                    continue;
                }
            }

            plain += mark;
            index += mark.length;
            continue;
        }

        // [text](link) and ![picture](link)
        if (character === '[' || (character === '!' && text[index + 1] === '[')) {
            const open = character === '!' ? index + 1 : index;
            const middle = text.indexOf('](', open);
            const end = middle === -1 ? -1 : text.indexOf(')', middle);

            if (end !== -1 && !text.slice(open, middle).includes('\n')) {
                const label = text.slice(open + 1, middle);
                const url = text.slice(middle + 2, end).trim().split(/\s+/)[0];

                if (SAFE_LINK.test(url)) {
                    push(
                        { type: 'link', url, children: parseInline(label || url) },
                        end + 1
                    );
                } else {
                    // Unknown link types are shown as plain words
                    push({ type: 'text', text: label }, end + 1);
                }
                continue;
            }
        }

        // https://example.com
        if (character === 'h' && !isWordCharacter(text[index - 1])) {
            const match = /^https?:\/\/[^\s<>)\]]+/.exec(text.slice(index, index + 600));

            if (match) {
                const url = match[0].replace(/[.,;:!?'"]+$/, '');

                push(
                    { type: 'link', url, children: [{ type: 'text', text: url }] },
                    index + url.length
                );
                continue;
            }
        }

        plain += character;
        index += 1;
    }

    pushPlain();

    return parts;
};

// ---------- Blocks ----------

const splitTableRow = (line) =>
    line
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split(/(?<!\\)\|/)
        .map((cell) => cell.trim());

const isTableStart = (lines, index) =>
    lines[index].includes('|')
    && index + 1 < lines.length
    && lines[index + 1].includes('-')
    && lines[index + 1].includes('|')
    && TABLE_DIVIDER.test(lines[index + 1]);

const startsNewBlock = (lines, index) =>
    FENCE.test(lines[index])
    || HEADING.test(lines[index])
    || DIVIDER.test(lines[index])
    || QUOTE.test(lines[index])
    || LIST_ITEM.test(lines[index])
    || isTableStart(lines, index);

const indentOf = (line) =>
    /^\s*/.exec(line)[0].replace(/\t/g, '    ').length;

export const parseMarkdown = (source) => {
    const lines = source.replace(/\r\n?/g, '\n').split('\n');
    const blocks = [];
    let index = 0;

    while (index < lines.length) {
        const line = lines[index];

        if (line.trim() === '') {
            index += 1;
            continue;
        }

        // Code block
        const fence = FENCE.exec(line);

        if (fence) {
            const code = [];
            const mark = fence[1];
            index += 1;

            while (
                index < lines.length
                && !(lines[index].trim().startsWith(mark)
                    && lines[index].trim().replaceAll(mark[0], '') === '')
            ) {
                code.push(lines[index]);
                index += 1;
            }

            blocks.push({
                type: 'code',
                language: fence[2].toLowerCase(),
                text: code.join('\n'),
            });
            index += 1;
            continue;
        }

        // Heading
        const heading = HEADING.exec(line);

        if (heading) {
            blocks.push({
                type: 'heading',
                level: heading[1].length,
                children: parseInline(heading[2]),
            });
            index += 1;
            continue;
        }

        // Divider line
        if (DIVIDER.test(line)) {
            blocks.push({ type: 'divider' });
            index += 1;
            continue;
        }

        // Quote
        if (QUOTE.test(line)) {
            const quoted = [];

            while (index < lines.length && QUOTE.test(lines[index])) {
                quoted.push(lines[index].replace(QUOTE, ''));
                index += 1;
            }

            blocks.push({
                type: 'quote',
                blocks: parseMarkdown(quoted.join('\n')),
            });
            continue;
        }

        // Table
        if (isTableStart(lines, index)) {
            const header = splitTableRow(line);
            const alignments = splitTableRow(lines[index + 1]).map((cell) => {
                if (cell.startsWith(':') && cell.endsWith(':')) {
                    return 'center';
                }

                return cell.endsWith(':') ? 'right' : 'left';
            });
            const rows = [];
            index += 2;

            while (
                index < lines.length
                && lines[index].trim() !== ''
                && lines[index].includes('|')
            ) {
                rows.push(splitTableRow(lines[index]));
                index += 1;
            }

            blocks.push({
                type: 'table',
                alignments,
                header: header.map(parseInline),
                rows: rows.map((row) =>
                    header.map((_, column) => parseInline(row[column] || ''))
                ),
                widths: header.map((cell, column) =>
                    Math.max(
                        cell.length,
                        ...rows.map((row) => (row[column] || '').length)
                    )
                ),
            });
            continue;
        }

        // List
        const listItem = LIST_ITEM.exec(line);

        if (listItem) {
            const baseIndent = indentOf(line);
            const isOrdered = /\d/.test(listItem[2]);
            const items = [];
            const start = isOrdered ? parseInt(listItem[2], 10) : 1;

            while (index < lines.length) {
                const item = LIST_ITEM.exec(lines[index]);

                if (
                    !item
                    || indentOf(lines[index]) !== baseIndent
                    || /\d/.test(item[2]) !== isOrdered
                ) {
                    break;
                }

                const task = TASK.exec(item[3]);
                const content = [task ? task[2] : item[3]];
                const contentIndent = baseIndent + 2;
                index += 1;

                // Lines that belong to this item: indented text or a nested list
                while (index < lines.length) {
                    const next = lines[index];

                    if (next.trim() === '') {
                        const following = lines[index + 1] || '';

                        if (following.trim() !== '' && indentOf(following) >= contentIndent) {
                            content.push('');
                            index += 1;
                            continue;
                        }

                        break;
                    }

                    if (indentOf(next) >= contentIndent) {
                        content.push(next.replace(/\t/g, '    ').slice(contentIndent));
                        index += 1;
                        continue;
                    }

                    if (startsNewBlock(lines, index)) {
                        break;
                    }

                    content.push(next.trim());
                    index += 1;
                }

                items.push({
                    isChecked: task ? task[1] !== ' ' : null,
                    blocks: parseMarkdown(content.join('\n')),
                });

                // One empty line between items still counts as the same list
                if (
                    index + 1 < lines.length
                    && lines[index].trim() === ''
                    && LIST_ITEM.test(lines[index + 1])
                    && indentOf(lines[index + 1]) === baseIndent
                ) {
                    index += 1;
                }
            }

            blocks.push({ type: 'list', isOrdered, start, items });
            continue;
        }

        // Paragraph
        const paragraph = [line.trim()];
        index += 1;

        while (
            index < lines.length
            && lines[index].trim() !== ''
            && !startsNewBlock(lines, index)
        ) {
            paragraph.push(lines[index].trim());
            index += 1;
        }

        blocks.push({
            type: 'paragraph',
            children: parseInline(paragraph.join('\n')),
        });
    }

    return blocks;
};
