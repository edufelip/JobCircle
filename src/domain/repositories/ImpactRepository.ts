import { Accomplishment, AttentionPoint } from '../entities/Impact';

export interface AccomplishmentRepository {
  getAccomplishments(userId: string, envId: string): Promise<Accomplishment[]>;
  createAccomplishment(userId: string, envId: string, acc: Omit<Accomplishment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Accomplishment>;
  updateAccomplishment(userId: string, envId: string, id: string, updates: Partial<Accomplishment>): Promise<void>;
  deleteAccomplishment(userId: string, envId: string, id: string): Promise<void>;
}

export interface AttentionPointRepository {
  getAttentionPoints(userId: string, envId: string): Promise<AttentionPoint[]>;
  createAttentionPoint(userId: string, envId: string, ap: Omit<AttentionPoint, 'id' | 'createdAt' | 'updatedAt'>): Promise<AttentionPoint>;
  updateAttentionPoint(userId: string, envId: string, id: string, updates: Partial<AttentionPoint>): Promise<void>;
  deleteAttentionPoint(userId: string, envId: string, id: string): Promise<void>;
}
