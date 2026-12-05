# Count Four

Count Four is a desk for a count you set. You save an inhale and an exhale. Each one must be a whole number from 2 to 8. Anything outside that range is rejected. A round is one inhale plus one exhale using those saved seconds. There is no hold step. You mark the round done.

The page shows white rings on air blue and a large second numeral. Dark and light change the page around that card. The card stays air blue so the rings stay white.

ROUND_DONE files the number of rounds marked done on a date. `roundEnabled` is the flag. While it is on, the queue can file. While it is off, ROUND_DONE leaves filed counts unchanged.

The only care line in the product is: This is a count you set. If you feel unsafe, contact local emergency services or call US 988.

Count Four does not send email, take a card, accept an upload, or call a model. There is no Redis.

Website: https://imrandev.bd

## Features

- **Save the pair.** Name the pair and choose inhale and exhale. Both must be whole numbers from 2 to 8. The server rejects anything else.
- **Watch the second.** The large numeral counts the inhale, then the exhale. Pause if you want the numeral to stay put. There is no hold step.
- **Mark the round.** A round is one inhale plus one exhale. Press Mark round done when you have finished both counts. The mark is yours to add or remove.
- **File the day.** ROUND_DONE writes the number of rounds marked done that day. If roundEnabled is off, the filed count stays as it was.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma, SQLite (`prisma/dev.db`), bcryptjs, and jose (HS256 httpOnly JWT). Roles are ADMIN, STAFF, and USER. Middleware guards the desk, admin, and CSV route.

Staff cannot edit roles and staff cannot delete users. Those refusals live in the server actions, and the role editor will not place `users.delete` or `roles.write` on any role except ADMIN.

## Setup

```bash
cd apps/breath-count-agent
npm install
npx prisma db push
npx prisma db seed
npm run dev
```

Copy `.env.example` to `.env` if you are starting clean. `JWT_SECRET` must be at least 32 characters.

Process the queue from the shell:

```bash
npm run jobs
```

Or use **Run due jobs** on `/admin` and `/admin/jobs`. Both paths run `ROUND_DONE`.

## Accounts

| Seat | Email | Password |
| --- | --- | --- |
| Admin | admin@countfour.test | Admin12345! |
| Staff | staff@countfour.test | Staff12345! |
| User | user@countfour.test | User12345! |

Mara Ellison is the admin. Owen Hale is staff. Jules Marin is the user.

## Seed

On Jules Marin, for today:

- Pair Even four: inhale 4, exhale 4. Three rounds are marked done. The filed count is 3.
- Pair Two and six: inhale 2, exhale 6. It has 0 rounds and no filing row.
- `roundEnabled` is on.
- A completed ROUND_DONE job records the filed count of 3. A pending ROUND_DONE job is ready for `npm run jobs` or the admin button. Running it again still files 3 for Even four and still reports 0 rounds for Two and six.

The CSV at `/api/rounds/export` starts with `date` and `round_count`.

## Routes

Public: `/`, `/rings`, `/seconds`, `/marking`, `/filing`, `/how-it-works`, `/about`, `/pricing`, `/blog`, `/blog/[slug]`, `/faq`, `/contact`, `/login`, `/register`, `/privacy`, `/terms`, `/disclaimer`, `/accessibility`, `/forbidden`, `/server-error`.

Desk: `/desk`, `/pairs`, `/pairs/new`, `/pairs/[id]`, `/pairs/[id]/edit`, `/rounds`, `/rounds/new`, `/filings`, `/export`, `/notifications`, `/profile`, `/account`.

Admin: `/admin` plus pairs, rounds, filings, jobs, users, roles, permissions, journal, messages, notices, audit, content, media, and settings.

Runtime errors render through `error.tsx` and `global-error.tsx`. There is no `/500` route.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
