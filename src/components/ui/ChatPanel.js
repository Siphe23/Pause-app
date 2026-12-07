import { useEffect, useRef, useState } from "react";
import { Send, Mic, Square, Volume2, VolumeX } from "lucide-react";
import { sendChat } from "../../services/api";

// A real chat with the AI through the PAUSE server.
// - Type a message, or tap the microphone and speak.
// - The reply is shown as text and can be read out loud.
// - voice mode: a big microphone, a hands-free loop (listen -> think -> speak -> listen again).
// Voice uses the browser's own speech tools. The microphone only listens after you tap it.
// Nothing is recorded or saved. The conversation is kept in memory only.

const SPEECH_LANG = { English: "en-ZA", isiZulu: "zu-ZA", isiXhosa: "xh-ZA" };

function getRecognition() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  return R ? new R() : null;
}

function cleanForSpeech(text) {
  return text.replace(/[*_#`>~]/g, "").replace(/\s+/g, " ").trim();
}

// Long text can make some phones stop talking part-way, so speak it in sentence chunks
function toChunks(text) {
  const parts = text.match(/[^.!?\n]+[.!?]*/g) || [text];
  const chunks = [];
  let cur = "";
  for (const p of parts) {
    if ((cur + p).length > 160 && cur) { chunks.push(cur.trim()); cur = p; } else cur += p;
  }
  if (cur.trim()) chunks.push(cur.trim());
  return chunks;
}

export default function ChatPanel({ mode, title, intro, suggestions = [], language = "English", ageGroup = "", autoSpeak = false, voice = false }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [listening, setListening] = useState(false);
  const [speakReplies, setSpeakReplies] = useState(autoSpeak || voice);
  const [speaking, setSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);
  const endRef = useRef(null);
  const recRef = useRef(null);
  const messagesRef = useRef([]); // always the latest messages (avoids stale values in speech callbacks)
  const busyRef = useRef(false);
  const loopRef = useRef(false); // voice mode: keep listening after each reply
  const speakRepliesRef = useRef(speakReplies);
  speakRepliesRef.current = speakReplies;

  const canListen = typeof window !== "undefined" && !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;
  const speechLang = SPEECH_LANG[language] || "en-ZA";

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, busy]);

  // Phones load their voices a moment late, so listen for them
  useEffect(() => {
    if (!canSpeak) return undefined;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.addEventListener?.("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener?.("voiceschanged", load);
  }, [canSpeak]);

  // Stop the microphone and any speech when leaving the page
  useEffect(() => () => {
    loopRef.current = false;
    try { recRef.current?.abort(); } catch {}
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  // Pick the best voice we have. If there is no voice for the language (common for
  // en-ZA on Android) fall back to any English voice, otherwise the phone stays silent.
  function pickVoice() {
    const list = voices.length ? voices : window.speechSynthesis.getVoices();
    const wanted = speechLang.slice(0, 2);
    return (
      list.find((v) => v.lang.replace("_", "-") === speechLang) ||
      list.find((v) => v.lang.toLowerCase().startsWith(wanted)) ||
      list.find((v) => v.lang.toLowerCase().startsWith("en")) ||
      null
    );
  }

  // Phones only allow sound after a tap. Calling this inside a tap "unlocks" speech.
  function unlockSpeech() {
    if (!canSpeak) return;
    try {
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      window.speechSynthesis.speak(u);
    } catch {}
  }

  function speak(reply, onDone) {
    if (!canSpeak) { onDone?.(); return; }
    window.speechSynthesis.cancel();
    const chunks = toChunks(cleanForSpeech(reply));
    if (!chunks.length) { onDone?.(); return; }
    const voice = pickVoice();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setSpeaking(false);
      onDone?.();
    };
    chunks.forEach((chunk, i) => {
      const u = new SpeechSynthesisUtterance(chunk);
      if (voice) { u.voice = voice; u.lang = voice.lang; } // no voice found: let the phone use its default
      u.rate = mode === "buddy" ? 0.9 : 1;
      if (i === 0) u.onstart = () => setSpeaking(true);
      if (i === chunks.length - 1) u.onend = finish;
      u.onerror = (e) => {
        if (e.error === "interrupted" || e.error === "canceled") { setSpeaking(false); return; }
        setError("I couldn't play my voice. Check your phone's media volume isn't on silent.");
        finish();
      };
      window.speechSynthesis.speak(u);
    });
  }

  function stopSpeaking() {
    if (canSpeak) window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  async function send(content, { spoken = false } = {}) {
    const clean = content.trim();
    if (!clean || busyRef.current) return;
    stopSpeaking();
    const next = [...messagesRef.current, { role: "user", content: clean }];
    messagesRef.current = next;
    setMessages(next);
    setText("");
    setError("");
    busyRef.current = true;
    setBusy(true);
    let reply = null;
    try {
      reply = await sendChat({ mode, messages: next, language, ageGroup });
      const withReply = [...next, { role: "assistant", content: reply }];
      messagesRef.current = withReply;
      setMessages(withReply);
    } catch (err) {
      setError(err.message);
      loopRef.current = false;
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
    if (reply === null) return;
    const talkBack = speakRepliesRef.current || spoken || voice;
    const afterSpeech = () => { if (voice && loopRef.current) startListening(); };
    if (talkBack) {
      setSpeakReplies(true);
      speak(reply, afterSpeech);
    } else {
      afterSpeech();
    }
  }

  function startListening() {
    const rec = getRecognition();
    if (!rec) {
      loopRef.current = false;
      setError("This browser can't listen. Please open Pause in Chrome, or tap Type.");
      return;
    }
    stopSpeaking();
    setError("");
    rec.lang = speechLang;
    rec.interimResults = true;
    rec.continuous = false; // one sentence, then it stops by itself
    let finalText = "";
    rec.onresult = (e) => {
      let heard = "";
      for (let i = 0; i < e.results.length; i++) heard += e.results[i][0].transcript;
      setText(heard);
      if (e.results[e.results.length - 1].isFinal) finalText = heard;
    };
    rec.onerror = (e) => {
      setListening(false);
      loopRef.current = false;
      if (e.error === "not-allowed" || e.error === "service-not-allowed") setError("Microphone is blocked. Allow the microphone for this site in your browser, then try again.");
      else if (e.error === "no-speech") setError("I didn't hear anything. Tap the microphone and try again.");
      else if (e.error === "audio-capture") setError("I can't find a microphone on this device.");
      else if (e.error === "network") setError("Listening needs the internet. Check your connection and try again.");
      else if (e.error === "language-not-supported") setError(`Your browser can't listen in ${language}. Try English, or type.`);
      else if (e.error !== "aborted") setError("Couldn't listen. Please try again or type.");
    };
    rec.onend = () => {
      setListening(false);
      if (finalText.trim()) send(finalText, { spoken: true });
      else loopRef.current = false;
    };
    recRef.current = rec;
    try {
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
      loopRef.current = false;
    }
  }

  function toggleMic() {
    if (listening) {
      loopRef.current = false;
      try { recRef.current?.stop(); } catch {}
      return;
    }
    unlockSpeech(); // inside the tap, so the phone lets us talk later
    loopRef.current = voice;
    startListening();
  }

  function stopAll() {
    loopRef.current = false;
    try { recRef.current?.abort(); } catch {}
    setListening(false);
    stopSpeaking();
  }

  const status = listening ? "Listening… speak now" : busy ? "Thinking…" : speaking ? "Speaking…" : "Tap the microphone to talk";

  return (
    <section className="chat" aria-label={title}>
      {voice && (
        <div className="voice-stage">
          <button
            type="button"
            className={`voice-mic ${listening ? "is-listening" : ""} ${speaking ? "is-speaking" : ""}`}
            onClick={toggleMic}
            disabled={busy}
            aria-label={listening ? "Stop listening" : "Tap to talk to Buddy"}
          >
            {listening ? <Square size={44} /> : speaking ? <Volume2 size={44} /> : <Mic size={44} />}
          </button>
          <div className="voice-status" role="status" aria-live="polite">{status}</div>
          {(listening || speaking || busy) && (
            <button type="button" className="btn btn-secondary" onClick={stopAll}>Stop</button>
          )}
          {!canListen && (
            <div className="alert alert-error" role="alert">
              This browser can't listen to you. Open Pause in Chrome, or tap Type to chat by typing. Buddy can still talk back.
            </div>
          )}
          {listening && text && <div className="voice-heard">“{text}”</div>}
        </div>
      )}

      <div className="chat-log" role="log" aria-live="polite">
        {messages.length === 0 && (
          <div className="chat-intro">
            <p>{intro}</p>
            {suggestions.length > 0 && (
              <div className="chat-suggestions">
                {suggestions.map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => { if (voice) unlockSpeech(); send(s, { spoken: voice }); }}>{s}</button>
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
      {!voice && listening && <div className="alert alert-info" role="status">Listening… speak now.</div>}

      {!voice && (
        <form className="chat-form" onSubmit={(e) => { e.preventDefault(); send(text); }}>
          {canListen && (
            <button
              type="button"
              className={`btn ${listening ? "btn-primary mic-on" : "btn-secondary"}`}
              onClick={toggleMic}
              aria-label={listening ? "Stop listening" : "Speak your message"}
              aria-pressed={listening}
            >
              {listening ? <Square size={18} /> : <Mic size={20} />}
            </button>
          )}
          <input
            className="input"
            value={text}
            maxLength={1000}
            onChange={(e) => setText(e.target.value)}
            placeholder={canListen ? "Type here, or tap the microphone" : "Type your message"}
            aria-label="Your message"
          />
          <button type="submit" className="btn btn-primary" disabled={busy || !text.trim()} aria-label="Send">
            <Send size={18} />
          </button>
        </form>
      )}

      <div className="chat-tools">
        {!voice && canSpeak && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => { if (speaking || speakReplies) { setSpeakReplies(false); stopSpeaking(); } else { unlockSpeech(); setSpeakReplies(true); } }}
            aria-pressed={speakReplies}
          >
            {speakReplies ? <><Volume2 size={18} /> Reading replies aloud{speaking ? " (tap to stop)" : ""}</> : <><VolumeX size={18} /> Read replies aloud</>}
          </button>
        )}
        <span className="small muted">AI can make mistakes. Chats are not saved. The microphone only listens after you tap it.</span>
      </div>
    </section>
  );
}
