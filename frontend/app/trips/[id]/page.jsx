'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import { apiRequest } from '../../../lib/api';

export default function TripDetailsPage() {
  const { id } = useParams();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchTrip();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchTrip = async () => {
    try {
      setLoading(true);
      setPageError('');
      const data = await apiRequest(`/trips/${id}`);
      setTrip(data.trip);
    } catch (err) {
      setPageError(err.message || 'Failed to load trip');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTrip = async () => {
    const confirmed = window.confirm('Are you sure you want to delete this trip?');
    if (!confirmed) return;

    try {
      setActionLoading(true);
      await apiRequest(`/trips/${id}`, {
        method: 'DELETE',
      });
      window.location.href = '/dashboard';
    } catch (err) {
      setPageError(err.message || 'Failed to delete trip');
    } finally {
      setActionLoading(false);
    }
  };

  const handleRemoveActivity = async (dayIndex, activityIndex) => {
    try {
      setActionLoading(true);
      const data = await apiRequest(`/trips/${id}/itinerary`, {
        method: 'PATCH',
        body: JSON.stringify({
          dayIndex,
          action: 'remove',
          activityIndex,
        }),
      });
      setTrip(data.trip);
    } catch (err) {
      setPageError(err.message || 'Failed to remove activity');
    } finally {
      setActionLoading(false);
    }
  };

  const handleRegenerateDay = async (dayIndex) => {
    const focus = window.prompt('Enter a focus for this day', 'more outdoor activities');
    if (!focus) return;

    try {
      setActionLoading(true);
      const data = await apiRequest(`/trips/${id}/regenerate-day`, {
        method: 'PATCH',
        body: JSON.stringify({
          dayIndex,
          focus,
        }),
      });
      setTrip(data.trip);
    } catch (err) {
      setPageError(err.message || 'Failed to regenerate day');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <Navbar />
        <div className="mx-auto max-w-6xl px-6 py-10">
          <p className="text-slate-300">Loading trip details...</p>
        </div>
      </main>
    );
  }

  if (pageError && !trip) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <Navbar />
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="rounded-xl bg-red-500/10 px-4 py-3 text-red-300">
            {pageError}
          </div>
          <Link
            href="/dashboard"
            className="mt-6 inline-block rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900"
          >
            Back to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  if (!trip) return null;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-6 flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200"
          >
            Back to Dashboard
          </Link>

          <button
            onClick={handleDeleteTrip}
            disabled={actionLoading}
            className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
          >
            Delete Trip
          </button>
        </div>

        {pageError && (
          <div className="mb-6 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {pageError}
          </div>
        )}

        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">{trip.destination}</h1>
            <p className="mt-2 text-slate-400">
              {trip.days} days • {trip.budgetType} budget
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-3 py-1 text-sm font-medium ${
              trip.status === 'ready'
                ? 'bg-emerald-500/15 text-emerald-300'
                : trip.status === 'error'
                ? 'bg-red-500/15 text-red-300'
                : 'bg-yellow-500/15 text-yellow-300'
            }`}
          >
            {trip.status}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="mb-4 text-2xl font-semibold">Itinerary</h2>

              {trip.itinerary?.length ? (
                <div className="space-y-5">
                  {trip.itinerary.map((day, dayIndex) => (
                    <div
                      key={day.day}
                      className="rounded-xl border border-slate-800 bg-slate-950 p-4"
                    >
                      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <h3 className="text-lg font-semibold text-white">
                          Day {day.day}: {day.title}
                        </h3>

                        <button
                          onClick={() => handleRegenerateDay(dayIndex)}
                          disabled={actionLoading}
                          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900 disabled:opacity-60"
                        >
                          Regenerate Day
                        </button>
                      </div>

                      <div className="space-y-3">
                        {day.activities?.map((activity, activityIndex) => (
                          <div
                            key={activityIndex}
                            className="rounded-lg border border-slate-800 bg-slate-900 p-4"
                          >
                            <div className="mb-2 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                              <div>
                                <p className="font-medium text-white">
                                  {activity.activity}
                                </p>
                                <p className="mt-1 text-sm text-slate-400">
                                  {activity.time}
                                </p>
                              </div>

                              <button
                                onClick={() =>
                                  handleRemoveActivity(dayIndex, activityIndex)
                                }
                                disabled={actionLoading}
                                className="rounded-lg bg-red-500 px-3 py-2 text-xs font-medium text-white disabled:opacity-60"
                              >
                                Remove
                              </button>
                            </div>

                            <p className="text-sm text-slate-300">
                              {activity.description}
                            </p>

                            <p className="mt-2 text-sm text-slate-400">
                              Estimated cost: ${activity.estimatedCost}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400">No itinerary available yet.</p>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="mb-4 text-xl font-semibold">Budget</h2>
              <div className="space-y-2 text-sm text-slate-300">
                <p>Flights: ${trip.budget?.flights ?? 0}</p>
                <p>Accommodation: ${trip.budget?.accommodation ?? 0}</p>
                <p>Food: ${trip.budget?.food ?? 0}</p>
                <p>Activities: ${trip.budget?.activities ?? 0}</p>
                <p className="pt-2 text-base font-semibold text-white">
                  Total: ${trip.budget?.total ?? 0}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="mb-4 text-xl font-semibold">Hotels</h2>

              {trip.hotels?.length ? (
                <div className="space-y-3">
                  {trip.hotels.map((hotel, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-slate-800 bg-slate-950 p-4"
                    >
                      <p className="font-medium text-white">{hotel.name}</p>
                      <p className="mt-1 text-sm text-slate-400">
                        {hotel.category} • ${hotel.pricePerNight}/night • {hotel.rating}★
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {hotel.highlights?.map((item, i) => (
                          <span
                            key={i}
                            className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400">No hotel suggestions available.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}