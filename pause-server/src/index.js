// PAUSE backend — the secure middle layer between the app and AI/Firebase.
// AI keys live here (never in the React app).
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const healthRoutes = require("./routes/health");
const aiRoutes = require("./routes/ai");

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:3000";

app.use(helmet()); // sensible security headers
app.use(cors({ origin: CLIENT_ORIGIN })); // only our app may call the API
app.use(express.json({ limit: "100kb" })); // read JSON bodies, reject huge ones
app.use("/api", rateLimit({ windowMs: 60 * 1000, max: 60 })); // max 60 requests/minute per user

app.use("/api/health", healthRoutes);
app.use("/api/ai", aiRoutes);

// Unknown routes
app.use((req, res) => res.status(404).json({ error: "Not found" }));

// Errors: log details on the server, show a safe message to the user
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});

app.listen(PORT, () => {
  console.log(`PAUSE server running on http://localhost:${PORT}`);
  console.log(process.env.AI_API_KEY && process.env.AI_PROVIDER
    ? `AI ready: ${process.env.AI_PROVIDER} (open /api/ai/status to check)`
    : "AI NOT set up: add AI_PROVIDER and AI_API_KEY to pause-server/.env, then restart");
});
