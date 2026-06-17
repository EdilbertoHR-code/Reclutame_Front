import Link from "next/link";

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <section className="w-full max-w-xl rounded-md border border-border bg-white p-6 text-center shadow-sm">
        <p className="text-sm font-semibold text-warning">404</p>
        <h1 className="mt-2 text-2xl font-bold text-primary-dark">
          Ruta no encontrada
        </h1>
        <p className="mt-3 text-sm leading-6 text-text-secondary">
          La direccion que intentaste abrir no existe o todavia no esta
          disponible dentro de Reclutame.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Ir al inicio
          </Link>
          <Link
            href="/vacantes"
            className="rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-primary-dark transition hover:bg-slate-100"
          >
            Ver vacantes
          </Link>
        </div>
      </section>
    </main>
  );
}
