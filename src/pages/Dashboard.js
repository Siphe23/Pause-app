import { Link } from "react-router-dom";
import { Mic, MessageCircle, CalendarDays, ListChecks, Target, House, Bell, Moon, BrainCircuit } from "lucide-react";
import EmptyState from "../components/ui/EmptyState";
import { LogoMark } from "../components/ui/Logo";
import { useProfile } from "../context/ProfileContext";
import { getRole } from "../config/roles";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

// Simple rest ideas, rotated by day. These are fixed tips, not AI responses.
const restIdeas = [
  "Step outside for five minutes of fresh air.",
  "Drink a glass of water and stretch your shoulders.",
  "Put your phone down and read a few pages of a book.",
  "Ask someone at home to take one task off your list today.",
  "Take ten slow breaths before your next task.",
  "Listen to one song you love — just for you.",
  "Plan one small thing tomorrow that is only for you.",
];

export default function Dashboard() {
  const today = new Date();
  const dateLabel = today.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
  const rest = restIdeas[today.getDay()];
  const { profile } = useProfile();
  const firstName = profile.fullName.trim().split(" ")[0];
  const role = getRole(profile.role);
  const RoleIcon = role ? role.icon : null;

  return (
    <div className="stack">
      <div className="dash-hero">
        <section className="greeting">
          <div className="eyebrow brand-eyebrow"><LogoMark size={20} title="" /> {dateLabel}</div>
          <h1>{greeting()}{firstName ? `, ${firstName}` : ""}.</h1>
          <p className="muted">Your responsibilities matter. But so do you.</p>
          {role && <span className="role-badge"><RoleIcon size={14} /> {role.title}</span>}
        </section>

        <Link to="/app/her" className="card card-feature quick-talk">
          <span className="mic-orb"><Mic size={26} /></span>
          <span>
            <strong style={{ display: "block", fontSize: "1.1rem" }}>Chat with PAUSE</strong>
            <span className="muted small" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Mic size={14} /> Voice or <MessageCircle size={14} /> text with PAUSE HER</span>
          </span>
        </Link>
      </div>

      <div className="grid grid-2 grid-3">
        <section className="card">
          <div className="card-header"><h3><CalendarDays size={20} /> Today's schedule</h3></div>
          <EmptyState title="Nothing scheduled yet" text="Your events will appear here." phase={6} />
        </section>

        <section className="card">
          <div className="card-header"><h3><ListChecks size={20} /> Important tasks</h3></div>
          <EmptyState title="No tasks yet" text="Tasks you own or share will appear here." phase={6} />
        </section>

        <section className="card">
          <div className="card-header"><h3><Target size={20} /> Your goals</h3></div>
          <EmptyState title="No goals yet" text="Your learning, work and personal goals." phase={6} />
        </section>

        <section className="card">
          <div className="card-header"><h3><House size={20} /> Household</h3></div>
          <EmptyState title="No household yet" text="Create or join a household to share the load." phase={5} />
        </section>

        <section className="card">
          <div className="card-header"><h3><Bell size={20} /> Upcoming reminders</h3></div>
          <EmptyState title="No reminders" phase={6} />
        </section>

        <section className="card card-soft">
          <div className="card-header"><h3><Moon size={20} /> A moment for you</h3></div>
          <p className="quote">{rest}</p>
        </section>
      </div>

      <section className="card">
        <div className="card-header"><h3><BrainCircuit size={20} /> Your day in summary</h3></div>
        <EmptyState
          title="Your daily summary"
          text="Once your tasks and calendar are connected, PAUSE AI will summarise your day here."
          phase={7}
        />
      </section>
    </div>
  );
}
