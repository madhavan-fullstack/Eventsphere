javascript
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FacultyHome from '../screens/FacultyDashboard/FacultyHome';
import FacultyCreateEvent from '../screens/FacultyDashboard/FacultyCreateEvent';
import FacultyNotifications from '../screens/FacultyDashboard/FacultyNotifications';
import FacultyMyEvents from '../screens/FacultyDashboard/FacultyMyEvents';
import { COLORS } from '../constants/colors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function FacultyHomeStack({ onLogout }) {
  return (
    <Stack.Navigator
      screenOptions={{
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
      }}
    >
      <Stack.Screen
        name="FacultyHomeScreen"
        component={FacultyHome}
        options={{ title: 'My Events' }}
      />
      <Stack.Screen
        name="CreateEvent"
        component={FacultyCreateEvent}
        options={{
          title: 'Create Event',
          headerBackTitle: 'Back',
        }}
      />
    </Stack.Navigator>
  );
}

export default function FacultyNavigator({ onLogout }) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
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
      }}
    >
      <Tab.Screen
        name="FacultyHome"
        options={{
          title: 'Home',
          tabBarLabel: 'Home',
        }}
      >
        {(props) => <FacultyHomeStack {...props} onLogout={onLogout} />}
      </Tab.Screen>
      <Tab.Screen
        name="FacultyNotifications"
        component={FacultyNotifications}
        options={{
          title: 'Notifications',
          tabBarLabel: 'Notifications',
        }}
      />
      <Tab.Screen
        name="FacultyMyEvents"
        component={FacultyMyEvents}
        options={{
          title: 'My Events',
          tabBarLabel: 'My Events',
        }}
      />
    </Tab.Navigator>
  );
}
constants/colors.js
javascript
export const COLORS = {
  primary: '#4A90E2',
  secondary: '#333',
  background: '#F8F9FA',
  white: '#FFFFFF',
  border: '#E0E0E0',
  text: '#333',
  textLight: '#666',
  textLighter: '#999',
};
data/eventsData.js