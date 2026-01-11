import React, { createContext, useContext, useEffect, useState } from 'react';
import { DailyLog, Entry, EntryClassification, DayMetadata } from '../../domain/entities/WorkTimeline';
import { Person, WorkItem } from '../../domain/entities/Entities';
import { FirebaseWorkTimelineRepository } from '../../data/repositories/FirebaseWorkTimelineRepository';
import { FirebaseImpactRepository } from '../../data/repositories/FirebaseImpactRepository';
import { FirebaseEntityRepository } from '../../data/repositories/FirebaseEntityRepository';
import { useAuth } from './AuthContext';
import { useEnvironment } from './EnvironmentContext';

import { useDeps } from './DependencyContext';
import { AddEntryUseCase } from '../../domain/use-cases/AddEntryUseCase';
import { PromoteEntryUseCase } from '../../domain/use-cases/PromoteEntryUseCase';

interface WorkTimelineContextType {
...
const WorkTimelineContext = createContext<WorkTimelineContextType | undefined>(undefined);

export const WorkTimelineProvider: React.FC<{ children: React.ReactNode, dateKey: string }> = ({ children, dateKey }) => {
  const { timelineRepo, impactRepo, entityRepo } = useDeps();
  const { user } = useAuth();
  const { currentEnvironment } = useEnvironment();
...
  const [dailyLogs, setDailyLogs] = useState<DailyLog[]>([]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [people, setPeople] = useState<Person[]>([]);
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);
  const [dayMetadata, setDayMetadata] = useState<DayMetadata | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !currentEnvironment) return;

    const fetchEntities = async () => {
      const [p, w] = await Promise.all([
        entityRepo.getPeople(user.id, currentEnvironment.id),
        entityRepo.getWorkItems(user.id, currentEnvironment.id)
      ]);
      setPeople(p);
      setWorkItems(w);
    };

    fetchEntities();

    const unsubscribeLogs = timelineRepo.subscribeToDailyLogs(
      user.id, 
      currentEnvironment.id, 
      dateKey, 
      setDailyLogs
    );

    const unsubscribeEntries = timelineRepo.subscribeToEntries(
      user.id, 
      currentEnvironment.id, 
      dateKey, 
      setEntries
    );

    const unsubscribeMetadata = timelineRepo.subscribeToDayMetadata(
      user.id,
      currentEnvironment.id,
      dateKey,
      setDayMetadata
    );

    return () => {
      unsubscribeLogs();
      unsubscribeEntries();
      unsubscribeMetadata();
    };
  }, [user, currentEnvironment, dateKey, timelineRepo, entityRepo]);

  const addEntry = async (
    text: string, 
    dailyLogId: string, 
    dateKey: string, 
    classification: EntryClassification = 'other',
    peopleIds: string[] = [],
    workItemIds: string[] = []
  ) => {
    if (!user || !currentEnvironment) return;
    const useCase = new AddEntryUseCase(timelineRepo);
    await useCase.execute({
      userId: user.id,
      envId: currentEnvironment.id,
      text,
      dailyLogId,
      dateKey,
      classification,
      peopleIds,
      workItemIds
    });
  };

  const setMoodEnergy = async (mood: string) => {
    if (!user || !currentEnvironment) return;
    await timelineRepo.updateDayMetadata(user.id, currentEnvironment.id, dateKey, {
      moodEnergy: mood
    });
  };

  const addDailyLog = async (title: string, dateKey: string) => {
    if (!user || !currentEnvironment) return;
    await timelineRepo.createDailyLog(user.id, currentEnvironment.id, dateKey, {
      title,
      order: dailyLogs.length
    });
  };

  const promoteToAccomplishment = async (entry: Entry) => {
    if (!user || !currentEnvironment) return;
    const useCase = new PromoteEntryUseCase(timelineRepo, impactRepo, impactRepo);
    await useCase.toAccomplishment(user.id, currentEnvironment.id, entry);
  };

  const promoteToAttentionPoint = async (entry: Entry) => {
    if (!user || !currentEnvironment) return;
    const useCase = new PromoteEntryUseCase(timelineRepo, impactRepo, impactRepo);
    await useCase.toAttentionPoint(user.id, currentEnvironment.id, entry);
  };

  return (
    <WorkTimelineContext.Provider value={{ 
      dailyLogs, 
      entries, 
      people,
      workItems,
      dayMetadata,
      loading, 
      addEntry, 
      addDailyLog,
      promoteToAccomplishment,
      promoteToAttentionPoint,
      setMoodEnergy
    }}>
      {children}
    </WorkTimelineContext.Provider>
  );
};

export const useWorkTimeline = () => {
  const context = useContext(WorkTimelineContext);
  if (context === undefined) {
    throw new Error('useWorkTimeline must be used within a WorkTimelineProvider');
  }
  return context;
};