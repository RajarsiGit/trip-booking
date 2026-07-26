import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchForm from "../../components/SearchForm";
import DestinationGrid from "../../components/DestinationGrid";
import FilterBar from "../../components/FilterBar";
import { destinations } from "../../data/destinations";
import { useWishlist } from "../../hooks/useWishlist";
import { readSearchQuery } from "../../lib/searchParams";

const MAX_PRICE = Math.max(...destinations.map((d) => d.price));
const initialFilters = { sort: "recommended", minRating: 0, maxPrice: MAX_PRICE, savedOnly: false };
const PAGE_SIZE = 12;

export default function Destinations() {
  const [urlParams] = useSearchParams();
  const [search, setSearch] = useState(() => readSearchQuery(urlParams));
  const [filters, setFilters] = useState(initialFilters);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const wishlist = useWishlist();

  const filtered = useMemo(() => {
    const q = search.destination.trim().toLowerCase();

    const list = destinations.filter((d) => {
      if (q && !d.name.toLowerCase().includes(q) && !d.country.toLowerCase().includes(q)) {
        return false;
      }
      if (d.rating < filters.minRating) return false;
      if (d.price > filters.maxPrice) return false;
      if (filters.savedOnly && !wishlist.has(d.id)) return false;
      return true;
    });

    if (filters.sort === "price-asc") return list.sort((a, b) => a.price - b.price);
    if (filters.sort === "price-desc") return list.sort((a, b) => b.price - a.price);
    if (filters.sort === "rating-desc") return list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [search.destination, filters, wishlist]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search.destination, filters]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mb-8 flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          All destinations
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 sm:text-base">
          Showing {visible.length} of {filtered.length} destination
          {filtered.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="mb-8">
        <SearchForm value={search} onChange={setSearch} />
      </div>

      <FilterBar filters={filters} onChange={setFilters} maxPossiblePrice={MAX_PRICE} />

      <DestinationGrid destinations={visible} search={search} wishlist={wishlist} />

      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="rounded-lg border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            View more
          </button>
        </div>
      )}
    </section>
  );
}
