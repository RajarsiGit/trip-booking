import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SearchForm from "../components/SearchForm";
import DestinationGrid from "../components/DestinationGrid";
import { destinations } from "../data/destinations";
import { useWishlist } from "../hooks/useWishlist";
import { buildSearchQuery } from "../lib/searchParams";

const initialSearch = { destination: "", checkIn: "", checkOut: "", guests: 2 };

const FEATURED = [...destinations].sort((a, b) => b.rating - a.rating).slice(0, 6);

const HIGHLIGHTS = [
  {
    title: "Handpicked destinations",
    description: "Every trip on Wayfarer is curated for quality, not padded out for quantity.",
  },
  {
    title: "Transparent pricing",
    description: "See the full total — guests, room type, and nights — before you ever pay.",
  },
  {
    title: "Book in minutes",
    description: "A simple 4-step flow takes you from dates to confirmation without the hassle.",
  },
];

export default function Home() {
  const [search, setSearch] = useState(initialSearch);
  const wishlist = useWishlist();
  const navigate = useNavigate();

  function handleSearch(value) {
    navigate({ pathname: "/destinations", search: buildSearchQuery(value).toString() });
  }

  return (
    <>
      <section className="relative overflow-hidden bg-slate-900">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1600&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/70 to-slate-900" />

        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Find your next great escape
            </h1>
            <p className="mt-4 text-base text-slate-200 sm:text-lg">
              Handpicked destinations, transparent pricing, and a booking flow that takes
              minutes, not hours.
            </p>
          </div>

          <div className="mt-8 sm:mt-10">
            <SearchForm value={search} onChange={setSearch} onSubmit={handleSearch} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <div key={item.title}>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
        <div className="mb-8 flex flex-col gap-1 sm:mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Popular destinations
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 sm:text-base">
            A few traveler favorites to start with.
          </p>
        </div>

        <DestinationGrid destinations={FEATURED} search={search} wishlist={wishlist} />

        <div className="mt-10 flex justify-center">
          <Link
            to="/destinations"
            className="rounded-lg bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            Browse all {destinations.length} destinations
          </Link>
        </div>
      </section>
    </>
  );
}
