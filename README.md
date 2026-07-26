# Wayfarer — Travel Booking UI

A travel booking front end built with React, Tailwind CSS, and Vite: search and filter destinations, save favorites, walk through a multi-step booking flow, and revisit past bookings — all client-side with static mock data (no real payments). The one exception is `/compare`, a small multi-source comparison page backed by a minimal API (see below).

## Features

- **Landing page** (`/`) — hero search that hands off to the destinations page, a "why us" strip, and a preview of top-rated destinations
- **Destinations page** (`/destinations`) — live text search by name/country, sort by price or rating, minimum rating, max price slider, a "saved only" toggle, and "View more" pagination (12 at a time)
- **Destination cards** — responsive grid with pricing, rating, tags, and a one-click wishlist heart
- **Destination detail pages** (`/destinations/:id`) — a dedicated page per destination with a larger gallery image and full description before booking
- **Wishlist** — save destinations to `localStorage`; persists across sessions on the same device
- **Booking flow** (`/booking/:id`) — 4-step wizard (trip details → traveler info → payment → confirmation) with a progress stepper, date validation (no past dates, check-out must be after check-in), and prefill from your search (dates/guests carry through via URL query params)
- **My trips** (`/trips`) — completed bookings are saved to `localStorage` and listed here
- **Company/support/legal pages** — About, Careers, Press, Help center, Contact, Cancellations, Privacy, Terms, and Cookies, linked from the footer
- **Compare across sites** (`/compare`) — searches MakeMyTrip, Goibibo, Agoda, and Booking.com in parallel via a small backend, each showing its own live loading/success/error state. All four are currently mock adapters (see [Multi-source compare](#multi-source-compare) below) — no real API access exists for any of them yet
- **Localized currency** — every price is converted to the visitor's local currency (detected from browser locale) via a static approximate exchange-rate table, not just reformatted
- **Dark mode** — manual toggle in the navbar, defaults to system preference, persisted to `localStorage`
- **Scroll reset** — every route change (and each booking-wizard step) scrolls back to the top instead of preserving the previous position
- **404 page** — unmatched routes redirect to a proper not-found page instead of a blank screen
- **Responsive layout** — mobile-first nav, grid, and forms across breakpoints

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`. To also get results on `/compare`, run the API alongside it (see Scripts) — otherwise that page will show a "couldn't reach the provider API" error.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR only |
| `npm run server` | Start the mock provider API only (port 4000), for local dev |
| `npm run dev:all` | Run both together — needed for `/compare` to return results locally |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run oxlint |

There is no test suite configured in this project.

## Tech stack

- [React 19](https://react.dev/) + [React Router 7](https://reactrouter.com/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite` (CSS-first config, class-based dark mode via `@custom-variant dark`, no `tailwind.config.js`)
- [oxlint](https://oxc.rs/) for linting

## Project structure

```
src/
  components/    Navbar, Footer, Layout, ScrollToTop, SearchForm, FilterBar,
                 DestinationCard/Grid, FormField (shared input styles), StaticPage
                 (shared shell for company/support/legal pages), Stepper, ThemeToggle
  pages/
    Home.jsx           Landing page ("/")
    NotFound.jsx
    destinations/      Destinations.jsx ("/destinations"), DestinationDetail.jsx
    booking/           Booking.jsx, MyTrips.jsx
    company/           About.jsx, Careers.jsx, Press.jsx
    support/           HelpCenter.jsx, Contact.jsx, Cancellations.jsx
    legal/             Privacy.jsx, Terms.jsx, Cookies.jsx
    compare/           Compare.jsx ("/compare")
  data/          destinations.js (static data + getDestination(id)), constants.js
  hooks/         useWishlist, useTrips, useDarkMode — each backed by localStorage
  lib/           storage.js (localStorage read/write helpers),
                 searchParams.js (search/booking-prefill query-param helpers),
                 currency.js (locale-aware currency conversion + formatting),
                 api.js (fetch helpers for the provider API)

server/          Express app (server/index.js) for local dev — GET /api/providers,
                 GET /api/search/:providerId — plus server/providers/<id>.js adapters
                 and server/mockListings.js (deterministic mock data generator)

api/             Vercel serverless functions for production — providers.js and
                 search/[providerId].js — reuse the same server/providers/ logic
```

See `CLAUDE.md` for more detail on the architecture and conventions.

## Multi-source compare

`/compare` searches multiple travel sites in parallel and shows each one's results side by side. **None of MakeMyTrip, Goibibo, Agoda, or Booking.com currently have real API access wired up** — none of these sites offer a public developer API, and this project deliberately does not scrape them. Instead, each source is a swappable adapter in `server/providers/` returning deterministic mock data, clearly labeled as such in the UI, so real credentials can be dropped in later without changing the frontend or the API contract.

Locally, this runs via a small Express app (`npm run server` / `npm run dev:all`). In production on Vercel, the same provider logic is exposed instead via serverless functions under `api/` (`api/providers.js`, `api/search/[providerId].js`), since Vercel doesn't run a long-lived Express process. `vercel.json` rewrites non-`/api` paths to `/index.html` so React Router's client-side routes resolve correctly on direct load or refresh.

## Data & persistence

Destination data is a static in-memory array (`src/data/destinations.js`) — there is no API layer. User-generated state (wishlist, booked trips, theme preference) lives entirely in the browser's `localStorage`, scoped to these keys:

| Key | Contents |
| --- | --- |
| `wayfarer:wishlist` | Array of saved destination ids |
| `wayfarer:trips` | Array of completed booking records |
| `wayfarer:theme` | `"light"` or `"dark"` |

Because this is per-device, per-browser storage, none of it syncs across devices or survives clearing site data — there's no login and no server.

## License

Licensed under the [GNU General Public License v3.0](./LICENSE).
