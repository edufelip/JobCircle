import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useEnvironment } from '../context/EnvironmentContext';
import { format, isAfter, parseISO, eachDayOfInterval, addDays } from 'date-fns';
import { WorkTimelineProvider } from '../context/WorkTimelineContext';
import { DayDetailView } from './DayDetailView';
import { Sparkles } from 'lucide-react-native';
import { SummaryModal } from '../components/SummaryModal';

export const CalendarScreen = () => {
  const [selectedStartDate, setSelectedStartDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [selectedEndDate, setSelectedEndDate] = useState<string | null>(null);
  const [isSummaryVisible, setIsSummaryVisible] = useState(false);
  const { currentEnvironment } = useEnvironment();

  const onDayPress = (day: any) => {
    if (!selectedEndDate && isAfter(parseISO(day.dateString), parseISO(selectedStartDate))) {
      setSelectedEndDate(day.dateString);
    } else {
      setSelectedStartDate(day.dateString);
      setSelectedEndDate(null);
    }
  };

  const markedDates = useMemo(() => {
    const marks: any = {
      [selectedStartDate]: { startingDay: true, color: '#007AFF', textColor: 'white' }
    };

    if (selectedEndDate) {
      marks[selectedEndDate] = { endingDay: true, color: '#007AFF', textColor: 'white' };
      
      const range = eachDayOfInterval({
        start: parseISO(selectedStartDate),
        end: parseISO(selectedEndDate)
      });

      range.forEach(date => {
        const ds = format(date, 'yyyy-MM-dd');
        if (ds !== selectedStartDate && ds !== selectedEndDate) {
          marks[ds] = { color: '#E3F2FD', textColor: '#007AFF' };
        }
      });
    } else {
      marks[selectedStartDate].selected = true;
    }

    return marks;
  }, [selectedStartDate, selectedEndDate]);

  const dateKey = selectedStartDate.replace(/-/g, '');

  return (
    <View style={styles.container}>
      <Calendar
        onDayPress={onDayPress}
        markingType={'period'}
        markedDates={markedDates}
        theme={{
          todayTextColor: '#007AFF',
        }}
      />
      
      <View style={styles.detailHeader}>
        <View>
          <Text style={styles.dateTitle}>
            {selectedEndDate 
              ? `${format(parseISO(selectedStartDate), 'MMM d')} - ${format(parseISO(selectedEndDate), 'MMM d, yyyy')}`
              : format(parseISO(selectedStartDate + 'T12:00:00'), 'MMMM d, yyyy')
            }
          </Text>
          <Text style={styles.envSubtitle}>{currentEnvironment?.name || 'No Environment'}</Text>
        </View>
        
        {selectedEndDate && (
          <TouchableOpacity 
            style={styles.summaryButton} 
            onPress={() => setIsSummaryVisible(true)}
            testID="generateSummaryButton"
          >
            <Sparkles size={18} color="#fff" />
            <Text style={styles.summaryButtonText}>Summary</Text>
          </TouchableOpacity>
        )}
      </View>

      {!selectedEndDate ? (
        <WorkTimelineProvider key={`${currentEnvironment?.id}-${dateKey}`} dateKey={dateKey}>
          <DayDetailView dateKey={dateKey} />
        </WorkTimelineProvider>
      ) : (
        <View style={styles.rangePlaceholder}>
          <Text style={styles.rangeText}>Range selected. Tap "Summary" to generate a report for this period.</Text>
        </View>
      )}

      {selectedEndDate && (
        <SummaryModal
          visible={isSummaryVisible}
          onClose={() => setIsSummaryVisible(false)}
          startDate={selectedStartDate}
          endDate={selectedEndDate}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  detailHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  envSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  summaryButton: {
    backgroundColor: '#6200EE',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  summaryButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 6,
  },
  rangePlaceholder: {
    flex: 1,
    padding: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  rangeText: {
    textAlign: 'center',
    color: '#666',
    lineHeight: 20,
  }
});

