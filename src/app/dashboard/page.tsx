// 'use client';

// import { useEffect } from 'react';
// import { useTrips } from '../../hooks/useTrips';
// import TripCard from '../../components/trip/TripCard';
// import { useAuthStore } from '../../store/authStore';
// import { useRouter } from 'next/navigation';

// export default function DashboardPage() {
//   const { trips, fetchTrips } = useTrips();
//   const user = useAuthStore((state) => state.user);
//   console.log(user);
//   const router = useRouter();

//   useEffect(() => {
//     if (!user) router.push('/login');
//     else fetchTrips();
//   }, [router, user, fetchTrips]);

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6">Your Trips</h1>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         {trips.map((trip) => (
//           <TripCard key={trip.id} trip={trip} />
//         ))}
//       </div>
//     </div>
//   );
// }









'use client';

import { useEffect } from 'react';
import { useTrips } from '../../hooks/useTrips';
import TripCard from '../../components/trip/TripCard';
import { useAuthStore } from '../../store/authStore';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { trips, fetchTrips } = useTrips();
  const { user, isAuthLoaded } = useAuthStore();
  const router = useRouter();

  // Fetch trips and protect route
  useEffect(() => {
    if (isAuthLoaded) {
      if (!user) {
        // Redirect if not logged in
        router.push('/login');
      } else {
        // Fetch trips only if user is logged in
        fetchTrips();
      }
    }
  }, [user, isAuthLoaded, fetchTrips, router]);

  // Show loading while auth state is being initialized
  if (!isAuthLoaded) {
    return <p className="text-center mt-10">Loading your dashboard...</p>;
  }

  // If user is logged out after auth loaded, the redirect above handles it
  if (!user) return null;

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Your Trips</h1>
      {trips.length === 0 ? (
        <p>You have no trips yet. Start planning your next adventure!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      )}
    </div>
  );
}