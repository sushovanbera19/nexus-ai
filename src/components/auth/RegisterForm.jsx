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
import TextLink from './TextLink';

const RegisterForm = ({ onRegister, onLogin }) => {
    const styles = useThemedStyles(createStyles);

    // Form states
    const [values, setValues] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        terms: false,
    });

    // Validation errors
    const [errors, setErrors] = useState({});

    // Saves the typed value and removes the error of that field
    const change = (field) => (value) => {
        setValues((previous) => ({ ...previous, [field]: value }));
        setErrors((previous) => ({ ...previous, [field]: null }));
    };

    // Validate form
    const validateForm = () => {
        const newErrors = {};

        if (values.name.trim().length < 2) {
            newErrors.name = 'Please enter your full name.';
        }

        if (values.email.trim() === '') {
            newErrors.email = 'Email is required.';
        } else if (!isValidEmail(values.email)) {
            newErrors.email = 'Enter a valid email address.';
        }

        if (values.password.length < 8) {
            newErrors.password = 'Password must contain at least 8 characters.';
        }

        if (values.confirmPassword !== values.password) {
            newErrors.confirmPassword = 'Passwords do not match.';
        }

        if (!values.terms) {
            newErrors.terms = 'Please accept the terms and conditions.';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // The password is only checked here. It is not saved or sent.
    const handleRegister = () => {
        if (validateForm()) {
            onRegister?.({
                name: values.name.trim(),
                email: values.email.trim(),
            });
        }
    };

    return (
        <View style={styles.form}>

            {/* Heading */}
            <View style={styles.formHeading}>
                <Text style={styles.formTitle} role="heading" aria-level={1}>
                    Create your account
                </Text>
                <Text style={styles.formDescription}>
                    Join Nexus AI and explore your intelligent workspace.
                </Text>
            </View>

            <TextField
                label="Full name"
                icon="user-round"
                placeholder="Enter your full name"
                value={values.name}
                onChangeText={change('name')}
                error={errors.name}
                autoComplete="name"
                autoCapitalize="words"
                autoCorrect={false}
                maxLength={60}
            />

            <TextField
                label="Email address"
                icon="mail"
                placeholder="Enter your email"
                value={values.email}
                onChangeText={change('email')}
                error={errors.email}
                keyboardType="email-address"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect={false}
            />

            <TextField
                label="Password"
                icon="lock"
                placeholder="Create a password"
                hint="At least 8 characters"
                value={values.password}
                onChangeText={change('password')}
                error={errors.password}
                isPassword={true}
                autoComplete="new-password"
                autoCapitalize="none"
            />

            <TextField
                label="Confirm password"
                icon="lock"
                placeholder="Confirm your password"
                value={values.confirmPassword}
                onChangeText={change('confirmPassword')}
                error={errors.confirmPassword}
                isPassword={true}
                autoComplete="new-password"
                autoCapitalize="none"
                onSubmitEditing={handleRegister}
            />

            {/* Terms and Conditions */}
            <View>
                <CheckboxRow
                    title="I agree to the Terms and Conditions"
                    value={values.terms}
                    onChange={change('terms')}
                />

                {errors.terms && (
                    <Text style={styles.errorText} role="alert">
                        {errors.terms}
                    </Text>
                )}
            </View>

            <Button title="Create Account" isFullWidth={true} onPress={handleRegister} />

            {/* Login Navigation */}
            <View style={styles.footerRow}>
                <Text style={styles.footerText}>
                    Already have an account?
                </Text>
                <TextLink title="Sign in" onPress={onLogin} />
            </View>
        </View>
    );
};

export default RegisterForm;
