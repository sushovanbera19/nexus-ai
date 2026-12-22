import React, { useState } from 'react';

import {
    View,
    Text,
} from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/AuthStyles';
import Button from '../common/Button';
import Notice from '../common/Notice';

// Google sign-in needs a backend, so the button explains that for now
const SocialLogin = () => {
    const styles = useThemedStyles(createStyles);
    const [showsNote, setShowsNote] = useState(false);

    return (
        <View style={styles.social}>

            {/* Divider */}
            <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>
                    or
                </Text>
                <View style={styles.dividerLine} />
            </View>

            <Button
                title="Continue with Google"
                variant="secondary"
                isFullWidth={true}
                onPress={() => setShowsNote(true)}
            />

            {showsNote && (
                <Notice text="Google sign-in will work once a backend is connected. Use the form above for now." />
            )}
        </View>
    );
};

export default SocialLogin;
