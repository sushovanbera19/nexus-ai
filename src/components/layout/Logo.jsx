import React from 'react';
import Svg, { Path } from 'react-native-svg';

import { useTheme } from '../../context/ThemeContext';

// The Nexus logo: the letter N, with the middle line in the accent colour
const Logo = ({ size = 28 }) => {
    const { colors } = useTheme();

    return (
        <Svg width={size} height={size} viewBox="0 0 32 32" aria-hidden={true}>
            <Path d="M11 5l16 22h-6L5 5z" fill={colors.logoAccent} />
            <Path d="M5 9.5V27h5V16.4zM22 5v10.6l5 6.9V5z" fill={colors.logoLine} />
        </Svg>
    );
};

export default Logo;
