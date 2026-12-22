import React, { useRef, useState } from 'react';
import { Platform, Pressable, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/SketchStyles';
import { sketchToFile } from '../../utils/files';
import Button from '../common/Button';
import IconButton from '../common/IconButton';
import ModalCard from '../common/ModalCard';

// Colours of the drawing itself, so they are the same in both themes
const pens = [
    { name: 'Black', color: '#1B1D24' },
    { name: 'Blue', color: '#2F5BEA' },
    { name: 'Red', color: '#D93040' },
    { name: 'Green', color: '#16864A' },
];

const PEN_WIDTH = 3;

const toPath = (points) =>
    `M ${points.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')}`;

// Draws the lines again on a canvas, because the browser can save that as a file
const drawOnCanvas = (lines, { width, height }) => {
    const canvas = document.createElement('canvas');

    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext('2d');

    context.fillStyle = '#FFFFFF';
    context.fillRect(0, 0, width, height);
    context.lineWidth = PEN_WIDTH;
    context.lineCap = 'round';
    context.lineJoin = 'round';

    lines.forEach((line) => {
        context.strokeStyle = line.color;
        context.stroke(new window.Path2D(toPath(line.points)));
    });

    return canvas.toDataURL('image/png');
};

// A white paper to draw on with a finger or the mouse
const SketchModal = ({ onAdd, onClose }) => {
    const styles = useThemedStyles(createStyles);
    const svgRef = useRef(null);

    const [lines, setLines] = useState([]);
    const [pen, setPen] = useState(pens[0]);
    const [paper, setPaper] = useState({ width: 0, height: 0 });

    const pointOf = ({ nativeEvent }) => ({
        x: Math.min(Math.max(nativeEvent.locationX, 0), paper.width),
        y: Math.min(Math.max(nativeEvent.locationY, 0), paper.height),
    });

    const startLine = (event) => {
        const point = pointOf(event);

        // The second point is almost the same, so a single tap makes a dot
        setLines((previous) => [
            ...previous,
            { color: pen.color, points: [point, { x: point.x + 0.1, y: point.y }] },
        ]);
    };

    const growLine = (event) => {
        const point = pointOf(event);

        setLines((previous) => previous.map((line, index) => (
            index === previous.length - 1
                ? { ...line, points: [...line.points, point] }
                : line
        )));
    };

    const finish = (picture) => {
        onClose();
        onAdd([sketchToFile(picture)]);
    };

    const addSketch = () => {
        if (Platform.OS === 'web') {
            finish(drawOnCanvas(lines, paper));
        } else {
            svgRef.current?.toDataURL((data) => finish(`data:image/png;base64,${data}`));
        }
    };

    return (
        <ModalCard
            isOpen={true}
            title="Sketch"
            subtitle="Draw something and add it to your message."
            width={640}
            onClose={onClose}
            topContent={(
                <>
                    <View
                        style={styles.paper}
                        aria-label="Drawing paper"
                        onLayout={({ nativeEvent: { layout } }) => setPaper({
                            width: Math.round(layout.width),
                            height: Math.round(layout.height),
                        })}
                        onStartShouldSetResponder={() => true}
                        onResponderTerminationRequest={() => false}
                        onResponderGrant={startLine}
                        onResponderMove={growLine}
                    >
                        <Svg
                            ref={svgRef}
                            width={paper.width}
                            height={paper.height}
                            pointerEvents="none"
                        >
                            <Rect width="100%" height="100%" fill="#FFFFFF" />
                            {lines.map((line, index) => (
                                <Path
                                    key={index}
                                    d={toPath(line.points)}
                                    stroke={line.color}
                                    strokeWidth={PEN_WIDTH}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    fill="none"
                                />
                            ))}
                        </Svg>
                    </View>

                    <View style={styles.tools}>
                        {pens.map((item) => (
                            <Pressable
                                key={item.name}
                                onPress={() => setPen(item)}
                                role="radio"
                                aria-checked={item === pen}
                                aria-label={`${item.name} pen`}
                                style={[styles.pen, item === pen && styles.penSelected]}
                            >
                                <View style={[styles.penColor, { backgroundColor: item.color }]} />
                            </Pressable>
                        ))}

                        <View style={styles.space} />

                        <IconButton
                            icon="undo-2"
                            label="Undo"
                            disabled={lines.length === 0}
                            onPress={() => setLines(lines.slice(0, -1))}
                        />
                        <IconButton
                            icon="eraser"
                            label="Clear all"
                            disabled={lines.length === 0}
                            onPress={() => setLines([])}
                        />
                    </View>
                </>
            )}
            footer={(
                <>
                    <Button title="Cancel" variant="secondary" onPress={onClose} />
                    <Button title="Add sketch" disabled={lines.length === 0} onPress={addSketch} />
                </>
            )}
        />
    );
};

export default SketchModal;
