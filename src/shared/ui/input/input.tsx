import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border border-crm-border bg-white px-3 py-2 text-sm text-crm-text outline-none focus:ring-2 focus:ring-crm-brand/30 ${className}`}
    />
  );
}