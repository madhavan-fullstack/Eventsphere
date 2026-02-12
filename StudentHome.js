

javascript
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { COLORS } from '../../constants/colors';
import { EVENTS_DATA } from '../../data/eventsData';

export default function StudentHome() {
  const [events, setEvents] = useState(EVENTS_DATA);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Tech', 'Cultural', 'Sports'];

  const filteredEvents =
    selectedCategory === 'All'
      ? events
      : events.filter((event) => event.category === selectedCategory);

  const handleRegister = (eventId) => {
    setEvents(
      events.map((event) =>
        event.id === eventId
          ? { ...event, registered: !event.registered }
          : event
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Upcoming Events</Text>
          <Text style={styles.subtitle}>Discover and join events</Text>
        </View>

        <View style={styles.categoryContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryButtonText,
                  selectedCategory === category &&
                    styles.categoryButtonTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filteredEvents.map((event) => (
          <View key={event.id} style={styles.eventCard}>
            <View style={styles.eventHeader}>
              <View>
                <Text style={styles.eventTitle}>{event.name}</Text>
                <Text style={styles.eventDate}>{event.date}</Text>
              </View>
              <View
                style={[
                  styles.categoryBadge,
                  {
                    backgroundColor:
                      event.category === 'Tech'
                        ? '#E3F2FD'
                        : event.category === 'Cultural'
                        ? '#F3E5F5'
                        : '#E8F5E9',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryBadgeText,
                    {
                      color:
                        event.category === 'Tech'
                          ? COLORS.primary
                          : event.category === 'Cultural'
                          ? '#9C27B0'
                          : '#4CAF50',
                    },
                  ]}
                >
                  {event.category}
                </Text>
              </View>
            </View>

            <Text style={styles.eventDescription}>{event.description}</Text>

            <View style={styles.eventFooter}>
              <Text style={styles.attendees}>{event.attendees} registered</Text>
              <TouchableOpacity
                style={[
                  styles.registerButton,
                  event.registered && styles.registerButtonActive,
                ]}
                onPress={() => handleRegister(event.id)}
              >
                <Text
                  style={[
                    styles.registerButtonText,
                    event.registered && styles.registerButtonTextActive,
                  ]}
                >
                  {event.registered ? 'Registered' : 'Register'}
                </Text>
              </TouchableOpacity>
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
  categoryContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  categoryButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  categoryButtonTextActive: {
    color: 'white',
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  eventDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  eventDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 12,
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attendees: {
    fontSize: 12,
    color: '#999',
  },
  registerButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  registerButtonActive: {
    backgroundColor: COLORS.primary,
  },
  registerButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  registerButtonTextActive: {
    color: 'white',
  },
});