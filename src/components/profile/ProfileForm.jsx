import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/ProfileStyles';
import { isValidEmail } from '../../utils/format';
import Avatar from '../common/Avatar';
import Button from '../common/Button';
import TextField from '../common/TextField';

// White letters must stay readable on every colour
const photoColors = [
    { name: 'Blue', color: '#4F66F5' },
    { name: 'Purple', color: '#8447D6' },
    { name: 'Pink', color: '#C2317F' },
    { name: 'Orange', color: '#B4530D' },
    { name: 'Green', color: '#1C7D47' },
    { name: 'Teal', color: '#0E7681' },
];

// Changes your name, email and picture colour
const ProfileForm = ({ account, onSave, onCancel }) => {
    const styles = useThemedStyles(createStyles);

    const [values, setValues] = useState({
        name: account.name,
        email: account.email,
        phone: account.phone,
        bio: account.bio,
        photoColor: account.photoColor,
    });
    const [showErrors, setShowErrors] = useState(false);

    const change = (field) => (value) => {
        setValues((previous) => ({ ...previous, [field]: value }));
    };

    const errors = {
        name: values.name.trim() === '' ? 'Enter your name.' : null,
        email: isValidEmail(values.email) ? null : 'Enter a full email address, like name@example.com.',
        phone: /^[+\d\s()-]*$/.test(values.phone) ? null : 'Use only numbers, spaces and +.',
    };

    const hasErrors = Object.values(errors).some(Boolean);
    const hasChanges = Object.keys(values).some((field) => values[field] !== account[field]);

    const save = () => {
        if (hasErrors) {
            setShowErrors(true);
            return;
        }

        onSave({
            ...values,
            name: values.name.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
            bio: values.bio.trim(),
        });
    };

    return (
        <View style={styles.form}>
            <View style={styles.photoRow}>
                <Avatar name={values.name} color={values.photoColor} size={76} />

                <View style={styles.photoText}>
                    <Text style={styles.photoLabel}>
                        Picture colour
                    </Text>

                    <View style={styles.colorChoices} role="radiogroup" aria-label="Picture colour">
                        {photoColors.map(({ name, color }) => {
                            const isSelected = color === values.photoColor;

                            return (
                                <Pressable
                                    key={color}
                                    onPress={() => change('photoColor')(color)}
                                    role="radio"
                                    aria-checked={isSelected}
                                    aria-label={name}
                                    style={[styles.colorChoice, isSelected && styles.colorChoiceSelected]}
                                >
                                    <View style={[styles.colorDot, { backgroundColor: color }]} />
                                </Pressable>
                            );
                        })}
                    </View>
                </View>
            </View>

            <TextField
                label="Name"
                icon="user-round"
                value={values.name}
                onChangeText={change('name')}
                error={showErrors ? errors.name : null}
                autoComplete="name"
                maxLength={60}
            />

            <TextField
                label="Email"
                icon="mail"
                value={values.email}
                onChangeText={change('email')}
                error={showErrors ? errors.email : null}
                autoComplete="email"
                autoCapitalize="none"
                keyboardType="email-address"
            />

            <TextField
                label="Phone (optional)"
                icon="phone"
                value={values.phone}
                onChangeText={change('phone')}
                error={showErrors ? errors.phone : null}
                autoComplete="tel"
                keyboardType="phone-pad"
                maxLength={20}
            />

            <TextField
                label="About you (optional)"
                value={values.bio}
                onChangeText={change('bio')}
                placeholder="A short sentence about you"
                hint={`${values.bio.length} of 160 characters`}
                isMultiline={true}
                minHeight={84}
                maxLength={160}
            />

            <View style={styles.formActions}>
                <Button title="Cancel" variant="secondary" onPress={onCancel} />
                <Button title="Save changes" disabled={!hasChanges} onPress={save} />
            </View>
        </View>
    );
};

export default ProfileForm;
