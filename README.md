# OPTIVANCE

A validation prototype that helps Nigerian students discover scholarships, internships,
fellowships, conferences, seminars and webinars — local and international — matched to
their profile in under 90 seconds.

Built server-rendered (Express + EJS) on purpose: fast, mobile-first, and works well on
slower Nigerian mobile data. WhatsApp is treated as a first-class contact channel
alongside email throughout.

## Stack

- **Backend:** Node.js + Express
- **Views:** EJS (server-rendered, minimal client JS)
- **Database:** SQLite via `better-sqlite3` (single local `data.db` file)
- **Styling:** Tailwind CSS (standalone build, no bundler)
- **Sessions:** `express-session` (in-memory store, cookie-based — fine for this test)

## Quick start

```bash
npm install
npm run seed   # populates data.db with ~30 realistic opportunities
npm run dev    # builds/watches Tailwind CSS + starts the server with nodemon
```

Then open **http://localhost:3000**.

`npm run dev` runs Tailwind's watcher and the Express server together (via
`concurrently`), so both CSS and server changes hot-reload.

For a one-off production-style run:

```bash
npm start      # builds CSS once, then starts the server (no watching)
```

## Project structure

```
server.js                  Express app + all routes
db/
  schema.sql                Table definitions (auto-applied on startup)
  index.js                  better-sqlite3 connection, runs schema.sql
  seed.js                   npm run seed — inserts ~30 realistic opportunities
utils/
  constants.js               Nigerian states, fields of study, education levels, types
  deadline.js                Deadline math + urgency-tier logic used by views
src/
  input.css                  Tailwind entry point (design tokens live in tailwind.config.js)
views/
  index.ejs                  Landing page
  quiz.ejs                   GET/POST /quiz — intake form
  matches.ejs                GET /matches — matched opportunity cards
  saved.ejs                  GET /saved — student's saved shortlist
  for-institutions.ejs       GET/POST /for-institutions — provider lead form
  admin/opportunities.ejs    GET /admin/opportunities — internal review table
  admin/leads.ejs            GET /admin/leads — internal review table
  partials/                  head, nav, footer, opportunity-card (the reusable card)
public/css/style.css         Compiled Tailwind output (generated, not hand-edited)
```

## Routes

| Method | Path                  | Purpose                                            |
|--------|-----------------------|-----------------------------------------------------|
| GET    | `/`                   | Landing page + footer subscribe form               |
| POST   | `/subscribe`          | Footer email/WhatsApp capture                       |
| GET    | `/quiz`                | Intake quiz                                        |
| POST   | `/quiz`                | Creates `student_profiles` row, starts session      |
| GET    | `/matches`             | SQL-filtered opportunity matches for the session    |
| POST   | `/save/:opportunityId` | Saves an opportunity against the session's profile  |
| POST   | `/unsave/:opportunityId` | Removes a saved opportunity                       |
| GET    | `/saved`               | The session's saved opportunities                   |
| GET/POST | `/for-institutions`  | Provider lead capture form                          |
| GET    | `/admin/opportunities` | Internal: all seeded opportunities (no auth)        |
| GET    | `/admin/leads`         | Internal: quiz submissions, provider leads, subscribers |

## Design notes

- **Palette:** deep ink (`#101C2C`), warm paper background (`#F7F4EA`), emerald green
  (`#0E7C4A`) and gold (`#F2A93B`) as the two brand accents, with coral (`#E1503D`)
  reserved specifically for deadline urgency — so red only ever means "act now."
- **Type:** Sora for display/headings, Inter for body text, JetBrains Mono for
  data-flavoured elements (deadlines, badges, chips) — gives the "tracked/verified"
  feeling without another heavy serif import.
- **Signature element — the deadline chip:** every opportunity card carries a
  color-graded urgency badge (`utils/deadline.js`) that goes from calm green → gold →
  pulsing coral as a deadline approaches. It's the one thing that's consistent across
  the landing page copy, matches, and saved pages, because "don't miss the deadline" is
  the actual product promise.
- **WhatsApp-first:** the quiz visually pre-selects WhatsApp as the contact method, and
  the footer capture form leads with a WhatsApp field (email is tucked behind a
  `<details>` toggle).

## What was guessed or simplified

- **Matching logic** is plain SQL `LIKE` filtering on field of study, education level,
  and country scope — no fuzzy matching. If a student picks "Other" for field of study
  and types something not in the seed taxonomy, `/matches` automatically relaxes the
  field-of-study filter so they still see relevant results instead of a dead end (noted
  on the page when this happens).
- **"All" opportunity types** in the quiz is treated as "don't filter by type at all,"
  rather than literally checking every checkbox.
- **State of residence** is captured but not currently used as a hard filter in
  `/matches` (several seeded scholarships are state-specific, e.g. Lagos/Rivers/Kano),
  since the prompt only asked for filtering on field, level, and scope. The state is
  still stored and shown on the matches page, and would be a natural next filter to add.
- **Admin views have no auth**, exactly as scoped — treat `/admin/*` as for your own
  local review only.
- **Session store** is the default in-memory `express-session` store, which resets on
  server restart. Fine for a local test; swap for a persistent store before any real
  deployment.
- **WhatsApp number validation** is intentionally loose (just "is something present") —
  no Nigerian phone-format validation, since this is stubbed contact capture, not real
  messaging integration.
- **"Coming soon" paid-tier UI** wasn't included because the current prompt's routes
  don't reference a paid tier anywhere — happy to add a stubbed disabled state if you
  want one for a specific screen.

## Testing this locally with real students

The original brief suggests testing with 5–10 real Nigerian students. Things worth
watching for, per the seed data:
- Whether the green "Verified" vs. neutral "Found by research" badges are trusted/understood.
- Whether WhatsApp vs. email is actually the preferred contact method for your testers.
- Whether the 6-question quiz still feels long even under 90 seconds — the multi-select
  "looking for" step and the state dropdown are the two most likely friction points.
