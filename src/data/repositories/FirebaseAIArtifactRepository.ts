import { 
  collection, 
  doc, 
  getDocs, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  Timestamp 
} from 'firebase/firestore';
import { db } from '../adapters/firebase';
import { AIArtifact, AIArtifactType } from '../../domain/entities/AIArtifact';

export interface AIArtifactRepository {
  getArtifacts(userId: string, envId: string, type?: AIArtifactType): Promise<AIArtifact[]>;
  createArtifact(userId: string, envId: string, artifact: Omit<AIArtifact, 'id' | 'createdAt'>): Promise<AIArtifact>;
}

export class FirebaseAIArtifactRepository implements AIArtifactRepository {
  private getCollection(userId: string, envId: string) {
    return collection(db, 'users', userId, 'environments', envId, 'aiArtifacts');
  }

  async getArtifacts(userId: string, envId: string, type?: AIArtifactType): Promise<AIArtifact[]> {
    let q = query(this.getCollection(userId, envId), orderBy('createdAt', 'desc'));
    if (type) {
      q = query(q, where('type', '==', type));
    }
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        type: data.type,
        dateRange: data.dateRange,
        content: data.content,
        citations: data.citations || [],
        createdAt: (data.createdAt as Timestamp).toDate(),
      };
    });
  }

  async createArtifact(userId: string, envId: string, artifact: Omit<AIArtifact, 'id' | 'createdAt'>): Promise<AIArtifact> {
    const docRef = await addDoc(this.getCollection(userId, envId), {
      ...artifact,
      createdAt: Timestamp.now(),
    });
    return {
      id: docRef.id,
      ...artifact,
      createdAt: new Date(),
    };
  }
}
