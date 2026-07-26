# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Vite dev server (HMR) only
- `npm run server` — start the Express mock-provider API only (port 4000)
- `npm run dev:all` — run both concurrently; needed for the `/compare` page to return results
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the production build locally
- `npm run lint` — run oxlint (not ESLint) using `.oxlintrc.json`

There is no test suite configured in this project.

## Architecture

React 19 + Vite + React Router 7 + Tailwind CSS v4. The core app (destinations, booking) is still fully client-side with no backend — trip/destination data is a static in-memory array, and "booking" is a simulated multi-step form with no persistence or real payment processing. The one exception is the `/compare` page (see below), which talks to a small Express backend.

**Multi-source compare (`/compare`, `server/`, `api/`)**: the actual provider logic lives once in `server/providers/` + `server/mockListings.js`, and is exposed via two parallel entry points that both call it:
- **Local dev**: a minimal Express app (`server/index.js`, run via `npm run server`) exposes `GET /api/providers` and `GET /api/search/:providerId`. Vite's dev server proxies `/api/*` to it (`vite.config.js`) so the frontend can call same-origin paths without CORS issues.
- **Production (Vercel)**: there's no long-running Express process on Vercel, so `api/providers.js` and `api/search/[providerId].js` are Vercel serverless functions (file-based routing — `[providerId]` in the filename becomes `req.query.providerId`) that import the same `server/providers/` logic directly. `vercel.json` rewrites all non-`/api` paths to `/index.html` so client-side routes resolve on direct load/refresh (static asset files still take priority over the rewrite).

Each source lives in `server/providers/<id>.js` and exports `{ id, label, homepage, search(query) }` — `server/providers/index.js` is the registry; add a new source by dropping in a file and listing it there. **None of the current providers (MakeMyTrip, Goibibo, Agoda, Booking.com) are wired to a real API** — none of these sites offer a public developer API, and this project does not scrape them (against ToS, and not something to build here). `server/mockListings.js` generates deterministic, seeded placeholder listings per provider+query instead, clearly labeled as mock data in the UI, each with a currency realistic for that source (MakeMyTrip/Goibibo → INR, Booking.com → EUR, Agoda → USD). If real credentials are ever obtained (e.g. Agoda's or Booking.com's affiliate/partner APIs), replace the body of the relevant provider's `search()` — the contract and the frontend consuming it stay the same. `src/pages/compare/Compare.jsx` fires one request per provider independently (not one combined call), so each source's panel shows its own loading/success/error state.

**Currency localization** (`src/lib/currency.js`): all displayed prices go through `localizePrice(amount, fromCurrency = "USD")`, which detects the visitor's currency from their browser locale (`detectUserCurrency`, via `Intl.Locale`) and converts using a static, approximate exchange-rate table (`USD_EXCHANGE_RATES`) — not a live FX feed. This is what actually changes the displayed currency symbol/amount per visitor, as opposed to `formatCurrency`, which only formats a given amount+currency per locale (grouping, symbol placement) without converting it. Compare listings convert from each provider's native currency; everywhere else converts from the app's implicit USD baseline (`destinations.js` prices, booking totals).

**Tailwind v4 setup**: styling is wired through the `@tailwindcss/vite` plugin in `vite.config.js`, not PostCSS. There is no `tailwind.config.js` — theme/config lives CSS-first via `@import "tailwindcss"` at the top of `src/index.css`.

**Routing shell**: `src/main.jsx` wraps `<App />` in `BrowserRouter`. `src/App.jsx` defines routes, all nested under `src/components/Layout.jsx` (Navbar + `<Outlet />` + Footer), plus a top-level `<ScrollToTop />` (`src/components/ScrollToTop.jsx`) that resets scroll position on every route change.

**Pages are grouped into subfolders under `src/pages/`** by area, not left flat — follow this when adding new pages instead of dropping everything at the top level:
- `Home.jsx` — the landing page, at `/`
- `NotFound.jsx` — catch-all `*` route
- `destinations/` — `Destinations.jsx` (`/destinations`, the searchable/filterable grid) and `DestinationDetail.jsx` (`/destinations/:id`)
- `booking/` — `Booking.jsx` (`/booking/:id`) and `MyTrips.jsx` (`/trips`)
- `company/`, `support/`, `legal/` — the nine static footer pages (About/Careers/Press, Help center/Contact/Cancellations, Privacy/Terms/Cookies), one route each, all built on the shared `src/components/StaticPage.jsx` shell
- `compare/` — `Compare.jsx` (`/compare`), the multi-source mock comparison page

Pages nested one level deeper than `src/pages/` import from `components`/`data`/`hooks`/`lib` via `../../`, not `../`.

**Data layer**: `src/data/destinations.js` exports a static `destinations` array plus `getDestination(id)`. There is no API/fetch layer — any new destination data is added directly to this file.

**Landing page** (`src/pages/Home.jsx`): hero + `SearchForm`, a 3-item "why us" strip, and a preview of the top 6 destinations by rating. Submitting the hero search navigates to `/destinations` with the query encoded via `buildSearchQuery` (see `src/lib/searchParams.js`) rather than filtering in place.

**Destinations page** (`src/pages/destinations/Destinations.jsx`): reads an initial search from the URL via `readSearchQuery`, then filters the static `destinations` list client-side by name/country plus a `FilterBar` (sort, min rating, max price, saved-only), passed to `DestinationGrid` → `DestinationCard`. Results are paginated client-side 12 at a time via a "View more" button (`visibleCount` state), which resets whenever the search text or filters change.

**Booking flow** (`src/pages/booking/Booking.jsx`): a single file implementing a 4-step wizard (Trip details → Traveler info → Payment → Confirmation) driven by local `step` state and a shared `Stepper` component (`src/components/Stepper.jsx`) for progress UI. Each step is a private component defined in the same file (`TripDetailsStep`, `TravelerInfoStep`, `PaymentStep`, `ConfirmationStep`) rather than separate files — follow this pattern when extending the flow instead of splitting into new files. Pricing (`total`) is derived from destination base price × guests × room-type multiplier × (nights / 5), computed inline in `Booking`. If the destination `id` in the URL doesn't resolve via `getDestination`, the route redirects to `/destinations`. Trip details are prefillable via `?checkIn=&checkOut=&guests=` query params (see `src/lib/searchParams.js`), and a completed booking is saved to `localStorage` via `useTrips` (`src/hooks/useTrips.js`) for display on `/trips`. Advancing `step` also scrolls to top (it doesn't change the URL, so the global `ScrollToTop` doesn't catch it — see the `useEffect` on `step`).

**Persistence**: there is still no backend, but wishlist (`useWishlist`), booked trips (`useTrips`), and theme preference (`useDarkMode`) persist to `localStorage` via the shared helpers in `src/lib/storage.js`. This is per-browser, per-device state only.

**Dark mode**: class-based via Tailwind's `@custom-variant dark (&:where(.dark, .dark *));` in `src/index.css`, toggled by adding/removing `dark` on `<html>` (see `useDarkMode`/`ThemeToggle`). When touching any component's styling, add the matching `dark:` variant rather than leaving it light-only.

## License

GNU General Public License v3.0 — see `LICENSE` at the repo root.
