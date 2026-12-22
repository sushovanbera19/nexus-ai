// Splits code into coloured pieces: comments, text, numbers and keywords.
// It is a light helper for reading, not a full code editor.

const KEYWORDS = new Set((
    'abstract and as assert async await break case catch class const continue '
    + 'def default delete del do elif else enum except export extends False '
    + 'false finally for from func function global if implements import in '
    + 'instanceof interface is lambda let match new None not null of or pass '
    + 'package private protected public raise return self static struct super '
    + 'switch this throw True true try type typeof undefined val var void '
    + 'while with yield SELECT FROM WHERE INSERT INTO VALUES UPDATE SET DELETE '
    + 'JOIN LEFT INNER ON GROUP ORDER BY LIMIT CREATE TABLE AND OR NOT NULL AS'
).split(' '));

const HASH_COMMENTS = new Set([
    'python', 'py', 'bash', 'sh', 'shell', 'powershell', 'ruby', 'rb', 'yaml', 'yml', 'toml', 'r',
]);

const LANGUAGE_NAMES = {
    js: 'JavaScript',
    javascript: 'JavaScript',
    jsx: 'JSX',
    ts: 'TypeScript',
    typescript: 'TypeScript',
    tsx: 'TSX',
    py: 'Python',
    python: 'Python',
    html: 'HTML',
    css: 'CSS',
    json: 'JSON',
    sql: 'SQL',
    sh: 'Shell',
    bash: 'Shell',
    shell: 'Shell',
    powershell: 'PowerShell',
    java: 'Java',
    php: 'PHP',
    md: 'Markdown',
    markdown: 'Markdown',
    yaml: 'YAML',
    yml: 'YAML',
};

export const languageName = (language) =>
    LANGUAGE_NAMES[language] || (language ? language.toUpperCase() : 'Code');

const commentPattern = (language) => {
    if (HASH_COMMENTS.has(language)) {
        return '#[^\\n]*';
    }

    if (language === 'sql') {
        return '--[^\\n]*|/\\*[\\s\\S]*?(?:\\*/|$)';
    }

    if (language === 'html') {
        return '<!--[\\s\\S]*?(?:-->|$)';
    }

    return '//[^\\n]*|/\\*[\\s\\S]*?(?:\\*/|$)';
};

const STRING = '"(?:[^"\\\\\\n]|\\\\.)*"?|\'(?:[^\'\\\\\\n]|\\\\.)*\'?|`(?:[^`\\\\]|\\\\.)*`?';
const NUMBER = '\\b\\d+(?:\\.\\d+)?\\b';
const WORD = '[A-Za-z_$][\\w$]*';

export const highlightCode = (code, language) => {
    // Plain text has nothing to colour
    if (['', 'text', 'txt', 'md', 'markdown'].includes(language)) {
        return [{ type: 'plain', text: code }];
    }

    const pattern = new RegExp(
        `(${commentPattern(language)})|(${STRING})|(${NUMBER})|(${WORD})`,
        'g'
    );
    const pieces = [];
    let position = 0;

    const add = (type, text) => {
        const last = pieces[pieces.length - 1];

        // Join neighbours of the same colour, so there is less to draw
        if (last && last.type === type) {
            last.text += text;
        } else if (text) {
            pieces.push({ type, text });
        }
    };

    for (const match of code.matchAll(pattern)) {
        add('plain', code.slice(position, match.index));

        const [text, comment, string, number, word] = match;

        if (comment !== undefined) {
            add('comment', text);
        } else if (string !== undefined) {
            add('string', text);
        } else if (number !== undefined) {
            add('number', text);
        } else {
            add(KEYWORDS.has(word) ? 'keyword' : 'plain', text);
        }

        position = match.index + text.length;
    }

    add('plain', code.slice(position));

    return pieces;
};
