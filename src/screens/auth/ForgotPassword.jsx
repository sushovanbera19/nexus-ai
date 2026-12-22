import React from 'react';

import { useRouter } from 'expo-router';

import AuthLayout from '../../components/auth/AuthLayout';
import ForgotPasswordForm from '../../components/auth/ForgotPasswordForm';

const ForgotPassword = () => {
    const router = useRouter();

    return (
        <AuthLayout>
            <ForgotPasswordForm onBackToLogin={() => router.replace('/login')} />
        </AuthLayout>
    );
};

export default ForgotPassword;
