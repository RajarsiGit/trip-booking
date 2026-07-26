import { generateMockListings } from "../mockListings.js";

export const id = "agoda";
export const label = "Agoda";
export const homepage = "https://www.agoda.com";

// Placeholder adapter. Agoda does run an Affiliate/API partner program —
// once real credentials are available, replace this function body with an
// authenticated call to that API and map its response into the same
// { id, name, location, image, pricePerNight, currency, rating, reviews }
// shape returned by generateMockListings.
export async function search(query) {
  return generateMockListings({
    providerId: id,
    destination: query.destination,
    guests: query.guests,
    priceRange: [55, 260],
    currency: "USD",
    latencyRange: [500, 1600],
  });
}
