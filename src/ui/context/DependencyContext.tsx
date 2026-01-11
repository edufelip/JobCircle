import React, { createContext, useContext } from 'react';
import { FirebaseAuthRepository } from '../../data/repositories/FirebaseAuthRepository';
import { FirebaseEnvironmentRepository } from '../../data/repositories/FirebaseEnvironmentRepository';
import { FirebaseWorkTimelineRepository } from '../../data/repositories/FirebaseWorkTimelineRepository';
import { FirebaseImpactRepository } from '../../data/repositories/FirebaseImpactRepository';
import { FirebaseAIChatRepository } from '../../data/repositories/FirebaseAIChatRepository';
import { FirebaseAIArtifactRepository } from '../../data/repositories/FirebaseAIArtifactRepository';
import { FirebaseEntityRepository } from '../../data/repositories/FirebaseEntityRepository';

// Interfaces
import { AuthRepository } from '../../domain/repositories/AuthRepository';
import { EnvironmentRepository } from '../../domain/repositories/EnvironmentRepository';
import { DailyLogRepository, EntryRepository } from '../../domain/repositories/WorkTimelineRepository';
import { AccomplishmentRepository, AttentionPointRepository } from '../../domain/repositories/ImpactRepository';
import { AIChatRepository } from '../../domain/repositories/AIChatRepository';
import { AIArtifactRepository } from '../../data/repositories/FirebaseAIArtifactRepository'; // Adjust if interface is in domain

interface Dependencies {
  authRepo: AuthRepository;
  envRepo: EnvironmentRepository;
  timelineRepo: DailyLogRepository & EntryRepository;
  impactRepo: AccomplishmentRepository & AttentionPointRepository;
  chatRepo: AIChatRepository;
  artifactRepo: AIArtifactRepository;
  entityRepo: FirebaseEntityRepository;
}

const DependencyContext = createContext<Dependencies | undefined>(undefined);

export const DependencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const deps: Dependencies = {
    authRepo: new FirebaseAuthRepository(),
    envRepo: new FirebaseEnvironmentRepository(),
    timelineRepo: new FirebaseWorkTimelineRepository(),
    impactRepo: new FirebaseImpactRepository(),
    chatRepo: new FirebaseAIChatRepository(),
    artifactRepo: new FirebaseAIArtifactRepository(),
    entityRepo: new FirebaseEntityRepository(),
  };

  return (
    <DependencyContext.Provider value={deps}>
      {children}
    </DependencyContext.Provider>
  );
};

export const useDeps = () => {
  const context = useContext(DependencyContext);
  if (context === undefined) {
    throw new Error('useDeps must be used within a DependencyProvider');
  }
  return context;
};
