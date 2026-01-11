import { ChatMessage } from '../entities/AIChat';

export interface AIChatRepository {
  sendMessage(userId: string, envId: string, content: string): Promise<void>;
  subscribeToMessages(userId: string, envId: string, callback: (messages: ChatMessage[]) => void): () => void;
}
