
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';

import CareerNavigator from './src/modules/career/CareerNavigator';
import FinanceDashboard from './src/modules/finance/screens/FinanceDashboard';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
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
      </Stack.Navigator>
    </NavigationContainer>
  );
}
