import { UserRound } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../components/ui/EmptyState";

export default function Profile() {
  return (
    <div className="stack">
      <PageHeader title="Profile" subtitle="Your name, language and experiences." />
      <EmptyState icon={UserRound} title="Your profile" text="Created when you sign up." phase={4} />
    </div>
  );
}
