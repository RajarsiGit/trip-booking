import { getProvider } from "../../server/providers/index.js";

// Vercel serverless function backing GET /api/search/:providerId in
// production. Mirrors the route in server/index.js, which is used for
// local dev instead.
export default async function handler(req, res) {
  const provider = getProvider(req.query.providerId);

  if (!provider) {
    res.status(404).json({ error: `Unknown provider "${req.query.providerId}"` });
    return;
  }

  try {
    const results = await provider.search({
      destination: req.query.destination || "",
      checkIn: req.query.checkIn || "",
      checkOut: req.query.checkOut || "",
      guests: Number(req.query.guests) || 2,
    });
    res
      .status(200)
      .json({ source: provider.id, label: provider.label, homepage: provider.homepage, results });
  } catch (err) {
    res.status(502).json({ error: `${provider.label} lookup failed: ${err.message}` });
  }
}
