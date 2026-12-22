import React from 'react';

import EmptyState from '../components/common/EmptyState';
import PageLayout from '../components/layout/PageLayout';
import { useLayout } from '../context/LayoutContext';

// Shown when an address does not exist
const NotFound = () => {
    const { openPage } = useLayout();

    return (
        <PageLayout title="Page not found">
            <EmptyState
                icon="map-pin-off"
                title="This page does not exist"
                message="The address may be wrong, or the page was moved."
                actionLabel="Go to chat"
                actionIcon="message-circle"
                onAction={() => openPage('/')}
            />
        </PageLayout>
    );
};

export default NotFound;
