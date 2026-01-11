import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Theme } from '../../shared/Theme';

const MOODS = [
  { label: 'High', value: 'high', emoji: '🔥', color: '#FF5722' },
  { label: 'Good', value: 'good', emoji: '😊', color: '#4CAF50' },
  { label: 'Tired', value: 'tired', emoji: '😴', color: '#2196F3' },
  { label: 'Blocked', value: 'blocked', emoji: '🚧', color: '#FF9800' },
  { label: 'Down', value: 'down', emoji: '😔', color: '#9E9E9E' },
];

interface MoodEnergySelectorProps {
  selectedMood?: string;
  onSelect: (mood: string) => void;
}

export const MoodEnergySelector = ({ selectedMood, onSelect }: MoodEnergySelectorProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>How is your energy today?</Text>
      <View style={styles.moodGrid}>
        {MOODS.map((mood) => {
          const isSelected = selectedMood === mood.value;
          return (
            <TouchableOpacity
              key={mood.value}
              onPress={() => onSelect(mood.value)}
              style={[
                styles.moodItem,
                isSelected && { backgroundColor: mood.color + '20', borderColor: mood.color }
              ]}
              testID={`mood-${mood.value}`}
            >
              <Text style={[styles.emoji, isSelected && styles.selectedEmoji]}>{mood.emoji}</Text>
              <Text style={[styles.label, isSelected && { color: mood.color, fontWeight: 'bold' }]}>
                {mood.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Theme.spacing.md,
    backgroundColor: Theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.divider,
  },
  title: {
    ...Theme.typography.caption,
    color: Theme.colors.textSecondary,
    fontWeight: 'bold',
    marginBottom: Theme.spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  moodGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  moodItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 2,
    borderColor: 'transparent',
    marginHorizontal: 2,
  },
  emoji: {
    fontSize: 24,
    marginBottom: 4,
    opacity: 0.6,
  },
  selectedEmoji: {
    opacity: 1,
    transform: [{ scale: 1.2 }],
  },
  label: {
    fontSize: 10,
    color: Theme.colors.textTertiary,
  }
});
