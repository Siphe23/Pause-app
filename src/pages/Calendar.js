import { useState } from "react";
import { CalendarDays } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../components/ui/EmptyState";

const views = ["Day", "Week", "Month"];

export default function Calendar() {
  const [view, setView] = useState("Week");

  return (
    <div className="stack">
      <PageHeader title="Calendar" subtitle="Appointments, care and personal time in one place." />

      <div role="tablist" aria-label="Calendar view" style={{ display: "flex", gap: 8 }}>
        {views.map((v) => (
          <button
            key={v}
            role="tab"
            aria-selected={view === v}
            className={`btn ${view === v ? "btn-primary" : "btn-secondary"}`}
            style={{ minHeight: 40, padding: "0 16px" }}
            onClick={() => setView(v)}
          >
            {v}
          </button>
        ))}
      </div>

      <EmptyState icon={CalendarDays} title={`${view} view`} text="Your shared household calendar will show here." phase={6} />
    </div>
  );
}
