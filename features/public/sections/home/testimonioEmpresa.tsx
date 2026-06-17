"use client";

import { motion } from "framer-motion";
import { Building2, Clock3, TrendingUp, UsersRound } from "lucide-react";

const cases = [
  {
    icon: Building2,
    company: "Empresa de tecnología",
    title: "Vacantes mejor estructuradas",
    text: "El equipo de reclutamiento puede apoyarse en IA para generar descripciones claras, requisitos y responsabilidades del puesto.",
    result: "Menos tiempo creando vacantes",
  },
  {
    icon: UsersRound,
    company: "Consultora de talento",
    title: "Candidatos mejor organizados",
    text: "Los perfiles postulados pueden visualizarse con información clave como experiencia, habilidades, CV y compatibilidad con la vacante.",
    result: "Mejor revisión de candidatos",
  },
  {
    icon: TrendingUp,
    company: "Área de Recursos Humanos",
    title: "Ranking por compatibilidad",
    text: "El reclutador puede consultar candidatos recomendados por nivel de match para priorizar perfiles alineados al puesto.",
    result: "Selección más ordenada",
  },
  {
    icon: Clock3,
    company: "Equipo de reclutamiento",
    title: "Seguimiento del proceso",
    text: "La plataforma centraliza postulaciones, entrevistas, reportes y estados del proceso para evitar pérdida de información.",
    result: "Mayor control operativo",
  },
];

export function CompanyUseCasesSection() {
  return (
    <section className="bg-background px-4 pb-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-border bg-surface p-5 shadow-sm sm:p-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary">
            Casos de uso empresarial
          </span>

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-primary-dark sm:text-3xl">
            Cómo Reclútame apoyaría a los equipos de contratación
          </h2>

          <p className="mt-3 text-sm leading-6 text-text-secondary sm:text-base">
            Estos casos representan escenarios de uso del mockup para mostrar el
            valor que la plataforma puede aportar a empresas, reclutadores y áreas
            de Recursos Humanos.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="group rounded-3xl border border-border bg-background p-5 transition hover:-translate-y-1 hover:border-primary/30 hover:bg-surface hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                  <Icon size={20} />
                </div>

                <p className="mt-4 text-xs font-bold uppercase tracking-wide text-primary">
                  {item.company}
                </p>

                <h3 className="mt-2 text-base font-extrabold text-primary-dark">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-text-secondary">
                  {item.text}
                </p>

                <div className="mt-4 rounded-2xl bg-primary/10 px-3 py-2">
                  <p className="text-xs font-bold text-primary">
                    {item.result}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}