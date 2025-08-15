
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen grid place-items-center p-8">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow p-6 space-y-4">
        <h1 className="text-2xl font-semibold">Baileys Bot Hosting</h1>
        <p className="text-gray-600">Railway backend + Vercel frontend</p>
        <div className="flex gap-3">
          <Link className="px-4 py-2 rounded-2xl shadow bg-black text-white" href="/dashboard">Open Dashboard</Link>
        </div>
      </div>
    </main>
  )
}
