import { Entry, EntryClassification } from '../entities/WorkTimeline';
import { EntryRepository } from '../repositories/WorkTimelineRepository';

export interface AddEntryParams {
  userId: string;
  envId: string;
  text: string;
  dailyLogId: string;
  dateKey: string;
  classification?: EntryClassification;
  peopleIds?: string[];
  workItemIds?: string[];
}

export class AddEntryUseCase {
  constructor(private entryRepo: EntryRepository) {}

  async execute(params: AddEntryParams): Promise<Entry> {
    if (!params.text.trim()) {
      throw new Error('Entry text cannot be empty');
    }

    return this.entryRepo.createEntry(params.userId, params.envId, {
      text: params.text,
      dailyLogId: params.dailyLogId,
      dateKey: params.dateKey,
      timestamp: new Date(),
      classification: params.classification || 'other',
      tags: [],
      peopleIds: params.peopleIds || [],
      workItemIds: params.workItemIds || []
    });
  }
}
