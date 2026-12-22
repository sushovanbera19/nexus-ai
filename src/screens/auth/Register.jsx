import React from 'react';

import { useRouter } from 'expo-router';

import AuthLayout from '../../components/auth/AuthLayout';
import RegisterForm from '../../components/auth/RegisterForm';
import SocialLogin from '../../components/auth/SocialLogin';
import Notice from '../../components/common/Notice';
import { useToast } from '../../context/ToastContext';
import useAppData from '../../hooks/useAppData';

const Register = () => {
    const router = useRouter();
    const showToast = useToast();
    const { setData: setAccount } = useAppData('account');

    // Frontend demo: only the name and email are kept, on this device
    const handleRegister = ({ name, email }) => {
        setAccount((previous) => ({
            ...previous,
            isSignedIn: true,
            name,
            email,
            phone: '',
            bio: '',
            planId: 'free',
            billing: 'monthly',
        }));
        showToast(`Welcome, ${name}`);
        router.replace('/');
    };

    return (
        <AuthLayout>
            <Notice text="Demo sign-up: your name and email stay on this device. Your password is not saved or sent." />

            <RegisterForm
                onRegister={handleRegister}
                onLogin={() => router.push('/login')}
            />

            <SocialLogin />
        </AuthLayout>
    );
};

export default Register;
