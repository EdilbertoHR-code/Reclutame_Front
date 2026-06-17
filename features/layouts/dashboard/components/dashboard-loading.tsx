export function DashboardLoading() {
  return (
    <section className="space-y-6">
      <div className="rounded-md border border-border bg-white px-6 py-5">
        <div className="h-4 w-28 rounded bg-slate-200" />
        <div className="mt-4 h-8 w-64 max-w-full rounded bg-slate-200" />
        <div className="mt-4 h-4 w-full max-w-2xl rounded bg-slate-200" />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="rounded-md border border-border bg-white p-5">
            <div className="h-4 w-24 rounded bg-slate-200" />
            <div className="mt-4 h-8 w-16 rounded bg-slate-200" />
          </div>
        ))}
      </div>

      <div className="rounded-md border border-border bg-white p-6">
        <div className="h-5 w-40 rounded bg-slate-200" />
        <div className="mt-3 h-4 w-full max-w-lg rounded bg-slate-200" />
        <div className="mt-6 h-28 rounded-md border border-dashed border-border bg-slate-50" />
      </div>
    </section>
  );
}
