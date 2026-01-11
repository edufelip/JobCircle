export type AIArtifactType = 'standup' | 'weekly_summary' | 'range_summary' | 'review_packet';

export interface AIArtifact {
  id: string;
  type: AIArtifactType;
  dateRange: {
    start: string; // yyyy-MM-dd
    end: string;
  };
  content: string;
  citations: string[]; // List of entryIds
  createdAt: Date;
}
