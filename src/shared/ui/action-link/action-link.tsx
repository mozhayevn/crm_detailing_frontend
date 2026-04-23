import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";

type ActionLinkProps = LinkProps & {
  children: ReactNode;
  className?: string;
};

export function ActionLink({ children, className = "", ...props }: ActionLinkProps) {
  return (
    <Link
      {...props}
      className={`inline-flex h-8 items-center justify-center rounded-md border border-crm-border px-3 text-xs font-medium text-crm-text transition hover:bg-crm-panelMuted ${className}`}
    >
      {children}
    </Link>
  );
}