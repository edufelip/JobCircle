import { User as FirebaseUser } from 'firebase/auth';
import { User } from '../../domain/entities/User';

export class UserMapper {
  static toDomain(firebaseUser: FirebaseUser, isPremium: boolean = false): User {
    return {
      id: firebaseUser.uid,
      email: firebaseUser.email,
      displayName: firebaseUser.displayName,
      photoURL: firebaseUser.photoURL,
      isPremium,
    };
  }
}
