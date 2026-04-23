export function TopHeader(): React.ReactElement {
  return (
    <header className="flex h-16 items-center justify-between border-b border-crm-border bg-crm-panel px-6">
      <div>
        <h1 className="text-base font-semibold text-crm-text">Imperial Detailing workflow workspace</h1>
        <p className="text-xs text-crm-text-muted">Operations workspace</p>
      </div>

      <div className="rounded-lg border border-crm-border bg-crm-panelMuted px-3 py-1 text-xs text-crm-text-muted">
        User Menu Placeholder
      </div>
    </header>
  );
}