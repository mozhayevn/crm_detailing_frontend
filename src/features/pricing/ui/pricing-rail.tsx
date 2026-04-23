"use client";

import { useState } from "react";
import { Badge } from "@/shared/ui/badge/badge";
import { Button } from "@/shared/ui/button/button";
import { Alert } from "@/shared/ui/alert/alert";
import { formatCurrencyKZT } from "@/shared/lib/format-currency";
import { UnlockDialog } from "@/features/pricing/ui/unlock-dialog";
import type { PricingState } from "@/features/pricing/model/types";
import { calcTotal } from "@/features/pricing/model/types";

type PricingRailProps = {
  state: PricingState;
};

function warningToTone(warning: PricingState["warning"]): "info" | "warning" | "danger" {
  if (warning === "negative_profit") return "danger";
  if (warning === "low_margin") return "warning";
  return "info";
}

function warningTitle(warning: PricingState["warning"]): string {
  if (warning === "negative_profit") return "Negative profit risk";
  if (warning === "low_margin") return "Low margin warning";
  return "Pricing looks healthy";
}

export function PricingRail({ state }: PricingRailProps) {
  const [locked, setLocked] = useState(state.locked);
  const [unlockOpen, setUnlockOpen] = useState(false);
  const [unlockReason, setUnlockReason] = useState<string | null>(null);

  const total = calcTotal(state);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-crm-border bg-crm-panel p-5 shadow-panel">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Pricing</h3>
          <Badge tone={locked ? "danger" : "warning"}>{locked ? "Locked" : "Draft"}</Badge>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-crm-text-muted">Materials</span>
            <span>{formatCurrencyKZT(state.materials)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-crm-text-muted">Labor</span>
            <span>{formatCurrencyKZT(state.labor)}</span>
          </div>
          <div className="flex justify-between border-t border-crm-border pt-2">
            <span className="text-crm-text-muted">Discount</span>
            <span>{formatCurrencyKZT(state.discount)}</span>
          </div>
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>{formatCurrencyKZT(total)}</span>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Button variant="secondary" className="w-full" disabled={locked}>
            Preview
          </Button>
          <Button variant="primary" className="w-full" disabled={locked}>
            Apply
          </Button>
        </div>

        <div className="mt-3">
          {locked ? (
            <Button variant="ghost" onClick={() => setUnlockOpen(true)} className="w-full">
              Unlock pricing
            </Button>
          ) : (
            <Button variant="ghost" onClick={() => setLocked(true)} className="w-full">
              Lock pricing (stub)
            </Button>
          )}
        </div>
      </div>

      <Alert
        tone={warningToTone(state.warning)}
        title={warningTitle(state.warning)}
        message={locked ? "Pricing is locked. Editing is disabled." : "You can still adjust values before lock."}
      />

      {unlockReason ? (
        <Alert tone="info" title="Unlocked" message={`Reason: ${unlockReason}`} />
      ) : null}

      <Alert
        tone="info"
        title="UI-only shell"
        message="Pricing lock / warnings / audit actions will be connected in next steps."
      />

      <UnlockDialog
        open={unlockOpen}
        onClose={() => setUnlockOpen(false)}
        onConfirm={(reason) => {
          setUnlockReason(reason);
          setLocked(false);
          setUnlockOpen(false);
        }}
      />
    </div>
  );
}