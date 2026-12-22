import React, { useState } from 'react';

import {
    View,
    Text,
} from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/AuthStyles';
import { isValidEmail } from '../../utils/format';
import Button from '../common/Button';
import TextField from '../common/TextField';
import CheckboxRow from './CheckboxRow';
import DemoAccount from './DemoAccount';
import TextLink from './TextLink';

const LoginForm = ({
    rememberedEmail = '',
    onLogin,
    onForgotPassword,
    onRegister,
}) => {
    const styles = useThemedStyles(createStyles);

    // Form input states
    const [email, setEmail] = useState(rememberedEmail);
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(rememberedEmail !== '');

    // Validation errors
    const [errors, setErrors] = useState({});

    // Validate login form
    const validateForm = () => {
        const newErrors = {};

        if (email.trim() === '') {
            newErrors.email = 'Email is required.';
        } else if (!isValidEmail(email)) {
            newErrors.email = 'Please enter a valid email address.';
        }

        if (password.trim() === '') {
            newErrors.password = 'Password is required.';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const fillDemoAccount = (account) => {
        setEmail(account.email);
        setPassword(account.password);
        setErrors({});
    };

    // The password is only checked here. It is not saved or sent.
    const handleLogin = () => {
        if (validateForm()) {
            onLogin?.({ email: email.trim(), rememberMe });
        }
    };

    return (
        <View style={styles.form}>

            {/* Form Heading */}
            <View style={styles.formHeading}>
                <Text style={styles.formTitle} role="heading" aria-level={1}>
                    Welcome back
                </Text>
                <Text style={styles.formDescription}>
                    Sign in to continue to your Nexus AI workspace.
                </Text>
            </View>

            <DemoAccount onUse={fillDemoAccount} />

            <TextField
                label="Email address"
                icon="mail"
                placeholder="Enter your email"
                value={email}
                onChangeText={(value) => {
                    setEmail(value);
                    setErrors((previous) => ({ ...previous, email: null }));
                }}
                error={errors.email}
                keyboardType="email-address"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect={false}
            />

            <TextField
                label="Password"
                icon="lock"
                placeholder="Enter your password"
                value={password}
                onChangeText={(value) => {
                    setPassword(value);
                    setErrors((previous) => ({ ...previous, password: null }));
                }}
                error={errors.password}
                isPassword={true}
                autoComplete="current-password"
                autoCapitalize="none"
                onSubmitEditing={handleLogin}
            />

            {/* Remember Me and Forgot Password */}
            <View style={styles.rememberRow}>
                <CheckboxRow
                    title="Remember my email"
                    value={rememberMe}
                    onChange={setRememberMe}
                />
                <TextLink title="Forgot password?" onPress={onForgotPassword} />
            </View>

            <Button title="Sign In" isFullWidth={true} onPress={handleLogin} />

            {/* Register Link */}
            <View style={styles.footerRow}>
                <Text style={styles.footerText}>
                    {"Don't have an account?"}
                </Text>
                <TextLink title="Create account" onPress={onRegister} />
            </View>
        </View>
    );
};

export default LoginForm;
