const express = require("express");
const rateLimit = require("express-rate-limit");
const { MODES, buildSystemPrompt } = require("../ai/prompts");
const { generateReply, AiConfigError, AiUpstreamError } = require("../ai/provider");

const router = express.Router();

// AI calls cost money, so they get a stricter limit than the rest of the API.
// Phase 4 adds Firebase sign-in checks here so only signed-in people can call it.
router.use(rateLimit({ windowMs: 60 * 1000, max: 20, message: { error: "Too many messages. Please wait a moment." } }));

// GET /api/ai/status  -> open http://localhost:5000/api/ai/status in your browser
// to check the AI is set up. It never shows the key.
router.get("/status", (req, res) => {
  const provider = (process.env.AI_PROVIDER || "").toLowerCase();
  res.json({
    routeInstalled: true,
    provider: provider || null,
    keySet: Boolean(process.env.AI_API_KEY),
    model: process.env.AI_MODEL || (provider === "openai" ? "gpt-4o-mini" : "gemini-2.5-flash"),
  });
});

const MAX_MESSAGES = 12; // only the recent conversation is sent
const MAX_CHARS = 1000; // per message

// POST /api/ai/chat
// body: { mode: "her"|"home"|"buddy", messages: [{role, content}], language?, ageGroup? }
router.post("/chat", async (req, res, next) => {
  try {
    const { mode, messages, language, ageGroup } = req.body || {};

    if (!MODES.includes(mode)) return res.status(400).json({ error: "Unknown assistant." });
    if (!Array.isArray(messages) || messages.length === 0) return res.status(400).json({ error: "Please send a message." });

    const clean = messages
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .slice(-MAX_MESSAGES)
      .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }));

    // The conversation must start with and end on the user's turn
    while (clean.length && clean[0].role !== "user") clean.shift();
    if (clean.length === 0 || clean[clean.length - 1].role !== "user") {
      return res.status(400).json({ error: "Please send a message." });
    }

    const allowedLanguages = ["English", "isiXhosa", "isiZulu"];
    const system = buildSystemPrompt(mode, {
      language: allowedLanguages.includes(language) ? language : "English",
      ageGroup: typeof ageGroup === "string" ? ageGroup.slice(0, 20) : "",
    });

    const reply = await generateReply({ system, messages: clean });
    res.json({ reply });
  } catch (err) {
    if (err instanceof AiConfigError) {
      console.error(err.message);
      return res.status(503).json({ error: "The AI is not set up on the server yet.", code: "not_configured" });
    }
    if (err instanceof AiUpstreamError) {
      return res.status(502).json({ error: "The AI is not responding right now. Please try again.", code: "upstream" });
    }
    next(err);
  }
});

module.exports = router;
