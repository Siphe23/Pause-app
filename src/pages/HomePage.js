import { Link } from "react-router-dom";
import { ListChecks, CalendarDays, Users, HandHeart, Scale, Sparkles } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../components/ui/EmptyState";

const tiles = [
  { to: "/app/tasks", label: "Household tasks", text: "Create, assign and complete", icon: ListChecks },
  { to: "/app/calendar", label: "Shared calendar", text: "Appointments and schedules", icon: CalendarDays },
  { to: "/app/members", label: "Members", text: "Roles and invitations", icon: Users },
];

export default function HomePage() {
  return (
    <div className="stack">
      <PageHeader
        brand
        eyebrow="PAUSE HOME"
        title="Your household"
        subtitle="Share the work so no one carries it alone."
      />

      <EmptyState
        icon={HandHeart}
        title="Create or join a household"
        text="Single parent, extended family, siblings, guardians, couples or living alone — every household works."
        phase={5}
      />

      <div className="grid grid-3">
        {tiles.map(({ to, label, text, icon: Icon }) => (
          <Link key={to} to={to} className="tile-link">
            <span className="tile-icon"><Icon size={22} /></span>
            <span><strong>{label}</strong><br /><span className="muted small">{text}</span></span>
          </Link>
        ))}
      </div>

      <div className="grid grid-2">
        <section className="card">
          <div className="card-header"><h3><Scale size={20} /> Fair share</h3></div>
          <EmptyState title="Who's doing what" text="See how tasks are spread across members and spot overloaded schedules." phase={6} />
        </section>
        <section className="card">
          <div className="card-header"><h3><Sparkles size={20} /> AI suggestions</h3></div>
          <EmptyState title="Rebalance the week" text="PAUSE HOME will suggest fairer ways to share responsibilities." phase={8} />
        </section>
      </div>
    </div>
  );
}
