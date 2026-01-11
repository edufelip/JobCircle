import { 
  collection, 
  getDocs, 
  addDoc, 
  query, 
  orderBy, 
  Timestamp,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../adapters/firebase';
import { Person, WorkItem } from '../../domain/entities/Entities';

export class FirebaseEntityRepository {
  private getPeopleCollection(userId: string, envId: string) {
    return collection(db, 'users', userId, 'environments', envId, 'people');
  }

  private getWorkItemsCollection(userId: string, envId: string) {
    return collection(db, 'users', userId, 'environments', envId, 'workItems');
  }

  async getPeople(userId: string, envId: string): Promise<Person[]> {
    const q = query(this.getPeopleCollection(userId, envId), orderBy('name', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name,
        role: data.role,
        notes: data.notes,
        createdAt: (data.createdAt as Timestamp).toDate(),
      };
    });
  }

  async createPerson(userId: string, envId: string, person: Omit<Person, 'id' | 'createdAt'>): Promise<Person> {
    const docRef = await addDoc(this.getPeopleCollection(userId, envId), {
      ...person,
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, ...person, createdAt: new Date() };
  }

  async getWorkItems(userId: string, envId: string): Promise<WorkItem[]> {
    const q = query(this.getWorkItemsCollection(userId, envId), orderBy('title', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        title: data.title,
        status: data.status,
        description: data.description,
        createdAt: (data.createdAt as Timestamp).toDate(),
      };
    });
  }

  async createWorkItem(userId: string, envId: string, item: Omit<WorkItem, 'id' | 'createdAt'>): Promise<WorkItem> {
    const docRef = await addDoc(this.getWorkItemsCollection(userId, envId), {
      ...item,
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, ...item, createdAt: new Date() };
  }
}
