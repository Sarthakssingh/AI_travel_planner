'use client';

import { useState } from 'react';
import { apiRequest } from '../lib/api';

const interestOptions = ['Food', 'Culture', 'Adventure', 'Shopping', 'Nature', 'Nightlife'];

export default function TripForm({ onTripCreated }) {
  const [form, setForm] = useState({
    destination: '',
    days: 3,
    budgetType: 'medium',
    interests: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'days' ? Number(value) : value,
    }));
  };

  const toggleInterest = (interest) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((item) => item !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await apiRequest('/trips', {
        method: 'POST',
        body: JSON.stringify(form),
      });

      onTripCreated(data.trip);

      setForm({
        destination: '',
        days: 3,
        budgetType: 'medium',
        interests: [],
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
    >
      <h2 className="mb-5 text-2xl font-bold text-white">Create a new trip</h2>

      {error && (
        <div className="mb-4 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="mb-4">
        <label className="mb-1 block text-sm text-slate-300">Destination</label>
        <input
          type="text"
          name="destination"
          value={form.destination}
          onChange={handleChange}
          placeholder="e.g. Tokyo"
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none"
          required
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm text-slate-300">Number of days</label>
          <input
            type="number"
            name="days"
            min="1"
            max="30"
            value={form.days}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-slate-300">Budget type</label>
          <select
            name="budgetType"
            value={form.budgetType}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-2 block text-sm text-slate-300">Interests</label>
        <div className="flex flex-wrap gap-2">
          {interestOptions.map((interest) => {
            const active = form.interests.includes(interest);
            return (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterest(interest)}
                className={`rounded-full px-4 py-2 text-sm font-medium ${
                  active
                    ? 'bg-white text-slate-900'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                {interest}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full rounded-lg bg-white px-4 py-3 font-medium text-slate-900 disabled:opacity-60"
      >
        {loading ? 'Generating trip...' : 'Generate Trip'}
      </button>
    </form>
  );
}