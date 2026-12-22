import React, { useEffect, useRef, useState } from 'react';
import { Text, View } from 'react-native';

import Button from '../../components/common/Button';
import CardGrid from '../../components/common/CardGrid';
import ConfirmModal from '../../components/common/ConfirmModal';
import EmptyState from '../../components/common/EmptyState';
import FilterChips from '../../components/common/FilterChips';
import LoadingState from '../../components/common/LoadingState';
import Notice from '../../components/common/Notice';
import SegmentedControl from '../../components/common/SegmentedControl';
import TextField from '../../components/common/TextField';
import ImageCard, { WaitingCard } from '../../components/images/ImageCard';
import ImageViewer from '../../components/images/ImageViewer';
import PageLayout from '../../components/layout/PageLayout';
import { useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { imageCounts, imageIdeas, imageShapes, imageStyles } from '../../data/imageOptions';
import useAppData from '../../hooks/useAppData';
import useResponsive from '../../hooks/useResponsive';
import { generateImages } from '../../services/nexusApi';
import createStyles from '../../styles/ImageStyles';
import { countLabel } from '../../utils/format';

const Images = () => {
    const styles = useThemedStyles(createStyles);
    const showToast = useToast();
    const { isDesktop } = useResponsive();
    const { data: images, setData: setImages, isLoading } = useAppData('images');

    // What you ask for
    const [prompt, setPrompt] = useState('');
    const [style, setStyle] = useState(imageStyles[0]);
    const [shape, setShape] = useState('square');
    const [count, setCount] = useState(2);
    const [error, setError] = useState(null);

    // How many pictures are being made right now
    const [waitingCount, setWaitingCount] = useState(0);
    const cancelRef = useRef(null);

    const [openImage, setOpenImage] = useState(null);
    const [deleting, setDeleting] = useState(null);

    const isGenerating = waitingCount > 0;

    useEffect(() => () => cancelRef.current?.(), []);

    const changePrompt = (text) => {
        setPrompt(text);
        setError(null);
    };

    const surprise = () => {
        const otherIdeas = imageIdeas.filter((idea) => idea !== prompt);

        changePrompt(otherIdeas[Math.floor(Math.random() * otherIdeas.length)]);
    };

    const generate = () => {
        if (prompt.trim() === '') {
            setError('Describe the picture first, or press Surprise me.');
            return;
        }

        setWaitingCount(count);
        cancelRef.current = generateImages({
            prompt: prompt.trim(),
            style,
            shape,
            count,
            onFinish: (newImages) => {
                cancelRef.current = null;
                setWaitingCount(0);
                setImages((previous) => [...newImages, ...previous]);
                showToast(`${countLabel(newImages.length, 'sample picture')} ready`);
            },
        });
    };

    const cancel = () => {
        cancelRef.current?.();
        cancelRef.current = null;
        setWaitingCount(0);
        showToast('Cancelled', 'info');
    };

    const reuse = (image) => {
        changePrompt(image.prompt);
        setStyle(image.style);
        setShape(image.shape);
        setOpenImage(null);
        showToast('Prompt is back in the form');
    };

    const deleteImage = () => {
        setImages((previous) => previous.filter((image) => image.id !== deleting.id));
        setDeleting(null);
        showToast('Picture deleted');
    };

    const hasPictures = isGenerating || (images || []).length > 0;

    return (
        <PageLayout
            title="Image Generation"
            subtitle="Describe a picture and choose how it should look."
            isSample={true}
        >
            <View style={[styles.layout, !isDesktop && styles.layoutStacked]}>

                {/* What the picture should look like */}
                <View style={[styles.form, !isDesktop && styles.formStacked]}>
                    <View style={styles.promptHeader}>
                        <Text style={styles.label}>
                            Describe your picture
                        </Text>
                        <Button
                            title="Surprise me"
                            icon="sparkles"
                            variant="ghost"
                            isSmall={true}
                            onPress={surprise}
                        />
                    </View>

                    <TextField
                        value={prompt}
                        onChangeText={changePrompt}
                        placeholder="For example: a small sailing boat at sunset"
                        aria-label="Describe your picture"
                        error={error}
                        isMultiline={true}
                        minHeight={96}
                        maxLength={300}
                    />

                    <View style={styles.group}>
                        <Text style={styles.label}>
                            Style
                        </Text>
                        <FilterChips
                            label="Style"
                            options={imageStyles}
                            value={style}
                            onChange={setStyle}
                        />
                    </View>

                    <View style={styles.group}>
                        <Text style={styles.label}>
                            Shape
                        </Text>
                        <FilterChips
                            label="Shape"
                            options={imageShapes}
                            value={shape}
                            onChange={setShape}
                        />
                    </View>

                    <View style={styles.group}>
                        <Text style={styles.label}>
                            How many
                        </Text>
                        <SegmentedControl
                            label="How many pictures"
                            options={imageCounts}
                            value={count}
                            onChange={setCount}
                        />
                    </View>

                    {isGenerating ? (
                        <Button title="Cancel" icon="x" variant="secondary" onPress={cancel} />
                    ) : (
                        <Button title="Generate" icon="wand-sparkles" onPress={generate} />
                    )}

                    <Notice text="No image AI is connected yet. You get pictures from a small sample set that fit your words." />
                </View>

                {/* Your pictures */}
                <View style={isDesktop ? styles.gallery : styles.galleryStacked}>
                    {isLoading && <LoadingState type="cards" count={3} />}

                    {!isLoading && hasPictures && (
                        <CardGrid mobile={2} tablet={3} desktop={3} gap={12}>
                            {Array.from({ length: waitingCount }, (_, index) => (
                                <WaitingCard key={`waiting-${index}`} />
                            ))}

                            {images.map((image) => (
                                <ImageCard
                                    key={image.id}
                                    image={image}
                                    onOpen={() => setOpenImage(image)}
                                />
                            ))}
                        </CardGrid>
                    )}

                    {!isLoading && !hasPictures && (
                        <EmptyState
                            icon="image"
                            title="No pictures yet"
                            message="Describe something and press Generate. Your pictures appear here."
                        />
                    )}
                </View>
            </View>

            {openImage && (
                <ImageViewer
                    image={openImage}
                    onReuse={() => reuse(openImage)}
                    onDelete={() => {
                        setOpenImage(null);
                        setDeleting(openImage);
                    }}
                    onClose={() => setOpenImage(null)}
                />
            )}

            <ConfirmModal
                isOpen={deleting !== null}
                title="Delete picture?"
                message={`"${deleting?.prompt}" will be removed from your gallery.`}
                confirmLabel="Delete"
                isDanger={true}
                onConfirm={deleteImage}
                onClose={() => setDeleting(null)}
            />
        </PageLayout>
    );
};

export default Images;
