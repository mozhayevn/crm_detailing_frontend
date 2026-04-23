"use client";

import { Input } from "@/shared/ui/input/input";
import { Button } from "@/shared/ui/button/button";

type OrdersFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
  onReset: () => void;
};

export function OrdersFilters({ search, onSearchChange, onReset }: OrdersFiltersProps) {
  return (
    <div className="mb-4 rounded-xl border border-crm-border bg-crm-panel p-4 shadow-panel">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          placeholder="Search by order id / client"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <Button variant="secondary" onClick={onReset}>
          Reset
        </Button>
      </div>
    </div>
  );
}