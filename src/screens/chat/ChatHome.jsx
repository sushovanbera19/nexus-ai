
import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    Pressable,
    useWindowDimensions,
    ScrollView,
} from 'react-native';

import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';

import styles from '../../styles/ChatHomeStyles';

export const ChatHome = () => {

    const router = useRouter();

    const { width } = useWindowDimensions();

    const isMobile = width < 768;

    const [menuVisible, setMenuVisible] = useState(false);
    const [message, setMessage] = useState('');

    const chats = [
        'AI Project Ideas',
        'Python Learning',
        'React Native',
        'AWS Basics',
    ];

    // Chat history content
    const renderChatHistory = () => (
        <>
            <View style={styles.mobileDrawerHeader}>
                <Text style={styles.brand}>Nexus AI</Text>

                {isMobile && (
                    <Pressable
                        style={styles.closeMenu}
                        onPress={() => setMenuVisible(false)}
                    >
                        <Text style={styles.navText}>✕</Text>
                    </Pressable>
                )}
            </View>

            <TextInput
                placeholder="Search chats..."
                placeholderTextColor="#888"
                style={styles.search}
            />

            <Text style={styles.sectionTitle}>
                Recent Chats
            </Text>

            <ScrollView>
                {chats.map((chat, index) => (
                    <Pressable
                        key={index}
                        style={styles.chatItem}
                        onPress={() => {
                            setMenuVisible(false);
                            router.push('/conversation');
                        }}
                    >
                        <Text style={styles.chatText}>
                            {chat}
                        </Text>
                    </Pressable>
                ))}
            </ScrollView>
        </>
    );

    return (
        <View style={styles.container}>

            {/* Desktop Navigation */}
            {!isMobile && (
                <View style={styles.sidebar}>

                    <Text style={styles.logo}>✳</Text>

                    <Pressable style={styles.navItem}>
                        <Text style={styles.navText}>＋</Text>
                    </Pressable>

                    <Pressable style={styles.navItem}>
                        <Text style={styles.navText}>◷</Text>
                    </Pressable>

                    <Pressable style={styles.navItem}>
                        <Text style={styles.navText}>⚙</Text>
                    </Pressable>

                </View>
            )}

            {/* Desktop Chat History */}
            {!isMobile && (
                <View style={styles.chatSidebar}>
                    {renderChatHistory()}
                </View>
            )}

            {/* Main Workspace */}
            <View style={styles.main}>

                {/* Header */}
                <View style={styles.header}>

                    <View style={styles.headerLeft}>

                        {isMobile && (
                            <Pressable
                                style={styles.menuButton}
                                onPress={() => setMenuVisible(true)}
                            >
                                <Text style={styles.navText}>☰</Text>
                            </Pressable>
                        )}

                        <Text style={styles.headerText}>
                            New Chat
                        </Text>

                    </View>

                    <Text style={styles.model}>
                        GPT Model⌄
                    </Text>

                </View>

                {/* Welcome Section */}
                <View style={styles.welcome}>

                    <Text style={styles.welcomeIcon}>✳</Text>

                    <Text style={styles.title}>
                        Hello, Welcome!
                    </Text>

                    <Text style={styles.subtitle}>
                        How can I assist you today?
                    </Text>

                </View>

                {/* Message Composer */}
                <View style={styles.bottom}>

                    <TextInput
                        placeholder="Ask Nexus AI anything..."
                        placeholderTextColor="#888"
                        style={styles.messageInput}
                        multiline
                        value={message}
                        onChangeText={setMessage}
                    />

                    <Pressable style={styles.sendButton}>
                        <Text style={styles.sendText}>↑</Text>
                    </Pressable>

                </View>

            </View>

            {/* Mobile Sidebar Overlay */}
            {isMobile && menuVisible && (

                <View style={styles.mobileOverlay}>

                    {/* Blurred background */}
                    <BlurView
                        intensity={35}
                        tint="dark"
                        style={styles.mobileBlur}
                    />

                    {/* Dark background - tap to close */}
                    <Pressable
                        style={styles.mobileBackdrop}
                        onPress={() => setMenuVisible(false)}
                    />

                    {/* Sidebar Drawer */}
                    <View style={styles.mobileDrawer}>
                        {renderChatHistory()}
                    </View>

                </View>

            )}

        </View>
    );
};

export default ChatHome;
