import type { AuditEvent } from "@/entities/audit/model/mock-audits";
import { Badge } from "@/shared/ui/badge/badge";

type AuditsTimelineProps = {
  rows: AuditEvent[];
};

function toneByType(type: AuditEvent["type"]): "neutral" | "warning" | "success" | "danger" {
  if (type === "pricing_applied") return "success";
  if (type === "pricing_unlocked") return "warning";
  if (type === "status_changed") return "neutral";
  return "neutral";
}

export function AuditsTimeline({ rows }: AuditsTimelineProps) {
  return (
    <div className="space-y-3">
      {rows.map((row) => (
        <article key={row.id} className="rounded-xl border border-crm-border bg-crm-panel p-4 shadow-panel">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge tone={toneByType(row.type)}>{row.type}</Badge>
              <span className="text-sm font-medium">{row.orderId}</span>
            </div>
            <span className="text-xs text-crm-text-muted">{row.at}</span>
          </div>

          <p className="text-sm text-crm-text-muted">
            Actor: <span className="font-medium text-crm-text">{row.actor}</span>
          </p>

          {row.note ? (
            <div className="mt-2 rounded-md border border-crm-border bg-crm-panelMuted p-2 text-xs text-crm-text-muted">
              {row.note}
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}