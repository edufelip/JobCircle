export interface Accomplishment {
  id: string;
  entryId?: string; // If promoted from an entry
  title: string;
  description: string;
  impactMetrics?: string;
  artifacts?: string[]; // URLs or references
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type AttentionPointSeverity = 'low' | 'medium' | 'high';
export type AttentionPointStatus = 'open' | 'mitigated' | 'resolved';

export interface AttentionPoint {
  id: string;
  entryId?: string;
  title: string;
  description: string;
  severity: AttentionPointSeverity;
  status: AttentionPointStatus;
  mitigationPlan?: string;
  followUpDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}
