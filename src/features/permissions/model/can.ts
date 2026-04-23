import type { CurrentUser, Permission } from "@/entities/user/model/types";

export function can(user: CurrentUser | null, permission: Permission): boolean {
  if (!user) return false;
  if (user.role === "super_admin") return true;
  return user.permissions.includes(permission);
}