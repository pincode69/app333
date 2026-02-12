import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStack from './src/navigation/HomeStack';
import MapScreen from './src/screens/Map';
import GuidesStack from './src/navigation/GuidesStack';
import PackStack from './src/navigation/PackStack';
import CatchesStack from './src/navigation/CatchesStack';

const Tab = createBottomTabNavigator();

function RootTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: { display: 'none' },
        headerShown: false
      }}
    >
      <Tab.Screen name="home" component={HomeStack} />
      <Tab.Screen name="pack" component={PackStack} options={{ tabBarLabel: 'pack' }} />
      <Tab.Screen name="map" component={MapScreen} />
      <Tab.Screen name="guides" component={GuidesStack} options={{ tabBarLabel: 'guides' }} />
      <Tab.Screen name="catches" component={CatchesStack} options={{ tabBarLabel: 'catches' }} />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  return (
    <NavigationContainer>
      <RootTabs />
    </NavigationContainer>
  );
}

export default RootNavigator;
