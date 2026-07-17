# Wayfarer — Travel Booking UI

A travel booking front end built with React, Tailwind CSS, and Vite: search destinations, browse destination cards, and walk through a multi-step booking flow — all client-side with static mock data (no backend).

## Features

- **Search form** — filter destinations by name/country, with date and guest inputs
- **Destination cards** — responsive grid of handpicked destinations with pricing, rating, and tags
- **Booking flow** — 4-step wizard (trip details → traveler info → payment → confirmation) with a progress stepper
- **Responsive layout** — mobile-first nav, grid, and forms across breakpoints

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run oxlint |

## Tech stack

- [React 19](https://react.dev/) + [React Router 7](https://reactrouter.com/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite` (CSS-first config, no `tailwind.config.js`)
- [oxlint](https://oxc.rs/) for linting

## Project structure

```
src/
  components/    Navbar, Footer, Layout, SearchForm, DestinationCard/Grid, Stepper
  pages/         Home.jsx (search + destinations), Booking.jsx (booking wizard)
  data/          destinations.js — static destination data + getDestination(id)
```

See `CLAUDE.md` for more detail on the architecture.
