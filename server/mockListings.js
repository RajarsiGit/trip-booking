// Deterministic pseudo-random generator so the same query + provider always
// returns the same mock listings, instead of reshuffling on every request.
function seedFrom(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let state = seed;
  return function random() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PROPERTY_WORDS = [
  "Grand",
  "Royal",
  "Sunset",
  "Riverside",
  "Palm",
  "Heritage",
  "Skyline",
  "Garden",
  "Ocean View",
  "Central",
];

const PROPERTY_TYPES = ["Hotel", "Resort", "Suites", "Inn", "Palace", "Residency"];

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generates deterministic mock listings for a provider + search query.
 * Real provider adapters would replace this with an actual API call.
 */
export async function generateMockListings({
  providerId,
  destination,
  guests,
  count = 6,
  priceRange = [60, 320],
  currency = "USD",
  latencyRange = [300, 1400],
}) {
  const query = destination?.trim() || "Anywhere";
  const rand = mulberry32(seedFrom(`${providerId}:${query.toLowerCase()}`));

  const [minLatency, maxLatency] = latencyRange;
  await delay(minLatency + rand() * (maxLatency - minLatency));

  const [minPrice, maxPrice] = priceRange;

  return Array.from({ length: count }, (_, i) => {
    const word = PROPERTY_WORDS[Math.floor(rand() * PROPERTY_WORDS.length)];
    const type = PROPERTY_TYPES[Math.floor(rand() * PROPERTY_TYPES.length)];
    const price = Math.round(minPrice + rand() * (maxPrice - minPrice));
    const rating = Math.round((3.6 + rand() * 1.3) * 10) / 10;

    return {
      id: `${providerId}-${i}-${seedFrom(query)}`,
      name: `${query} ${word} ${type}`,
      location: query,
      image: null,
      pricePerNight: price,
      currency,
      rating,
      reviews: Math.floor(50 + rand() * 2000),
      guests: guests || 2,
    };
  });
}
