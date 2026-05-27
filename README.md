# DailyNepal

A full-stack Nepali calendar application inspired by DailyNepal.com, built with React, Vite, TailwindCSS, Express, and PostgreSQL.

## Folder Structure

```text
client/                 React Vite app
  src/components/       Shared UI components
  src/pages/            Calendar, converter, rashifal, rates, news, radio, admin
  src/services/         Axios API client with retry handling
server/                 Express REST API
  src/routes/           Route modules
  src/services/         Provider integrations, cache, scheduler
  src/db/               PostgreSQL schema
```

## Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:5000/api`

The API uses seeded in-memory fallback data when PostgreSQL or external provider keys are unavailable.

## Database

Create a PostgreSQL database and apply:

```bash
psql "$DATABASE_URL" -f server/src/db/schema.sql
```

## API Routes

```text
GET  /api/health
GET  /api/calendar?year=2083&month=2&type=bs
GET  /api/calendar/day/:date
GET  /api/converter/bs-to-ad?year=2083&month=2&day=11
GET  /api/converter/ad-to-bs?date=2026-05-25
GET  /api/rashifal?period=daily
GET  /api/rates/forex
GET  /api/rates/metals
GET  /api/holidays?type=public
GET  /api/news?category=politics
GET  /api/blog
GET  /api/blog/:slug
POST /api/blog
GET  /api/radio
GET  /api/weather?city=Kathmandu
GET  /api/admin/dashboard
GET  /api/admin/:resource
POST /api/admin/:resource
PUT  /api/admin/:resource/:id
DEL  /api/admin/:resource/:id
```

Admin resources are `blog`, `holidays`, `radio`, `rashifal`, and `banners`. The current implementation uses seeded in-memory data so the app works immediately; wire these routes to the PostgreSQL tables in `server/src/db/schema.sql` for persistent production data.

## Scheduler

`node-cron` runs every morning at 06:00 server time and refreshes forex, metals, rashifal, and weather cache. Provider calls use retries and cache fallbacks.

## Deployment

1. Provision PostgreSQL and run `server/src/db/schema.sql`.
2. Set environment variables from `.env.example`.
3. Build frontend with `npm run build --workspace client`.
4. Serve `client/dist` with Nginx/CDN or copy it into the backend host.
5. Start API with `npm run start --workspace server`.
6. Configure a process manager such as PM2, systemd, Render, Railway, Fly.io, or Docker.

## External Integrations

- Nepal Rastra Bank forex endpoint is implemented with daily date-range parameters, retry handling, and cache fallback.
- Weather supports OpenWeather when `OPENWEATHER_API_KEY` is set.
- News supports external API configuration, otherwise seeded Nepal news is returned.
- Gold and silver rates are provider-ready and currently use maintained fallback samples.

## UI Features

- Responsive React/Vite frontend with TailwindCSS, React Router, Axios retries, loading states, and error states.
- Calendar month view with BS/AD toggle, today highlight, panchang fields, tithi, festival and public holiday flags, and a date detail modal.
- Date converter with weekday, tithi, and holiday response data.
- Rashifal daily/weekly/monthly tabs for all 12 zodiac signs.
- Forex, gold, silver, government holidays, news categories, blog detail pages, radio player controls, weather search, dark mode, and SEO meta tags per page.
