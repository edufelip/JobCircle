export interface DayMetadata {
  dateKey: string;
  moodEnergy?: string; // e.g., 'high', 'medium', 'low' or an emoji
  daySummary?: string;
}

export interface DailyLog {
  id: string;
  title: string;
  order: number;
  createdAt: Date;
}

export type EntryClassification = 'win' | 'blocker' | 'learning' | 'meeting' | 'risk' | 'feedback' | 'other';

export interface Entry {
  id: string;
  dateKey: string; // yyyyMMdd
  dailyLogId: string;
  timestamp: Date;
  text: string;
  classification: EntryClassification;
  tags: string[];
  peopleIds: string[];
  workItemIds: string[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}
