
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CareerHomeScreen from './screens/CareerHomeScreen';
import CareerAssessmentScreen from './screens/CareerAssessmentScreen';
import CareerRecommendationScreen from './screens/CareerRecommendationScreen';
import SkillDevelopmentScreen from './screens/SkillDevelopmentScreen';
import LearningRoadmapScreen from './screens/LearningRoadmapScreen';
import CareerProgressScreen from './screens/CareerProgressScreen';

const Stack = createNativeStackNavigator();

export default function CareerNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="CareerHome"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="CareerHome"
        component={CareerHomeScreen}
      />

      <Stack.Screen
        name="CareerAssessment"
        component={CareerAssessmentScreen}
      />

      <Stack.Screen
        name="CareerPaths"
        component={CareerRecommendationScreen}
      />

      <Stack.Screen
        name="SkillDevelopment"
        component={SkillDevelopmentScreen}
      />

      <Stack.Screen
        name="LearningRoadmap"
        component={LearningRoadmapScreen}
      />

      <Stack.Screen
        name="CareerProgress"
        component={CareerProgressScreen}
      />
    </Stack.Navigator>
  );
}
