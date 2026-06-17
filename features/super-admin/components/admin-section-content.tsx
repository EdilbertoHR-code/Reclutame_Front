import type { DashboardNavItem } from "@/shared/config/navigation";

type AdminSectionContentProps = {
  item: DashboardNavItem;
};

export function AdminSectionContent({ item }: AdminSectionContentProps) {
  return (
    <section className="space-y-6">
      <div className="rounded-md border border-slate-300 bg-slate-100 px-6 py-5">
        <p className="text-sm font-semibold text-slate-900">Superadministrador</p>
        <h2 className="mt-2 text-2xl font-bold text-primary-dark">
          {item.label}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-text-secondary">
          {item.description}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Usuarios", "0"],
          ["Empresas", "0"],
          ["Pagos", "0"],
          ["Logs", "0"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-md border border-border bg-white p-5">
            <p className="text-sm font-medium text-text-secondary">{label}</p>
            <p className="mt-3 text-3xl font-bold text-primary-dark">{value}</p>
          </article>
        ))}
      </div>

      <div className="rounded-md border border-border bg-white p-6">
        <h3 className="text-lg font-bold text-primary-dark">{item.label}</h3>
        <p className="mt-1 text-sm text-text-secondary">
          Modulo de superadministracion preparado para usuarios, empresas,
          planes, pagos, IA, vacantes y logs.
        </p>
        <div className="mt-6 rounded-md border border-dashed border-border bg-slate-50 px-4 py-8 text-center text-sm text-text-secondary">
          Sin registros por mostrar.
        </div>
      </div>
    </section>
  );
}
