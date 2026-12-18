require("dotenv").config();
const express = require("express");
const path = require("path");
const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "NEXORA AI", integrations: "not_configured" });
});

// Safe setup endpoint: no fake AI output and no exposure of secret keys.
app.post("/api/chat", (_req, res) => {
  res.status(503).json({
    error: "AI provider is not connected yet.",
    next_step: "Configure a provider API key in the server environment and implement server-side provider calls."
  });
});

app.post("/api/checkout", (_req, res) => {
  res.status(503).json({
    error: "Payments are not configured yet.",
    next_step: "Connect an eligible payment provider, hosted checkout and verified webhooks before accepting payments."
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`NEXORA AI running on port ${port}`));