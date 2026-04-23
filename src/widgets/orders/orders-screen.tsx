"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { OrdersFilters } from "@/widgets/orders/orders-filters";
import { OrdersTable } from "@/widgets/orders/orders-table";
import { Alert } from "@/shared/ui/alert/alert";
import { getOrders } from "@/services/orders/api/get-orders";
import type { OrderRow } from "@/features/orders-list/model/types";

export function OrdersScreen() {
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getOrders();
        if (!cancelled) setRows(data);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load orders");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) => r.id.toLowerCase().includes(q) || r.client.toLowerCase().includes(q)
    );
  }, [rows, search]);

  return (
    <>
      <OrdersFilters
        search={search}
        onSearchChange={setSearch}
        onReset={() => setSearch("")}
      />

      {loading ? <Alert tone="info" title="Loading..." message="Orders are loading." /> : null}
      {error ? <Alert tone="danger" title="Load failed" message={error} /> : null}

      {!loading && !error && filteredRows.length === 0 ? (
        <Alert
          tone="info"
          title="No orders"
          message="No orders found for current filters."
        />
      ) : null}

      {!loading && !error && filteredRows.length > 0 ? (
        <OrdersTable
          rows={filteredRows}
          onOpen={(row) => {
            const orderId = row.id.replace("ORD-", "");
            router.push(`/orders/${orderId}`);
          }}
        />
      ) : null}
    </>
  );
}