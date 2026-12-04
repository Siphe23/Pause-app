import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { sendChat } from "../../services/api";

// A real chat with the AI through the PAUSE server.
// The conversation is kept in memory only: it is not saved anywhere,
// and is gone when the page is refreshed.
export default function ChatPanel({ mode, title, intro, suggestions = [], language = "English", ageGroup = "", className = "" }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, busy]);

  async function send(content) {
    const clean = content.trim();
    if (!clean || busy) return;
    const next = [...messages, { role: "user", content: clean }];
    setMessages(next);
    setText("");
    setError("");
    setBusy(true);
    try {
      const reply = await sendChat({ mode, messages: next, language, ageGroup });
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={`chat ${className}`} aria-label={title}>
      <div className="chat-log" role="log" aria-live="polite">
        {messages.length === 0 && (
          <div className="chat-intro">
            <p>{intro}</p>
            {suggestions.length > 0 && (
              <div className="chat-suggestions">
                {suggestions.map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => send(s)}>{s}</button>
                ))}
              </div>
            )}
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`bubble ${m.role}`}>{m.content}</div>
        ))}
        {busy && <div className="bubble assistant typing" aria-label="Thinking">…</div>}
        <div ref={endRef} />
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}

      <form className="chat-form" onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <input
          className="input"
          value={text}
          maxLength={1000}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message"
          aria-label="Your message"
        />
        <button type="submit" className="btn btn-primary" disabled={busy || !text.trim()} aria-label="Send">
          <Send size={18} />
        </button>
      </form>
      <p className="chat-note small muted">AI can make mistakes. Chats are not saved.</p>
    </section>
  );
}
