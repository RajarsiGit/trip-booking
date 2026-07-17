import { Link } from "react-router-dom";

export default function DestinationCard({ destination }) {
  const { id, name, country, image, price, rating, reviews, duration, tag, description } =
    destination;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={`${name}, ${country}`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {tag && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 shadow">
            {tag}
          </span>
        )}
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-900 shadow">
          ★ {rating}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-900">{name}</h3>
            <span className="whitespace-nowrap text-xs text-slate-400">{country}</span>
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm text-slate-500">{description}</p>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
          <div className="text-xs text-slate-400">
            {duration} · {reviews} reviews
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-slate-900">
              ${price}
              <span className="text-xs font-normal text-slate-400"> /person</span>
            </div>
          </div>
        </div>

        <Link
          to={`/booking/${id}`}
          className="mt-1 block w-full rounded-lg bg-slate-900 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-sky-600"
        >
          Book now
        </Link>
      </div>
    </div>
  );
}
