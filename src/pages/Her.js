import { MessageCircle, Target, Coffee, PartyPopper } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../components/ui/EmptyState";
import ChatPanel from "../components/ui/ChatPanel";
import { useProfile } from "../context/ProfileContext";

export default function Her() {
  const { profile } = useProfile();
  return (
    <div className="stack">
      <PageHeader
        brand
        eyebrow="PAUSE HER"
        title="Your companion"
        subtitle="Talk it through, plan your day, and remember that your dreams matter too."
      />

      <ChatPanel
        mode="her"
        title="Chat with PAUSE HER"
        language={profile.language}
        intro="Hi, I'm PAUSE HER. Tell me what's on your mind, or pick a place to start."
        suggestions={["Plan my day", "I need time to study", "I'm feeling overwhelmed", "Help me take a break"]}
      />
      <p className="muted small" style={{ margin: 0 }}>Voice (the microphone, only when you press it) is the next step. For now you can type.</p>

      <div className="grid grid-2">
        <section className="card">
          <div className="card-header"><h3><Target size={20} /> Goals I'm working on</h3></div>
          <EmptyState title="No goals yet" phase={6} />
        </section>
        <section className="card">
          <div className="card-header"><h3><MessageCircle size={20} /> Check-ins</h3></div>
          <p className="muted small">Ask PAUSE HER for a morning plan, a midday break or an evening reflection.</p>
        </section>
        <section className="card">
          <div className="card-header"><h3><Coffee size={20} /> Breaks</h3></div>
          <p className="muted small">PAUSE will suggest realistic breaks based on how long you've been working.</p>
        </section>
        <section className="card">
          <div className="card-header"><h3><PartyPopper size={20} /> Small wins</h3></div>
          <p className="muted small">Completed goals and tasks get celebrated here — no guilt for what's unfinished.</p>
        </section>
      </div>
    </div>
  );
}
