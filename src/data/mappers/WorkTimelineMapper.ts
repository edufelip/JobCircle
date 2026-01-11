import { DocumentData, QueryDocumentSnapshot, Timestamp } from 'firebase/firestore';
import { DailyLog, Entry, EntryClassification } from '../../domain/entities/WorkTimeline';

export class WorkTimelineMapper {
  static dailyLogToDomain(doc: QueryDocumentSnapshot<DocumentData>): DailyLog {
    const data = doc.data();
    return {
      id: doc.id,
      title: data.title,
      order: data.order,
      createdAt: (data.createdAt as Timestamp).toDate(),
    };
  }

  static entryToDomain(doc: QueryDocumentSnapshot<DocumentData>): Entry {
    const data = doc.data();
    return {
      id: doc.id,
      dateKey: data.dateKey,
      dailyLogId: data.dailyLogId,
      timestamp: (data.timestamp as Timestamp).toDate(),
      text: data.text,
      classification: data.classification as EntryClassification,
      tags: data.tags || [],
      peopleIds: data.peopleIds || [],
      workItemIds: data.workItemIds || [],
      createdAt: (data.createdAt as Timestamp).toDate(),
      updatedAt: (data.updatedAt as Timestamp).toDate(),
      deletedAt: data.deletedAt ? (data.deletedAt as Timestamp).toDate() : undefined,
    };
  }

  static entryToPersistence(entry: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>): any {
    return {
      dateKey: entry.dateKey,
      dailyLogId: entry.dailyLogId,
      timestamp: Timestamp.fromDate(entry.timestamp),
      text: entry.text,
      classification: entry.classification,
      tags: entry.tags,
      peopleIds: entry.peopleIds,
      workItemIds: entry.workItemIds,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
  }
}
