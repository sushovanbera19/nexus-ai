import React from 'react';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';

import { fill } from '../../styles/Layout';

const styles = StyleSheet.create({
    box: {
        width: '100%',
        overflow: 'hidden',
    },

    mirror: {
        opacity: 0,
        pointerEvents: 'none',
        userSelect: 'none',
    },

    inputOnTop: {
        ...fill,
        height: '100%',
    },
});

// A text box that gets taller while you type, up to maxHeight
const AutoGrowInput = ({ ref, value, style, minHeight = 26, maxHeight = 180, ...inputProps }) => {
    if (Platform.OS !== 'web') {
        return (
            <TextInput
                ref={ref}
                value={value}
                multiline={true}
                style={[style, { minHeight, maxHeight }]}
                {...inputProps}
            />
        );
    }

    // Browsers do not make a text box taller by themselves. The invisible text
    // has the same words and size, so it pushes the box to the right height.
    return (
        <View style={[styles.box, { minHeight, maxHeight }]}>
            <Text style={[style, styles.mirror]} aria-hidden={true}>
                {`${value} `}
            </Text>

            <TextInput
                ref={ref}
                value={value}
                multiline={true}
                style={[style, styles.inputOnTop]}
                {...inputProps}
            />
        </View>
    );
};

export default AutoGrowInput;
