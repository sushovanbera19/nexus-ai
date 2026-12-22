import React from 'react';
import { Text } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/HistoryStyles';

// Marks the searched words inside a text
const HighlightedText = ({ text, search, style, numberOfLines }) => {
    const styles = useThemedStyles(createStyles);

    const pieces = [];
    const lowerText = text.toLowerCase();
    const lowerSearch = search.trim().toLowerCase();
    let position = 0;

    while (lowerSearch !== '') {
        const found = lowerText.indexOf(lowerSearch, position);

        if (found === -1) {
            break;
        }

        pieces.push({ text: text.slice(position, found), isMatch: false });
        pieces.push({ text: text.slice(found, found + lowerSearch.length), isMatch: true });
        position = found + lowerSearch.length;
    }

    pieces.push({ text: text.slice(position), isMatch: false });

    return (
        <Text style={style} numberOfLines={numberOfLines}>
            {pieces.map((piece, index) => (
                <Text key={index} style={piece.isMatch ? styles.match : null}>
                    {piece.text}
                </Text>
            ))}
        </Text>
    );
};

export default HighlightedText;
