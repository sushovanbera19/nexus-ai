
import React from 'react';
import { View, Text, TextInput, Pressable, ScrollView, } from 'react-native';
import styles from '../../styles/ConversationStyles';

const Conversation = () => {
    return (
        <View style={styles.container}>

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.chatTitle}>AI Project Ideas</Text>
                <Text style={styles.model}>GPT Model⌄</Text>
            </View>

            {/* Messages */}
            <ScrollView contentContainerStyle={styles.messages}>

                <View style={styles.userMessage}>
                    <Text style={styles.userText}>
                        I want to build an AI chatbot application.
                    </Text>
                </View>

                <View style={styles.assistantMessage}>
                    <Text style={styles.assistantName}>✳ Nexus AI</Text>

                    <Text style={styles.assistantText}>
                        That's a great project! We can build a powerful AI chatbot
                        with conversation history, multiple AI models, document
                        understanding, and personalized assistants.
                    </Text>
                </View>

                <View style={styles.userMessage}>
                    <Text style={styles.userText}>
                        Which technologies should I use?
                    </Text>
                </View>

                <View style={styles.assistantMessage}>
                    <Text style={styles.assistantName}>✳ Nexus AI</Text>

                    <Text style={styles.assistantText}>
                        For Nexus AI, we can use React Native with Expo for the
                        frontend, Python with FastAPI for the backend, and MySQL
                        for database management.
                    </Text>
                </View>

            </ScrollView>

            {/* Message Input */}
            <View style={styles.composer}>
                <TextInput
                    placeholder="Message Nexus AI..."
                    placeholderTextColor="#888"
                    style={styles.input}
                    multiline
                />

                <Pressable style={styles.sendButton}>
                    <Text style={styles.sendText}>↑</Text>
                </Pressable>
            </View>

        </View>
    );
};

export default Conversation;
