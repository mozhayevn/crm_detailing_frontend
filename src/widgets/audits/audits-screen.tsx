"use client";

import { useMemo, useState } from "react";
import { AuditsFilters } from "@/features/audits/ui/audits-filters";
import { AuditsTimeline } from "@/features/audits/ui/audits-timeline";
import { MOCK_AUDITS } from "@/entities/audit/model/mock-audits";

export function AuditsScreen() {
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_AUDITS;

    return MOCK_AUDITS.filter(
      (e) =>
        e.actor.toLowerCase().includes(q) ||
        e.orderId.toLowerCase().includes(q) ||
        e.type.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <AuditsFilters query={query} onQueryChange={setQuery} onReset={() => setQuery("")} />
      <AuditsTimeline rows={rows} />
    </>
  );
}