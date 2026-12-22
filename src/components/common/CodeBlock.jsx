import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import useCopy from '../../hooks/useCopy';
import createStyles from '../../styles/MarkdownStyles';
import { highlightCode, languageName } from '../../utils/highlightCode';
import Icon from './Icon';

const CodeBlock = ({ code, language }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { isCopied, copy } = useCopy();

    const pieceStyles = {
        keyword: styles.codeKeyword,
        string: styles.codeString,
        number: styles.codeNumber,
        comment: styles.codeComment,
    };

    return (
        <View style={styles.codeBox}>
            <View style={styles.codeHeader}>
                <Text style={styles.codeLanguage}>
                    {languageName(language)}
                </Text>

                <Pressable
                    onPress={() => copy(code)}
                    role="button"
                    aria-label={isCopied ? 'Code copied' : 'Copy code'}
                    style={({ hovered, pressed }) => [
                        styles.codeCopy,
                        (hovered || pressed) && styles.codeCopyHover,
                    ]}
                >
                    <Icon
                        name={isCopied ? 'check' : 'copy'}
                        size={15}
                        color={isCopied ? colors.success : colors.textSecondary}
                    />
                    <Text style={styles.codeCopyText}>
                        {isCopied ? 'Copied' : 'Copy'}
                    </Text>
                </Pressable>
            </View>

            {/* Long lines scroll sideways instead of breaking */}
            <ScrollView horizontal={true} contentContainerStyle={styles.codeContent}>
                <Text style={styles.codeText} selectable={true}>
                    {highlightCode(code, language).map((piece, index) => (
                        <Text key={index} style={pieceStyles[piece.type]}>
                            {piece.text}
                        </Text>
                    ))}
                </Text>
            </ScrollView>
        </View>
    );
};

export default CodeBlock;
