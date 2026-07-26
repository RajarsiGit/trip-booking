import { generateMockListings } from "../mockListings.js";

export const id = "makemytrip";
export const label = "MakeMyTrip";
export const homepage = "https://www.makemytrip.com";

// Placeholder adapter — MakeMyTrip has no public developer API, so this
// returns deterministic mock data shaped like a real search response.
// Swap the body of this function for a real API call once (if) partner
// access is available.
export async function search(query) {
  return generateMockListings({
    providerId: id,
    destination: query.destination,
    guests: query.guests,
    priceRange: [2800, 15000],
    currency: "INR",
    latencyRange: [400, 1200],
  });
}
