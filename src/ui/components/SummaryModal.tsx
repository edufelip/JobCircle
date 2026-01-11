import React, { useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, Share } from 'react-native';
import { X, Copy, Share2, Sparkles } from 'lucide-react-native';
import { format, parseISO } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import { useEnvironment } from '../context/EnvironmentContext';
import { FirebaseAIArtifactRepository } from '../../data/repositories/FirebaseAIArtifactRepository';
import { FirebaseWorkTimelineRepository } from '../../data/repositories/FirebaseWorkTimelineRepository';

interface SummaryModalProps {
  visible: boolean;
  onClose: () => void;
  startDate: string;
  endDate: string;
}

import { useDeps } from '../context/DependencyContext';

interface SummaryModalProps {
...
export const SummaryModal = ({ visible, onClose, startDate, endDate }: SummaryModalProps) => {
  const { artifactRepo, timelineRepo } = useDeps();
  const { user } = useAuth();
  const { currentEnvironment } = useEnvironment();
...
      await artifactRepo.createArtifact(user.id, currentEnvironment.id, {
        type: 'range_summary',
        dateRange: { start: startDate, end: endDate },
        content: mockSummary,
        citations: []
      });
...

      setSummary(mockSummary);
    } catch (error) {
      console.error('Failed to generate summary', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (summary) {
      await Share.share({ message: summary });
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.overlay}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>AI Summary</Text>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.body}>
            {!summary && !loading ? (
              <View style={styles.placeholder}>
                <Sparkles size={48} color="#6200EE" style={{ marginBottom: 16 }} />
                <Text style={styles.placeholderText}>
                  Generate a professional summary for the selected period.
                </Text>
                <TouchableOpacity 
                  style={styles.generateButton} 
                  onPress={generateSummary}
                  testID="aiGenerateButton"
                >
                  <Text style={styles.generateButtonText}>Generate with AI</Text>
                </TouchableOpacity>
              </View>
            ) : loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#6200EE" />
                <Text style={styles.loadingText}>Analyzing your work history...</Text>
              </View>
            ) : (
              <View style={styles.summaryContainer}>
                <Text style={styles.summaryText}>{summary}</Text>
              </View>
            )}
          </ScrollView>

          {summary && (
            <View style={styles.footer}>
              <TouchableOpacity style={styles.footerButton} onPress={handleShare}>
                <Share2 size={20} color="#6200EE" />
                <Text style={styles.footerButtonText}>Share</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.footerButton, styles.primaryFooterButton]} 
                onPress={onClose}
                testID="summaryDoneButton"
              >
                <Text style={styles.primaryFooterButtonText}>Done</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '80%',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  body: {
    flex: 1,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  placeholderText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    lineHeight: 24,
  },
  generateButton: {
    backgroundColor: '#6200EE',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 28,
  },
  generateButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  loadingText: {
    marginTop: 16,
    color: '#666',
  },
  summaryContainer: {
    backgroundColor: '#f5f5f5',
    padding: 20,
    borderRadius: 16,
  },
  summaryText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
  },
  footer: {
    flexDirection: 'row',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  footerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  footerButtonText: {
    color: '#6200EE',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  primaryFooterButton: {
    backgroundColor: '#6200EE',
    borderRadius: 12,
    marginLeft: 12,
  },
  primaryFooterButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});
