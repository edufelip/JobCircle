import { AIChatRepository } from '../repositories/AIChatRepository';

export class SendMessageUseCase {
  constructor(private chatRepo: AIChatRepository) {}

  async execute(userId: string, envId: string, content: string): Promise<void> {
    if (!content.trim()) {
      throw new Error('Message content cannot be empty');
    }
    return this.chatRepo.sendMessage(userId, envId, content);
  }
}
