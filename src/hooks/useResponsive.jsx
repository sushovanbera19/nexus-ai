import { useWindowDimensions } from 'react-native';

import { breakpoints } from '../styles/Layout';

// Tells a component which kind of screen it is on
const useResponsive = () => {
    const { width, height } = useWindowDimensions();

    return {
        width,
        height,
        isMobile: width < breakpoints.tablet,
        isTablet: width >= breakpoints.tablet && width < breakpoints.desktop,
        isDesktop: width >= breakpoints.desktop,
    };
};

export default useResponsive;
