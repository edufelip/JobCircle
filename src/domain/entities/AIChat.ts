export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: {
    entryId: string;
    text: string;
    date: string;
  }[];
  createdAt: Date;
}

export interface ChatSession {
  id: string;
  envId: string;
  title: string;
  lastMessageAt: Date;
}
