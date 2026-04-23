"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/shared/config/navigation";
import { cn } from "@/shared/lib/cn";

export function Sidebar(): React.ReactElement {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-crm-border bg-crm-panel lg:block">
      <div className="flex h-16 items-center border-b border-crm-border px-6">
        <span className="text-sm font-semibold uppercase tracking-[0.12em] text-crm-text-muted">
          Imperial Detailing
        </span>
      </div>

      <nav className="space-y-1 p-4">
        {mainNavigation.map((item) => {
          const isActive = pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-crm-brandSoft text-crm-brand"
                  : "text-crm-text-muted hover:bg-crm-panelMuted hover:text-crm-text"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}