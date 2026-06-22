import Link from 'next/link';

export default function TripCard({ trip }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-white">{trip.destination}</h3>
          <p className="mt-1 text-sm text-slate-400">
            {trip.days} days • {trip.budgetType} budget
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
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

      <div className="mb-4 flex flex-wrap gap-2">
        {trip.interests?.map((item, index) => (
          <span
            key={index}
            className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mb-5 text-sm text-slate-400">
        Total budget:{' '}
        <span className="font-medium text-white">
          {trip.budget?.total ? `$${trip.budget.total}` : 'Not available'}
        </span>
      </div>

      <Link
        href={`/trips/${trip._id}`}
        className="inline-block rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900"
      >
        View Trip
      </Link>
    </div>
  );
}