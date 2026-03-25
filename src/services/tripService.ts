import api from './api';
import { Trip } from '../types/trip';

export default {
  // Fetch all trips for the logged-in user
  getAll: async (): Promise<Trip[]> => {
    const res = await api.get('/trip');

    return res.data;

  },
  

  // Fetch a single trip by ID
  getById: async (id: string): Promise<Trip> => {
    const res = await api.get(`/trip/${id}`);
    return res.data;
  },

  // Create a new trip
  create: async (tripData: {
    destination: string;
    days: number;
    budget: number;
    start_date: string;
    end_date: string;
    preferences?: string;
  }): Promise<Trip> => {
    const res = await api.post('/trip/plan', tripData);
    return res.data;
  },

  // Update an existing trip
  update: async (
    id: string,
    tripData: {
      destination?: string;
      budget?: number;
      start_date?: string;
      end_date?: string;
      preferences?: string;
    }
  ): Promise<Trip> => {
    const res = await api.put(`/trip/${id}`, tripData);
    return res.data;
  },

  // Delete a trip
  delete: async (id: string): Promise<void> => {
    await api.delete(`/trip/${id}`);
  },
};