import DestinationCard from "./DestinationCard";

export default function DestinationGrid({ destinations, search, wishlist }) {
  if (destinations.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
        No destinations match your search. Try a different city or country.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {destinations.map((destination) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
          search={search}
          isSaved={wishlist?.has(destination.id) ?? false}
          onToggleSave={() => wishlist?.toggle(destination.id)}
        />
      ))}
    </div>
  );
}
