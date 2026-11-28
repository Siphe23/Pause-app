import { ShieldCheck, MicOff, Lock, Baby } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";

const promises = [
  { icon: MicOff, title: "No background listening", text: "The microphone only turns on when you tap it." },
  { icon: Lock, title: "Your data, your household", text: "Only people you invite can see household information." },
  { icon: Baby, title: "Caregiver-controlled children's profiles", text: "Only verified adults can create or change a child profile." },
  { icon: ShieldCheck, title: "Minimal data", text: "We only ask for what PAUSE needs to work, guided by POPIA principles." },
];

export default function Privacy() {
  return (
    <div className="stack">
      <PageHeader title="Privacy & security" subtitle="How PAUSE is designed to protect you and your family." />
      <div className="grid grid-2">
        {promises.map(({ icon: Icon, title, text }) => (
          <section key={title} className="card" style={{ display: "flex", gap: 14 }}>
            <span className="tile-icon"><Icon size={22} /></span>
            <div><h3>{title}</h3><p className="muted small" style={{ margin: 0 }}>{text}</p></div>
          </section>
        ))}
      </div>
      <p className="small muted">
        Data export, account deletion and permission controls are added in Phase 10. PAUSE is a hackathon
        prototype and has not yet had a formal security or POPIA compliance review.
      </p>
    </div>
  );
}
