import React from 'react';
import { Image, Platform, Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import useCopy from '../../hooks/useCopy';
import { getArtSource } from '../../data/sampleImages';
import createStyles from '../../styles/ImageStyles';
import { imageShapes } from '../../data/imageOptions';
import { formatWhen } from '../../utils/format';
import Badge from '../common/Badge';
import Button from '../common/Button';
import ModalCard from '../common/ModalCard';
import SampleBadge from '../common/SampleBadge';

// Saves the picture as a file. Only browsers can do this without extra packages.
const downloadImage = (image) => {
    const source = Image.resolveAssetSource
        ? Image.resolveAssetSource(getArtSource(image.artId))
        : getArtSource(image.artId);
    const link = document.createElement('a');

    link.href = source.uri;
    link.download = `nexus-ai-${image.artId}.jpg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
};

// Shows one picture big, with its prompt and buttons
const ImageViewer = ({ image, onReuse, onDelete, onClose }) => {
    const styles = useThemedStyles(createStyles);
    const { isCopied, copy } = useCopy();

    const shape = imageShapes.find((item) => item.id === image.shape) || imageShapes[0];

    return (
        <ModalCard
            isOpen={true}
            title="Picture"
            width={600}
            onClose={onClose}
            footer={(
                <>
                    <Button
                        title="Delete"
                        icon="trash-2"
                        variant="dangerOutline"
                        isSmall={true}
                        onPress={onDelete}
                    />
                    <Button
                        title={isCopied ? 'Copied' : 'Copy prompt'}
                        icon={isCopied ? 'check' : 'copy'}
                        variant="secondary"
                        isSmall={true}
                        onPress={() => copy(image.prompt)}
                    />
                    <Button
                        title="Use prompt again"
                        icon="refresh-cw"
                        variant={Platform.OS === 'web' ? 'secondary' : 'primary'}
                        isSmall={true}
                        onPress={onReuse}
                    />
                    {Platform.OS === 'web' && (
                        <Button
                            title="Download"
                            icon="download"
                            isSmall={true}
                            onPress={() => downloadImage(image)}
                        />
                    )}
                </>
            )}
        >
            <View
                style={[
                    styles.viewerImageBox,
                    { aspectRatio: shape.ratio },
                    shape.ratio < 1 && { width: '72%' },
                ]}
            >
                <Image
                    source={getArtSource(image.artId)}
                    style={styles.tileImage}
                    resizeMode="cover"
                    alt={image.prompt}
                />
            </View>

            <Text style={styles.viewerPrompt} selectable={true}>
                {image.prompt}
            </Text>

            <View style={styles.viewerBadges}>
                <Badge title={image.style} />
                <Badge title={shape.title} />
                <Badge title={formatWhen(image.createdAt)} />
                <SampleBadge title="Sample picture" />
            </View>
        </ModalCard>
    );
};

export default ImageViewer;
