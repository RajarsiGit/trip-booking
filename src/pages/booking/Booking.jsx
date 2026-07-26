import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import Stepper from "../../components/Stepper";
import { Field, inputClass } from "../../components/FormField";
import { GUEST_OPTIONS } from "../../data/constants";
import { getDestination } from "../../data/destinations";
import { readPrefillParams } from "../../lib/searchParams";
import { formatCurrency } from "../../lib/currency";
import { useTrips } from "../../hooks/useTrips";

const STEPS = ["Trip details", "Traveler info", "Payment", "Confirmation"];

const initialTraveler = { firstName: "", lastName: "", email: "", phone: "" };
const initialPayment = { cardName: "", cardNumber: "", expiry: "", cvc: "" };

const ROOM_TYPES = [
  { id: "standard", label: "Standard room", multiplier: 1 },
  { id: "deluxe", label: "Deluxe room", multiplier: 1.35 },
  { id: "suite", label: "Suite", multiplier: 1.8 },
];

function buildInitialTrip(prefill) {
  return {
    checkIn: prefill?.checkIn || "",
    checkOut: prefill?.checkOut || "",
    guests: prefill?.guests || 2,
    roomType: "standard",
  };
}

export default function Booking() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const destination = getDestination(id);
  const { addTrip } = useTrips();

  const [step, setStep] = useState(1);
  const [trip, setTrip] = useState(() => buildInitialTrip(readPrefillParams(searchParams)));
  const [traveler, setTraveler] = useState(initialTraveler);
  const [payment, setPayment] = useState(initialPayment);
  const [confirmation, setConfirmation] = useState(null);
  const [tripError, setTripError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const nights = useMemo(() => {
    if (!trip.checkIn || !trip.checkOut) return 0;
    const diff = new Date(trip.checkOut) - new Date(trip.checkIn);
    return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)));
  }, [trip.checkIn, trip.checkOut]);

  const roomMultiplier = ROOM_TYPES.find((r) => r.id === trip.roomType)?.multiplier ?? 1;
  const nightsForTotal = nights || 1;
  const total = destination
    ? Math.round(destination.price * trip.guests * roomMultiplier * (nightsForTotal / 5))
    : 0;

  if (!destination) {
    return <Navigate to="/destinations" replace />;
  }

  function next() {
    setStep((s) => Math.min(s + 1, STEPS.length));
  }
  function back() {
    setStep((s) => Math.max(s - 1, 1));
  }

  function handleTripSubmit(e) {
    e.preventDefault();
    if (nights <= 0) {
      setTripError("Check-out must be after check-in.");
      return;
    }
    setTripError("");
    next();
  }

  function handleTravelerSubmit(e) {
    e.preventDefault();
    next();
  }

  function handlePaymentSubmit(e) {
    e.preventDefault();
    const booking = {
      reference: `WF-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      destination,
      trip,
      traveler,
      total,
      bookedAt: new Date().toISOString(),
    };
    setConfirmation(booking);
    addTrip(booking);
    next();
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        to="/destinations"
        className="text-sm font-medium text-sky-600 hover:underline dark:text-sky-400"
      >
        ← Back to destinations
      </Link>

      <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
        <img
          src={destination.image}
          alt={destination.name}
          className="h-32 w-full rounded-xl object-cover sm:h-20 sm:w-28"
        />
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">
            {destination.name}, {destination.country}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {destination.duration} · from {formatCurrency(destination.price)} / person
          </p>
        </div>
      </div>

      <div className="mt-8">
        <Stepper steps={STEPS} currentStep={step} />
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        {step === 1 && (
          <TripDetailsStep
            trip={trip}
            setTrip={setTrip}
            error={tripError}
            onSubmit={handleTripSubmit}
          />
        )}

        {step === 2 && (
          <TravelerInfoStep
            traveler={traveler}
            setTraveler={setTraveler}
            onSubmit={handleTravelerSubmit}
            onBack={back}
          />
        )}

        {step === 3 && (
          <PaymentStep
            payment={payment}
            setPayment={setPayment}
            total={total}
            nights={nightsForTotal}
            onSubmit={handlePaymentSubmit}
            onBack={back}
          />
        )}

        {step === 4 && confirmation && <ConfirmationStep confirmation={confirmation} />}
      </div>
    </section>
  );
}

const todayISO = new Date().toISOString().slice(0, 10);

function TripDetailsStep({ trip, setTrip, error, onSubmit }) {
  function update(field, value) {
    setTrip((t) => ({ ...t, [field]: value }));
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Trip details</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Check-in">
          <input
            required
            type="date"
            min={todayISO}
            value={trip.checkIn}
            onChange={(e) => update("checkIn", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Check-out">
          <input
            required
            type="date"
            min={trip.checkIn || todayISO}
            value={trip.checkOut}
            onChange={(e) => update("checkOut", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Guests">
          <select
            value={trip.guests}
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
        <Field label="Room type">
          <select
            value={trip.roomType}
            onChange={(e) => update("roomType", e.target.value)}
            className={inputClass}
          >
            {ROOM_TYPES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {error && <p className="text-sm font-medium text-rose-600">{error}</p>}

      <StepActions submitLabel="Continue" />
    </form>
  );
}

function TravelerInfoStep({ traveler, setTraveler, onSubmit, onBack }) {
  function update(field, value) {
    setTraveler((t) => ({ ...t, [field]: value }));
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Traveler info</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="First name">
          <input
            required
            type="text"
            value={traveler.firstName}
            onChange={(e) => update("firstName", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Last name">
          <input
            required
            type="text"
            value={traveler.lastName}
            onChange={(e) => update("lastName", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Email">
          <input
            required
            type="email"
            value={traveler.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Phone">
          <input
            required
            type="tel"
            value={traveler.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputClass}
          />
        </Field>
      </div>

      <StepActions submitLabel="Continue" onBack={onBack} />
    </form>
  );
}

function PaymentStep({ payment, setPayment, total, nights, onSubmit, onBack }) {
  function update(field, value) {
    setPayment((p) => ({ ...p, [field]: value }));
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Payment</h2>

      <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        <div className="flex justify-between">
          <span>Trip length</span>
          <span className="font-medium text-slate-900 dark:text-white">{nights} nights</span>
        </div>
        <div className="mt-1 flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900 dark:border-slate-700 dark:text-white">
          <span>Total due</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Name on card" className="sm:col-span-2">
          <input
            required
            type="text"
            value={payment.cardName}
            onChange={(e) => update("cardName", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Card number" className="sm:col-span-2">
          <input
            required
            type="text"
            inputMode="numeric"
            placeholder="1234 5678 9012 3456"
            maxLength={19}
            value={payment.cardNumber}
            onChange={(e) => update("cardNumber", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Expiry">
          <input
            required
            type="text"
            placeholder="MM/YY"
            maxLength={5}
            value={payment.expiry}
            onChange={(e) => update("expiry", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="CVC">
          <input
            required
            type="text"
            inputMode="numeric"
            maxLength={4}
            value={payment.cvc}
            onChange={(e) => update("cvc", e.target.value)}
            className={inputClass}
          />
        </Field>
      </div>

      <StepActions submitLabel={`Pay ${formatCurrency(total)}`} onBack={onBack} />
    </form>
  );
}

function ConfirmationStep({ confirmation }) {
  const { reference, destination, trip, traveler, total } = confirmation;

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
        ✓
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Booking confirmed!</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          A confirmation email is on its way to {traveler.email}.
        </p>
      </div>

      <div className="w-full rounded-xl border border-slate-200 bg-slate-50 p-5 text-left text-sm dark:border-slate-800 dark:bg-slate-800">
        <div className="flex justify-between border-b border-slate-200 pb-3 dark:border-slate-700">
          <span className="text-slate-500 dark:text-slate-400">Booking reference</span>
          <span className="font-mono font-semibold text-slate-900 dark:text-white">
            {reference}
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <Row label="Destination" value={`${destination.name}, ${destination.country}`} />
          <Row label="Dates" value={`${trip.checkIn} → ${trip.checkOut}`} />
          <Row label="Guests" value={String(trip.guests)} />
          <Row label="Traveler" value={`${traveler.firstName} ${traveler.lastName}`} />
          <Row label="Total paid" value={formatCurrency(total)} />
        </div>
      </div>

      <Link
        to="/destinations"
        className="w-full rounded-lg bg-sky-600 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-sky-700 sm:w-auto sm:px-8"
      >
        Back to destinations
      </Link>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="font-medium text-slate-900 dark:text-white">{value}</span>
    </div>
  );
}

function StepActions({ submitLabel, onBack }) {
  return (
    <div className="mt-2 flex items-center justify-between gap-3">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Back
        </button>
      ) : (
        <span />
      )}
      <button
        type="submit"
        className="rounded-lg bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
      >
        {submitLabel}
      </button>
    </div>
  );
}
