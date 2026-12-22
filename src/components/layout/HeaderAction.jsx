import React from 'react';

import useResponsive from '../../hooks/useResponsive';
import Button from '../common/Button';
import IconButton from '../common/IconButton';

// The main button of a page, in the header. Phones only show the icon.
const HeaderAction = ({ title, icon, onPress, disabled = false }) => {
    const { isMobile } = useResponsive();

    return isMobile ? (
        <IconButton
            icon={icon}
            label={title}
            size={42}
            isFilled={true}
            disabled={disabled}
            onPress={onPress}
        />
    ) : (
        <Button title={title} icon={icon} isSmall={true} disabled={disabled} onPress={onPress} />
    );
};

export default HeaderAction;
