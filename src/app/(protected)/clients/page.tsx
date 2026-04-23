import { PageHeader } from "@/shared/layout/page-header/page-header";
import { Button } from "@/shared/ui/button/button";
import { ClientsScreen } from "@/widgets/clients/clients-screen";

export default function ClientsPage() {
  return (
    <section>
      <PageHeader
        title="Clients"
        subtitle="Профили, предпочтения и история"
        actions={<Button variant="secondary">Add Client</Button>}
      />
      <ClientsScreen />
    </section>
  );
}