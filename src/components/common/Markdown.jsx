import React, { useMemo } from 'react';
import { Linking, Platform, ScrollView, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/MarkdownStyles';
import { parseMarkdown } from '../../utils/markdown';
import CodeBlock from './CodeBlock';
import Icon from './Icon';

// Links open in a new tab on the web and in the browser app on phones
const linkProps = (url) => (
    Platform.OS === 'web'
        ? { href: url, hrefAttrs: { target: '_blank', rel: 'noopener noreferrer' } }
        : { onPress: () => Linking.openURL(url), role: 'link' }
);

// Bold, italic, links and code inside a line
const InlineText = ({ parts, styles }) => parts.map((part, index) => {
    if (part.type === 'text') {
        return part.text;
    }

    if (part.type === 'code') {
        return (
            <Text key={index} style={styles.inlineCode}>
                {part.text}
            </Text>
        );
    }

    return (
        <Text
            key={index}
            style={styles[part.type]}
            {...(part.type === 'link' ? linkProps(part.url) : null)}
        >
            <InlineText parts={part.children} styles={styles} />
        </Text>
    );
});

const ListBlock = ({ block, styles }) => {
    const { colors } = useTheme();

    return (
        <View style={styles.list} role="list">
            {block.items.map((item, index) => (
                <View key={index} style={styles.listItem} role="listitem">
                    {item.isChecked !== null ? (
                        <View
                            style={styles.listCheck}
                            role="img"
                            aria-label={item.isChecked ? 'Done' : 'Not done'}
                        >
                            <Icon
                                name={item.isChecked ? 'square-check-big' : 'square'}
                                size={17}
                                color={item.isChecked ? colors.success : colors.textMuted}
                            />
                        </View>
                    ) : (
                        <Text style={styles.listMarker}>
                            {block.isOrdered ? `${block.start + index}.` : '•'}
                        </Text>
                    )}

                    <Blocks blocks={item.blocks} styles={styles} isNested={true} />
                </View>
            ))}
        </View>
    );
};

const TableBlock = ({ block, styles }) => {
    // Wider text gives a wider column
    const cellStyle = (column) => {
        const width = Math.min(Math.max(block.widths[column] * 8.2 + 30, 84), 250);

        return { width, flexGrow: width, textAlign: block.alignments[column] };
    };

    const rows = [block.header, ...block.rows];

    return (
        <View style={styles.tableBox}>
            <ScrollView horizontal={true} contentContainerStyle={styles.tableContent}>
                <View style={styles.table} role="table">
                    {rows.map((cells, rowIndex) => (
                        <View
                            key={rowIndex}
                            style={[styles.tableRow, rowIndex === 0 && styles.tableHeaderRow]}
                            role="row"
                        >
                            {cells.map((cell, column) => (
                                <Text
                                    key={column}
                                    role={rowIndex === 0 ? 'columnheader' : 'cell'}
                                    selectable={true}
                                    style={[
                                        styles.tableCell,
                                        rowIndex === 0 && styles.tableHeaderCell,
                                        cellStyle(column),
                                    ]}
                                >
                                    <InlineText parts={cell} styles={styles} />
                                </Text>
                            ))}
                        </View>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

const Blocks = ({ blocks, styles, isNested = false }) => (
    <View style={isNested ? styles.blocksNested : styles.blocks}>
        {blocks.map((block, index) => {
            switch (block.type) {
                case 'heading':
                    return (
                        <Text
                            key={index}
                            role="heading"
                            aria-level={Math.min(block.level + 1, 6)}
                            selectable={true}
                            style={[styles.heading, styles[`heading${Math.min(block.level, 4)}`]]}
                        >
                            <InlineText parts={block.children} styles={styles} />
                        </Text>
                    );
                case 'code':
                    return <CodeBlock key={index} code={block.text} language={block.language} />;
                case 'list':
                    return <ListBlock key={index} block={block} styles={styles} />;
                case 'table':
                    return <TableBlock key={index} block={block} styles={styles} />;
                case 'quote':
                    return (
                        <View key={index} style={styles.quote}>
                            <Blocks blocks={block.blocks} styles={styles} isNested={true} />
                        </View>
                    );
                case 'divider':
                    return <View key={index} style={styles.divider} />;
                default:
                    return (
                        <Text key={index} style={styles.text} selectable={true}>
                            <InlineText parts={block.children} styles={styles} />
                        </Text>
                    );
            }
        })}
    </View>
);

// Shows Markdown text with formatting. The reading is done in utils/markdown.jsx
const Markdown = ({ text }) => {
    const styles = useThemedStyles(createStyles);
    const blocks = useMemo(() => parseMarkdown(text), [text]);

    return <Blocks blocks={blocks} styles={styles} />;
};

export default Markdown;
