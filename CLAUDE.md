# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Vite dev server (HMR)
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the production build locally
- `npm run lint` — run oxlint (not ESLint) using `.oxlintrc.json`

There is no test suite configured in this project.

## Architecture

React 19 + Vite + React Router 7 + Tailwind CSS v4, all client-side with no backend — trip/destination data is a static in-memory array, and "booking" is a simulated multi-step form with no persistence or real payment processing.

**Tailwind v4 setup**: styling is wired through the `@tailwindcss/vite` plugin in `vite.config.js`, not PostCSS. There is no `tailwind.config.js` — theme/config lives CSS-first via `@import "tailwindcss"` at the top of `src/index.css`.

**Routing shell**: `src/main.jsx` wraps `<App />` in `BrowserRouter`. `src/App.jsx` defines routes, all nested under `src/components/Layout.jsx` (Navbar + `<Outlet />` + Footer). Two routes: `/` (`src/pages/Home.jsx`) and `/booking/:id` (`src/pages/Booking.jsx`).

**Data layer**: `src/data/destinations.js` exports a static `destinations` array plus `getDestination(id)`. There is no API/fetch layer — any new destination data is added directly to this file.

**Home page**: renders a hero + `SearchForm` (destination/dates/guests) and filters the static `destinations` list client-side by name/country as the user searches, passed to `DestinationGrid` → `DestinationCard`.

**Booking flow** (`src/pages/Booking.jsx`): a single file implementing a 4-step wizard (Trip details → Traveler info → Payment → Confirmation) driven by local `step` state and a shared `Stepper` component (`src/components/Stepper.jsx`) for progress UI. Each step is a private component defined in the same file (`TripDetailsStep`, `TravelerInfoStep`, `PaymentStep`, `ConfirmationStep`) rather than separate files — follow this pattern when extending the flow instead of splitting into new files. Pricing (`total`) is derived from destination base price × guests × room-type multiplier × (nights / 5), computed inline in `Booking`. If the destination `id` in the URL doesn't resolve via `getDestination`, the route redirects to `/`.
