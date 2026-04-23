import {ActionLink} from "@/shared/ui/action-link/action-link";
import { Button } from "@/shared/ui/button/button";
import { formatCurrencyKZT } from "@/shared/lib/format-currency";
import type { ClientRow } from "@/entities/client/model/mock-clients";

type ClientsTableProps = { rows: ClientRow[] };

export function ClientsTable({ rows }: ClientsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-crm-border bg-crm-panel shadow-panel">
      <table className="w-full text-sm">
        <thead className="border-b border-crm-border text-left text-crm-text-muted">
          <tr>
            <th className="px-4 py-3 text-center">Client</th>
            <th className="px-4 py-3 text-center">Phone</th>
            <th className="px-4 py-3 text-center">Last Order</th>
            <th className="px-4 py-3 text-center">Total Spent</th>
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
                {row.fullName}
              </td>
              <td className="px-4 py-3 text-center align-middle">
                {row.phone}
              </td>
              <td className="px-4 py-3 text-center align-middle">
                {row.lastOrderId}
              </td>
              <td className="px-4 py-3 text-center align-middle">
                {formatCurrencyKZT(row.totalSpent)}
              </td>
              <td className="px-4 py-3 text-center align-middle">
                <ActionLink href={`/clients/${row.id}`}>Open</ActionLink>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}