import React from 'react';

import Badge from './Badge';

// Shows that a page uses made-up data, because there is no backend yet
const SampleBadge = ({ title = 'Sample data', isCentered = false }) => (
    <Badge
        title={title}
        icon="flask-conical"
        tone="warning"
        isCentered={isCentered}
    />
);

export default SampleBadge;
