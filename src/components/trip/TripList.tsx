'use client';

import { Trip } from '../../types/trip';
import TripCard from './TripCard';

interface Props {
  trips: Trip[];
}

export default function TripList({ trips }: Props) {
  if (trips.length === 0) {
    return <p className="text-center text-gray-500 mt-6">No trips found.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {trips.map((trip) => (
        <TripCard key={trip.id} trip={trip} />
      ))}
    </div>
  );
}