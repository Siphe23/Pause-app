import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Calculator, FlaskConical, Sparkles, HandHelping, Mic, MessageCircle } from "lucide-react";
import Logo from "../components/ui/Logo";
import BuddyCharacter from "../components/ui/BuddyCharacter";
import ChatPanel from "../components/ui/ChatPanel";
import { useProfile } from "../context/ProfileContext";
import "../styles/buddy.css";

const activities = [
  { label: "Reading & spelling", icon: BookOpen },
  { label: "Maths practice", icon: Calculator },
  { label: "Science", icon: FlaskConical },
  { label: "Stories & quizzes", icon: Sparkles },
];

export default function Buddy() {
  const [mode, setMode] = useState("type");
  const { profile } = useProfile();
  const child = profile.children && profile.children[0];

  return (
    <div className="buddy-theme stack">
      <div className="buddy-brand">
        <Logo size={26} />
        <span className="chip">BUDDY</span>
      </div>

      <div className="buddy-hero">
        <BuddyCharacter size={92} />
        <div>
          <h1 style={{ marginBottom: 4 }}>Hi, I'm Buddy!</h1>
          <p style={{ margin: 0 }}>Let's learn something fun today.</p>
        </div>
      </div>

      <div className="buddy-card">
        <h3 style={{ marginBottom: 4 }}>How do you want to talk?</h3>
        <div className="buddy-modes">
          <button type="button" className="buddy-mode talk" aria-pressed={mode === "talk"} onClick={() => setMode("talk")}>
            <Mic size={30} /> Talk
          </button>
          <button type="button" className="buddy-mode type" aria-pressed={mode === "type"} onClick={() => setMode("type")}>
            <MessageCircle size={30} /> Type
          </button>
        </div>
        {mode === "talk" ? (
          <p className="small" style={{ marginTop: 12, marginBottom: 0 }}>
            Talking to Buddy is coming soon. For now, tap Type.
          </p>
        ) : (
          <div style={{ marginTop: 12 }}>
            <ChatPanel
              mode="buddy"
              title="Chat with Buddy"
              language={child ? child.language : "English"}
              ageGroup={child ? child.ageGroup : ""}
              intro="Hi! What would you like to learn today?"
              suggestions={["Help me with maths", "Tell me a short story", "Why is the sky blue?", "Help me spell"]}
            />
          </div>
        )}
      </div>

      <div className="buddy-tiles">
        {activities.map(({ label, icon: Icon }) => (
          <div key={label} className="buddy-tile">
            <span className="tile-blob"><Icon size={28} aria-hidden="true" /></span>
            {label}
          </div>
        ))}
      </div>

      <Link to="/app/buddy/activities" className="btn btn-secondary btn-block" style={{ background: "#fff" }}>
        See all activities
      </Link>

      {/* The adult help button is always visible. It sends a real alert in Phase 9. */}
      <button type="button" className="adult-help-btn" onClick={() => alert("In Phase 9 this will alert your grown-up straight away.")}>
        <HandHelping size={26} /> I need an adult
      </button>
    </div>
  );
}
