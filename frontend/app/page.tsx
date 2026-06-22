import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-4">AI Travel Planner</h1>
        <p className="text-slate-300 mb-8">
          Plan trips with AI-generated itineraries, budgets, and hotel suggestions.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/login"
            className="rounded-lg bg-white px-5 py-3 text-slate-900 font-medium"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg border border-slate-700 px-5 py-3 text-white font-medium"
          >
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}