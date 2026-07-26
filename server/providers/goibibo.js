import { generateMockListings } from "../mockListings.js";

export const id = "goibibo";
export const label = "Goibibo";
export const homepage = "https://www.goibibo.com";

// Placeholder adapter — Goibibo has no public developer API, so this
// returns deterministic mock data shaped like a real search response.
// Swap the body of this function for a real API call once (if) partner
// access is available.
export async function search(query) {
  return generateMockListings({
    providerId: id,
    destination: query.destination,
    guests: query.guests,
    priceRange: [2500, 14200],
    currency: "INR",
    latencyRange: [300, 1000],
  });
}
