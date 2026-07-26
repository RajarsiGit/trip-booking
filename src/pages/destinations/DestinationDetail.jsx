import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { getDestination } from "../../data/destinations";
import { formatCurrency } from "../../lib/currency";

export default function DestinationDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const destination = getDestination(id);

  if (!destination) {
    return <Navigate to="/destinations" replace />;
  }

  const { name, country, image, price, rating, reviews, duration, tag, description } =
    destination;
  const bookingHref = { pathname: `/booking/${id}`, search: searchParams.toString() };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        to="/destinations"
        className="text-sm font-medium text-sky-600 hover:underline dark:text-sky-400"
      >
        ← Back to destinations
      </Link>

      <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-2xl">
        <img src={image} alt={`${name}, ${country}`} className="h-full w-full object-cover" />
        {tag && (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 shadow dark:bg-slate-900/90 dark:text-white">
            {tag}
          </span>
        )}
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-900 shadow dark:bg-slate-900/90 dark:text-white">
          ★ {rating} · {reviews} reviews
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            {name}, {country}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{duration} trip</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {description}
          </p>
        </div>

        <div className="w-full shrink-0 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:w-56">
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {formatCurrency(price)}
            <span className="text-sm font-normal text-slate-400 dark:text-slate-500">
              {" "}
              /person
            </span>
          </div>
          <Link
            to={bookingHref}
            className="mt-4 block w-full rounded-lg bg-sky-600 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            Book now
          </Link>
        </div>
      </div>
    </section>
  );
}
