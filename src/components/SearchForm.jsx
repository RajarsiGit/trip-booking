import { Field, inputClass } from "./FormField";
import { GUEST_OPTIONS } from "../data/constants";

export default function SearchForm({ value, onChange, onSubmit }) {
  function update(field, val) {
    onChange({ ...value, [field]: val });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit?.(value);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-4 rounded-2xl bg-white p-4 shadow-xl shadow-slate-900/10 dark:bg-slate-900 sm:p-6 md:grid-cols-[1.4fr_1fr_1fr_1fr_auto] md:items-end md:gap-3"
    >
      <Field label="Destination">
        <input
          type="text"
          placeholder="Where to?"
          value={value.destination}
          onChange={(e) => update("destination", e.target.value)}
          className={inputClass}
        />
      </Field>

      <Field label="Check-in">
        <input
          type="date"
          value={value.checkIn}
          onChange={(e) => update("checkIn", e.target.value)}
          className={inputClass}
        />
      </Field>

      <Field label="Check-out">
        <input
          type="date"
          value={value.checkOut}
          onChange={(e) => update("checkOut", e.target.value)}
          className={inputClass}
        />
      </Field>

      <Field label="Guests">
        <select
          value={value.guests}
          onChange={(e) => update("guests", Number(e.target.value))}
          className={inputClass}
        >
          {GUEST_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n} guest{n > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </Field>

      <button
        type="submit"
        className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 md:mt-0"
      >
        Search
      </button>
    </form>
  );
}
