import { Target, Plus } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../components/ui/EmptyState";

export default function Goals() {
  return (
    <div className="stack">
      <PageHeader
        title="Personal goals"
        subtitle="Education, career and personal growth — at your pace."
        action={<button className="btn btn-primary" disabled><Plus size={18} /> New goal</button>}
      />
      <EmptyState icon={Target} title="No goals yet" text="Set a goal and PAUSE HER will help you make room for it." phase={6} />
    </div>
  );
}
