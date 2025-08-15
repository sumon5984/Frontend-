
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { socket } from '@/lib/socket';
import QRCode from 'qrcode.react';

export default function BotPage() {
  const router = useRouter();
  const id = router.query.id as string;
  const [qr, setQr] = useState<string | null>(null);
  const [pairCode, setPairCode] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('waiting');

  useEffect(() => {
    if (!id) return;
    socket.emit('join', `bot:${id}`);
    const handler = (payload: any) => {
      if (payload.type === 'qr') { setQr(payload.qr); setPairCode(null); }
      if (payload.type === 'pair_code') { setPairCode(payload.code); setQr(null); }
      if (payload.type === 'ready') { setStatus('ready'); setQr(null); setPairCode(null); }
      if (payload.type === 'closed') { setStatus('closed'); }
    };
    socket.on('status', handler);
    return () => { socket.off('status', handler) };
  }, [id]);

  async function startSession() {
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/pair/${id}/start`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Authorization': 'Bearer dev' }
    });
  }

  return (
    <main className="min-h-screen grid place-items-center p-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow p-6 space-y-4">
        <h1 className="text-2xl font-semibold">Bot: {id}</h1>
        {qr && (
          <div className="grid place-items-center border rounded-xl p-4">
            <QRCode value={qr} size={256} includeMargin={true} />
          </div>
        )}
        {pairCode && (
          <div className="grid place-items-center border rounded-xl p-4">
            <p className="text-3xl font-mono tracking-widest">{pairCode}</p>
            <p className="text-gray-500 text-sm mt-2">Enter this code on your phone</p>
          </div>
        )}
        {!qr && !pairCode && <p className="text-gray-500">{status === 'ready' ? 'Connected ✅' : 'Waiting for QR / code...'}</p>}
        <button onClick={startSession} className="px-4 py-2 rounded-2xl shadow bg-black text-white w-full">Start Session</button>
      </div>
    </main>
  )
}
