import { Link } from "react-router-dom";
import { useTrips } from "../../hooks/useTrips";
import { formatCurrency } from "../../lib/currency";

export default function MyTrips() {
  const { trips } = useTrips();

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">My trips</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Bookings you've completed on this device.
      </p>

      {trips.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
          No trips booked yet.{" "}
          <Link to="/destinations" className="text-sky-600 hover:underline dark:text-sky-400">
            Find a destination
          </Link>
          .
        </div>
      ) : (
        <ul className="mt-8 flex flex-col gap-4">
          {trips.map((booking) => (
            <li
              key={booking.reference}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center"
            >
              <img
                src={booking.destination.image}
                alt={booking.destination.name}
                className="h-32 w-full rounded-xl object-cover sm:h-20 sm:w-28"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-semibold text-slate-900 dark:text-white">
                    {booking.destination.name}, {booking.destination.country}
                  </h2>
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                    {booking.reference}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {booking.trip.checkIn} → {booking.trip.checkOut} · {booking.trip.guests} guest
                  {booking.trip.guests > 1 ? "s" : ""}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {formatCurrency(booking.total)} total
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
