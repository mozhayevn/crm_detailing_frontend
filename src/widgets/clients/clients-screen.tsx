"use client";

import { useMemo, useState } from "react";
import { Input } from "@/shared/ui/input/input";
import { Button } from "@/shared/ui/button/button";
import { ClientsTable } from "@/features/clients-list/ui/clients-table";
import { MOCK_CLIENTS } from "@/entities/client/model/mock-clients";

export function ClientsScreen() {
  const [search, setSearch] = useState("");

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return MOCK_CLIENTS;
    return MOCK_CLIENTS.filter(
      (c) =>
        c.fullName.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <>
      <div className="mb-4 rounded-xl border border-crm-border bg-crm-panel p-4 shadow-panel">
        <div className="flex gap-2">
          <Input
            placeholder="Search client by name / phone / id"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button variant="secondary" onClick={() => setSearch("")}>
            Reset
          </Button>
        </div>
      </div>

      <ClientsTable rows={rows} />
    </>
  );
}