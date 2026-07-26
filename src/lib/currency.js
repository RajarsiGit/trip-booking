// Maps a locale's region to the currency people there actually expect to see.
const REGION_CURRENCY = {
  US: "USD",
  GB: "GBP",
  IN: "INR",
  CA: "CAD",
  AU: "AUD",
  NZ: "NZD",
  JP: "JPY",
  CN: "CNY",
  KR: "KRW",
  SG: "SGD",
  AE: "AED",
  CH: "CHF",
  BR: "BRL",
  MX: "MXN",
  TH: "THB",
  ID: "IDR",
  ZA: "ZAR",
  SE: "SEK",
  NO: "NOK",
  DK: "DKK",
  PL: "PLN",
  DE: "EUR",
  FR: "EUR",
  ES: "EUR",
  IT: "EUR",
  NL: "EUR",
  IE: "EUR",
  PT: "EUR",
  BE: "EUR",
  AT: "EUR",
  FI: "EUR",
  GR: "EUR",
};

// Approximate, static exchange rates (units of currency per 1 USD) — for
// demo purposes only, not live rates. A real deployment would fetch these
// from an FX rates provider.
const USD_EXCHANGE_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 83,
  JPY: 155,
  CAD: 1.36,
  AUD: 1.52,
  NZD: 1.63,
  CHF: 0.88,
  SGD: 1.34,
  AED: 3.67,
  CNY: 7.2,
  KRW: 1330,
  BRL: 5.1,
  MXN: 17,
  THB: 35,
  IDR: 15800,
  ZAR: 18.5,
  SEK: 10.4,
  NOK: 10.6,
  DKK: 6.85,
  PLN: 4.0,
};

export function detectUserCurrency() {
  if (typeof navigator === "undefined") return "USD";

  try {
    const region = new Intl.Locale(navigator.language).maximize().region;
    return REGION_CURRENCY[region] || "USD";
  } catch {
    return "USD";
  }
}

export function convertCurrency(amount, from, to) {
  if (from === to) return amount;
  const fromRate = USD_EXCHANGE_RATES[from] ?? 1;
  const toRate = USD_EXCHANGE_RATES[to] ?? 1;
  return (amount / fromRate) * toRate;
}

export function formatCurrency(amount, currency = "USD") {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Converts `amount` (in `fromCurrency`) to the visitor's local currency
 * (detected from their browser locale) and formats it for display.
 */
export function localizePrice(amount, fromCurrency = "USD") {
  const userCurrency = detectUserCurrency();
  const converted = convertCurrency(amount, fromCurrency, userCurrency);
  return formatCurrency(converted, userCurrency);
}
