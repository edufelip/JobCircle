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
  Timestamp
} from 'firebase/firestore';
import { db } from '../adapters/firebase';
import { EnvironmentRepository } from '../../domain/repositories/EnvironmentRepository';
import { Environment } from '../../domain/entities/Environment';
import { EnvironmentMapper } from '../mappers/EnvironmentMapper';

export class FirebaseEnvironmentRepository implements EnvironmentRepository {
  private getCollection(userId: string) {
    return collection(db, 'users', userId, 'environments');
  }

  async getEnvironments(userId: string): Promise<Environment[]> {
    const q = query(this.getCollection(userId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => EnvironmentMapper.toDomain(doc));
  }

  async createEnvironment(userId: string, env: Omit<Environment, 'id' | 'createdAt'>): Promise<Environment> {
    const docRef = await addDoc(this.getCollection(userId), {
      ...EnvironmentMapper.toPersistence(env),
      createdAt: Timestamp.now()
    });
    
    // We don't have the full object yet, so we'd normally fetch it or construct it
    return {
      id: docRef.id,
      ...env,
      createdAt: new Date()
    };
  }

  async updateEnvironment(userId: string, envId: string, updates: Partial<Environment>): Promise<void> {
    const docRef = doc(db, 'users', userId, 'environments', envId);
    const persistenceUpdates: any = { ...updates };
    if (updates.archivedAt) {
      persistenceUpdates.archivedAt = Timestamp.fromDate(updates.archivedAt);
    }
    await updateDoc(docRef, persistenceUpdates);
  }

  async deleteEnvironment(userId: string, envId: string): Promise<void> {
    const docRef = doc(db, 'users', userId, 'environments', envId);
    await deleteDoc(docRef);
  }

  subscribeToEnvironments(userId: string, callback: (envs: Environment[]) => void): () => void {
    const q = query(this.getCollection(userId), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const envs = snapshot.docs.map(doc => EnvironmentMapper.toDomain(doc));
      callback(envs);
    });
  }
}
