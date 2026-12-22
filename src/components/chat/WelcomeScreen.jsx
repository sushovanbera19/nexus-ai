import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useConversations } from '../../context/ConversationContext';
import { useLayout } from '../../context/LayoutContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import useAppData from '../../hooks/useAppData';
import useProjects from '../../hooks/useProjects';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/HomeStyles';
import { lastMessageText, sortChats } from '../../utils/chats';
import { countLabel, formatWhen } from '../../utils/format';
import { projectRoute } from '../../utils/projects';
import Icon from '../common/Icon';
import ProjectTile from '../projects/ProjectTile';

const defaultStarters = [
    { icon: 'code-xml', text: 'Write a JavaScript function' },
    { icon: 'table-2', text: 'Compare reading and watching videos' },
    { icon: 'list-checks', text: 'Plan my study week' },
    { icon: 'mail', text: 'Draft a polite follow-up email' },
];

const greeting = () => {
    const hour = new Date().getHours();

    if (hour < 5 || hour >= 17) {
        return 'Good evening';
    }

    return hour < 12 ? 'Good morning' : 'Good afternoon';
};

// Questions you can click to start a chat
const Starters = ({ agent, onSelect }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { isMobile, isDesktop } = useResponsive();

    const starters = agent
        ? agent.starters.map((text) => ({ icon: agent.icon, text }))
        : defaultStarters;

    return (
        <View style={styles.starters}>
            {starters.map((starter) => (
                <Pressable
                    key={starter.text}
                    onPress={() => onSelect(starter.text)}
                    role="button"
                    aria-label={starter.text}
                    style={({ hovered, pressed }) => [
                        styles.starter,
                        !isDesktop && styles.starterTwoInRow,
                        isMobile && styles.starterMobile,
                        (hovered || pressed) && styles.starterHover,
                    ]}
                >
                    <Icon name={starter.icon} size={18} color={colors.textMuted} />
                    <Text style={styles.starterText}>
                        {starter.text}
                    </Text>
                </Pressable>
            ))}
        </View>
    );
};

const SectionHeader = ({ title, linkTitle, onOpen }) => {
    const styles = useThemedStyles(createStyles);

    return (
        <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle} role="heading" aria-level={3}>
                {title}
            </Text>
            <Pressable onPress={onOpen} role="link" hitSlop={8}>
                {({ hovered }) => (
                    <Text style={[styles.sectionLink, hovered && styles.sectionLinkHover]}>
                        {linkTitle}
                    </Text>
                )}
            </Pressable>
        </View>
    );
};

// Your last chats and your projects, to go on where you stopped
const Overview = () => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { isMobile } = useResponsive();
    const { openPage } = useLayout();
    const { conversations, openChat } = useConversations();
    const { projects, projectChats } = useProjects();

    const chats = sortChats(conversations.filter((chat) => !chat.isArchived)).slice(0, 3);

    return (
        <View style={[styles.columns, isMobile && styles.columnsMobile]}>
            {chats.length > 0 && (
                <View style={[styles.column, isMobile && styles.columnMobile, styles.chatColumn]}>
                    <SectionHeader
                        title="Pick up where you left off"
                        linkTitle="All chats"
                        onOpen={() => openPage('/chat-history')}
                    />

                    {chats.map((chat) => (
                        <Pressable
                            key={chat.id}
                            onPress={() => openChat(chat.id)}
                            role="link"
                            aria-label={`Continue chat: ${chat.title}`}
                            style={({ hovered, pressed }) => [
                                styles.row,
                                (hovered || pressed) && styles.rowHover,
                            ]}
                        >
                            <Icon name="message-square" size={18} color={colors.textMuted} />
                            <View style={styles.rowText}>
                                <Text style={styles.rowTitle} numberOfLines={1}>
                                    {chat.title}
                                </Text>
                                <Text style={styles.rowDetail} numberOfLines={1}>
                                    {lastMessageText(chat)}
                                </Text>
                            </View>
                            {!isMobile && (
                                <Text style={styles.rowTime}>
                                    {formatWhen(chat.updatedAt)}
                                </Text>
                            )}
                        </Pressable>
                    ))}
                </View>
            )}

            {projects.length > 0 && (
                <View style={[styles.column, isMobile && styles.columnMobile]}>
                    <SectionHeader
                        title="Your projects"
                        linkTitle="All projects"
                        onOpen={() => openPage('/projects')}
                    />

                    {projects.slice(0, 3).map((project) => (
                        <Pressable
                            key={project.id}
                            onPress={() => openPage(projectRoute(project.id))}
                            role="link"
                            aria-label={`Go to project: ${project.name}`}
                            style={({ hovered, pressed }) => [
                                styles.row,
                                (hovered || pressed) && styles.rowHover,
                            ]}
                        >
                            <ProjectTile project={project} size={34} />
                            <View style={styles.rowText}>
                                <Text style={styles.rowTitle} numberOfLines={1}>
                                    {project.name}
                                </Text>
                                <Text style={styles.rowDetail} numberOfLines={1}>
                                    {countLabel(projectChats(project.id).length, 'chat')}
                                </Text>
                            </View>
                        </Pressable>
                    ))}
                </View>
            )}
        </View>
    );
};

// Everything under the greeting of a new chat
export const HomeContent = ({ agent, project, showStarters, onSelect }) => {
    const styles = useThemedStyles(createStyles);

    return (
        <View style={styles.content}>
            {(showStarters || agent) && <Starters agent={agent} onSelect={onSelect} />}
            {!agent && !project && <Overview />}
        </View>
    );
};

// The greeting of a new chat. An agent or a project shows its own name.
const WelcomeScreen = ({ agent, project }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const { isMobile } = useResponsive();
    const { data: account } = useAppData('account');

    const firstName = account?.isSignedIn ? account.name.trim().split(/\s+/)[0] : null;

    const title = agent?.name
        || project?.name
        || (firstName ? `${greeting()}, ${firstName}` : greeting());

    const subtitle = agent?.description
        || (project && (project.description || 'A new chat in this project.'))
        || 'What are we working on?';

    return (
        <View style={[styles.welcome, isMobile && styles.welcomeMobile]}>
            {agent && <Icon name={agent.icon} size={32} color={colors.accent} />}
            {!agent && project && <ProjectTile project={project} size={42} />}

            <View style={styles.welcomeText}>
                <Text
                    style={[styles.title, isMobile && styles.titleMobile]}
                    role="heading"
                    aria-level={2}
                >
                    {title}
                </Text>

                <Text style={[styles.subtitle, isMobile && styles.subtitleMobile]}>
                    {subtitle}
                </Text>
            </View>
        </View>
    );
};

export default WelcomeScreen;
