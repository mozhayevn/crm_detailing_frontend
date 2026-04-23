type AlertTone = "info" | "warning" | "danger";

type AlertProps = {
  title: string;
  message?: string;
  tone?: AlertTone;
};

const toneMap: Record<AlertTone, string> = {
  info: "border-blue-200 bg-blue-50 text-blue-800",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  danger: "border-red-200 bg-red-50 text-red-800"
};

export function Alert({ title, message, tone = "info" }: AlertProps) {
  return (
    <div className={`rounded-lg border p-3 ${toneMap[tone]}`}>
      <p className="text-sm font-semibold">{title}</p>
      {message ? <p className="mt-1 text-xs">{message}</p> : null}
    </div>
  );
}