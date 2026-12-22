import React, { Children } from 'react';
import { View } from 'react-native';

import useResponsive from '../../hooks/useResponsive';
import { spacing } from '../../styles/Layout';

// Puts cards next to each other: one on phones, two on tablets, three on laptops
const CardGrid = ({ mobile = 1, tablet = 2, desktop = 3, gap = spacing.lg, children }) => {
    const { isMobile, isTablet } = useResponsive();

    const columns = isMobile ? mobile : isTablet ? tablet : desktop;

    return (
        <View
            style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                margin: -gap / 2,
            }}
        >
            {Children.toArray(children).map((child) => (
                <View
                    key={child.key}
                    style={{ width: `${100 / columns}%`, padding: gap / 2 }}
                >
                    {child}
                </View>
            ))}
        </View>
    );
};

export default CardGrid;
