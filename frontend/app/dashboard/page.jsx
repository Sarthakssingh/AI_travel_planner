'use client';

import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import TripForm from '../../components/TripForm';
import TripCard from '../../components/TripCard';
import { apiRequest } from '../../lib/api';

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [trips, setTrips] = useState([]);
  const [loadingTrips, setLoadingTrips] = useState(true);
  const [pageError, setPageError] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');

    if (storedUser) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(JSON.parse(storedUser));
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
        console.error('Invalid user in localStorage');
      }
    }

    // eslint-disable-next-line react-hooks/immutability
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      setLoadingTrips(true);
      setPageError('');
      const data = await apiRequest('/trips');
      setTrips(data.trips || []);
    } catch (err) {
      setPageError(err.message || 'Failed to load trips');
    } finally {
      setLoadingTrips(false);
    }
  };

  const handleTripCreated = (newTrip) => {
    setTrips((prev) => [newTrip, ...prev]);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Welcome{user?.name ? `, ${user.name}` : ''}
          </h1>
          <p className="mt-2 text-slate-400">
            Create a trip, view your saved itineraries, and manage your travel plans.
          </p>
        </div>

        {pageError && (
          <div className="mb-6 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {pageError}
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
          <div>
            <TripForm onTripCreated={handleTripCreated} />
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Your Trips</h2>
              <button
                onClick={fetchTrips}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:bg-slate-900"
              >
                Refresh
              </button>
            </div>

            {loadingTrips ? (
              <p className="text-slate-400">Loading trips...</p>
            ) : trips.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-8 text-center text-slate-400">
                No trips yet. Create your first trip from the form.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {trips.map((trip) => (
                  <TripCard key={trip._id} trip={trip} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}