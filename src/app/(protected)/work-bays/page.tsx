import { PageHeader } from "@/shared/layout/page-header/page-header";
import { WorkBaysScreen } from "@/widgets/work-bays/work-bays-screen";
import { Button } from "@/shared/ui/button/button";

export default function WorkBaysPage() {
  return (
    <section>
      <PageHeader
        title="Work Bays"
        subtitle="Планирование и контроль загрузки постов"
        actions={<Button variant="secondary">New Slot</Button>}
      />
      <WorkBaysScreen />
    </section>
  );
}