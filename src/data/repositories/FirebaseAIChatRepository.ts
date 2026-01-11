import { 
  collection, 
  doc, 
  getDocs, 
  addDoc, 
  query, 
  orderBy, 
  Timestamp, 
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../adapters/firebase';
import { ChatMessage } from '../../domain/entities/AIChat';

import { AIChatRepository } from '../../domain/repositories/AIChatRepository';

export class FirebaseAIChatRepository implements AIChatRepository {
  private getMessagesCollection(userId: string, envId: string) {
    return collection(db, 'users', userId, 'environments', envId, 'aiChatMessages');
  }

  async sendMessage(userId: string, envId: string, content: string): Promise<void> {
    const messagesRef = this.getMessagesCollection(userId, envId);
    
    // 1. Add User Message
    await addDoc(messagesRef, {
      role: 'user',
      content,
      createdAt: serverTimestamp(),
    });

    // 2. Simulate AI Response (In production, this calls a Cloud Function for RAG)
    setTimeout(async () => {
      await addDoc(messagesRef, {
        role: 'assistant',
        content: `I've analyzed your logs for this environment. Based on your entries, you've been focusing on the core architecture and Firebase integration recently. Is there a specific date or task you'd like me to summarize?`,
        citations: [],
        createdAt: serverTimestamp(),
      });
    }, 1000);
  }

  subscribeToMessages(userId: string, envId: string, callback: (messages: ChatMessage[]) => void): () => void {
    const q = query(this.getMessagesCollection(userId, envId), orderBy('createdAt', 'asc'));
    return onSnapshot(q, (snapshot) => {
      const messages = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          role: data.role,
          content: data.content,
          citations: data.citations || [],
          createdAt: data.createdAt ? (data.createdAt as Timestamp).toDate() : new Date(),
        };
      });
      callback(messages);
    });
  }
}
