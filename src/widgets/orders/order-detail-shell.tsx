import { Badge } from "@/shared/ui/badge/badge";
import { Alert } from "@/shared/ui/alert/alert";
import { PricingRail } from "@/features/pricing/ui/pricing-rail";
import type { PricingState } from "@/features/pricing/model/types";

type OrderDetailShellProps = {
  orderId: string;
};

export function OrderDetailShell({ orderId }: OrderDetailShellProps) {
  const pricingState: PricingState = {
    materials: 120_000,
    labor: 180_000,
    discount: 0,
    locked: false,
    warning: "low_margin"
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {/* LEFT COLUMN */}
      <section className="space-y-6">
        <div className="rounded-xl border border-crm-border bg-crm-panel p-5 shadow-panel">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-semibold">Order Summary</h3>
            <Badge tone="neutral">Draft</Badge>
          </div>

          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <p className="text-crm-text-muted">Order ID</p>
              <p className="font-medium">{orderId}</p>
            </div>
            <div>
              <p className="text-crm-text-muted">Client</p>
              <p className="font-medium">John Carter</p>
            </div>
            <div>
              <p className="text-crm-text-muted">Vehicle</p>
              <p className="font-medium">BMW X5</p>
            </div>
            <div>
              <p className="text-crm-text-muted">Status</p>
              <p className="font-medium">in_progress</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-crm-border bg-crm-panel p-5 shadow-panel">
          <h3 className="mb-3 text-base font-semibold">Items</h3>
          <p className="text-sm text-crm-text-muted">
            Items table placeholder (read-only shell, business logic later).
          </p>
        </div>

        <div className="rounded-xl border border-crm-border bg-crm-panel p-5 shadow-panel">
          <h3 className="mb-3 text-base font-semibold">Audit</h3>
          <p className="text-sm text-crm-text-muted">
            Audit timeline tab stub (events/diff blocks will be connected later).
          </p>
        </div>
      </section>

      {/* RIGHT COLUMN */}
      <aside className="space-y-4">
        <PricingRail state={pricingState} />

      </aside>
    </div>
  );
}