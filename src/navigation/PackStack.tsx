import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PackScreen from '../screens/Pack';
import TaskScreen from '../screens/Task';
import NewTaskScreen from '../screens/NewTask';

export type PackStackParamList = {
  pack: undefined;
  task: { id: number };
  newTask: undefined;
};

const Stack = createNativeStackNavigator<PackStackParamList>();

export default function PackStack() {

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="pack"
        component={PackScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="task"
        component={TaskScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="newTask"
        component={NewTaskScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
