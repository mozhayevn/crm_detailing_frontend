import { Button } from "@/shared/ui/button/button";
import type { OrderRow, OrderStatus } from "@/features/orders-list/model/types";
import { Badge, type BadgeTone } from "@/shared/ui/badge/badge";

type OrdersTableProps = {
  rows: OrderRow[];
  onOpen?: (row: OrderRow) => void;
};

const statusLabel: Record<OrderStatus, string> = {
  new: "New",
  in_progress: "In progress",
  ready: "Ready",
  completed: "Completed",
  cancelled: "Cancelled",
};

const statusTone: Record<OrderStatus, BadgeTone> = {
  new: "neutral",
  in_progress: "warning",
  ready: "warning",
  completed: "success",
  cancelled: "danger",
};

export function OrdersTable({ rows, onOpen }: OrdersTableProps) {
  return (
    <div className="rounded-xl border border-crm-border bg-crm-panel shadow-panel">
      <table className="w-full text-sm">
        <thead className="border-b border-crm-border text-left text-crm-text-muted">
          <tr>
            <th className="px-4 py-3">Order</th>
            <th className="px-4 py-3">Client</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Total</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className="border-b border-crm-border last:border-none"
            >
              <td className="px-4 py-3">{row.id}</td>
              <td className="px-4 py-3">{row.client || "—"}</td>
              <td className="px-4 py-3">
                <Badge tone={statusTone[row.status]}>
                  {statusLabel[row.status]}
                </Badge>
              </td>
              <td className="px-4 py-3">
                {row.total.toLocaleString("ru-RU")} ₸
              </td>
              <td className="px-4 py-3 text-right">
                <Button variant="secondary" onClick={() => onOpen?.(row)}>
                  Open
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}