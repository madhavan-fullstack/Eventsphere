javascript
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { COLORS } from '../../constants/colors';

export default function FacultyMyEvents({ navigation }) {
  const events = [
    {
      id: 1,
      name: 'TechFest 2024',
      date: 'March 25, 2024',
      registrations: 245,
      capacity: 300,
    },
    {
      id: 2,
      name: 'Web Development Workshop',
      date: 'March 20, 2024',
      registrations: 78,
      capacity: 100,
    },
    {
      id: 3,
      name: 'Annual Sports Day',
      date: 'March 15, 2024',
      registrations: 156,
      capacity: 200,
    },
  ];

  const getProgressPercentage = (registrations, capacity) => {
    return Math.round((registrations / capacity) * 100);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>My Events</Text>
          <Text style={styles.subtitle}>{events.length} events created</Text>
        </View>

        {events.map((event) => {
          const progressPercentage = getProgressPercentage(
            event.registrations,
            event.capacity
          );
          return (
            <View key={event.id} style={styles.eventCard}>
              <View style={styles.eventHeader}>
                <View>
                  <Text style={styles.eventName}>{event.name}</Text>
                  <Text style={styles.eventDate}>{event.date}</Text>
                </View>
              </View>

              <View style={styles.registrationContainer}>
                <View style={styles.registrationInfo}>
                  <Text style={styles.registrationText}>
                    {event.registrations} / {event.capacity} registered
                  </Text>
                  <Text style={styles.progressPercentage}>
                    {progressPercentage}% filled
                  </Text>
                </View>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${progressPercentage}%` },
                    ]}
                  />
                </View>
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity style={styles.viewButton}>
                  <Text style={styles.viewButtonText}>View Details</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.editButton}>
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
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
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  eventHeader: {
    marginBottom: 16,
  },
  eventName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  eventDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  registrationContainer: {
    marginBottom: 16,
  },
  registrationInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  registrationText: {
    fontSize: 13,
    color: '#666',
  },
  progressPercentage: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  viewButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  viewButtonText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '600',
  },
  editButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
  },
  editButtonText: {
    color: '#666',
    fontSize: 13,
    fontWeight: '600',
  },
});
