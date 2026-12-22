import React, { useState } from 'react';
import { TextInput, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/CommonStyles';
import Icon from './Icon';
import IconButton from './IconButton';

const SearchBar = ({
    value,
    onChangeText,
    placeholder = 'Search...',
    isSmall = false,
    autoFocus = false,
}) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    const [isFocused, setIsFocused] = useState(false);

    return (
        <View
            style={[
                styles.searchBar,
                isSmall && styles.searchBarSmall,
                isFocused && styles.fieldBoxFocused,
            ]}
        >
            <Icon name="search" size={isSmall ? 16 : 18} color={colors.textMuted} />

            <TextInput
                value={value}
                onChangeText={onChangeText}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder={placeholder}
                placeholderTextColor={colors.textMuted}
                autoFocus={autoFocus}
                autoCorrect={false}
                autoCapitalize="none"
                returnKeyType="search"
                aria-label={placeholder}
                style={[styles.searchInput, isSmall && styles.searchInputSmall]}
            />

            {value !== '' && (
                <IconButton
                    icon="x"
                    label="Clear search"
                    size={30}
                    iconSize={16}
                    onPress={() => onChangeText('')}
                />
            )}
        </View>
    );
};

export default SearchBar;
