import { inputClass } from "./FormField";
import { RATING_OPTIONS, SORT_OPTIONS } from "../data/constants";
import { formatCurrency } from "../lib/currency";

export default function FilterBar({ filters, onChange, maxPossiblePrice }) {
  function update(field, value) {
    onChange({ ...filters, [field]: value });
  }

  return (
    <div className="mb-8 flex flex-wrap items-end gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <label className="flex flex-col gap-1.5 text-left">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Sort by
        </span>
        <select
          value={filters.sort}
          onChange={(e) => update("sort", e.target.value)}
          className={inputClass}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-left">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Min rating
        </span>
        <select
          value={filters.minRating}
          onChange={(e) => update("minRating", Number(e.target.value))}
          className={inputClass}
        >
          {RATING_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex min-w-[180px] flex-1 flex-col gap-1.5 text-left">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Max price: {formatCurrency(filters.maxPrice)}/person
        </span>
        <input
          type="range"
          min={0}
          max={maxPossiblePrice}
          step={50}
          value={filters.maxPrice}
          onChange={(e) => update("maxPrice", Number(e.target.value))}
          className="accent-sky-600"
        />
      </label>

      <label className="flex items-center gap-2 pb-2.5 text-sm font-medium text-slate-700 dark:text-slate-300">
        <input
          type="checkbox"
          checked={filters.savedOnly}
          onChange={(e) => update("savedOnly", e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500 dark:border-slate-600"
        />
        Saved only
      </label>
    </div>
  );
}
