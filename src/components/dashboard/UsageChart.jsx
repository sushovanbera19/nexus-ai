import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/DashboardStyles';
import createPageStyles from '../../styles/WorkspaceStyles';
import { countLabel, formatDate, WEEKDAYS } from '../../utils/format';
import { chartTop } from '../../utils/usage';
import Button from '../common/Button';

const LABEL_WIDTH = 56;
const TOOLTIP_WIDTH = 142;

// Keeps a label inside the chart
const placeLabel = (center, labelWidth, chartWidth) =>
    Math.min(Math.max(center - labelWidth / 2, 0), chartWidth - labelWidth);

// Messages per day. Point at a day, or tap it, to see the exact number.
const UsageChart = ({ days, total }) => {
    const styles = useThemedStyles(createStyles);
    const pageStyles = useThemedStyles(createPageStyles);

    const [width, setWidth] = useState(0);
    const [activeIndex, setActiveIndex] = useState(null);
    const [isTable, setIsTable] = useState(false);

    const top = chartTop(Math.max(...days.map((day) => day.count)));
    const isWeek = days.length <= 7;
    const activeDay = days[activeIndex];

    const centerOf = (index) => (width / days.length) * (index + 0.5);

    return (
        <View style={pageStyles.card}>
            <View style={styles.chartHeader}>
                <View style={pageStyles.cardHeaderText}>
                    <Text style={pageStyles.sectionTitle} role="heading" aria-level={2}>
                        Messages per day
                    </Text>
                    <Text style={pageStyles.cardSubtitle}>
                        {`${countLabel(total, 'message')} sent in the last ${days.length} days`}
                    </Text>
                </View>

                <Button
                    title={isTable ? 'Show chart' : 'Show table'}
                    icon={isTable ? 'chart-column' : 'table'}
                    variant="ghost"
                    isSmall={true}
                    onPress={() => {
                        setIsTable(!isTable);
                        setActiveIndex(null);
                    }}
                />
            </View>

            {isTable ? (
                <ScrollView style={styles.table} nestedScrollEnabled={true}>
                    {[...days].reverse().map((day) => (
                        <View key={day.time} style={styles.tableRow}>
                            <Text style={styles.tableText}>
                                {`${WEEKDAYS[new Date(day.time).getDay()]}, ${formatDate(day.time)}`}
                            </Text>
                            <Text style={styles.tableValue}>
                                {day.count}
                            </Text>
                        </View>
                    ))}
                </ScrollView>
            ) : (
                <View style={styles.chart}>
                    {/* Numbers on the left */}
                    <View style={styles.axis} aria-hidden={true}>
                        {[0, 0.5, 1].map((part) => (
                            <Text key={part} style={[styles.axisText, { bottom: part * 179 - 8 }]}>
                                {top * part}
                            </Text>
                        ))}
                    </View>

                    <View
                        style={styles.plot}
                        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
                    >
                        <View style={styles.columns}>
                            {[0.5, 1].map((part) => (
                                <View
                                    key={part}
                                    style={[styles.gridLine, { bottom: part * 179 }]}
                                />
                            ))}

                            {days.map((day, index) => (
                                <Pressable
                                    key={index}
                                    onHoverIn={() => setActiveIndex(index)}
                                    onHoverOut={() => setActiveIndex(null)}
                                    onFocus={() => setActiveIndex(index)}
                                    onBlur={() => setActiveIndex(null)}
                                    onPress={() => setActiveIndex(index)}
                                    aria-label={`${formatDate(day.time)}: ${countLabel(day.count, 'message')}`}
                                    style={[styles.column, index === activeIndex && styles.columnActive]}
                                >
                                    <View style={[styles.bar, { height: `${(day.count / top) * 100}%` }]} />
                                </Pressable>
                            ))}

                            <View style={[styles.gridLine, styles.baseLine, { bottom: 0 }]} />
                        </View>

                        {/* Days below the chart */}
                        <View style={styles.dayLabels} aria-hidden={true}>
                            {width > 0 && days.map((day, index) => {
                                const isShown = isWeek || (days.length - 1 - index) % 7 === 0;

                                return isShown && (
                                    <Text
                                        key={index}
                                        numberOfLines={1}
                                        style={[
                                            styles.dayLabel,
                                            { left: placeLabel(centerOf(index), LABEL_WIDTH, width) },
                                            !isWeek && index === days.length - 1 && { textAlign: 'right' },
                                        ]}
                                    >
                                        {isWeek
                                            ? WEEKDAYS[new Date(day.time).getDay()]
                                            : formatDate(day.time)}
                                    </Text>
                                );
                            })}
                        </View>

                        {activeDay && (
                            <View
                                pointerEvents="none"
                                style={[
                                    styles.tooltip,
                                    { left: placeLabel(centerOf(activeIndex), TOOLTIP_WIDTH, width) },
                                ]}
                            >
                                <Text style={styles.tooltipText} numberOfLines={1}>
                                    <Text style={styles.tooltipValue}>
                                        {countLabel(activeDay.count, 'message')}
                                    </Text>
                                    {` · ${formatDate(activeDay.time)}`}
                                </Text>
                            </View>
                        )}
                    </View>
                </View>
            )}
        </View>
    );
};

export default UsageChart;
