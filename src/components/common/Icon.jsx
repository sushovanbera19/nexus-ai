import React from 'react';

import Lucide from '@react-native-vector-icons/lucide';

import { useTheme } from '../../context/ThemeContext';

// All icons in the app. Names are listed on https://lucide.dev/icons
const Icon = ({ name, size = 20, color }) => {
    const { colors } = useTheme();

    return (
        <Lucide
            name={name}
            size={size}
            color={color || colors.textSecondary}
            aria-hidden={true}
        />
    );
};

export default Icon;
