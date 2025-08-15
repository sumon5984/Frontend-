
import { useEffect, useState } from 'react';

type Bot = { id: string; name: string };

export default function Dashboard() {
  const [bots, setBots] = useState<Bot[]>([]);

  async function refresh() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/bots`, {
      credentials: 'include',
      headers: { 'Authorization': 'Bearer dev' } // dev-only
    });
    const data = await res.json();
    setBots(data);
  }

  useEffect(() => { refresh() }, []);

  async function createBot() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/pair/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer dev' },
      credentials: 'include',
      body: JSON.stringify({ name: 'My Bot' })
    });
    await res.json();
    refresh();
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="flex gap-2">
          <button onClick={createBot} className="px-4 py-2 rounded-2xl shadow bg-black text-white">Create Bot</button>
          <button onClick={refresh} className="px-4 py-2 rounded-2xl shadow border">Refresh</button>
        </div>
        <ul className="space-y-2">
          {bots.map(b => (
            <li key={b.id} className="flex items-center justify-between border rounded-xl p-3">
              <span>{b.name} — <code className="text-xs">{b.id}</code></span>
              <div className="flex gap-2">
                <a className="px-3 py-2 rounded-xl bg-black text-white" href={`/bot/${b.id}`}>Open</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
