import { Person, WorkItem } from '../entities/Entities';

export interface PersonRepository {
  getPeople(userId: string, envId: string): Promise<Person[]>;
  createPerson(userId: string, envId: string, person: Omit<Person, 'id' | 'createdAt'>): Promise<Person>;
}

export interface WorkItemRepository {
  getWorkItems(userId: string, envId: string): Promise<WorkItem[]>;
  createWorkItem(userId: string, envId: string, item: Omit<WorkItem, 'id' | 'createdAt'>): Promise<WorkItem>;
}
