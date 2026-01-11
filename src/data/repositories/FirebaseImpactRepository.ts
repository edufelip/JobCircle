import { 
  collection, 
  doc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db } from '../adapters/firebase';
import { AccomplishmentRepository, AttentionPointRepository } from '../../domain/repositories/ImpactRepository';
import { Accomplishment, AttentionPoint } from '../../domain/entities/Impact';
import { ImpactMapper } from '../mappers/ImpactMapper';

export class FirebaseImpactRepository implements AccomplishmentRepository, AttentionPointRepository {
  
  private getAccCollection(userId: string, envId: string) {
    return collection(db, 'users', userId, 'environments', envId, 'accomplishments');
  }

  private getApCollection(userId: string, envId: string) {
    return collection(db, 'users', userId, 'environments', envId, 'attentionPoints');
  }

  // Accomplishments
  async getAccomplishments(userId: string, envId: string): Promise<Accomplishment[]> {
    const q = query(this.getAccCollection(userId, envId), orderBy('date', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ImpactMapper.accomplishmentToDomain(doc));
  }

  async createAccomplishment(userId: string, envId: string, acc: Omit<Accomplishment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Accomplishment> {
    const data = ImpactMapper.accomplishmentToPersistence(acc);
    const docRef = await addDoc(this.getAccCollection(userId, envId), data);
    return { id: docRef.id, ...acc, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateAccomplishment(userId: string, envId: string, id: string, updates: Partial<Accomplishment>): Promise<void> {
    const docRef = doc(this.getAccCollection(userId, envId), id);
    const persistenceUpdates: any = { ...updates, updatedAt: serverTimestamp() };
    if (updates.date) persistenceUpdates.date = Timestamp.fromDate(updates.date);
    await updateDoc(docRef, persistenceUpdates);
  }

  async deleteAccomplishment(userId: string, envId: string, id: string): Promise<void> {
    await deleteDoc(doc(this.getAccCollection(userId, envId), id));
  }

  // Attention Points
  async getAttentionPoints(userId: string, envId: string): Promise<AttentionPoint[]> {
    const q = query(this.getApCollection(userId, envId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ImpactMapper.attentionPointToDomain(doc));
  }

  async createAttentionPoint(userId: string, envId: string, ap: Omit<AttentionPoint, 'id' | 'createdAt' | 'updatedAt'>): Promise<AttentionPoint> {
    const data = ImpactMapper.attentionPointToPersistence(ap);
    const docRef = await addDoc(this.getApCollection(userId, envId), data);
    return { id: docRef.id, ...ap, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateAttentionPoint(userId: string, envId: string, id: string, updates: Partial<AttentionPoint>): Promise<void> {
    const docRef = doc(this.getApCollection(userId, envId), id);
    const persistenceUpdates: any = { ...updates, updatedAt: serverTimestamp() };
    if (updates.followUpDate) persistenceUpdates.followUpDate = Timestamp.fromDate(updates.followUpDate);
    await updateDoc(docRef, persistenceUpdates);
  }

  async deleteAttentionPoint(userId: string, envId: string, id: string): Promise<void> {
    await deleteDoc(doc(this.getApCollection(userId, envId), id));
  }
}
