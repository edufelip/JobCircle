export type EnvironmentStatus = 'active' | 'archived' | 'deleted';

export interface Environment {
  id: string;
  name: string;
  roleTemplate: 'IC' | 'Manager-lite';
  status: EnvironmentStatus;
  createdAt: Date;
  archivedAt?: Date;
}
