import Link from 'next/link';
export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold mb-4">Welcome to Travel AI Planner</h1>
      <p className="mb-6">Plan your trip with AI-powered itinerary, flights, hotels, and budget.</p>
      <div className="flex gap-4">
        <Link href="/login" className="px-6 py-2 bg-blue-600 text-white rounded">Login</Link>
        <Link href="/register" className="px-6 py-2 bg-green-600 text-white rounded">Register</Link>
      </div>
    </div>
  );
}