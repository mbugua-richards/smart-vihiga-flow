# Smart Waste Management — Vihiga County

An operations dashboard concept for county waste collection: live bin fill levels on a map, collection routes, alerts, recycling pickups and cost tracking in Kenyan shillings, all on one screen.

> Status: front-end prototype. Sign-in runs on Supabase Auth. Bin, route, alert and performance data currently comes from a typed mock dataset (`src/data/mockData.ts`) that mirrors the shape the sensor and fleet feeds would deliver.

## What's on the dashboard

- **Live bin status map** (Leaflet) — each bin plotted with its ward, type, capacity, fill level, battery level and signal strength in a popup, coloured by fill level (Critical at 85%+, Warning at 60%+).
- **Route panel** — collection routes with assigned driver, bins to collect, estimated duration, distance and priority.
- **Alerts** — prioritised, time-stamped alerts such as bins nearing capacity.
- **Recycling hub** — recycling pickups by material, estimated kilograms, recycler contact and collection deadline.
- **KPI cards and charts** (Recharts) — bins served, total waste collected (kg), fuel efficiency, collection efficiency and cost savings (KES) over time.
- **Auth** — email sign-up and sign-in with Supabase; signed-out visitors are redirected to `/auth`.

## Engineering decisions

- **Data model first.** The mock data is fully typed (`BinLocation`, `Route`, `Alert`, `RecyclingOpportunity`, `PerformanceMetrics`), so swapping it for Supabase tables or an IoT feed only changes the data layer, not the components.
- **Composable dashboard.** Each panel (`WasteMap`, `RoutePanel`, `AlertCard`, `RecyclingHub`, `MetricCard`) is a self-contained component under `src/components/dashboard/`.
- **County context.** Wards, KES costs and recycler contacts are modelled for how a Kenyan county actually runs collection.

## Tech stack

| Layer | Tools |
|---|---|
| Front end | React 18, TypeScript, Vite |
| UI | Tailwind CSS, shadcn/ui (Radix), lucide-react |
| Maps and charts | Leaflet / react-leaflet, Recharts |
| Data and auth | Supabase JS, TanStack Query |
| Forms | react-hook-form, zod |

## Running it locally

```bash
npm install
npm run dev
```

Sign-in reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from `.env`. To point it at your own Supabase project, replace those two values. The publishable key is a client-side key and is safe to ship in the browser bundle.

## Roadmap

- Move bins, routes and alerts into Supabase tables with row-level security
- Ingest real fill-level readings from bin sensors
- Route optimisation from live fill levels
- The "Performance Analytics" detail view (currently a placeholder)

---

Built by [Richard Mbugua](https://richardmbugua.work).
