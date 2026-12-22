import React from 'react';
import { Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import demoAccount from '../../data/demoAccount';
import createStyles from '../../styles/AuthStyles';
import Button from '../common/Button';

// Shows the demo email and password, and fills them in for you
const DemoAccount = ({ onUse }) => {
    const styles = useThemedStyles(createStyles);

    return (
        <View style={styles.demo}>
            <View style={styles.demoText}>
                <Text style={styles.demoTitle}>
                    Demo account
                </Text>
                <Text style={styles.demoLine} selectable={true}>
                    {`Email: ${demoAccount.email}`}
                </Text>
                <Text style={styles.demoLine} selectable={true}>
                    {`Password: ${demoAccount.password}`}
                </Text>
            </View>

            <Button
                title="Fill in"
                variant="secondary"
                isSmall={true}
                accessibilityLabel="Fill in the demo account"
                onPress={() => onUse(demoAccount)}
            />
        </View>
    );
};

export default DemoAccount;
