import { Bell } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../components/ui/EmptyState";

export default function Notifications() {
  return (
    <div className="stack">
      <PageHeader title="Notifications" subtitle="Assigned tasks, reminders and check-ins." />
      <EmptyState icon={Bell} title="You're all caught up" phase={6} />
    </div>
  );
}
