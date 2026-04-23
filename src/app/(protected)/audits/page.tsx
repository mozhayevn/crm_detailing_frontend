import { PageHeader } from "@/shared/layout/page-header/page-header";
import { AuditsScreen } from "@/widgets/audits/audits-screen";

export default function AuditsPage() {
  return (
    <section>
      <PageHeader
        title="Audits"
        subtitle="Order/pricing timeline и события изменений"
      />
      <AuditsScreen />
    </section>
  );
}