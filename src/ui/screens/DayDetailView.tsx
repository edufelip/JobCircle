import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, ScrollView, Alert } from 'react-native';
import { useWorkTimeline } from '../context/WorkTimelineContext';
import { useSubscription } from '../context/SubscriptionContext';
import { format } from 'date-fns';
import { Send, Plus, Award, AlertTriangle, MessageSquare, Mic, Square, Cloud, CloudSync } from 'lucide-react-native';
import { EntryClassification, Entry } from '../../domain/entities/WorkTimeline';
import { TagSelector } from '../components/TagSelector';
import { useVoiceRecorder } from '../../shared/hooks/useVoiceRecorder';
import { Theme } from '../../shared/Theme';
import { FeedbackService } from '../../shared/FeedbackService';
import { MoodEnergySelector } from '../components/MoodEnergySelector';

const CLASSIFICATIONS: { label: string, value: EntryClassification, color: string }[] = [
  { label: 'Win', value: 'win', color: '#4CAF50' },
  { label: 'Blocker', value: 'blocker', color: '#F44336' },
  { label: 'Learning', value: 'learning', color: '#2196F3' },
  { label: 'Meeting', value: 'meeting', color: '#9C27B0' },
  { label: 'Risk', value: 'risk', color: '#FF9800' },
  { label: 'Other', value: 'other', color: '#9E9E9E' },
];

export const DayDetailView = ({ dateKey }: { dateKey: string }) => {
  const { dailyLogs, entries, people, workItems, dayMetadata, addEntry, addDailyLog, promoteToAccomplishment, promoteToAttentionPoint, setMoodEnergy } = useWorkTimeline();
  const { isPremium } = useSubscription();
  const { isRecording, startRecording, stopRecording } = useVoiceRecorder();
  const [inputText, setInputText] = useState('');
  const [selectedClassification, setSelectedClassification] = useState<EntryClassification>('other');
  const [selectedPeople, setSelectedPeople] = useState<string[]>([]);
  const [selectedWorkItems, setSelectedWorkItems] = useState<string[]>([]);

  const handleSend = async () => {
    if (!inputText.trim()) return;
    const logId = dailyLogs[0]?.id || 'default';
    try {
      await addEntry(inputText, logId, dateKey, selectedClassification, selectedPeople, selectedWorkItems);
      FeedbackService.success('Entry added');
      setInputText('');
      setSelectedClassification('other');
      setSelectedPeople([]);
      setSelectedWorkItems([]);
    } catch (error) {
      FeedbackService.error('Failed to add entry');
    }
  };

  const handleVoiceToggle = async () => {
    if (isRecording) {
      const uri = await stopRecording();
      if (uri) {
        // Simulate Transcription
        setInputText(prev => prev + (prev ? ' ' : '') + "[Transcribed: Just finished the meeting with the team about the v1 launch.]");
      }
    } else {
      await startRecording();
    }
  };

  const handleAddLog = () => {
    if (!isPremium && dailyLogs.length >= 3) {
      Alert.alert(
        "Free Plan Limit",
        "You've reached the limit of 3 daily logs. Upgrade to Premium for unlimited logging.",
        [{ text: "OK" }]
      );
      return;
    }
    addDailyLog(`Log ${dailyLogs.length + 1}`, dateKey);
  };

  const promoteToAccomplishmentWithFeedback = async (entry: Entry) => {
    try {
      await promoteToAccomplishment(entry);
      FeedbackService.success('Promoted to Accomplishment 🏆');
    } catch (error) {
      FeedbackService.error('Promotion failed');
    }
  };

  const promoteToAttentionPointWithFeedback = async (entry: Entry) => {
    try {
      await promoteToAttentionPoint(entry);
      FeedbackService.success('Added to Attention Points ⚠️');
    } catch (error) {
      FeedbackService.error('Promotion failed');
    }
  };

  const renderEntry = (entry: Entry) => (
    <View key={entry.id} style={[styles.entryCard, { borderLeftColor: CLASSIFICATIONS.find(c => c.value === entry.classification)?.color || '#007AFF' }]}>
      <View style={styles.entryHeader}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.entryTime}>{format(entry.timestamp, 'HH:mm')} • {entry.classification}</Text>
          <Cloud size={12} color={Theme.colors.textTertiary} style={{ marginLeft: 6 }} />
        </View>
        <View style={styles.entryActions}>
          <TouchableOpacity 
            onPress={() => promoteToAccomplishmentWithFeedback(entry)} 
            style={styles.actionIcon}
            testID={`promote-accomplishment-${entry.id}`}
          >
            <Award size={16} color="#4CAF50" />
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => promoteToAttentionPointWithFeedback(entry)} 
            style={styles.actionIcon}
            testID={`promote-attention-${entry.id}`}
          >
            <AlertTriangle size={16} color="#FF9800" />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.entryText}>{entry.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <MoodEnergySelector 
        selectedMood={dayMetadata?.moodEnergy} 
        onSelect={setMoodEnergy} 
      />

      <FlatList
        data={dailyLogs}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <TouchableOpacity style={styles.emptyLogs} onPress={handleAddLog}>
            <Plus size={20} color="#007AFF" />
            <Text style={styles.emptyLogsText}>Create your first Daily Log</Text>
          </TouchableOpacity>
        }
        renderItem={({ item: log }) => (
          <View style={styles.logContainer}>
            <View style={styles.logHeader}>
              <Text style={styles.logTitle}>{log.title}</Text>
            </View>
            {entries.filter(e => e.dailyLogId === log.id).map(renderEntry)}
          </View>
        )}
      />

      <View style={styles.inputSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.classificationList}>
          {CLASSIFICATIONS.map(c => (
            <TouchableOpacity 
              key={c.value} 
              onPress={() => setSelectedClassification(c.value)}
              testID={`classification-${c.value}`}
              style={[
                styles.classificationBadge, 
                { backgroundColor: selectedClassification === c.value ? c.color : '#f0f0f0' }
              ]}
            >
              <Text style={[styles.classificationLabel, { color: selectedClassification === c.value ? '#fff' : '#666' }]}>
                {c.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        <TagSelector 
          type="person" 
          items={people.map(p => ({ id: p.id, name: p.name }))} 
          selectedIds={selectedPeople} 
          onToggle={(id) => setSelectedPeople(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])} 
        />
        <TagSelector 
          type="work" 
          items={workItems.map(w => ({ id: w.id, name: w.title }))} 
          selectedIds={selectedWorkItems} 
          onToggle={(id) => setSelectedWorkItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])} 
        />

        <View style={styles.inputArea}>
          <TouchableOpacity 
            style={[styles.voiceButton, isRecording && styles.recordingActive]} 
            onPress={handleVoiceToggle}
            testID="voiceButton"
          >
            {isRecording ? <Square size={20} color="#fff" /> : <Mic size={20} color={Theme.colors.primary} />}
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder={isRecording ? "Listening..." : "What did you do?"}
            value={inputText}
            onChangeText={setInputText}
            multiline
            testID="entryInput"
          />
          <TouchableOpacity 
            style={styles.sendButton} 
            onPress={handleSend}
            testID="sendButton"
          >
            <Send size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyLogs: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  emptyLogsText: {
    color: '#007AFF',
    marginLeft: 10,
    fontWeight: '600',
  },
  logContainer: {
    padding: 15,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  logTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  entryCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  entryTime: {
    fontSize: 12,
    color: Theme.colors.textTertiary,
  },
  entryActions: {
    flexDirection: 'row',
  },
  actionIcon: {
    marginLeft: 10,
    padding: 4,
  },
  entryText: {
    ...Theme.typography.body,
    fontSize: 15,
    color: Theme.colors.text,
  },
  inputSection: {
    backgroundColor: Theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.divider,
  },
  classificationList: {
    padding: 10,
    flexDirection: 'row',
  },
  classificationBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
  },
  classificationLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  inputArea: {
    flexDirection: 'row',
    padding: 15,
    paddingTop: 0,
    alignItems: 'center',
  },
  voiceButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    backgroundColor: Theme.colors.background,
  },
  recordingActive: {
    backgroundColor: Theme.colors.error,
  },
  input: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: Theme.colors.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  }
});