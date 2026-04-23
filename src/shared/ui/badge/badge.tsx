export type BadgeTone = "neutral" | "success" | "warning" | "danger";

type BadgeProps = {
  children: React.ReactNode;
  tone?: BadgeTone;
};

const toneMap: Record<BadgeTone, string> = {
  neutral: "bg-crm-panelMuted text-crm-text",
  success: "bg-emerald-100 text-emerald-700",
  warning: "bg-amber-100 text-amber-700",
  danger: "bg-red-100 text-red-700"
};

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${toneMap[tone]}`}>{children}</span>;
}