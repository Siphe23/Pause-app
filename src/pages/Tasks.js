import { ListChecks, Plus } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../components/ui/EmptyState";

export default function Tasks() {
  return (
    <div className="stack">
      <PageHeader
        title="Household tasks"
        subtitle="Create, assign, set deadlines and tick things off together."
        action={<button className="btn btn-primary" disabled aria-label="Add task"><Plus size={18} /> Add</button>}
      />
      <EmptyState icon={ListChecks} title="No tasks yet" text="Tasks, deadlines, reminders and care handovers." phase={6} />
    </div>
  );
}
