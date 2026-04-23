import { redirect } from "next/navigation";
import { AppShell } from "@/shared/layout/app-shell/app-shell";
import { getCurrentUser } from "@/services/auth/api/get-current-user";
import type { ReactNode } from "react";

type ProtectedLayoutProps = Readonly<{ children: ReactNode }>;

export default async function ProtectedLayout({ children }: ProtectedLayoutProps) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return <AppShell>{children}</AppShell>;
}