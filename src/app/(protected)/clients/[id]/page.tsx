import { PageHeader } from "@/shared/layout/page-header/page-header";
import { Alert } from "@/shared/ui/alert/alert";

type ClientProfilePageProps = {
  params: Promise<{ id: string }>;
};

export default async function ClientProfilePage({ params }: ClientProfilePageProps) {
  const { id } = await params;

  return (
    <section>
      <PageHeader title={`Client ${id}`} subtitle="Profile shell (UI-only)" />
      <div className="rounded-xl border border-crm-border bg-crm-panel p-6 shadow-panel">
        <h3 className="mb-4 text-base font-semibold">Client Profile</h3>

        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <p className="text-crm-text-muted">Full name</p>
            <p className="font-medium">John Carter</p>
          </div>
          <div>
            <p className="text-crm-text-muted">Phone</p>
            <p className="font-medium">+7 701 111 22 33</p>
          </div>
          <div>
            <p className="text-crm-text-muted">Date of birth</p>
            <p className="font-medium">1992-08-14</p>
          </div>
          <div>
            <p className="text-crm-text-muted">Preferences</p>
            <p className="font-medium">
              Hypoallergenic materials, morning slots
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}