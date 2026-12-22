import React from 'react';
import { ActivityIndicator, Image, Pressable, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { getArtSource } from '../../data/sampleImages';
import createStyles from '../../styles/ImageStyles';

// One picture in the gallery. Click it to see it big.
const ImageCard = ({ image, onOpen }) => {
    const styles = useThemedStyles(createStyles);

    return (
        <Pressable
            onPress={onOpen}
            role="button"
            aria-label={`Open picture: ${image.prompt}`}
            style={({ pressed }) => [styles.tile, pressed && { opacity: 0.85 }]}
        >
            <Image
                source={getArtSource(image.artId)}
                style={styles.tileImage}
                resizeMode="cover"
                alt=""
            />

            <View style={styles.tileCaption}>
                <Text style={styles.tileText} numberOfLines={1}>
                    {image.prompt}
                </Text>
            </View>
        </Pressable>
    );
};

// Takes the place of a picture that is still being made
export const WaitingCard = () => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <View style={[styles.tile, styles.tileWaiting]}>
            <ActivityIndicator color={colors.accent} />
            <Text style={styles.tileWaitingText}>
                Making your picture...
            </Text>
        </View>
    );
};

export default ImageCard;
