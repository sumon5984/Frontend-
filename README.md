
# Baileys Bot Hosting (Railway + Vercel)

This is a minimal, working skeleton for a multi-tenant Baileys hosting platform.

## Structure
- `backend/` — Express + Socket.io + BullMQ + Prisma + Baileys
- `frontend/` — Next.js + Tailwind + socket.io-client

## Quick Start (Local Dev)
1) Backend
```bash
cd backend
cp .env.example .env
npm i
npx prisma generate
npm run dev
```
2) Frontend
```bash
cd ../frontend
cp .env.local.example .env.local
npm i
npm run dev
```
Open `http://localhost:3000/health` (backend) and `http://localhost:3001` (if you change Next port).

## Railway Deploy
- Create Postgres + Redis services.
- Deploy `backend/` as a service (set env vars from `.env.example`).
- Optionally split workers into a separate service importing `queues.ts`.

## Vercel Deploy
- Deploy `frontend/`; set `NEXT_PUBLIC_API_BASE` to your Railway API URL.

> Auth is simplified for dev: if `JWT_SECRET` is missing, backend treats requests as a dev user.
