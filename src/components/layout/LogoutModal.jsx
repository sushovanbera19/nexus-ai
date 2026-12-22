import React from 'react';
import { router } from 'expo-router';

import { useToast } from '../../context/ToastContext';
import useAppData from '../../hooks/useAppData';
import ConfirmModal from '../common/ConfirmModal';

// Asks before logging out. Used by the sidebar, Settings and Profile.
const LogoutModal = ({ isOpen, onClose }) => {
    const { setData: setAccount } = useAppData('account');
    const showToast = useToast();

    const logout = () => {
        onClose();
        setAccount((previous) => ({ ...previous, isSignedIn: false }));
        showToast('You are logged out');
        router.replace('/login');
    };

    return (
        <ConfirmModal
            isOpen={isOpen}
            title="Log out?"
            message="You will go to the login page. Your chats, notes and settings stay on this device."
            confirmLabel="Log out"
            isDanger={true}
            onConfirm={logout}
            onClose={onClose}
        />
    );
};

export default LogoutModal;
