import { useMemo, useState } from "react";
import SearchForm from "../components/SearchForm";
import DestinationGrid from "../components/DestinationGrid";
import { destinations } from "../data/destinations";

export default function Home() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query) return destinations;
    const q = query.toLowerCase();
    return destinations.filter(
      (d) => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q)
    );
  }, [query]);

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
            <SearchForm onSearch={(form) => setQuery(form.destination)} />
          </div>
        </div>
      </section>

      <section id="destinations" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-col gap-1 sm:mb-10">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Popular destinations
          </h2>
          <p className="text-sm text-slate-500 sm:text-base">
            {filtered.length} destination{filtered.length === 1 ? "" : "s"} available
          </p>
        </div>

        <DestinationGrid destinations={filtered} />
      </section>
    </>
  );
}
