export function buildPrefillParams(search) {
  const params = new URLSearchParams();
  if (search?.checkIn) params.set("checkIn", search.checkIn);
  if (search?.checkOut) params.set("checkOut", search.checkOut);
  if (search?.guests) params.set("guests", String(search.guests));
  return params;
}

export function readPrefillParams(searchParams) {
  const guests = Number(searchParams.get("guests"));
  return {
    checkIn: searchParams.get("checkIn") || "",
    checkOut: searchParams.get("checkOut") || "",
    guests: Number.isInteger(guests) && guests > 0 ? guests : undefined,
  };
}

export function buildSearchQuery(search) {
  const params = buildPrefillParams(search);
  if (search?.destination) params.set("destination", search.destination);
  return params;
}

export function readSearchQuery(searchParams) {
  const prefill = readPrefillParams(searchParams);
  return {
    destination: searchParams.get("destination") || "",
    checkIn: prefill.checkIn,
    checkOut: prefill.checkOut,
    guests: prefill.guests ?? 2,
  };
}
