import { generateMockListings } from "../mockListings.js";

export const id = "booking";
export const label = "Booking.com";
export const homepage = "https://www.booking.com";

// Placeholder adapter. Booking.com's Demand API requires an approved
// partner agreement — once real credentials are available, replace this
// function body with an authenticated call to that API and map its
// response into the same shape returned by generateMockListings.
export async function search(query) {
  return generateMockListings({
    providerId: id,
    destination: query.destination,
    guests: query.guests,
    priceRange: [60, 280],
    currency: "EUR",
    latencyRange: [450, 1500],
  });
}
