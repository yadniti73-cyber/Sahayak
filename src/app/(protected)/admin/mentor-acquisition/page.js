import { AdminShell } from "@/components/admin/AdminShell";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";

export default function MentorAcquisitionPage() {
  return (
    <AdminShell title="Mentor acquisition">
      <AdminEmptyState title="Acquisition data" />
    </AdminShell>
  );
}
