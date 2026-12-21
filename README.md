# Deskfolio

A lightweight, self-hosted help desk for small teams. One shared inbox: tickets, conversations, statuses, priorities, tags, and a public support portal your customers can use.

## Status: v0.2 — admin inbox + public portal + threads

- Admin sign-in (single admin, HMAC-signed session cookie)
- Ticket inbox with status filters and live counts
- Conversation threads: support replies and customer replies
- Status, priority and tags editable per ticket
- Public support portal: customers submit tickets and track replies by confirming their email
- Seeded demo data so the app is alive on first run

## Roadmap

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

Open http://localhost:3000 and sign in with the password in `ADMIN_PASSWORD` (defaults to `deskfolio` when unset). The public portal lives at /portal.

## License

MIT
