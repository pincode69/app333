import { FishingTrip, FishingLocation } from './types';
import { AchievFirstIceIcon } from './components/icon/AchievFirstIceIcon';
import { AchievFirstCatchIcon } from './components/icon/AchievFirstCatchIcon';
import { AchievExplorerIcon } from './components/icon/AchievExplorerIcon';
import { AchievSafetyIcon } from './components/icon/AchievSafetyIcon';
import { AchievMasterAnglerIcon } from './components/icon/AchievMasterAnglerIcon';
import { AchievWinterWarriorIcon } from './components/icon/AchievWinterWarriorIcon';
import React from 'react';

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string; // Keep for backward compatibility
  IconComponent: React.ComponentType<{ color?: string }>;
};

export const allAchievements: Achievement[] = [
  {
    id: 'first_trip',
    title: 'First Ice Fishing Trip',
    description: 'Planned your first ice fishing trip',
    icon: '🧊',
    IconComponent: AchievFirstIceIcon,
  },
  {
    id: 'first_catch',
    title: 'First Catch',
    description: 'Caught your first fish through the ice',
    icon: '🎣',
    IconComponent: AchievFirstCatchIcon,
  },
  {
    id: 'ten_locations',
    title: 'Explorer',
    description: 'Marked 10 fishing locations on the map',
    icon: '🗺️',
    IconComponent: AchievExplorerIcon,
  },
  {
    id: 'safety_first',
    title: 'Safety First',
    description: 'Completed 5 trips with full safety checklist',
    icon: '🛡️',
    IconComponent: AchievSafetyIcon,
  },
  {
    id: 'master_angler',
    title: 'Master Angler',
    description: 'Caught 50 fish total',
    icon: '👑',
    IconComponent: AchievMasterAnglerIcon,
  },
  {
    id: 'winter_warrior',
    title: 'Winter Warrior',
    description: 'Completed 10 ice fishing trips',
    icon: '⛄',
    IconComponent: AchievWinterWarriorIcon,
  },
];

export const checkAchievements = (trips: FishingTrip[], locations: FishingLocation[]): Set<string> => {
  const unlocked = new Set<string>();

  // First Trip - at least one trip exists
  if (trips.length > 0) {
    unlocked.add('first_trip');
  }

  // First Catch - at least one catch recorded
  const totalCatches = trips.reduce((sum, trip) => sum + trip.catches.length, 0);
  if (totalCatches > 0) {
    unlocked.add('first_catch');
  }

  // 10 Locations - marked 10 locations on map
  if (locations.length >= 10) {
    unlocked.add('ten_locations');
  }

  // Safety First - 5 trips with all required safety items checked
  const safeTrips = trips.filter(trip => {
    const requiredItems = trip.safetyChecklist.filter(item => item.required);
    return requiredItems.every(item => item.checked);
  });
  if (safeTrips.length >= 5) {
    unlocked.add('safety_first');
  }

  // Master Angler - 50 total catches
  if (totalCatches >= 50) {
    unlocked.add('master_angler');
  }

  // Winter Warrior - 10 completed trips
  const completedTrips = trips.filter(trip => trip.status === 'completed');
  if (completedTrips.length >= 10) {
    unlocked.add('winter_warrior');
  }

  return unlocked;
};

