import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { useThemedStyles } from '../../context/ThemeContext';
import useAppData from '../../hooks/useAppData';
import useResponsive from '../../hooks/useResponsive';
import { streamDocumentReply } from '../../services/nexusApi';
import createStyles from '../../styles/PaneStyles';
import { createId, now } from '../../utils/format';
import { findModelName } from '../../utils/models';
import ChatMessage, { AssistantFrame } from '../chat/ChatMessage';
import MessageInput from '../chat/MessageInput';
import TypingDots from '../chat/TypingDots';
import FilterChips from '../common/FilterChips';
import Markdown from '../common/Markdown';

// Questions and answers about one document
const DocumentConversation = ({ document, onAddMessage }) => {
    const styles = useThemedStyles(createStyles);
    const { isMobile } = useResponsive();
    const { data: preferences } = useAppData('preferences');
    const { data: models } = useAppData('models');

    const scrollRef = useRef(null);
    const stopRef = useRef(null);

    // The answer that is being written, or null
    const [liveText, setLiveText] = useState(null);

    const isReplying = liveText !== null;
    const modelId = preferences?.modelId;
    const getModelName = (id) => findModelName(models, id);

    // Stop writing when another document or page is opened
    useEffect(() => () => stopRef.current?.(), []);

    const ask = ({ text: question }) => {
        let text = '';

        const finish = (status) => {
            stopRef.current = null;
            setLiveText(null);
            onAddMessage({
                id: createId(),
                sender: 'assistant',
                text,
                modelId,
                status,
                createdAt: now(),
            });
        };

        onAddMessage({
            id: createId(),
            sender: 'user',
            text: question,
            attachments: [],
            createdAt: now(),
        });
        setLiveText('');

        const stop = streamDocumentReply({
            document,
            question,
            onText: (nextText) => {
                text = nextText;
                setLiveText(nextText);
            },
            onFinish: () => finish('done'),
        });

        stopRef.current = () => {
            stop();
            finish('stopped');
        };
    };

    const questions = [
        'Summarize this document',
        ...document.sections
            .slice(0, 3)
            .map((section) => `What does it say about ${section.title.toLowerCase()}?`),
    ];

    return (
        <>
            <ScrollView
                ref={scrollRef}
                style={styles.detailScroll}
                contentContainerStyle={[styles.detailContent, isMobile && styles.detailContentMobile]}
                onContentSizeChange={() => {
                    if (document.messages.length > 0) {
                        scrollRef.current?.scrollToEnd({ animated: false });
                    }
                }}
                keyboardShouldPersistTaps="handled"
            >
                {document.messages.length === 0 && !isReplying && (
                    <View style={styles.questionIntro}>
                        <Text style={styles.paperTitle}>
                            Ask something about this document
                        </Text>
                        <Text style={styles.paperText}>
                            In demo mode the answer is found by matching words in the text.
                        </Text>
                        <FilterChips
                            label="Example questions"
                            options={questions}
                            value={null}
                            onChange={(question) => ask({ text: question })}
                        />
                    </View>
                )}

                {document.messages.map((message) => (
                    <ChatMessage
                        key={message.id}
                        message={message}
                        modelName={getModelName(message.modelId)}
                        showTime={preferences?.showMessageTime !== false}
                    />
                ))}

                {isReplying && (
                    <AssistantFrame modelName={getModelName(modelId)}>
                        {liveText === '' ? <TypingDots /> : <Markdown text={liveText} />}
                    </AssistantFrame>
                )}
            </ScrollView>

            <View style={[styles.detailBottom, isMobile && styles.detailBottomMobile]}>
                <MessageInput
                    onSend={ask}
                    onStop={() => stopRef.current?.()}
                    isReplying={isReplying}
                    placeholder="Ask about this document..."
                    hasTools={false}
                />
            </View>
        </>
    );
};

export default DocumentConversation;
