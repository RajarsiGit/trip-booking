# Wayfarer — Travel Booking UI

A travel booking front end built with React, Tailwind CSS, and Vite: search and filter destinations, save favorites, walk through a multi-step booking flow, and revisit past bookings — all client-side with static mock data (no backend, no real payments).

## Features

- **Landing page** (`/`) — hero search that hands off to the destinations page, a "why us" strip, and a preview of top-rated destinations
- **Destinations page** (`/destinations`) — live text search by name/country, sort by price or rating, minimum rating, max price slider, a "saved only" toggle, and "View more" pagination (12 at a time)
- **Destination cards** — responsive grid with pricing, rating, tags, and a one-click wishlist heart
- **Destination detail pages** (`/destinations/:id`) — a dedicated page per destination with a larger gallery image and full description before booking
- **Wishlist** — save destinations to `localStorage`; persists across sessions on the same device
- **Booking flow** (`/booking/:id`) — 4-step wizard (trip details → traveler info → payment → confirmation) with a progress stepper, date validation (no past dates, check-out must be after check-in), and prefill from your search (dates/guests carry through via URL query params)
- **My trips** (`/trips`) — completed bookings are saved to `localStorage` and listed here
- **Company/support/legal pages** — About, Careers, Press, Help center, Contact, Cancellations, Privacy, Terms, and Cookies, linked from the footer
- **Dark mode** — manual toggle in the navbar, defaults to system preference, persisted to `localStorage`
- **Scroll reset** — every route change (and each booking-wizard step) scrolls back to the top instead of preserving the previous position
- **404 page** — unmatched routes redirect to a proper not-found page instead of a blank screen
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
  data/          destinations.js (static data + getDestination(id)), constants.js
  hooks/         useWishlist, useTrips, useDarkMode — each backed by localStorage
  lib/           storage.js (localStorage read/write helpers),
                 searchParams.js (search/booking-prefill query-param helpers)
```

See `CLAUDE.md` for more detail on the architecture and conventions.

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
