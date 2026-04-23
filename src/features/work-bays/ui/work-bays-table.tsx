import { Badge } from "@/shared/ui/badge/badge";
import type { WorkBaySlot } from "@/entities/work-bay/model/mock-work-bays";

type WorkBaysTableProps = {
  rows: WorkBaySlot[];
};

function tone(status: WorkBaySlot["status"]): "neutral" | "warning" | "success" {
  if (status === "in_progress") return "warning";
  if (status === "free") return "success";
  return "neutral";
}

export function WorkBaysTable({ rows }: WorkBaysTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-crm-border bg-crm-panel shadow-panel">
      <table className="w-full text-sm">
        <thead className="border-b border-crm-border text-left text-crm-text-muted">
          <tr>
            <th className="px-4 py-3 text-center">Bay</th>
            <th className="px-4 py-3 text-center">Order</th>
            <th className="px-4 py-3 text-center">Client</th>
            <th className="px-4 py-3 text-center">Time</th>
            <th className="px-4 py-3 text-center">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-crm-border last:border-none">
              <td className="px-4 py-3 font-medium text-center align-middle">{row.bay}</td>
              <td className="px-4 py-3 text-center align-middle">{row.orderId}</td>
              <td className="px-4 py-3 text-center align-middle">{row.client}</td>
              <td className="px-4 py-3 text-center align-middle">{row.from} — {row.to}</td>
              <td className="px-4 py-3 text-center align-middle">
                <Badge tone={tone(row.status)}>{row.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}