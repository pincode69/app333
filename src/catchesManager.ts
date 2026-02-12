import AsyncStorage from '@react-native-async-storage/async-storage';
import { MyCatch } from './types';

const CATCHES_KEY = '@my_catches_list';

export const catchesManager = {
  async getAll(): Promise<MyCatch[]> {
    try {
      const data = await AsyncStorage.getItem(CATCHES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading catches:', error);
      return [];
    }
  },

  async saveAll(catches: MyCatch[]): Promise<void> {
    try {
      await AsyncStorage.setItem(CATCHES_KEY, JSON.stringify(catches));
    } catch (error) {
      console.error('Error saving catches:', error);
    }
  },

  async add(catchItem: MyCatch): Promise<void> {
    const catches = await this.getAll();
    catches.push(catchItem);
    await this.saveAll(catches);
  },

  async update(updatedCatch: MyCatch): Promise<void> {
    const catches = await this.getAll();
    const newCatches = catches.map(c => (c.id === updatedCatch.id ? updatedCatch : c));
    await this.saveAll(newCatches);
  },

  async delete(id: number): Promise<void> {
    const catches = await this.getAll();
    const filtered = catches.filter(c => c.id !== id);
    await this.saveAll(filtered);
  },
};

