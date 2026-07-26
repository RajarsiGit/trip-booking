import express from "express";
import cors from "cors";
import { providers, getProvider } from "./providers/index.js";

const PORT = process.env.PORT || 4000;

const app = express();
app.use(cors());

app.get("/api/providers", (req, res) => {
  res.json(providers.map(({ id, label, homepage }) => ({ id, label, homepage })));
});

app.get("/api/search/:providerId", async (req, res) => {
  const provider = getProvider(req.params.providerId);

  if (!provider) {
    res.status(404).json({ error: `Unknown provider "${req.params.providerId}"` });
    return;
  }

  try {
    const results = await provider.search({
      destination: req.query.destination || "",
      checkIn: req.query.checkIn || "",
      checkOut: req.query.checkOut || "",
      guests: Number(req.query.guests) || 2,
    });
    res.json({ source: provider.id, label: provider.label, homepage: provider.homepage, results });
  } catch (err) {
    res.status(502).json({ error: `${provider.label} lookup failed: ${err.message}` });
  }
});

app.listen(PORT, () => {
  console.log(`Mock provider API listening on http://localhost:${PORT}`);
});
