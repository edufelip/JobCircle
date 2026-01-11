import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useEnvironment } from '../context/EnvironmentContext';
import { EnvironmentSwitcher } from '../components/EnvironmentSwitcher';
import { FirebaseWorkTimelineRepository } from '../../data/repositories/FirebaseWorkTimelineRepository';
import { FirebaseImpactRepository } from '../../data/repositories/FirebaseImpactRepository';
import { Award, Zap, Target, Lightbulb } from 'lucide-react-native';
import { format } from 'date-fns';
import { Theme } from '../../shared/Theme';
import { useDeps } from '../context/DependencyContext';

export const HomeScreen = () => {
  const { timelineRepo, impactRepo } = useDeps();
  const { user } = useAuth();
  const { currentEnvironment } = useEnvironment();
  const [stats, setStats] = useState({ entries: 0, accomplishments: 0, attentionPoints: 0 });
  const [tip, setTip] = useState('');

  const TIPS = [
    "Promote your best 'Wins' to 'Accomplishments' to make your performance review a breeze.",
    "Try generating a 'Standup' summary before your morning meeting.",
    "Consistent daily logging helps the AI give you better insights over time.",
    "Don't forget to track blockers; they are essential for showing impact when resolving risks."
  ];

  useEffect(() => {
    setTip(TIPS[Math.floor(Math.random() * TIPS.length)]);
    
    if (!user || !currentEnvironment) return;

    const fetchStats = async () => {
      // In a real app, you'd use a cloud function or counter for efficiency
      // For v1, we'll just fetch current state
      const accs = await impactRepo.getAccomplishments(user.id, currentEnvironment.id);
      const aps = await impactRepo.getAttentionPoints(user.id, currentEnvironment.id);
      
      setStats({
        entries: 0, // Placeholder as entries are per-day
        accomplishments: accs.length,
        attentionPoints: aps.length
      });
    };

    fetchStats();
  }, [user, currentEnvironment]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {user?.displayName?.split(' ')[0] || 'there'}</Text>
        <EnvironmentSwitcher />
      </View>

      <View style={styles.content}>
        <View style={styles.tipCard}>
          <View style={styles.tipHeader}>
            <Lightbulb size={20} color={Theme.colors.warning} />
            <Text style={styles.tipTitle}>Daily Tip</Text>
          </View>
          <Text style={styles.tipText}>{tip}</Text>
        </View>

        <Text style={styles.sectionTitle}>Environment Overview</Text>
        
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Award size={24} color={Theme.colors.success} />
            <Text style={styles.statValue}>{stats.accomplishments}</Text>
            <Text style={styles.statLabel}>Wins</Text>
          </View>
          <View style={styles.statBox}>
            <Target size={24} color={Theme.colors.warning} />
            <Text style={styles.statValue}>{stats.attentionPoints}</Text>
            <Text style={styles.statLabel}>Attention</Text>
          </View>
          <View style={styles.statBox}>
            <Zap size={24} color={Theme.colors.primary} />
            <Text style={styles.statValue}>Free</Text>
            <Text style={styles.statLabel}>Plan</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.actionCard}>
          <View>
            <Text style={styles.actionTitle}>Prepare for Review</Text>
            <Text style={styles.actionDesc}>Generate your impact summary</Text>
          </View>
          <ChevronRight size={20} color={Theme.colors.textTertiary} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// Helper for the chevron
const ChevronRight = ({ size, color }: { size: number, color: string }) => (
  <View style={{ width: size, height: size, borderTopWidth: 2, borderRightWidth: 2, borderColor: color, transform: [{ rotate: '45deg' }] }} />
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border,
  },
  greeting: {
    ...Theme.typography.h1,
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
  },
  content: {
    padding: Theme.spacing.lg,
  },
  tipCard: {
    backgroundColor: '#FFF9C4', // Specific tip yellow
    padding: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.xl,
    marginBottom: Theme.spacing.xl,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  tipTitle: {
    ...Theme.typography.caption,
    fontWeight: 'bold',
    color: '#F57F17',
    marginLeft: Theme.spacing.sm,
  },
  tipText: {
    ...Theme.typography.body,
    color: '#5D4037',
    lineHeight: 22,
  },
  sectionTitle: {
    ...Theme.typography.h3,
    marginBottom: Theme.spacing.md,
    color: Theme.colors.text,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.xl,
  },
  statBox: {
    backgroundColor: Theme.colors.surface,
    width: (Dimensions.get('window').width - (Theme.spacing.lg * 2 + Theme.spacing.md * 2)) / 3,
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.xl,
    alignItems: 'center',
    ...Theme.shadows.sm,
  },
  statValue: {
    ...Theme.typography.h3,
    marginTop: Theme.spacing.sm,
    color: Theme.colors.text,
  },
  statLabel: {
    ...Theme.typography.caption,
    color: Theme.colors.textSecondary,
    marginTop: 2,
  },
  actionCard: {
    backgroundColor: Theme.colors.surface,
    padding: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Theme.shadows.sm,
  },
  actionTitle: {
    ...Theme.typography.h3,
    fontSize: 16,
    color: Theme.colors.text,
  },
  actionDesc: {
    ...Theme.typography.caption,
    color: Theme.colors.textSecondary,
    marginTop: 2,
  }
});