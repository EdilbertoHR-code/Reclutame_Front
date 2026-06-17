"use client";

import Link from "next/link";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <section className="w-full max-w-xl rounded-md border border-border bg-white p-6 text-center shadow-sm">
        <p className="text-sm font-semibold text-error">Error de sistema</p>
        <h1 className="mt-2 text-2xl font-bold text-primary-dark">
          Algo sali{"\u00f3"} mal
        </h1>
        <p className="mt-3 text-sm leading-6 text-text-secondary">
          No pudimos cargar esta vista. Puedes intentarlo nuevamente o volver al
          inicio.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Reintentar
          </button>
          <Link
            href="/"
            className="rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-primary-dark transition hover:bg-slate-100"
          >
            Ir al inicio
          </Link>
        </div>

        {error.digest ? (
          <p className="mt-5 text-xs text-text-secondary">
            Codigo: {error.digest}
          </p>
        ) : null}
      </section>
    </main>
  );
}
