javascript
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import StudentHome from '../screens/StudentDashboard/StudentHome';
import StudentNotifications from '../screens/StudentDashboard/StudentNotifications';
import StudentMyEvents from '../screens/StudentDashboard/StudentMyEvents';
import { COLORS } from '../constants/colors';

const Tab = createBottomTabNavigator();

export default function StudentNavigator({ onLogout }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerRight: () => (
          <TouchableOpacity
            onPress={onLogout}
            style={{ marginRight: 16, paddingVertical: 8, paddingHorizontal: 12 }}
          >
            <Text style={{ color: COLORS.primary, fontWeight: '600', fontSize: 14 }}>
              Logout
            </Text>
          </TouchableOpacity>
        ),
        headerShown: true,
        headerStyle: {
          backgroundColor: '#FFF',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 4,
          elevation: 3,
        },
        headerTintColor: '#333',
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 18,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: '#FFF',
          borderTopColor: '#E0E0E0',
          borderTopWidth: 1,
          paddingTop: 8,
          paddingBottom: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginBottom: 4,
        },
      })}
    >
      <Tab.Screen
        name="StudentHome"
        component={StudentHome}
        options={{
          title: 'Home',
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name="StudentNotifications"
        component={StudentNotifications}
        options={{
          title: 'Notifications',
          tabBarLabel: 'Notifications',
        }}
      />
      <Tab.Screen
        name="StudentMyEvents"
        component={StudentMyEvents}
        options={{
          title: 'My Events',
          tabBarLabel: 'My Events',
        }}
      />
    </Tab.Navigator>
  );
}