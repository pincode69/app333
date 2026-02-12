import AsyncStorage from '@react-native-async-storage/async-storage';
import { FishingTrip, FishingLocation } from './types';

const TRIPS_KEY = '@fishing_trips_list';
const LOCATIONS_KEY = '@fishing_locations_list';

// Helper functions to serialize/deserialize dates
const serializeTrip = (trip: FishingTrip): any => ({
  ...trip,
  startDate: trip.startDate.toISOString(),
  endDate: trip.endDate.toISOString(),
  catches: trip.catches.map(catchItem => ({
    ...catchItem,
    time: catchItem.time.toISOString(),
  })),
});

const deserializeTrip = (trip: any): FishingTrip => ({
  ...trip,
  startDate: new Date(trip.startDate),
  endDate: new Date(trip.endDate),
  catches: trip.catches.map((catchItem: any) => ({
    ...catchItem,
    time: new Date(catchItem.time),
  })),
});

const serializeLocation = (location: FishingLocation): any => ({
  ...location,
  date: location.date.toISOString(),
  catches: location.catches?.map(catchItem => ({
    ...catchItem,
    time: catchItem.time.toISOString(),
  })),
});

const deserializeLocation = (location: any): FishingLocation => ({
  ...location,
  date: new Date(location.date),
  catches: location.catches?.map((catchItem: any) => ({
    ...catchItem,
    time: new Date(catchItem.time),
  })),
});

export const fishingManager = {
  // Trip management
  async getAllTrips(): Promise<FishingTrip[]> {
    try {
      const json = await AsyncStorage.getItem(TRIPS_KEY);
      if (!json) return [];
      const trips = JSON.parse(json);
      return trips.map(deserializeTrip);
    } catch (e) {
      console.error('Error reading fishing trips:', e);
      return [];
    }
  },

  async addTrip(newTrip: Omit<FishingTrip, 'id'>): Promise<FishingTrip[]> {
    try {
      const existing = await this.getAllTrips();
      const id = Date.now();
      const trip: FishingTrip = { id, ...newTrip };
      const updated = [...existing, trip];
      const serialized = updated.map(serializeTrip);
      await AsyncStorage.setItem(TRIPS_KEY, JSON.stringify(serialized));
      return updated;
    } catch (e) {
      console.error('Error saving new fishing trip:', e);
      return [];
    }
  },

  async updateTrip(id: number, updatedTrip: Partial<FishingTrip>): Promise<FishingTrip[]> {
    try {
      const existing = await this.getAllTrips();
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
      console.error('Error updating fishing trip:', e);
      return [];
    }
  },

  async removeTrip(id: number): Promise<FishingTrip[]> {
    try {
      const existing = await this.getAllTrips();
      const updated = existing.filter((t) => t.id !== id);
      const serialized = updated.map(serializeTrip);
      await AsyncStorage.setItem(TRIPS_KEY, JSON.stringify(serialized));
      return updated;
    } catch (e) {
      console.error('Error removing fishing trip:', e);
      return [];
    }
  },

  // Location management
  async getAllLocations(): Promise<FishingLocation[]> {
    try {
      const json = await AsyncStorage.getItem(LOCATIONS_KEY);
      if (!json) return [];
      const locations = JSON.parse(json);
      return locations.map(deserializeLocation);
    } catch (e) {
      console.error('Error reading fishing locations:', e);
      return [];
    }
  },

  async addLocation(newLocation: Omit<FishingLocation, 'id'>): Promise<FishingLocation[]> {
    try {
      const existing = await this.getAllLocations();
      const id = Date.now();
      const location: FishingLocation = { id, ...newLocation };
      const updated = [...existing, location];
      const serialized = updated.map(serializeLocation);
      await AsyncStorage.setItem(LOCATIONS_KEY, JSON.stringify(serialized));
      return updated;
    } catch (e) {
      console.error('Error saving new fishing location:', e);
      return [];
    }
  },

  async updateLocation(id: number, updatedLocation: Partial<FishingLocation>): Promise<FishingLocation[]> {
    try {
      const existing = await this.getAllLocations();
      const updated = existing.map(l => {
        if (l.id === id) {
          return { ...l, ...updatedLocation };
        }
        return l;
      });
      const serialized = updated.map(serializeLocation);
      await AsyncStorage.setItem(LOCATIONS_KEY, JSON.stringify(serialized));
      return updated;
    } catch (e) {
      console.error('Error updating fishing location:', e);
      return [];
    }
  },

  async removeLocation(id: number): Promise<FishingLocation[]> {
    try {
      const existing = await this.getAllLocations();
      const updated = existing.filter((l) => l.id !== id);
      const serialized = updated.map(serializeLocation);
      await AsyncStorage.setItem(LOCATIONS_KEY, JSON.stringify(serialized));
      return updated;
    } catch (e) {
      console.error('Error removing fishing location:', e);
      return [];
    }
  },

  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.removeItem(TRIPS_KEY);
      await AsyncStorage.removeItem(LOCATIONS_KEY);
    } catch (e) {
      console.error('Error clearing data:', e);
    }
  },
};

