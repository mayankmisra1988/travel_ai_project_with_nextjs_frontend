import { create } from 'zustand';
import { Trip } from '../types/trip';
import tripService from '../services/tripService';

interface TripState {
  trips: Trip[];
  currentTrip: Trip | null;
  loading: boolean;

  fetchTrips: () => Promise<void>;
  fetchTripById: (id: string) => Promise<void>;
  createTrip: (tripData: {
    destination: string;
    budget: number;
    start_date: string;
    end_date: string;
    preferences?: string;
  }) => Promise<void>;
  deleteTrip: (id: string) => Promise<void>;
}

export const useTripStore = create<TripState>((set, get) => ({
  trips: [],
  currentTrip: null,
  loading: false,

  // Fetch all trips
  fetchTrips: async () => {
    set({ loading: true });
    try {
      const trips = await tripService.getAll();
      set({ trips });
    } catch (err) {
      console.error('Failed to fetch trips:', err);
    } finally {
      set({ loading: false });
    }
  },

  // Fetch single trip by ID
  fetchTripById: async (id: string) => {
    set({ loading: true });
    try {
      const trip = await tripService.getById(id);
      set({ currentTrip: trip });
    } catch (err) {
      console.error('Failed to fetch trip:', err);
    } finally {
      set({ loading: false });
    }
  },

  // Create new trip
  createTrip: async (tripData) => {
    set({ loading: true });
    try {
      const newTrip = await tripService.create(tripData);
      set({ trips: [...get().trips, newTrip] });
    } catch (err) {
      console.error('Failed to create trip:', err);
    } finally {
      set({ loading: false });
    }
  },

  // Delete trip
  deleteTrip: async (id: string) => {
    set({ loading: true });
    try {
      await tripService.delete(id);
      set({ trips: get().trips.filter((trip) => trip.id !== id) });
    } catch (err) {
      console.error('Failed to delete trip:', err);
    } finally {
      set({ loading: false });
    }
  },
}));