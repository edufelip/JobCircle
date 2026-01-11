import { DocumentData, QueryDocumentSnapshot, Timestamp } from 'firebase/firestore';
import { Environment } from '../../domain/entities/Environment';

export class EnvironmentMapper {
  static toDomain(doc: QueryDocumentSnapshot<DocumentData>): Environment {
    const data = doc.data();
    return {
      id: doc.id,
      name: data.name,
      roleTemplate: data.roleTemplate,
      status: data.status,
      createdAt: (data.createdAt as Timestamp).toDate(),
      archivedAt: data.archivedAt ? (data.archivedAt as Timestamp).toDate() : undefined,
    };
  }

  static toPersistence(env: Omit<Environment, 'id' | 'createdAt'>): any {
    return {
      name: env.name,
      roleTemplate: env.roleTemplate,
      status: env.status,
      createdAt: Timestamp.now(), // or pass it if editing
      archivedAt: env.archivedAt ? Timestamp.fromDate(env.archivedAt) : null,
    };
  }
}
