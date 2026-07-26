import { providers } from "../server/providers/index.js";

// Vercel serverless function backing GET /api/providers in production.
// Mirrors the route in server/index.js, which is used for local dev instead.
export default function handler(req, res) {
  res.status(200).json(providers.map(({ id, label, homepage }) => ({ id, label, homepage })));
}
