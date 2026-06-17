import type { DashboardNavItem } from "@/shared/config/navigation";

type RecruiterSectionContentProps = {
  item: DashboardNavItem;
};

export function RecruiterSectionContent({ item }: RecruiterSectionContentProps) {
  return (
    <section className="space-y-6">
      <div className="rounded-md border border-violet-200 bg-violet-50 px-6 py-5">
        <p className="text-sm font-semibold text-violet-600">Reclutador</p>
        <h2 className="mt-2 text-2xl font-bold text-primary-dark">
          {item.label}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-text-secondary">
          {item.description}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Vacantes asignadas", "0"],
          ["Candidatos", "0"],
          ["Entrevistas", "0"],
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
          Modulo de reclutador preparado para seguimiento, candidatos, ranking
          IA, entrevistas y reportes.
        </p>
        <div className="mt-6 rounded-md border border-dashed border-border bg-slate-50 px-4 py-8 text-center text-sm text-text-secondary">
          Sin registros por mostrar.
        </div>
      </div>
    </section>
  );
}
