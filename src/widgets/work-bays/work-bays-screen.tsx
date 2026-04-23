"use client";

import { useMemo, useState } from "react";
import { MOCK_WORK_BAY_SLOTS } from "@/entities/work-bay/model/mock-work-bays";
import { WorkBaysFilters } from "@/features/work-bays/ui/work-bays-filters";
import { WorkBaysTable } from "@/features/work-bays/ui/work-bays-table";

export function WorkBaysScreen() {
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_WORK_BAY_SLOTS;

    return MOCK_WORK_BAY_SLOTS.filter(
      (r) =>
        r.bay.toLowerCase().includes(q) ||
        r.orderId.toLowerCase().includes(q) ||
        r.client.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <WorkBaysFilters query={query} onQueryChange={setQuery} onReset={() => setQuery("")} />
      <WorkBaysTable rows={rows} />
    </>
  );
}