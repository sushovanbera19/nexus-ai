import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/ProfileStyles';
import Button from '../common/Button';
import Icon from '../common/Icon';
import TextField from '../common/TextField';

const passwordRules = [
    { text: 'At least 8 characters', test: (password) => password.length >= 8 },
    { text: 'A letter', test: (password) => /[A-Za-z]/.test(password) },
    { text: 'A number', test: (password) => /\d/.test(password) },
];

// The passwords stay in this form. They are never saved or sent.
const PasswordForm = ({ onDone }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    const [current, setCurrent] = useState('');
    const [password, setPassword] = useState('');
    const [repeated, setRepeated] = useState('');
    const [showErrors, setShowErrors] = useState(false);

    const errors = {
        current: current === '' ? 'Enter your current password.' : null,
        password: passwordRules.every((rule) => rule.test(password))
            ? null
            : 'Your new password does not follow the rules below yet.',
        repeated: repeated === password && repeated !== ''
            ? null
            : 'Type the same new password again.',
    };

    const save = () => {
        if (Object.values(errors).some(Boolean)) {
            setShowErrors(true);
            return;
        }

        setCurrent('');
        setPassword('');
        setRepeated('');
        setShowErrors(false);
        onDone();
    };

    return (
        <View style={styles.form}>
            <TextField
                label="Current password"
                icon="lock"
                value={current}
                onChangeText={setCurrent}
                error={showErrors ? errors.current : null}
                isPassword={true}
                autoComplete="current-password"
                autoCapitalize="none"
            />

            <TextField
                label="New password"
                icon="key-round"
                value={password}
                onChangeText={setPassword}
                error={showErrors ? errors.password : null}
                isPassword={true}
                autoComplete="new-password"
                autoCapitalize="none"
            />

            <View style={styles.rules}>
                {passwordRules.map((rule) => {
                    const isDone = rule.test(password);

                    return (
                        <View key={rule.text} style={styles.rule}>
                            <Icon
                                name={isDone ? 'circle-check-big' : 'circle'}
                                size={16}
                                color={isDone ? colors.success : colors.textMuted}
                            />
                            <Text style={[styles.ruleText, isDone && styles.ruleTextDone]}>
                                {rule.text}
                            </Text>
                        </View>
                    );
                })}
            </View>

            <TextField
                label="New password again"
                icon="key-round"
                value={repeated}
                onChangeText={setRepeated}
                error={showErrors ? errors.repeated : null}
                isPassword={true}
                autoComplete="new-password"
                autoCapitalize="none"
            />

            <View style={styles.formActions}>
                <Button title="Change password" onPress={save} />
            </View>
        </View>
    );
};

export default PasswordForm;
