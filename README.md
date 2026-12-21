# Deskfolio

A lightweight help desk in a single static page: a shared admin inbox with ticket threads, and a public support portal customers can use.

**Live:** https://aicodedecode.github.io/deskfolio/

## What is inside

- Admin sign-in (demo gate, default password `deskfolio`)
- Ticket inbox with status filters, live counts and search
- Conversation threads with support and customer replies
- Status, priority and tags editable per ticket
- Public support portal: submit a ticket, get a private tracking link, or track by email + ticket number
- Seeded demo data so the app is alive on first run

Demo mode: everything stores in the browser (localStorage), so data stays on the device it was entered on. A shared cloud database is the next milestone.

## Stack

One `index.html` — vanilla HTML, CSS and JavaScript. No build step, no backend, no tracking.

## Run locally

```bash
git clone https://github.com/aicodedecode/deskfolio.git
cd deskfolio
# open index.html in a browser, or:
npx serve .
```

## License

MIT
