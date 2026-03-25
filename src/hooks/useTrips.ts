'use client';

import { useState } from 'react';
import api from '../services/api';
import { Trip } from '../types/trip';
import { useAuthStore } from '../store/authStore';

export const useTrips = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const user = useAuthStore((state) => state.user);

  const fetchTrips = async () => {
    if (!user) return;
    try {
      const res = await api.get(`/trip/user/${user.id}`);
      console.log(res.data);
      setTrips(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return { trips, fetchTrips };
};