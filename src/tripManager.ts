import AsyncStorage from '@react-native-async-storage/async-storage';
import { Trip } from './types';

const TRIPS_KEY = '@trips_list';

// Helper functions to serialize/deserialize dates
const serializeTrip = (trip: Trip): any => ({
  ...trip,
  startDate: trip.startDate.toISOString(),
  endDate: trip.endDate.toISOString(),
});

const deserializeTrip = (trip: any): Trip => ({
  ...trip,
  startDate: new Date(trip.startDate),
  endDate: new Date(trip.endDate),
});

export const tripManager = {
  async getAll(): Promise<Trip[]> {
    try {
      const json = await AsyncStorage.getItem(TRIPS_KEY);
      if (!json) return [];
      const trips = JSON.parse(json);
      return trips.map(deserializeTrip);
    } catch (e) {
      console.error('Error reading trips:', e);
      return [];
    }
  },

  async add(newTrip: Omit<Trip, 'id'>): Promise<Trip[]> {
    try {
      const existing = await this.getAll();
      const id = Date.now();
      const trip: Trip = { id, ...newTrip };
      const updated = [...existing, trip];
      const serialized = updated.map(serializeTrip);
      await AsyncStorage.setItem(TRIPS_KEY, JSON.stringify(serialized));
      return updated;
    } catch (e) {
      console.error('Error saving new trip:', e);
      return [];
    }
  },

  async update(id: number, updatedTrip: Partial<Trip>): Promise<Trip[]> {
    try {
      const existing = await this.getAll();
      const updated = existing.map(t => {
        if (t.id === id) {
          const merged = { ...t, ...updatedTrip };
          // Handle date updates if provided
          if (updatedTrip.startDate) {
            merged.startDate = updatedTrip.startDate instanceof Date 
              ? updatedTrip.startDate 
              : new Date(updatedTrip.startDate);
          }
          if (updatedTrip.endDate) {
            merged.endDate = updatedTrip.endDate instanceof Date 
              ? updatedTrip.endDate 
              : new Date(updatedTrip.endDate);
          }
          return merged;
        }
        return t;
      });
      const serialized = updated.map(serializeTrip);
      await AsyncStorage.setItem(TRIPS_KEY, JSON.stringify(serialized));
      return updated;
    } catch (e) {
      console.error('Error updating trip:', e);
      return [];
    }
  },

  async remove(id: number): Promise<Trip[]> {
    try {
      const existing = await this.getAll();
      const updated = existing.filter((t) => t.id !== id);
      const serialized = updated.map(serializeTrip);
      await AsyncStorage.setItem(TRIPS_KEY, JSON.stringify(serialized));
      return updated;
    } catch (e) {
      console.error('Error removing trip:', e);
      return [];
    }
  },

  async clear(): Promise<void> {
    try {
      await AsyncStorage.removeItem(TRIPS_KEY);
    } catch (e) {
      console.error('Error clearing trips:', e);
    }
  },
};

