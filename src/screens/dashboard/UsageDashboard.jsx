import React, { useState } from 'react';
import { Text, View } from 'react-native';

import CardGrid from '../../components/common/CardGrid';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';
import SegmentedControl from '../../components/common/SegmentedControl';
import ModelUsage from '../../components/dashboard/ModelUsage';
import UsageChart from '../../components/dashboard/UsageChart';
import UsageSummaryCard from '../../components/dashboard/UsageSummaryCard';
import PageLayout from '../../components/layout/PageLayout';
import SettingsSection, { SettingsRow } from '../../components/settings/SettingsSection';
import { useConversations } from '../../context/ConversationContext';
import { useThemedStyles } from '../../context/ThemeContext';
import useAppData from '../../hooks/useAppData';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/DashboardStyles';
import createPageStyles from '../../styles/WorkspaceStyles';
import { countLabel, formatWhen } from '../../utils/format';
import { countUsage } from '../../utils/usage';
import { findModelName } from '../../utils/models';

const periods = [
    { id: 7, title: 'Last 7 days' },
    { id: 30, title: 'Last 30 days' },
];

const UsageDashboard = () => {
    const styles = useThemedStyles(createStyles);
    const pageStyles = useThemedStyles(createPageStyles);
    const { isDesktop } = useResponsive();
    const { conversations, isLoading: isLoadingChats, openChat, startNewChat } = useConversations();
    const { data: models } = useAppData('models');

    const [period, setPeriod] = useState(30);

    const isLoading = isLoadingChats || !models;
    const usage = countUsage(conversations, period);

    const getModelName = (id) => findModelName(models, id);

    const usageStats = [
        {
            title: 'Messages',
            value: usage.sentCount,
            description: 'Messages you sent',
            icon: 'send',
        },
        {
            title: 'Conversations',
            value: usage.chatCount,
            description: 'Chats with activity, also archived',
            icon: 'messages-square',
        },
        {
            title: 'Models Used',
            value: usage.models.length,
            description: 'Different AI models',
            icon: 'cpu',
        },
        {
            title: 'Active Days',
            value: usage.activeDayCount,
            description: `Of the last ${period} days`,
            icon: 'calendar-days',
        },
    ];

    return (
        <PageLayout
            title="Usage Dashboard"
            subtitle="Track your Nexus AI activity and usage."
            isSample={true}
        >
            <View style={styles.period}>
                <SegmentedControl
                    label="Period"
                    options={periods}
                    value={period}
                    onChange={setPeriod}
                />
            </View>

            {isLoading && <LoadingState type="cards" count={4} />}

            {!isLoading && usage.chatCount === 0 && (
                <EmptyState
                    icon="chart-column"
                    title="No activity in this period"
                    message="Start a chat and your numbers appear here."
                    actionLabel="New Chat"
                    actionIcon="plus"
                    onAction={() => startNewChat()}
                />
            )}

            {!isLoading && usage.chatCount > 0 && (
                <>
                    {/* Statistics */}
                    <CardGrid mobile={2} tablet={4} desktop={4} gap={12}>
                        {usageStats.map((stat) => (
                            <UsageSummaryCard key={stat.title} {...stat} />
                        ))}
                    </CardGrid>

                    <View style={[pageStyles.columns, !isDesktop && pageStyles.columnsStacked]}>
                        <View style={isDesktop ? [pageStyles.column, { flex: 1.7 }] : pageStyles.columnStacked}>
                            {/* A new key clears the open label of the chart */}
                            <UsageChart key={period} days={usage.days} total={usage.sentCount} />
                        </View>

                        <View style={isDesktop ? pageStyles.column : pageStyles.columnStacked}>
                            <ModelUsage
                                usage={usage.models}
                                total={usage.replyCount}
                                getModelName={getModelName}
                            />
                        </View>
                    </View>

                    {/* Recent Activity */}
                    <SettingsSection title="Recent Activity">
                        {usage.recentChats.map((chat) => (
                            <SettingsRow
                                key={chat.id}
                                title={chat.title}
                                description={`${formatWhen(chat.updatedAt)} · ${countLabel(chat.messages.length, 'message')}`}
                                icon="message-circle"
                                onPress={() => openChat(chat.id)}
                            />
                        ))}
                    </SettingsSection>
                </>
            )}

            <Text style={styles.statText}>
                Counted from the chats on this device.
            </Text>
        </PageLayout>
    );
};

export default UsageDashboard;
