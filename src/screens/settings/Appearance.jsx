import React from 'react';
import { Pressable, Text, View } from 'react-native';

import CardGrid from '../../components/common/CardGrid';
import Icon from '../../components/common/Icon';
import PageLayout from '../../components/layout/PageLayout';
import ThemePreview from '../../components/settings/ThemePreview';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/WorkspaceStyles';

const themes = [
    {
        id: 'light',
        title: 'Light',
        description: 'A bright and clean appearance.',
        icon: 'sun',
    },
    {
        id: 'dark',
        title: 'Dark',
        description: 'A comfortable dark interface.',
        icon: 'moon',
    },
    {
        id: 'system',
        title: 'System',
        description: 'Follow your device appearance.',
        icon: 'sun-moon',
    },
];

const Appearance = () => {
    const styles = useThemedStyles(createStyles);
    const { colors, isDark, themeChoice, setThemeChoice } = useTheme();

    return (
        <PageLayout
            title="Appearance"
            subtitle="Customize how Nexus AI looks."
            backTo="/settings"
        >
            <View style={styles.section}>
                <Text style={styles.sectionTitle} role="heading" aria-level={2}>
                    Theme
                </Text>

                <View role="radiogroup" aria-label="Theme">
                    <CardGrid tablet={3}>
                        {themes.map((theme) => {
                            const isSelected = themeChoice === theme.id;

                            return (
                                <Pressable
                                    key={theme.id}
                                    onPress={() => setThemeChoice(theme.id)}
                                    role="radio"
                                    aria-checked={isSelected}
                                    aria-label={theme.title}
                                    style={({ hovered, pressed }) => [
                                        styles.card,
                                        hovered && styles.cardHover,
                                        isSelected && styles.cardSelected,
                                        pressed && { opacity: 0.85 },
                                    ]}
                                >
                                    <ThemePreview themeId={theme.id} />

                                    <View style={styles.cardHeader}>
                                        <Icon
                                            name={theme.icon}
                                            size={22}
                                            color={isSelected ? colors.accent : colors.textMuted}
                                        />

                                        <View style={styles.cardHeaderText}>
                                            <Text style={styles.cardTitle}>
                                                {theme.title}
                                            </Text>
                                            <Text style={styles.cardSubtitle}>
                                                {theme.description}
                                            </Text>
                                        </View>

                                        <Icon
                                            name={isSelected ? 'circle-check-big' : 'circle'}
                                            size={22}
                                            color={isSelected ? colors.accent : colors.borderStrong}
                                        />
                                    </View>
                                </Pressable>
                            );
                        })}
                    </CardGrid>
                </View>

                <Text style={styles.sectionText}>
                    {themeChoice === 'system'
                        ? `Your device is set to ${isDark ? 'dark' : 'light'} right now. The app changes when your device does.`
                        : 'Your choice is saved on this device.'}
                </Text>
            </View>
        </PageLayout>
    );
};

export default Appearance;
