import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useEnvironment } from '../context/EnvironmentContext';
import { FirebaseImpactRepository } from '../../data/repositories/FirebaseImpactRepository';
import { Accomplishment, AttentionPoint } from '../../domain/entities/Impact';
import { Award, AlertCircle, ChevronRight, FileText } from 'lucide-react-native';
import { format } from 'date-fns';
import { ExportService } from '../../shared/ExportService';
import { Theme } from '../../shared/Theme';

import { useDeps } from '../context/DependencyContext';

export const AccomplishmentsScreen = () => {
  const { impactRepo } = useDeps();
  const { user } = useAuth();
...
    const fetchData = async () => {
      setLoading(true);
      try {
        const [accs, aps] = await Promise.all([
          impactRepo.getAccomplishments(user.id, currentEnvironment.id),
          impactRepo.getAttentionPoints(user.id, currentEnvironment.id)
        ]);
        setAccomplishments(accs);
...
      } catch (error) {
        console.error('Failed to fetch impact data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, currentEnvironment]);

  const renderAccomplishment = ({ item }: { item: Accomplishment }) => (
    <TouchableOpacity style={styles.card}>
      <View style={styles.cardHeader}>
        <Award size={20} color="#4CAF50" />
        <Text style={styles.cardDate}>{format(item.date, 'MMM d, yyyy')}</Text>
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardDesc} numberOfLines={2}>{item.description}</Text>
    </TouchableOpacity>
  );

  const renderAttentionPoint = ({ item }: { item: AttentionPoint }) => (
    <TouchableOpacity style={styles.card}>
      <View style={styles.cardHeader}>
        <AlertCircle size={20} color={item.severity === 'high' ? '#F44336' : '#FF9800'} />
        <Text style={[styles.statusBadge, { backgroundColor: item.status === 'resolved' ? '#E8F5E9' : '#FFF3E0' }]}>
          {item.status.toUpperCase()}
        </Text>
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardDesc} numberOfLines={2}>{item.description}</Text>
    </TouchableOpacity>
  );

  const handleExport = () => {
    if (!currentEnvironment) return;
    
    Alert.alert(
      'Export Review',
      'Choose your preferred format',
      [
        {
          text: 'Markdown (Basic)',
          onPress: () => ExportService.exportToMarkdown(currentEnvironment.name, accomplishments, attentionPoints),
        },
        {
          text: 'PDF (Review Packet)',
          onPress: () => ExportService.exportToPDF(currentEnvironment.name, accomplishments, attentionPoints),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Review Toolkit</Text>
        <TouchableOpacity 
          style={styles.exportButton} 
          onPress={handleExport}
          testID="exportPacketButton"
        >
          <FileText size={18} color={Theme.colors.primary} />
          <Text style={styles.exportButtonText}>Export Packet</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'accomplishments' && styles.activeTab]} 
          onPress={() => setActiveTab('accomplishments')}
        >
          <Text style={[styles.tabText, activeTab === 'accomplishments' && styles.activeTabText]}>
            Accomplishments ({accomplishments.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'attention' && styles.activeTab]} 
          onPress={() => setActiveTab('attention')}
        >
          <Text style={[styles.tabText, activeTab === 'attention' && styles.activeTabText]}>
            Attention Points ({attentionPoints.length})
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={(activeTab === 'accomplishments' ? accomplishments : attentionPoints) as any[]}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (activeTab === 'accomplishments' 
          ? renderAccomplishment({ item: item as Accomplishment }) 
          : renderAttentionPoint({ item: item as AttentionPoint })
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No items found. Promote entries from the calendar to see them here.</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Theme.shadows.sm,
  },
  headerTitle: {
    ...Theme.typography.h2,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Theme.colors.primary,
  },
  exportButtonText: {
    color: Theme.colors.primary,
    fontWeight: 'bold',
    marginLeft: Theme.spacing.sm,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Theme.colors.surface,
    paddingHorizontal: Theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.divider,
  },
  tab: {
    flex: 1,
    paddingVertical: Theme.spacing.md,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: Theme.colors.primary,
  },
  tabText: {
    ...Theme.typography.caption,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  activeTabText: {
    color: Theme.colors.primary,
  },
  list: {
    padding: Theme.spacing.md,
  },
  card: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    ...Theme.shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  cardDate: {
    ...Theme.typography.caption,
    color: Theme.colors.textTertiary,
  },
  cardTitle: {
    ...Theme.typography.h3,
    fontSize: 16,
    marginBottom: 4,
  },
  cardDesc: {
    ...Theme.typography.body,
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 20,
  },
  statusBadge: {
    ...Theme.typography.caption,
    fontWeight: 'bold',
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: Theme.borderRadius.sm,
    color: Theme.colors.warning,
  },
  emptyContainer: {
    padding: Theme.spacing.xxl,
    alignItems: 'center',
  },
  emptyText: {
    ...Theme.typography.body,
    textAlign: 'center',
    color: Theme.colors.textTertiary,
    lineHeight: 22,
  }
});

