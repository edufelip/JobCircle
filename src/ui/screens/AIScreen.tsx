import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useEnvironment } from '../context/EnvironmentContext';
import { FirebaseAIChatRepository } from '../../data/repositories/FirebaseAIChatRepository';
import { ChatMessage } from '../../domain/entities/AIChat';
import { Send, User, Bot, Quote } from 'lucide-react-native';
import { format } from 'date-fns';
import { Theme } from '../../shared/Theme';

import { useDeps } from '../context/DependencyContext';
import { SendMessageUseCase } from '../../domain/use-cases/SendMessageUseCase';

export const AIScreen = () => {
  const { chatRepo } = useDeps();
  const { user } = useAuth();
  const { currentEnvironment } = useEnvironment();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (!user || !currentEnvironment) return;

    const unsubscribe = chatRepo.subscribeToMessages(user.id, currentEnvironment.id, (newMessages) => {
      setMessages(newMessages);
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    });

    return unsubscribe;
  }, [user, currentEnvironment, chatRepo]);

  const handleSend = async () => {
    if (!inputText.trim() || !user || !currentEnvironment) return;
    
    const text = inputText;
    setInputText('');
    setLoading(true);
    
    try {
      const useCase = new SendMessageUseCase(chatRepo);
      await useCase.execute(user.id, currentEnvironment.id, text);
    } catch (error) {
      console.error('Failed to send message', error);
    } finally {
      setLoading(false);
    }
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isUser = item.role === 'user';
    return (
      <View style={[styles.messageRow, isUser ? styles.userRow : styles.assistantRow]}>
        {!isUser && (
          <View style={styles.avatar}>
            <Bot size={20} color="#6200EE" />
          </View>
        )}
        <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.assistantBubble]}>
          <Text style={[styles.messageText, isUser ? styles.userText : styles.assistantText]}>
            {item.content}
          </Text>
          
          {item.citations && item.citations.length > 0 && (
            <View style={styles.citationsContainer}>
              {item.citations.map((cite, index) => (
                <View key={index} style={styles.citation}>
                  <Quote size={12} color="#666" />
                  <Text style={styles.citationText}>{cite.date}: {cite.text}</Text>
                </View>
              ))}
            </View>
          )}
          
          <Text style={styles.timestamp}>{format(item.createdAt, 'HH:mm')}</Text>
        </View>
        {isUser && (
          <View style={[styles.avatar, styles.userAvatar]}>
            <User size={20} color="#fff" />
          </View>
        )}
      </View>
    );
  };

  if (!currentEnvironment) {
    return (
      <View style={styles.emptyContainer}>
        <Text>Please select an environment to start chatting.</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Assistant</Text>
        <Text style={styles.headerSubtitle}>{currentEnvironment.name}</Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.messageList}
        ListEmptyComponent={
          <View style={styles.emptyChat}>
            <Bot size={48} color="#ccc" />
            <Text style={styles.emptyChatText}>
              Ask me anything about your work in this environment.
            </Text>
          </View>
        }
      />

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Ask a question..."
          value={inputText}
          onChangeText={setInputText}
          multiline
          testID="chatInput"
        />
        <TouchableOpacity 
          style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]} 
          onPress={handleSend}
          disabled={!inputText.trim() || loading}
          testID="chatSendButton"
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Send size={20} color="#fff" />
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    padding: Theme.spacing.md,
    backgroundColor: Theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border,
    alignItems: 'center',
    ...Theme.shadows.sm,
  },
  headerTitle: {
    ...Theme.typography.h3,
    color: Theme.colors.text,
  },
  headerSubtitle: {
    ...Theme.typography.caption,
    color: Theme.colors.textSecondary,
  },
  messageList: {
    padding: Theme.spacing.md,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: Theme.spacing.md,
    maxWidth: '85%',
  },
  userRow: {
    alignSelf: 'flex-end',
  },
  assistantRow: {
    alignSelf: 'flex-start',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Theme.spacing.sm,
  },
  userAvatar: {
    backgroundColor: Theme.colors.primary,
    marginLeft: Theme.spacing.sm,
    marginRight: 0,
  },
  messageBubble: {
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.lg,
    ...Theme.shadows.sm,
  },
  userBubble: {
    backgroundColor: Theme.colors.primary,
    borderTopRightRadius: 2,
  },
  assistantBubble: {
    backgroundColor: Theme.colors.surface,
    borderTopLeftRadius: 2,
  },
  messageText: {
    ...Theme.typography.body,
    fontSize: 15,
    lineHeight: 20,
  },
  userText: {
    color: Theme.colors.white,
  },
  assistantText: {
    color: Theme.colors.text,
  },
  timestamp: {
    ...Theme.typography.caption,
    fontSize: 9,
    color: Theme.colors.textTertiary,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  citationsContainer: {
    marginTop: Theme.spacing.sm,
    paddingTop: Theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.divider,
  },
  citation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  citationText: {
    ...Theme.typography.caption,
    fontSize: 11,
    color: Theme.colors.textSecondary,
    marginLeft: 4,
    fontStyle: 'italic',
  },
  inputArea: {
    flexDirection: 'row',
    padding: Theme.spacing.md,
    backgroundColor: Theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.round,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    marginRight: Theme.spacing.md,
    maxHeight: 100,
    ...Theme.typography.body,
  },
  sendButton: {
    backgroundColor: Theme.colors.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    ...Theme.shadows.sm,
  },
  sendButtonDisabled: {
    backgroundColor: Theme.colors.textTertiary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Theme.colors.background,
  },
  emptyChat: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyChatText: {
    ...Theme.typography.body,
    marginTop: Theme.spacing.md,
    color: Theme.colors.textTertiary,
    textAlign: 'center',
    paddingHorizontal: Theme.spacing.xl,
  }
});