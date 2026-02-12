import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GuidesScreen from '../screens/Guides';
import GuideScreen from '../screens/Guide';
import SurvivalScreen from '../screens/Survival';

export type GuidesStackParamList = {
  guides: undefined;
  guide: { id: number };
  survival: undefined;
};

const Stack = createNativeStackNavigator<GuidesStackParamList>();

export default function GuidesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="guides"
        component={GuidesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="guide"
        component={GuideScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="survival"
        component={SurvivalScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
