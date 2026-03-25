'use client';

import { Trip } from '../../types/trip';
import Link from 'next/link';
import {formatDate} from '../../utils/helpers';


interface Props {
  trip: Trip;
}

export default function TripCard({ trip }: Props) {
  return (
    <Link href={`/trips/${trip.id}`} className="border p-4 rounded hover:shadow-lg">
      <h2 className="font-bold text-xl">{trip.destination}</h2>
      <p>Budget: ${trip.budget}</p>
      <p>Dates: {formatDate(trip.start_date)} → {formatDate(trip.end_date)}</p>
    </Link>
  );
}