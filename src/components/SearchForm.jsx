import { useState } from "react";

export default function SearchForm({ onSearch }) {
  const [form, setForm] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 2,
  });

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSearch?.(form);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-4 rounded-2xl bg-white p-4 shadow-xl shadow-slate-900/10 sm:p-6 md:grid-cols-[1.4fr_1fr_1fr_1fr_auto] md:items-end md:gap-3"
    >
      <label className="flex flex-col gap-1.5 text-left">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Destination
        </span>
        <input
          type="text"
          placeholder="Where to?"
          value={form.destination}
          onChange={(e) => update("destination", e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-left">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Check-in
        </span>
        <input
          type="date"
          value={form.checkIn}
          onChange={(e) => update("checkIn", e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-left">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Check-out
        </span>
        <input
          type="date"
          value={form.checkOut}
          onChange={(e) => update("checkOut", e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-left">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Guests
        </span>
        <select
          value={form.guests}
          onChange={(e) => update("guests", Number(e.target.value))}
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} guest{n > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 md:mt-0"
      >
        Search
      </button>
    </form>
  );
}
