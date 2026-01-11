import { Environment } from '../entities/Environment';

export interface EnvironmentRepository {
  getEnvironments(userId: string): Promise<Environment[]>;
  createEnvironment(userId: string, env: Omit<Environment, 'id' | 'createdAt'>): Promise<Environment>;
  updateEnvironment(userId: string, envId: string, updates: Partial<Environment>): Promise<void>;
  deleteEnvironment(userId: string, envId: string): Promise<void>;
  subscribeToEnvironments(userId: string, callback: (envs: Environment[]) => void): () => void;
}
