import { DocumentData, QueryDocumentSnapshot, Timestamp } from 'firebase/firestore';
import { Accomplishment, AttentionPoint, AttentionPointSeverity, AttentionPointStatus } from '../../domain/entities/Impact';

export class ImpactMapper {
  static accomplishmentToDomain(doc: QueryDocumentSnapshot<DocumentData>): Accomplishment {
    const data = doc.data();
    return {
      id: doc.id,
      entryId: data.entryId,
      title: data.title,
      description: data.description,
      impactMetrics: data.impactMetrics,
      artifacts: data.artifacts || [],
      date: (data.date as Timestamp).toDate(),
      createdAt: (data.createdAt as Timestamp).toDate(),
      updatedAt: (data.updatedAt as Timestamp).toDate(),
    };
  }

  static attentionPointToDomain(doc: QueryDocumentSnapshot<DocumentData>): AttentionPoint {
    const data = doc.data();
    return {
      id: doc.id,
      entryId: data.entryId,
      title: data.title,
      description: data.description,
      severity: data.severity as AttentionPointSeverity,
      status: data.status as AttentionPointStatus,
      mitigationPlan: data.mitigationPlan,
      followUpDate: data.followUpDate ? (data.followUpDate as Timestamp).toDate() : undefined,
      createdAt: (data.createdAt as Timestamp).toDate(),
      updatedAt: (data.updatedAt as Timestamp).toDate(),
    };
  }

  static accomplishmentToPersistence(acc: Omit<Accomplishment, 'id' | 'createdAt' | 'updatedAt'>): any {
    return {
      ...acc,
      date: Timestamp.fromDate(acc.date),
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
  }

  static attentionPointToPersistence(ap: Omit<AttentionPoint, 'id' | 'createdAt' | 'updatedAt'>): any {
    return {
      ...ap,
      followUpDate: ap.followUpDate ? Timestamp.fromDate(ap.followUpDate) : null,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
  }
}
