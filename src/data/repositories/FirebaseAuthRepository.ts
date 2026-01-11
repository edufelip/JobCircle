import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  OAuthProvider, 
  signOut as firebaseSignOut, 
  onAuthStateChanged as firebaseOnAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { auth } from '../adapters/firebase';
import { AuthRepository } from '../../domain/repositories/AuthRepository';
import { User } from '../../domain/entities/User';
import { UserMapper } from '../mappers/UserMapper';

export class FirebaseAuthRepository implements AuthRepository {
  async getCurrentUser(): Promise<User | null> {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) return null;
    // In a real app, we'd fetch the isPremium status from Firestore or RevenueCat
    return UserMapper.toDomain(firebaseUser);
  }

  async signInWithGoogle(): Promise<User> {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    return UserMapper.toDomain(result.user);
  }

  async signInWithApple(): Promise<User> {
    const provider = new OAuthProvider('apple.com');
    const result = await signInWithPopup(auth, provider);
    return UserMapper.toDomain(result.user);
  }

  async signOut(): Promise<void> {
    await firebaseSignOut(auth);
  }

  onAuthStateChanged(callback: (user: User | null) => void): () => void {
    return firebaseOnAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        callback(UserMapper.toDomain(firebaseUser));
      } else {
        callback(null);
      }
    });
  }
}
