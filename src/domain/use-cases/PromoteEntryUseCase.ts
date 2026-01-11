import { Entry } from '../entities/WorkTimeline';
import { AccomplishmentRepository, AttentionPointRepository } from '../repositories/ImpactRepository';
import { EntryRepository } from '../repositories/WorkTimelineRepository';

export class PromoteEntryUseCase {
  constructor(
    private entryRepo: EntryRepository,
    private accomplishmentRepo: AccomplishmentRepository,
    private attentionPointRepo: AttentionPointRepository
  ) {}

  async toAccomplishment(userId: string, envId: string, entry: Entry): Promise<void> {
    await this.accomplishmentRepo.createAccomplishment(userId, envId, {
      entryId: entry.id,
      title: entry.text.substring(0, 50),
      description: entry.text,
      date: entry.timestamp,
    });

    await this.entryRepo.updateEntry(userId, envId, entry.id, {
      classification: 'win'
    });
  }

  async toAttentionPoint(userId: string, envId: string, entry: Entry): Promise<void> {
    await this.attentionPointRepo.createAttentionPoint(userId, envId, {
      entryId: entry.id,
      title: entry.text.substring(0, 50),
      description: entry.text,
      severity: 'medium',
      status: 'open'
    });

    await this.entryRepo.updateEntry(userId, envId, entry.id, {
      classification: 'risk'
    });
  }
}
