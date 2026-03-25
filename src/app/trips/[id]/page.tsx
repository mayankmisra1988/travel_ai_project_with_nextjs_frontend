'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '../../../services/api';
import { Trip } from '../../../types/trip';
import Loader from '../../../components/ui/Loader';
import {calculateTripDuration, formatDate} from '../../../utils/helpers';

export default function TripDetailsPage() {
  const params = useParams();
  const tripId = params.id;
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  console.log(loading)

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await api.get(`/trip/${tripId}`);
        setTrip(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [tripId]);

  if (loading) return <Loader />;

  if (!trip) return <p className="text-center mt-10">Trip not found</p>;
  const parseItinerary = (text: string) => {
  if (!text) return [];

  const days = text.split("**Day").slice(1);

  return days.map((d: string) => {
    const [titlePart, ...rest] = d.split("*");

    const [dayNum, title] = titlePart.split(":");

    return {
      day: parseInt(dayNum.trim()),
      title: title?.trim() || "",
      activities: rest.map(a => a.trim()).filter(Boolean)
    };
  });
};

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-black rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{trip.destination?.toUpperCase()} </h1>
      <p><strong>Budget:</strong> ${trip.budget}</p>
       <p><strong>Dates:</strong>{formatDate(trip.start_date)} → {formatDate(trip.end_date)}</p>
       <p><strong>Duration:</strong> {calculateTripDuration(trip.start_date, trip.end_date)} days</p>
      {/* <p><strong>Preferences:</strong> {trip.preferences || 'N/A'}</p> */}


      <hr className="my-4" />

      {/* AI Travel Planner Sections */}
      <div className="space-y-4">
        <section>
          <h2 className="font-bold text-xl mb-2">Weather</h2>
          <p>{trip.itinerary.weather || 'Weather forecast will appear here'}</p>
        </section>        
        {/* <section>
          <h2 className="font-bold text-xl mb-2">Flights</h2>
          <p>{trip.itinerary.flights || 'Flight information will appear here'}</p>
        </section> */}
        <section>
          <h2 className="font-bold text-xl mb-2">Hotels</h2>
          <p>{trip.itinerary.hotels || 'Hotel recommendations will appear here'}</p>
        </section>
        <section>
          <h2 className="font-bold text-xl mb-2">Places</h2>
          <p>{trip.itinerary.places || 'Suggested places to visit will appear here'}</p>
        </section>

        {/* <section>
          <h2 className="font-bold text-xl mb-2">Budget Breakdown</h2>
          <p>{trip.budgetBreakdown || 'Budget details will appear here'}</p>
        </section> */}

        <section>
          <h2 className="font-bold text-xl mb-2">Budget Breakdown</h2>
          <p>
            {trip?.budget 
              ? `Total Budget: $${trip.budget} | Travel Type: ${trip.travel_type}`
              : 'Budget details will appear here'}
          </p>
         
        </section>











        {/* <section>
          <h2 className="font-bold text-xl mb-2">Itinerary</h2>
          <p>{trip.itinerary.itinerary || 'AI-generated itinerary will appear here'}</p>
        </section> */}

            <section>
  <h2 className="font-bold text-xl mb-2">Itinerary</h2>

  {typeof trip.itinerary.itinerary === "string" ? (
    parseItinerary(trip.itinerary.itinerary).map((day: any) => (
      <div key={day.day} className="mb-4">
        <h3 className="font-semibold text-lg">
          Day {day.day}: {day.title}
        </h3>

        <ul className="list-disc ml-6 mt-1">
          {day.activities.map((activity: string, i: number) => (
            <li key={i}>{activity}</li>
          ))}
        </ul>
      </div>
    ))
  ) : Array.isArray(trip.itinerary.itinerary) ? (
    trip.itinerary.itinerary.map((day: any) => (
      <div key={day.day} className="mb-4">
        <h3 className="font-semibold text-lg">
          Day {day.day}: {day.title}
        </h3>

        <ul className="list-disc ml-6 mt-1">
          {day.activities.map((activity: string, i: number) => (
            <li key={i}>{activity}</li>
          ))}
        </ul>
      </div>
    ))
  ) : (
    <p>Itinerary not available</p>
  )}
</section>    
      </div>
    </div>
  );
}