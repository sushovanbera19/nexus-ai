import React from 'react';

import SearchBar from '../common/SearchBar';

const SearchChatBar = ({
    value,
    onChangeText,
    placeholder = 'Search your conversations...',
    autoFocus = false,
}) => {

    return (
        <SearchBar
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            autoFocus={autoFocus}
        />
    );
};

export default SearchChatBar;
