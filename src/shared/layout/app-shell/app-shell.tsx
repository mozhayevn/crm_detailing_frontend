import type { PropsWithChildren } from "react";
import { Sidebar } from "@/shared/layout/sidebar/sidebar";
import { TopHeader } from "@/shared/layout/header/top-header";

export function AppShell({ children }: PropsWithChildren): React.ReactElement {
  return (
    <div className="flex min-h-screen bg-crm-bg text-crm-text">
      <Sidebar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <TopHeader />

        <main className="flex-1 p-6 lg:p-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}