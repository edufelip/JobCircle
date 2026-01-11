import { 
  collection, 
  doc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot,
  query,
  orderBy,
  Timestamp,
  where,
  setDoc,
  serverTimestamp,
  getDoc
} from 'firebase/firestore';
import { db } from '../adapters/firebase';
import { DailyLogRepository, EntryRepository } from '../../domain/repositories/WorkTimelineRepository';
import { DailyLog, Entry, DayMetadata } from '../../domain/entities/WorkTimeline';
import { WorkTimelineMapper } from '../mappers/WorkTimelineMapper';

export class FirebaseWorkTimelineRepository implements DailyLogRepository, EntryRepository {
  
  // Daily Logs
  private getDayDoc(userId: string, envId: string, dateKey: string) {
    return doc(db, 'users', userId, 'environments', envId, 'calendarDays', dateKey);
  }

  private getDailyLogsCollection(userId: string, envId: string, dateKey: string) {
    return collection(this.getDayDoc(userId, envId, dateKey), 'dailyLogs');
  }

  async getDailyLogs(userId: string, envId: string, dateKey: string): Promise<DailyLog[]> {
    const q = query(this.getDailyLogsCollection(userId, envId, dateKey), orderBy('order', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => WorkTimelineMapper.dailyLogToDomain(doc));
  }

  async createDailyLog(userId: string, envId: string, dateKey: string, log: Omit<DailyLog, 'id' | 'createdAt'>): Promise<DailyLog> {
    const docRef = await addDoc(this.getDailyLogsCollection(userId, envId, dateKey), {
      ...log,
      createdAt: serverTimestamp()
    });
    return { id: docRef.id, ...log, createdAt: new Date() };
  }

  subscribeToDailyLogs(userId: string, envId: string, dateKey: string, callback: (logs: DailyLog[]) => void): () => void {
    const q = query(this.getDailyLogsCollection(userId, envId, dateKey), orderBy('order', 'asc'));
    return onSnapshot(q, (snapshot) => {
      callback(snapshot.docs.map(doc => WorkTimelineMapper.dailyLogToDomain(doc)));
    });
  }

  async getDayMetadata(userId: string, envId: string, dateKey: string): Promise<DayMetadata | null> {
    const snap = await getDoc(this.getDayDoc(userId, envId, dateKey));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      dateKey: snap.id,
      moodEnergy: data.moodEnergy,
      daySummary: data.daySummary
    };
  }

  async updateDayMetadata(userId: string, envId: string, dateKey: string, updates: Partial<DayMetadata>): Promise<void> {
    await setDoc(this.getDayDoc(userId, envId, dateKey), updates, { merge: true });
  }

  subscribeToDayMetadata(userId: string, envId: string, dateKey: string, callback: (metadata: DayMetadata | null) => void): () => void {
    return onSnapshot(this.getDayDoc(userId, envId, dateKey), (snap) => {
      if (!snap.exists()) {
        callback(null);
      } else {
        const data = snap.data();
        callback({
          dateKey: snap.id,
          moodEnergy: data.moodEnergy,
          daySummary: data.daySummary
        });
      }
    });
  }

  // Entries
  private getEntriesCollection(userId: string, envId: string) {
    return collection(db, 'users', userId, 'environments', envId, 'entries');
  }

  async getEntries(userId: string, envId: string, dateKey: string): Promise<Entry[]> {
    const q = query(
      this.getEntriesCollection(userId, envId), 
      where('dateKey', '==', dateKey),
      where('deletedAt', '==', null),
      orderBy('timestamp', 'asc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => WorkTimelineMapper.entryToDomain(doc));
  }

  async createEntry(userId: string, envId: string, entry: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>): Promise<Entry> {
    const docRef = await addDoc(this.getEntriesCollection(userId, envId), {
      ...WorkTimelineMapper.entryToPersistence(entry),
      deletedAt: null
    });
    return { 
      id: docRef.id, 
      ...entry, 
      createdAt: new Date(), 
      updatedAt: new Date() 
    };
  }

  async updateEntry(userId: string, envId: string, entryId: string, updates: Partial<Entry>): Promise<void> {
    const docRef = doc(this.getEntriesCollection(userId, envId), entryId);
    await updateDoc(docRef, {
      ...updates,
      updatedAt: serverTimestamp()
    });
  }

  async deleteEntry(userId: string, envId: string, entryId: string): Promise<void> {
    const docRef = doc(this.getEntriesCollection(userId, envId), entryId);
    await updateDoc(docRef, {
      deletedAt: serverTimestamp()
    });
  }

  subscribeToEntries(userId: string, envId: string, dateKey: string, callback: (entries: Entry[]) => void): () => void {
    const q = query(
      this.getEntriesCollection(userId, envId), 
      where('dateKey', '==', dateKey),
      where('deletedAt', '==', null),
      orderBy('timestamp', 'asc')
    );
    return onSnapshot(q, (snapshot) => {
      callback(snapshot.docs.map(doc => WorkTimelineMapper.entryToDomain(doc)));
    });
  }
}