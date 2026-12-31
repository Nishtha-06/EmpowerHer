
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';

import CareerNavigator from './src/modules/career/CareerNavigator';
import FinanceDashboard from './src/modules/finance/screens/FinanceDashboard';
import SafetyModule from './src/modules/safety/SafetyModule';

const Stack = createNativeStackNavigator();

const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL || null;
const userId = process.env.EXPO_PUBLIC_USER_ID || null;

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Welcome"
          screenOptions={{ animation: 'slide_from_right' }}
        >
          <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="Career"
            component={CareerNavigator}
            options={{ title: 'Career Development' }}
          />

          <Stack.Screen
            name="Finance"
            component={FinanceDashboard}
            options={{ title: 'Financial Literacy' }}
          />

          <Stack.Screen
            name="Safety"
            options={{ title: 'Personal Safety' }}
          >
            {(props) => (
              <SafetyModule
                {...props}
                apiBaseUrl={apiBaseUrl}
                userId={userId}
              />
            )}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
