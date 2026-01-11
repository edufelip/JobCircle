import { DailyLog, Entry, DayMetadata } from '../entities/WorkTimeline';

export interface DailyLogRepository {
  getDailyLogs(userId: string, envId: string, dateKey: string): Promise<DailyLog[]>;
  createDailyLog(userId: string, envId: string, dateKey: string, log: Omit<DailyLog, 'id' | 'createdAt'>): Promise<DailyLog>;
  subscribeToDailyLogs(userId: string, envId: string, dateKey: string, callback: (logs: DailyLog[]) => void): () => void;
  getDayMetadata(userId: string, envId: string, dateKey: string): Promise<DayMetadata | null>;
  updateDayMetadata(userId: string, envId: string, dateKey: string, updates: Partial<DayMetadata>): Promise<void>;
  subscribeToDayMetadata(userId: string, envId: string, dateKey: string, callback: (metadata: DayMetadata | null) => void): () => void;
}

export interface EntryRepository {
  getEntries(userId: string, envId: string, dateKey: string): Promise<Entry[]>;
  createEntry(userId: string, envId: string, entry: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>): Promise<Entry>;
  updateEntry(userId: string, envId: string, entryId: string, updates: Partial<Entry>): Promise<void>;
  deleteEntry(userId: string, envId: string, entryId: string): Promise<void>;
  subscribeToEntries(userId: string, envId: string, dateKey: string, callback: (entries: Entry[]) => void): () => void;
}
