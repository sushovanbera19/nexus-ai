import React, { useEffect, useRef, useState } from 'react';

import {
    ScrollView,
    Text,
    View,
} from 'react-native';

import { useLiveReply } from '../../context/ConversationContext';
import { useThemedStyles } from '../../context/ThemeContext';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/ChatHomeStyles';
import Button from '../common/Button';
import IconButton from '../common/IconButton';
import Markdown from '../common/Markdown';
import ChatMessage, { AssistantFrame } from './ChatMessage';
import TypingDots from './TypingDots';

// How close to the end still counts as "reading the newest message"
const NEAR_END = 120;

// The reply while it is being written
const LiveReply = ({ chatId, getModelName }) => {
    const reply = useLiveReply(chatId);

    if (!reply) {
        return null;
    }

    return (
        <AssistantFrame modelName={getModelName(reply.modelId)}>
            {reply.text === '' ? <TypingDots /> : <Markdown text={reply.text} />}
        </AssistantFrame>
    );
};

const MessageList = ({
    chat,
    isReplying,
    showTime,
    getModelName,
    onEdit,
    onRegenerate,
}) => {
    const styles = useThemedStyles(createStyles);
    const { isMobile } = useResponsive();

    const scrollRef = useRef(null);
    const isNearEndRef = useRef(true);
    const [showJump, setShowJump] = useState(false);

    const { messages } = chat;
    const lastMessage = messages[messages.length - 1];

    const handleScroll = ({ nativeEvent }) => {
        const { contentOffset, contentSize, layoutMeasurement } = nativeEvent;
        const distance = contentSize.height - layoutMeasurement.height - contentOffset.y;

        isNearEndRef.current = distance < NEAR_END;
        setShowJump(distance > NEAR_END * 2);
    };

    // Follow the new text, but not while someone is reading older messages
    const followNewText = () => {
        if (isNearEndRef.current) {
            scrollRef.current?.scrollToEnd({ animated: false });
        }
    };

    // After sending, editing or regenerating, always show the new reply
    useEffect(() => {
        if (isReplying) {
            isNearEndRef.current = true;
            scrollRef.current?.scrollToEnd({ animated: false });
        }
    }, [isReplying]);

    return (
        <View style={styles.messagesArea}>
            <ScrollView
                ref={scrollRef}
                style={styles.messagesScroll}
                contentContainerStyle={[styles.messages, isMobile && styles.messagesMobile]}
                onScroll={handleScroll}
                scrollEventThrottle={32}
                onContentSizeChange={followNewText}
                onLayout={followNewText}
                keyboardShouldPersistTaps="handled"
            >
                {messages.map((message) => (
                    <ChatMessage
                        key={message.id}
                        message={message}
                        modelName={getModelName(message.modelId)}
                        showTime={showTime}
                        onEdit={isReplying ? undefined : onEdit}
                        onRegenerate={
                            message === lastMessage && !isReplying ? onRegenerate : undefined
                        }
                    />
                ))}

                <LiveReply chatId={chat.id} getModelName={getModelName} />

                {/* The app was closed before the reply was finished */}
                {!isReplying && lastMessage.sender === 'user' && (
                    <View style={styles.noReply}>
                        <Text style={styles.stoppedText}>
                            This message has no reply yet.
                        </Text>
                        <Button
                            title="Get a reply"
                            icon="refresh-cw"
                            variant="secondary"
                            isSmall={true}
                            onPress={onRegenerate}
                        />
                    </View>
                )}
            </ScrollView>

            {showJump && (
                <View style={styles.jumpButton}>
                    <IconButton
                        icon="arrow-down"
                        label="Go to the newest message"
                        isOutlined={true}
                        onPress={() => scrollRef.current?.scrollToEnd({ animated: true })}
                    />
                </View>
            )}
        </View>
    );
};

export default MessageList;
