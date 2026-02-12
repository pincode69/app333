import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MyCatchesScreen from '../screens/MyCatches';

export type CatchesStackParamList = {
  catches: undefined;
};

const Stack = createNativeStackNavigator<CatchesStackParamList>();

export default function CatchesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="catches"
        component={MyCatchesScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

