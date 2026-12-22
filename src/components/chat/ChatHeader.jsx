import React from 'react';

import {
    View,
    Text,
} from 'react-native';

import { useConversations } from '../../context/ConversationContext';
import { useLayout } from '../../context/LayoutContext';
import { useThemedStyles } from '../../context/ThemeContext';
import useAppData from '../../hooks/useAppData';
import useProjects from '../../hooks/useProjects';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/ChatHomeStyles';
import { findProject } from '../../utils/projects';
import Badge from '../common/Badge';
import Button from '../common/Button';
import IconButton from '../common/IconButton';
import PageHeader from '../layout/PageHeader';
import ChatOptionsMenu from './ChatOptionsMenu';
import ModelSelector from './ModelSelector';

// The chat page uses the same header as every page, with chat buttons in it
const ChatHeader = () => {
    const styles = useThemedStyles(createStyles);
    const { isMobile, isDesktop } = useResponsive();
    const { openPage } = useLayout();
    const { activeChat, activeAgent, composer, startNewChat } = useConversations();
    const { projects } = useProjects();
    const { data: account } = useAppData('account');

    const title = activeChat?.title || activeAgent?.name || 'New Chat';
    const project = findProject(projects, activeChat ? activeChat.project : composer.projectId);
    const isSignedOut = account !== null && !account.isSignedIn;

    return (
        <PageHeader
            actions={(
                <>
                    {!isMobile && <ModelSelector />}

                    {/* New Chat */}
                    {activeChat && (isMobile ? (
                        <IconButton
                            icon="square-pen"
                            label="New Chat"
                            size={44}
                            iconSize={21}
                            onPress={() => startNewChat()}
                        />
                    ) : (
                        <Button
                            title="New Chat"
                            icon="square-pen"
                            variant="secondary"
                            isSmall={true}
                            onPress={() => startNewChat()}
                        />
                    ))}

                    {/* Login and Sign up, only after logging out */}
                    {isSignedOut && (
                        <Button
                            title="Login"
                            variant="secondary"
                            isSmall={true}
                            onPress={() => openPage('/login')}
                        />
                    )}

                    {isSignedOut && !isMobile && (
                        <Button
                            title="Sign up"
                            isSmall={true}
                            onPress={() => openPage('/register')}
                        />
                    )}
                </>
            )}
        >
            <View style={styles.headerLeft}>
                <View style={isMobile ? styles.headerTitleContainer : styles.headerTitleRow}>
                    <Text
                        style={[styles.headerText, isMobile && styles.mobileHeaderText]}
                        role="heading"
                        aria-level={1}
                        numberOfLines={1}
                    >
                        {title}
                    </Text>

                    {isMobile && <ModelSelector isSmall={true} />}
                </View>

                {activeChat && <ChatOptionsMenu chat={activeChat} size={isMobile ? 40 : 36} />}

                {isDesktop && project && (
                    <View style={styles.headerProject}>
                        <Badge title={project.name} icon={project.icon} />
                    </View>
                )}
            </View>
        </PageHeader>
    );
};

export default ChatHeader;
