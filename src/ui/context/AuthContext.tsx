import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '../../domain/entities/User';
import { FirebaseAuthRepository } from '../../data/repositories/FirebaseAuthRepository';

import { useDeps } from './DependencyContext';
import { FeedbackService } from '../../shared/FeedbackService';

interface AuthContextType {
...
  const signInWithGoogle = async () => {
    try {
      await authRepo.signInWithGoogle();
      FeedbackService.success('Welcome back!');
    } catch (error) {
      console.error('Sign in failed', error);
      FeedbackService.error('Sign in failed', 'Could not authenticate with Google.');
    }
  };

  const signOut = async () => {
    try {
      await authRepo.signOut();
      FeedbackService.info('Signed out');
    } catch (error) {
      console.error('Sign out failed', error);
      FeedbackService.error('Sign out failed');
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
