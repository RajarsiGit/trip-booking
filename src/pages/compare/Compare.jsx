import { useState } from "react";
import SearchForm from "../../components/SearchForm";
import { fetchProviders, searchProvider } from "../../lib/api";
import { localizePrice } from "../../lib/currency";

const initialSearch = { destination: "", checkIn: "", checkOut: "", guests: 2 };

export default function Compare() {
  const [search, setSearch] = useState(initialSearch);
  const [providers, setProviders] = useState(null);
  const [providersError, setProvidersError] = useState("");
  const [panels, setPanels] = useState({});
  const [hasSearched, setHasSearched] = useState(false);

  async function ensureProviders() {
    if (providers) return providers;
    try {
      const list = await fetchProviders();
      setProviders(list);
      setProvidersError("");
      return list;
    } catch {
      setProvidersError(
        "Couldn't reach the provider API. Run `npm run server` (or `npm run dev:all`) alongside the dev server."
      );
      return [];
    }
  }

  async function handleSearch(value) {
    setHasSearched(true);
    const list = await ensureProviders();
    if (list.length === 0) return;

    setPanels(
      Object.fromEntries(list.map((p) => [p.id, { status: "loading", results: [], error: "" }]))
    );

    list.forEach((provider) => {
      searchProvider(provider.id, value)
        .then((data) => {
          setPanels((prev) => ({
            ...prev,
            [provider.id]: { status: "success", results: data.results, error: "" },
          }));
        })
        .catch((err) => {
          setPanels((prev) => ({
            ...prev,
            [provider.id]: { status: "error", results: [], error: err.message },
          }));
        });
    });
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mb-2 flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          Compare across sites
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 sm:text-base">
          Search once, see results from every connected source side by side.
        </p>
      </div>

      <div className="mb-8 mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900/50 dark:bg-amber-900/20 dark:text-amber-300">
        These results are placeholder mock data, not live listings — none of these providers
        have a public API this app is connected to yet. Each source below is a swappable
        adapter (see <code>server/providers/</code>) ready for real credentials later. Prices
        are also converted to your local currency using static approximate exchange rates, not
        live FX data.
      </div>

      <SearchForm value={search} onChange={setSearch} onSubmit={handleSearch} />

      {providersError && (
        <p className="mt-6 text-sm font-medium text-rose-600 dark:text-rose-400">
          {providersError}
        </p>
      )}

      {hasSearched && !providersError && (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {(providers ?? []).map((provider) => (
            <ProviderPanel
              key={provider.id}
              provider={provider}
              panel={panels[provider.id] ?? { status: "loading", results: [], error: "" }}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function ProviderPanel({ provider, panel }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <a
          href={provider.homepage}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-slate-900 hover:text-sky-600 dark:text-white dark:hover:text-sky-400"
        >
          {provider.label}
        </a>
        <StatusBadge status={panel.status} />
      </div>

      {panel.status === "loading" && (
        <p className="text-sm text-slate-400 dark:text-slate-500">Searching…</p>
      )}

      {panel.status === "error" && (
        <p className="text-sm text-rose-600 dark:text-rose-400">{panel.error}</p>
      )}

      {panel.status === "success" && (
        <ul className="flex flex-col gap-3">
          {panel.results.map((listing) => (
            <li key={listing.id} className="border-t border-slate-100 pt-3 dark:border-slate-800">
              <div className="text-sm font-medium text-slate-900 dark:text-white">
                {listing.name}
              </div>
              <div className="mt-0.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>
                  ★ {listing.rating} · {listing.reviews} reviews
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {localizePrice(listing.pricePerNight, listing.currency)}/night
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    loading: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
    success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
    error: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400",
  };
  const labels = { loading: "Loading", success: "Loaded", error: "Failed" };

  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}
