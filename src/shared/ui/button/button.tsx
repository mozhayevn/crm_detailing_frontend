import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-crm-brand text-white hover:opacity-90",
  secondary: "bg-crm-panel border border-crm-border text-crm-text hover:bg-crm-panelMuted",
  ghost: "bg-transparent text-crm-text-muted hover:bg-crm-panelMuted"
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition ${variants[variant]} ${className}`}
    />
  );
}