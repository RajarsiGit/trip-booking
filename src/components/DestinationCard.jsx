import { Link } from "react-router-dom";
import { buildPrefillParams } from "../lib/searchParams";
import { formatCurrency } from "../lib/currency";

export default function DestinationCard({ destination, search, isSaved, onToggleSave }) {
  const { id, name, country, image, price, rating, reviews, duration, tag, description } =
    destination;

  const prefill = buildPrefillParams(search).toString();
  const detailHref = { pathname: `/destinations/${id}`, search: prefill };
  const bookingHref = { pathname: `/booking/${id}`, search: prefill };

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link to={detailHref} className="absolute inset-0" aria-label={`View ${name} details`}>
          <img
            src={image}
            alt={`${name}, ${country}`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </Link>
        {tag && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 shadow dark:bg-slate-900/90 dark:text-white">
            {tag}
          </span>
        )}
        <span className="pointer-events-none absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-900 shadow dark:bg-slate-900/90 dark:text-white">
          ★ {rating}
        </span>
        <button
          type="button"
          onClick={onToggleSave}
          aria-label={isSaved ? `Remove ${name} from saved` : `Save ${name}`}
          aria-pressed={isSaved}
          className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-base shadow transition hover:scale-110 dark:bg-slate-900/90"
        >
          <span className={isSaved ? "text-rose-500" : "text-slate-400"}>
            {isSaved ? "♥" : "♡"}
          </span>
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              <Link to={detailHref} className="hover:text-sky-600 dark:hover:text-sky-400">
                {name}
              </Link>
            </h3>
            <span className="whitespace-nowrap text-xs text-slate-400 dark:text-slate-500">
              {country}
            </span>
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="text-xs text-slate-400 dark:text-slate-500">
            {duration} · {reviews} reviews
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-slate-900 dark:text-white">
              {formatCurrency(price)}
              <span className="text-xs font-normal text-slate-400 dark:text-slate-500">
                {" "}
                /person
              </span>
            </div>
          </div>
        </div>

        <Link
          to={bookingHref}
          className="mt-1 block w-full rounded-lg bg-slate-900 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-sky-600 dark:bg-sky-600 dark:hover:bg-sky-500"
        >
          Book now
        </Link>
      </div>
    </div>
  );
}
