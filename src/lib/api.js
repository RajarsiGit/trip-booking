export async function fetchProviders() {
  const res = await fetch("/api/providers");
  if (!res.ok) throw new Error("Failed to load providers");
  return res.json();
}

export async function searchProvider(providerId, query) {
  const params = new URLSearchParams();
  if (query.destination) params.set("destination", query.destination);
  if (query.checkIn) params.set("checkIn", query.checkIn);
  if (query.checkOut) params.set("checkOut", query.checkOut);
  if (query.guests) params.set("guests", String(query.guests));

  const res = await fetch(`/api/search/${providerId}?${params.toString()}`);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `${providerId} search failed`);
  }
  return data;
}
