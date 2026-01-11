import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { User, Briefcase } from 'lucide-react-native';

interface TagSelectorProps {
  items: { id: string; name: string }[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  type: 'person' | 'work';
}

export const TagSelector = ({ items, selectedIds, onToggle, type }: TagSelectorProps) => {
  if (items.length === 0) return null;

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
      {items.map(item => {
        const isSelected = selectedIds.includes(item.id);
        return (
          <TouchableOpacity 
            key={item.id} 
            onPress={() => onToggle(item.id)}
            style={[
              styles.badge, 
              isSelected && styles.selectedBadge,
              { borderColor: type === 'person' ? '#E1BEE7' : '#B3E5FC' }
            ]}
          >
            {type === 'person' ? <User size={12} color={isSelected ? '#fff' : '#9C27B0'} /> : <Briefcase size={12} color={isSelected ? '#fff' : '#0288D1'} />}
            <Text style={[
              styles.label, 
              isSelected && styles.selectedLabel,
              { color: isSelected ? '#fff' : (type === 'person' ? '#9C27B0' : '#0288D1') }
            ]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 8,
    backgroundColor: '#fff',
  },
  selectedBadge: {
    backgroundColor: '#6200EE',
    borderColor: '#6200EE',
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 4,
  },
  selectedLabel: {
    color: '#fff',
  }
});
