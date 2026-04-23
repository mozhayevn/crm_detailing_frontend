export default function PublicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-crm-bg px-6">
      <div className="w-full max-w-md rounded-2xl border border-crm-border bg-crm-panel p-8 shadow-panel">
        {children}
      </div>
    </div>
  );
}