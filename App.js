javascript
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './screens/LoginScreen';
import StudentNavigator from './navigation/StudentNavigator';
import FacultyNavigator from './navigation/FacultyNavigator';

const Stack = createStackNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  const handleLogin = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          <Stack.Screen
            name="Login"
            options={{ animationEnabled: false }}
          >
            {(props) => <LoginScreen {...props} onLogin={handleLogin} />}
          </Stack.Screen>
        ) : userRole === 'student' ? (
          <Stack.Screen
            name="StudentApp"
            options={{ animationEnabled: false }}
          >
            {(props) => (
              <StudentNavigator {...props} onLogout={handleLogout} />
            )}
          </Stack.Screen>
        ) : (
          <Stack.Screen
            name="FacultyApp"
            options={{ animationEnabled: false }}
          >
            {(props) => (
              <FacultyNavigator {...props} onLogout={handleLogout} />
            )}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}