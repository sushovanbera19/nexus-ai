import React from 'react';

import { useRouter } from 'expo-router';

import AuthLayout from '../../components/auth/AuthLayout';
import LoginForm from '../../components/auth/LoginForm';
import SocialLogin from '../../components/auth/SocialLogin';
import Notice from '../../components/common/Notice';
import { useToast } from '../../context/ToastContext';
import useAppData from '../../hooks/useAppData';
import useStoredState from '../../hooks/useStoredState';

const Login = () => {
    const router = useRouter();
    const showToast = useToast();
    const { setData: setAccount } = useAppData('account');
    const [rememberedEmail, setRememberedEmail, isLoaded] = useStoredState('remembered-email', '');

    // Frontend demo: every valid form opens the account saved on this device
    const handleLogin = ({ email, rememberMe }) => {
        setRememberedEmail(rememberMe ? email : '');
        setAccount((previous) => ({ ...previous, isSignedIn: true }));
        showToast('You are logged in');
        router.replace('/');
    };

    return (
        <AuthLayout>
            <Notice text="There is no real login yet. The demo account, or any other email and password, opens the sample account. Nothing is sent." />

            {/* A new key fills in the email once it has been read */}
            <LoginForm
                key={isLoaded ? 'ready' : 'loading'}
                rememberedEmail={rememberedEmail}
                onLogin={handleLogin}
                onForgotPassword={() => router.push('/forgot-password')}
                onRegister={() => router.push('/register')}
            />

            <SocialLogin />
        </AuthLayout>
    );
};

export default Login;
