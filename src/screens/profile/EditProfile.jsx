import React from 'react';

import LoadingState from '../../components/common/LoadingState';
import PageLayout from '../../components/layout/PageLayout';
import ProfileForm from '../../components/profile/ProfileForm';
import { useLayout } from '../../context/LayoutContext';
import { useToast } from '../../context/ToastContext';
import useAppData from '../../hooks/useAppData';

const EditProfile = () => {
    const showToast = useToast();
    const { openPage } = useLayout();
    const { data: account, setData: setAccount } = useAppData('account');

    const save = (values) => {
        setAccount((previous) => ({ ...previous, ...values }));
        showToast('Profile saved');
        openPage('/profile');
    };

    return (
        <PageLayout
            title="Edit Profile"
            subtitle="Your changes are saved on this device only."
            backTo="/profile"
            isSample={true}
            width={680}
        >
            {account ? (
                // The key gives a fresh form after the profile was saved
                <ProfileForm
                    key={JSON.stringify(account)}
                    account={account}
                    onSave={save}
                    onCancel={() => openPage('/profile')}
                />
            ) : (
                <LoadingState count={4} />
            )}
        </PageLayout>
    );
};

export default EditProfile;
