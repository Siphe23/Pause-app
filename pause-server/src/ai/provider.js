// Talks to the AI provider. The API key is read here, on the server only.
// Choose the provider in pause-server/.env:  AI_PROVIDER=gemini  or  AI_PROVIDER=openai
// Uses Node's built-in fetch, so no extra packages are needed.

const TIMEOUT_MS = 25000;

class AiConfigError extends Error {}
class AiUpstreamError extends Error {}

async function postJson(url, headers, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      // Log the detail on the server only. Never send provider errors to the browser.
      console.error("AI provider error", res.status, JSON.stringify(data).slice(0, 500));
      throw new AiUpstreamError(`Provider returned ${res.status}`);
    }
    return data;
  } catch (err) {
    if (err instanceof AiUpstreamError) throw err;
    console.error("AI request failed:", err.message);
    throw new AiUpstreamError("Could not reach the AI provider");
  } finally {
    clearTimeout(timer);
  }
}

async function gemini({ apiKey, model, system, messages, maxTokens }) {
  const base = process.env.AI_BASE_URL || "https://generativelanguage.googleapis.com";
  const data = await postJson(
    `${base}/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    { "x-goog-api-key": apiKey },
    {
      systemInstruction: { parts: [{ text: system }] },
      contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
      generationConfig: { maxOutputTokens: maxTokens, temperature: 0.7 },
    }
  );
  const parts = data.candidates?.[0]?.content?.parts || [];
  return parts.map((p) => p.text || "").join("").trim();
}

async function openai({ apiKey, model, system, messages, maxTokens }) {
  const base = process.env.AI_BASE_URL || "https://api.openai.com";
  const data = await postJson(
    `${base}/v1/chat/completions`,
    { Authorization: `Bearer ${apiKey}` },
    { model, max_tokens: maxTokens, temperature: 0.7, messages: [{ role: "system", content: system }, ...messages] }
  );
  return (data.choices?.[0]?.message?.content || "").trim();
}

const providers = { gemini, openai };
const defaultModels = { gemini: "gemini-2.5-flash", openai: "gpt-4o-mini" };

async function generateReply({ system, messages, maxTokens = 400 }) {
  const name = (process.env.AI_PROVIDER || "").toLowerCase();
  const apiKey = process.env.AI_API_KEY;
  if (!name || !apiKey) throw new AiConfigError("AI_PROVIDER and AI_API_KEY are not set in pause-server/.env");
  if (!providers[name]) throw new AiConfigError(`Unknown AI_PROVIDER "${name}". Use gemini or openai.`);
  const model = process.env.AI_MODEL || defaultModels[name];
  const text = await providers[name]({ apiKey, model, system, messages, maxTokens });
  if (!text) throw new AiUpstreamError("Empty reply from the AI provider");
  return text;
}

module.exports = { generateReply, AiConfigError, AiUpstreamError };
