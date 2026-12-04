// Calls the PAUSE backend (pause-server). No AI keys are ever in the React app.
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export async function sendChat({ mode, messages, language, ageGroup }) {
  let res;
  try {
    res = await fetch(`${API_URL}/api/ai/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode, messages, language, ageGroup }),
    });
  } catch {
    throw new Error("Can't reach the PAUSE server. Is it running? (In the pause-server folder: npm run dev)");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data.reply;
}
