import { Users, UserPlus } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../components/ui/EmptyState";

export default function Members() {
  return (
    <div className="stack">
      <PageHeader
        title="Household members"
        subtitle="Invite people securely and give everyone a role."
        action={<button className="btn btn-primary" disabled><UserPlus size={18} /> Invite</button>}
      />
      <EmptyState icon={Users} title="No members yet" text="The person who creates the household becomes its administrator." phase={5} />
    </div>
  );
}
