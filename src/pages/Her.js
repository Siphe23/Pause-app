import { Mic, MessageCircle, Target, Coffee, PartyPopper } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../components/ui/EmptyState";

export default function Her() {
  return (
    <div className="stack">
      <PageHeader
        brand
        eyebrow="PAUSE HER"
        title="Your companion"
        subtitle="Talk it through, plan your day, and remember that your dreams matter too."
      />

      <section className="card card-feature" style={{ textAlign: "center", padding: "32px 18px" }}>
        <div className="mic-orb" style={{ margin: "0 auto 14px", width: 84, height: 84, borderRadius: "50%", display: "grid", placeItems: "center", background: "rgba(255,255,255,0.16)" }}>
          <Mic size={36} />
        </div>
        <h2 style={{ color: "#fff" }}>Voice and text chat</h2>
        <p className="muted">
          You'll tap the microphone to talk, or type instead. PAUSE only listens while you hold it open — never in the background.
        </p>
        <span className="chip" style={{ background: "rgba(255,255,255,0.18)", color: "#fff" }}>Arrives in Phase 7</span>
      </section>

      <div className="grid grid-2">
        <section className="card">
          <div className="card-header"><h3><Target size={20} /> Goals I'm working on</h3></div>
          <EmptyState title="No goals yet" phase={6} />
        </section>
        <section className="card">
          <div className="card-header"><h3><MessageCircle size={20} /> Check-ins</h3></div>
          <EmptyState title="Gentle check-ins" text="Morning plan, midday break, evening reflection." phase={7} />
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
