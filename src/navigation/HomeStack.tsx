import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/Home';
import NewTripScreen from '../screens/NewTrip';
import TripScreen from '../screens/Trip';
import AllTripsScreen from '../screens/AllTrips';
import FinishedTripsScreen from '../screens/FinishedTrips';

export type HomeStackParamList = {
  home: undefined;
  newTrip: undefined;
  trip: { id: number };
  allTrips: undefined;
  finishedTrips: undefined;
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="newTrip"
        component={NewTripScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="trip"
        component={TripScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="allTrips"
        component={AllTripsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="finishedTrips"
        component={FinishedTripsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

