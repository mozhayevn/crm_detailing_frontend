"use client";

import { Input } from "@/shared/ui/input/input";
import { Button } from "@/shared/ui/button/button";

type WorkBaysFiltersProps = {
  query: string;
  onQueryChange: (v: string) => void;
  onReset: () => void;
};

export function WorkBaysFilters({ query, onQueryChange, onReset }: WorkBaysFiltersProps) {
  return (
    <div className="mb-4 rounded-xl border border-crm-border bg-crm-panel p-4 shadow-panel">
      <div className="flex gap-2">
        <Input
          placeholder="Search by bay / order / client"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
        <Button variant="secondary" onClick={onReset}>
          Reset
        </Button>
      </div>
    </div>
  );
}