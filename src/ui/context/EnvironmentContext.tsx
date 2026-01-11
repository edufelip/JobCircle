import React, { createContext, useContext, useEffect, useState } from 'react';
import { Environment } from '../../domain/entities/Environment';
import { FirebaseEnvironmentRepository } from '../../data/repositories/FirebaseEnvironmentRepository';
import { useAuth } from './AuthContext';

import { useDeps } from './DependencyContext';

interface EnvironmentContextType {
...
const EnvironmentContext = createContext<EnvironmentContextType | undefined>(undefined);

export const EnvironmentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { envRepo } = useDeps();
  const { user } = useAuth();
  const [environments, setEnvironments] = useState<Environment[]>([]);
...
  const [currentEnvironment, setCurrentEnvironment] = useState<Environment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setEnvironments([]);
      setCurrentEnvironment(null);
      setLoading(false);
      return;
    }

    const unsubscribe = envRepo.subscribeToEnvironments(user.id, (envs) => {
      setEnvironments(envs);
      // Automatically select first environment if none selected
      if (envs.length > 0 && !currentEnvironment) {
        setCurrentEnvironment(envs[0]);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, [user, envRepo]);

  const createEnvironment = async (name: string, roleTemplate: 'IC' | 'Manager-lite') => {
    if (!user) return;
    const newEnv = await envRepo.createEnvironment(user.id, {
      name,
      roleTemplate,
      status: 'active'
    });
    setCurrentEnvironment(newEnv);
  };

  return (
    <EnvironmentContext.Provider 
      value={{ 
        environments, 
        currentEnvironment, 
        setCurrentEnvironment, 
        loading,
        createEnvironment 
      }}
    >
      {children}
    </EnvironmentContext.Provider>
  );
};

export const useEnvironment = () => {
  const context = useContext(EnvironmentContext);
  if (context === undefined) {
    throw new Error('useEnvironment must be used within an EnvironmentProvider');
  }
  return context;
};
