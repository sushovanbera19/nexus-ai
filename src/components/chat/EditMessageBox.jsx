import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/ChatHomeStyles';
import AutoGrowInput from '../common/AutoGrowInput';
import Button from '../common/Button';

// Changes a message you already sent
const EditMessageBox = ({ message, onSave, onCancel }) => {
    const styles = useThemedStyles(createStyles);
    const [text, setText] = useState(message.text);

    return (
        <View style={styles.editBox}>
            <AutoGrowInput
                value={text}
                onChangeText={setText}
                style={styles.editInput}
                minHeight={48}
                maxHeight={260}
                autoFocus={true}
                aria-label="Edit your message"
            />

            <View style={styles.editFooter}>
                <Text style={styles.editNote}>
                    You get a new reply. Everything after this message is replaced.
                </Text>

                <Button title="Cancel" variant="secondary" isSmall={true} onPress={onCancel} />
                <Button
                    title="Send"
                    isSmall={true}
                    disabled={text.trim() === ''}
                    onPress={() => onSave(text.trim())}
                />
            </View>
        </View>
    );
};

export default EditMessageBox;
