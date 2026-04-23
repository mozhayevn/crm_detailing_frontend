import { PageHeader } from "@/shared/layout/page-header/page-header";
import { Badge } from "@/shared/ui/badge/badge";

export default function DashboardPage() {
  return (
    <section>
      <PageHeader title="Dashboard" subtitle="Оперативная панель Imperial Detailing" actions={<Badge tone="neutral">MVP</Badge>} />

      <div className="rounded-xl border border-crm-border bg-crm-panel p-6 shadow-panel">
        Dashboard shell placeholder.
      </div>
    </section>
  );
}