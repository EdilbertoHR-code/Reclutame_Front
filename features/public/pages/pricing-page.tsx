const plans = [
  {
    name: "Candidato",
    price: "$0",
    description: "Perfil, postulaciones y recomendaciones de vacantes.",
    features: ["Perfil profesional", "Busqueda compatible", "Mejora de CV"],
  },
  {
    name: "Empresa",
    price: "$499",
    description: "Publicacion de vacantes, candidatos y reportes.",
    features: ["Vacantes activas", "Ranking de candidatos", "Reportes base"],
  },
  {
    name: "Reclutamiento Pro",
    price: "$999",
    description: "Ranking IA, entrevistas y analitica avanzada.",
    features: ["IA avanzada", "Entrevistas", "Metricas y pagos"],
  },
];

const paymentMethods = ["Stripe", "PayPal", "Tarjeta bancaria"];

export function PricingPage() {
  return (
    <section className="mx-auto min-h-[calc(100vh-8rem)] max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold text-primary">Planes y precios</p>
        <h1 className="mt-2 text-3xl font-bold text-primary-dark sm:text-4xl">
          Soluciones flexibles para empresas y candidatos
        </h1>
        <p className="mt-3 text-base leading-7 text-text-secondary">
          Estructura preparada para limites, pagos, beneficios y pasarelas como
          Stripe o PayPal.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className="flex rounded-md border border-border bg-white p-6 shadow-sm"
          >
            <div className="flex w-full flex-col">
              <h2 className="text-lg font-bold text-primary-dark">
                {plan.name}
              </h2>
              <p className="mt-4 text-3xl font-bold text-primary">
                {plan.price}
              </p>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                {plan.description}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="mt-1.5 size-2 rounded-full bg-success" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className="mt-6 h-11 rounded-md bg-primary px-4 text-sm font-semibold text-white transition hover:bg-blue-700"
                type="button"
              >
                Seleccionar plan
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-md border border-border bg-white p-5">
        <h2 className="font-bold text-primary-dark">Metodos de pago aceptados</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {paymentMethods.map((method) => (
            <span
              key={method}
              className="rounded-md border border-border bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700"
            >
              {method}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
