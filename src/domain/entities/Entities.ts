export interface Person {
  id: string;
  name: string;
  role?: string;
  notes?: string;
  createdAt: Date;
}

export interface WorkItem {
  id: string;
  title: string;
  description?: string;
  status: 'active' | 'completed' | 'on-hold';
  createdAt: Date;
}
