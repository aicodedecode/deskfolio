# Deskfolio

A lightweight, self-hosted help desk for small teams. One shared inbox: tickets, statuses, priorities, tags, and the numbers that show how support is actually doing.

## Status: v0.1 — admin inbox

- Admin sign-in (single admin, HMAC-signed session cookie)
- Ticket inbox with status filters and live counts
- Create tickets from the admin panel
- Read-only ticket detail
- Seeded demo data so the app is alive on first run

## Roadmap

- Public customer portal (submit and track tickets)
- Conversation threads and replies
- Canned replies (macros)
- Assignment rules and auto-assignment
- SLA timers with business hours and breach flags
- Agent metrics and CSAT
- Public help center

## Stack

Next.js (App Router) · TypeScript · Prisma · SQLite

## Run locally

```bash
git clone https://github.com/aicodedecode/deskfolio.git
cd deskfolio
npm install
cp .env.example .env   # set ADMIN_PASSWORD and AUTH_SECRET
npx prisma db push
npm run db:seed
npm run dev
```

Open http://localhost:3000 and sign in with the password in `ADMIN_PASSWORD` (defaults to `deskfolio` when unset).

## License

MIT
