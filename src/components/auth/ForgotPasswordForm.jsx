import React, { useState } from 'react';

import {
    View,
    Text,
} from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/AuthStyles';
import { isValidEmail } from '../../utils/format';
import Button from '../common/Button';
import Icon from '../common/Icon';
import Notice from '../common/Notice';
import TextField from '../common/TextField';
import TextLink from './TextLink';

const ForgotPasswordForm = ({ onBackToLogin }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    const [email, setEmail] = useState('');
    const [error, setError] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Check the email, then show the next step
    const handleSubmit = () => {
        if (email.trim() === '') {
            setError('Email address is required.');
        } else if (!isValidEmail(email)) {
            setError('Please enter a valid email address.');
        } else {
            setError(null);
            setIsSubmitted(true);
        }
    };

    // Success screen
    if (isSubmitted) {
        return (
            <View style={styles.sent}>
                <View style={styles.sentIcon}>
                    <Icon name="mail-check" size={30} color={colors.success} />
                </View>

                <Text style={[styles.formTitle, styles.centerText]} role="heading" aria-level={1}>
                    Check your email
                </Text>

                <Text style={[styles.formDescription, styles.centerText]}>
                    The link to choose a new password would go to:
                </Text>

                <Text style={styles.sentEmail}>
                    {email.trim()}
                </Text>

                <Notice text="This is a demo, so no email was sent. Sending emails needs a backend." />

                <Button title="Back to Login" isFullWidth={true} onPress={onBackToLogin} />
                <TextLink title="Use another email" onPress={() => setIsSubmitted(false)} />
            </View>
        );
    }

    return (
        <View style={styles.form}>

            {/* Heading */}
            <View style={styles.formHeading}>
                <Text style={styles.formTitle} role="heading" aria-level={1}>
                    Forgot Password?
                </Text>
                <Text style={styles.formDescription}>
                    {"Don't worry! Enter your registered email address and we'll help you reset your password."}
                </Text>
            </View>

            <TextField
                label="Email address"
                icon="mail"
                placeholder="Enter your registered email"
                value={email}
                onChangeText={(value) => {
                    setEmail(value);
                    setError(null);
                }}
                error={error}
                keyboardType="email-address"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect={false}
                onSubmitEditing={handleSubmit}
            />

            <Button title="Send Reset Link" isFullWidth={true} onPress={handleSubmit} />

            {/* Back to Login */}
            <View style={styles.footerRow}>
                <Text style={styles.footerText}>
                    Remember your password?
                </Text>
                <TextLink title="Back to Login" onPress={onBackToLogin} />
            </View>
        </View>
    );
};

export default ForgotPasswordForm;
