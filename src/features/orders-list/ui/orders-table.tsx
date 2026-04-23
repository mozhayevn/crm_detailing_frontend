import {ActionLink} from "@/shared/ui/action-link/action-link";
import { Badge } from "@/shared/ui/badge/badge";
import { Button } from "@/shared/ui/button/button";
import { formatCurrencyKZT } from "@/shared/lib/format-currency";

export type OrderStatus = "new" | "in_progress" | "done";

export type OrderRow = {
  id: string;
  client: string;
  status: OrderStatus;
  total: number;
};

type OrdersTableProps = {
  rows: OrderRow[];
};

function getTone(status: OrderStatus): "neutral" | "warning" | "success" {
  if (status === "done") return "success";
  if (status === "in_progress") return "warning";
  return "neutral";
}

export function OrdersTable({ rows }: OrdersTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-crm-border bg-crm-panel shadow-panel">
      <table className="w-full text-sm">
        <thead className="border-b border-crm-border text-left text-crm-text-muted">
          <tr>
            <th className="px-4 py-3 text-center">Order</th>
            <th className="px-4 py-3 text-center">Client</th>
            <th className="px-4 py-3 text-center">Status</th>
            <th className="px-4 py-3 text-center">Total</th>
            <th className="px-4 py-3 text-center">Open</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className="border-b border-crm-border last:border-none"
            >
              <td className="px-4 py-3 font-medium text-center align-middle">
                {row.id}
              </td>
              <td className="px-4 py-3 text-center align-middle">
                {row.client}
              </td>
              <td className="px-4 py-3 text-center align-middle">
                <Badge tone={getTone(row.status)}>{row.status}</Badge>
              </td>
              <td className="px-4 py-3 text-center align-middle">
                {formatCurrencyKZT(row.total)}
              </td>
              <td className="px-4 py-3 text-center align-middle">
                <ActionLink href={`/orders/${row.id}`}>Open</ActionLink>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}