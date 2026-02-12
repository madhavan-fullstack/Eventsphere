javascript
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { COLORS } from '../../constants/colors';

export default function StudentMyEvents() {
  const myEvents = [
    {
      id: 1,
      name: 'TechFest 2024',
      date: 'March 25, 2024',
      time: '9:00 AM',
      location: 'Main Auditorium',
      status: 'Upcoming',
    },
    {
      id: 2,
      name: 'Web Development Workshop',
      date: 'March 20, 2024',
      time: '2:00 PM',
      location: 'Lab Building',
      status: 'Upcoming',
    },
    {
      id: 3,
      name: 'Annual Sports Day',
      date: 'March 15, 2024',
      time: '8:00 AM',
      location: 'Sports Ground',
      status: 'Completed',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>My Events</Text>
          <Text style={styles.subtitle}>
            {myEvents.filter((e) => e.status === 'Upcoming').length} upcoming
          </Text>
        </View>

        {myEvents.map((event) => (
          <View key={event.id} style={styles.eventCard}>
            <View style={styles.eventStatusBar}>
              <Text
                style={[
                  styles.statusBadge,
                  {
                    color:
                      event.status === 'Upcoming'
                        ? COLORS.primary
                        : '#999',
                  },
                ]}
              >
                {event.status}
              </Text>
            </View>

            <View style={styles.eventDetails}>
              <Text style={styles.eventName}>{event.name}</Text>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Date & Time:</Text>
                <Text style={styles.detailValue}>
                  {event.date} at {event.time}
                </Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Location:</Text>
                <Text style={styles.detailValue}>{event.location}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  eventCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  eventStatusBar: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  statusBadge: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  eventDetails: {
    padding: 16,
    paddingTop: 8,
  },
  eventName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  detailRow: {
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 13,
    color: '#333',
    lineHeight: 18,
  },
});