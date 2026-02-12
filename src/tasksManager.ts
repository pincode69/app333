import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from './types';

const TASKS_KEY = '@tasks_list';

export const tasksManager = {
  async getAll(): Promise<Task[]> {
    try {
      const json = await AsyncStorage.getItem(TASKS_KEY);
      return json ? JSON.parse(json) : [];
    } catch (e) {
      console.error('Error reading tasks:', e);
      return [];
    }
  },

  async add(newTask: Omit<Task, 'id'>): Promise<Task[]> {
    try {
      const existing = await this.getAll();
      const id = Date.now();
      const task: Task = { id, ...newTask };
      const updated = [...existing, task];
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error saving new task:', e);
      return [];
    }
  },

  async update(id: number, updatedTask: Partial<Task>): Promise<Task[]> {
    try {
      const existing = await this.getAll();
      const updated = existing.map(t => t.id === id ? { ...t, ...updatedTask } : t);
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error updating task:', e);
      return [];
    }
  },

  async remove(id: number): Promise<Task[]> {
    try {
      const existing = await this.getAll();
      const updated = existing.filter((t) => t.id !== id);
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error removing task:', e);
      return [];
    }
  },

  async clear(): Promise<void> {
    try {
      await AsyncStorage.removeItem(TASKS_KEY);
    } catch (e) {
      console.error('Error clearing tasks:', e);
    }
  },
};
