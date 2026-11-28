import { BookOpen } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../components/ui/EmptyState";

export default function BuddyActivities() {
  return (
    <div className="stack">
      <PageHeader
        brand
        eyebrow="PAUSE BUDDY"
        title="Learning activities"
        subtitle="Caregivers choose which activities each child can use."
      />
      <div className="grid grid-2">
        <section className="card">
          <h3>Ages 5–8</h3>
          <p className="muted small">Simple words, basic maths, stories, picture learning and short activities.</p>
        </section>
        <section className="card">
          <h3>Ages 9–12</h3>
          <p className="muted small">Deeper explanations, comprehension, science, problem-solving and quizzes.</p>
        </section>
      </div>
      <section className="card">
        <h3>Languages</h3>
        <p className="muted small">
          English, isiXhosa and isiZulu are prioritised. Voice support depends on the speech provider —
          text is always available as a fallback.
        </p>
      </section>
      <EmptyState icon={BookOpen} title="Child profiles and activities" phase={9} />
    </div>
  );
}
