import React, { useState } from 'react';

import {
    Image,
    View,
    Text,
} from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { findTool } from '../../data/chatTools';
import { getArtSource } from '../../data/sampleImages';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/ChatHomeStyles';
import { formatWhen } from '../../utils/format';
import Badge from '../common/Badge';
import Icon from '../common/Icon';
import Markdown from '../common/Markdown';
import Logo from '../layout/Logo';
import AttachmentList from './AttachmentList';
import EditMessageBox from './EditMessageBox';
import { CopyAction, MessageAction } from './MessageActions';

// One message in the thread: a dot and a line on the left, the message on the right
const ThreadRow = ({ dot, name, detail, badge, children }) => {
    const styles = useThemedStyles(createStyles);
    const { isMobile } = useResponsive();

    return (
        <View style={[styles.threadRow, isMobile && styles.threadRowMobile]}>
            <View style={[styles.threadSide, isMobile && styles.threadSideMobile]}>
                <View style={styles.threadDotBox}>
                    {dot}
                </View>
                <View style={styles.threadLine} />
            </View>

            <View style={styles.threadBody}>
                <View style={styles.threadHeader}>
                    <Text style={styles.threadName}>
                        {name}
                    </Text>
                    {detail && (
                        <Text style={styles.threadDetail} numberOfLines={1}>
                            {detail}
                        </Text>
                    )}
                    {badge}
                </View>

                {children}
            </View>
        </View>
    );
};

// Your message with Copy and Edit
const UserMessage = ({ message, time, onEdit }) => {
    const styles = useThemedStyles(createStyles);
    const [isEditing, setIsEditing] = useState(false);
    const tool = findTool(message.tool);
    const when = time && message.isEdited ? `Edited, ${time}` : time;

    return (
        <ThreadRow
            dot={<View style={styles.threadDot} />}
            name="You"
            detail={when}
            badge={tool && <Badge title={tool.title} icon={tool.icon} isCentered={true} />}
        >
            <AttachmentList files={message.attachments} />

            {isEditing ? (
                <EditMessageBox
                    message={message}
                    onCancel={() => setIsEditing(false)}
                    onSave={(text) => {
                        setIsEditing(false);
                        onEdit(message.id, text);
                    }}
                />
            ) : (
                <>
                    {message.text !== '' && (
                        <Text style={styles.userText} selectable={true}>
                            {message.text}
                        </Text>
                    )}

                    <View style={[styles.actions, styles.actionsLeft]}>
                        {message.text !== '' && <CopyAction text={message.text} />}

                        {onEdit && (
                            <MessageAction
                                title="Edit"
                                icon="pencil"
                                onPress={() => setIsEditing(true)}
                            />
                        )}
                    </View>
                </>
            )}
        </ThreadRow>
    );
};

// The frame of a reply: logo, name and model. Also used while it is written.
export const AssistantFrame = ({ modelName, time, children }) => {
    const { isMobile } = useResponsive();
    const detail = [modelName && `${modelName}, sample reply`, time].filter(Boolean).join(' · ');

    return (
        <ThreadRow dot={<Logo size={isMobile ? 20 : 22} />} name="Nexus AI" detail={detail}>
            {children}
        </ThreadRow>
    );
};

// A finished reply with Copy and Regenerate
const AssistantMessage = ({ message, modelName, time, onRegenerate }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <AssistantFrame modelName={modelName} time={time}>
            {message.text !== '' && <Markdown text={message.text} />}

            {message.artId && (
                <View style={styles.replyPictureFrame}>
                    <Image
                        source={getArtSource(message.artId)}
                        style={styles.replyPicture}
                        resizeMode="cover"
                        role="img"
                        aria-label="Sample picture"
                    />
                </View>
            )}

            {message.status === 'stopped' && (
                <View style={styles.stoppedNote}>
                    <Icon name="circle-stop" size={16} color={colors.textMuted} />
                    <Text style={styles.stoppedText}>
                        You stopped this reply.
                    </Text>
                </View>
            )}

            <View style={[styles.actions, styles.actionsLeft]}>
                {message.text !== '' && <CopyAction text={message.text} />}

                {onRegenerate && (
                    <MessageAction
                        title="Regenerate"
                        icon="refresh-cw"
                        onPress={onRegenerate}
                    />
                )}
            </View>
        </AssistantFrame>
    );
};

const ChatMessage = ({ message, modelName, showTime, onEdit, onRegenerate }) => {
    const time = showTime && message.createdAt ? formatWhen(message.createdAt) : null;

    return message.sender === 'user' ? (
        <UserMessage message={message} time={time} onEdit={onEdit} />
    ) : (
        <AssistantMessage
            message={message}
            modelName={modelName}
            time={time}
            onRegenerate={onRegenerate}
        />
    );
};

export default ChatMessage;
