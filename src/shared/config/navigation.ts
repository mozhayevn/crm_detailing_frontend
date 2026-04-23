export type NavigationItem = {
  label: string;
  href: string;
};

export const mainNavigation: NavigationItem[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Orders", href: "/orders" },
  { label: "Clients", href: "/clients" },
  { label: "Work Bays", href: "/work-bays" },
  { label: "Audits", href: "/audits" },
  { label: "Admin", href: "/admin" }
];