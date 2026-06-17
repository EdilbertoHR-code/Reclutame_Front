"use client";

import { useMemo, useState } from "react";
import {
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  FileText,
  MapPin,
  Search,
  Send,
  Sparkles,
  Star,
  Target,
  Trophy,
  UserRound,
  Video,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { DashboardNavItem } from "@/shared/config/navigation";

type CandidateSectionContentProps = {
  item: DashboardNavItem;
};

type CandidateIconName =
  | "badge"
  | "briefcase"
  | "calendar"
  | "check"
  | "file"
  | "send"
  | "sparkles"
  | "star"
  | "target"
  | "trophy"
  | "user"
  | "video"
  | "zap";

type CandidateStat = {
  label: string;
  value: string;
  detail: string;
  icon: CandidateIconName;
  tone: string;
};

type CandidateRecord = {
  title: string;
  subtitle: string;
  meta: string;
  status: string;
  score: string;
};

type CandidateView = {
  kicker: string;
  recordsTitle: string;
  emptyText: string;
  panelTitle: string;
  panelDescription: string;
  progressLabel: string;
  progress: number;
  stats: CandidateStat[];
  records: CandidateRecord[];
  checklist: string[];
};

const pageSize = 3;

const candidateIconMap: Record<CandidateIconName, LucideIcon> = {
  badge: BadgeCheck,
  briefcase: BriefcaseBusiness,
  calendar: CalendarDays,
  check: CheckCircle2,
  file: FileText,
  send: Send,
  sparkles: Sparkles,
  star: Star,
  target: Target,
  trophy: Trophy,
  user: UserRound,
  video: Video,
  zap: Zap,
};

const candidateViews: Record<string, CandidateView> = {
  dashboard: {
    kicker: "Resumen",
    recordsTitle: "Vacantes recomendadas",
    emptyText: "No encontramos coincidencias con esa busqueda.",
    panelTitle: "Progreso del candidato",
    panelDescription: "Tu perfil ya puede competir en vacantes de alta afinidad.",
    progressLabel: "Perfil completo",
    progress: 82,
    stats: [
      {
        label: "Perfil",
        value: "82%",
        detail: "Listo para postular",
        icon: "user",
        tone: "bg-blue-50 text-blue-700",
      },
      {
        label: "Vacantes match",
        value: "24",
        detail: "6 nuevas esta semana",
        icon: "briefcase",
        tone: "bg-emerald-50 text-emerald-700",
      },
      {
        label: "Postulaciones",
        value: "8",
        detail: "3 en revision",
        icon: "send",
        tone: "bg-violet-50 text-violet-700",
      },
      {
        label: "Entrevistas",
        value: "3",
        detail: "1 programada",
        icon: "calendar",
        tone: "bg-amber-50 text-amber-700",
      },
    ],
    records: [
      {
        title: "Frontend React Developer",
        subtitle: "NovaTech Solutions",
        meta: "Hibrido · CDMX",
        status: "Alta compatibilidad",
        score: "94%",
      },
      {
        title: "UX/UI Designer Jr.",
        subtitle: "Talento Digital MX",
        meta: "Remoto · Mexico",
        status: "Postulacion sugerida",
        score: "89%",
      },
      {
        title: "Analista de Datos",
        subtitle: "DataBridge",
        meta: "Presencial · Guadalajara",
        status: "CV compatible",
        score: "84%",
      },
      {
        title: "Product Assistant",
        subtitle: "Growth Studio",
        meta: "Hibrido · Monterrey",
        status: "Nueva vacante",
        score: "78%",
      },
    ],
    checklist: [
      "Agregar enlace de portafolio al perfil.",
      "Actualizar disponibilidad para entrevistas.",
      "Revisar las 6 vacantes con mayor compatibilidad.",
    ],
  },
  perfil: {
    kicker: "Cuenta",
    recordsTitle: "Bloques del perfil",
    emptyText: "No hay bloques que coincidan con esa busqueda.",
    panelTitle: "Calidad del perfil",
    panelDescription: "Los datos principales estan completos; falta reforzar evidencias.",
    progressLabel: "Datos verificados",
    progress: 76,
    stats: [
      {
        label: "Completado",
        value: "76%",
        detail: "5 de 7 bloques",
        icon: "check",
        tone: "bg-blue-50 text-blue-700",
      },
      {
        label: "Habilidades",
        value: "12",
        detail: "8 verificadas",
        icon: "badge",
        tone: "bg-emerald-50 text-emerald-700",
      },
      {
        label: "Experiencia",
        value: "4",
        detail: "puestos cargados",
        icon: "briefcase",
        tone: "bg-violet-50 text-violet-700",
      },
      {
        label: "Pendientes",
        value: "2",
        detail: "mejoras sugeridas",
        icon: "target",
        tone: "bg-amber-50 text-amber-700",
      },
    ],
    records: [
      {
        title: "Datos personales",
        subtitle: "Nombre, ubicacion y contacto",
        meta: "Actualizado hoy",
        status: "Completo",
        score: "100%",
      },
      {
        title: "Experiencia laboral",
        subtitle: "Historial profesional",
        meta: "4 puestos",
        status: "Buen nivel",
        score: "86%",
      },
      {
        title: "Habilidades",
        subtitle: "Tecnicas y blandas",
        meta: "12 habilidades",
        status: "Verificar 4",
        score: "72%",
      },
      {
        title: "Portafolio",
        subtitle: "Links, proyectos y evidencias",
        meta: "Sin enlace principal",
        status: "Pendiente",
        score: "45%",
      },
    ],
    checklist: [
      "Subir CV actualizado en PDF.",
      "Agregar certificaciones recientes.",
      "Completar enlace de portafolio o LinkedIn.",
    ],
  },
  vacantes: {
    kicker: "Oportunidades",
    recordsTitle: "Vacantes compatibles",
    emptyText: "No hay vacantes con ese criterio.",
    panelTitle: "Filtro inteligente",
    panelDescription: "Ordenamos las vacantes por compatibilidad de perfil y disponibilidad.",
    progressLabel: "Afinidad promedio",
    progress: 88,
    stats: [
      {
        label: "Disponibles",
        value: "24",
        detail: "compatibles",
        icon: "briefcase",
        tone: "bg-blue-50 text-blue-700",
      },
      {
        label: "Remotas",
        value: "9",
        detail: "con match alto",
        icon: "zap",
        tone: "bg-emerald-50 text-emerald-700",
      },
      {
        label: "Guardadas",
        value: "5",
        detail: "para revisar",
        icon: "star",
        tone: "bg-violet-50 text-violet-700",
      },
      {
        label: "Nuevas",
        value: "6",
        detail: "ultimas 48 horas",
        icon: "sparkles",
        tone: "bg-amber-50 text-amber-700",
      },
    ],
    records: [
      {
        title: "Frontend React Developer",
        subtitle: "NovaTech Solutions",
        meta: "Hibrido · CDMX · $32k - $42k",
        status: "Aplicar ahora",
        score: "94%",
      },
      {
        title: "Desarrollador Next.js",
        subtitle: "CloudWorks",
        meta: "Remoto · Mexico · $38k - $50k",
        status: "Match fuerte",
        score: "91%",
      },
      {
        title: "UX/UI Designer Jr.",
        subtitle: "Talento Digital MX",
        meta: "Remoto · Mexico · $22k - $30k",
        status: "Recomendada",
        score: "89%",
      },
      {
        title: "Analista de Datos",
        subtitle: "DataBridge",
        meta: "Presencial · Guadalajara · $28k - $36k",
        status: "CV compatible",
        score: "84%",
      },
      {
        title: "Product Assistant",
        subtitle: "Growth Studio",
        meta: "Hibrido · Monterrey · $24k - $31k",
        status: "Nueva",
        score: "78%",
      },
      {
        title: "QA Tester Jr.",
        subtitle: "Fintech Labs",
        meta: "Remoto · Mexico · $20k - $27k",
        status: "Disponible",
        score: "74%",
      },
    ],
    checklist: [
      "Postular primero a matches arriba de 85%.",
      "Guardar vacantes que pidan portafolio.",
      "Comparar sueldo, modalidad y horario antes de enviar CV.",
    ],
  },
  postulaciones: {
    kicker: "Seguimiento",
    recordsTitle: "Postulaciones enviadas",
    emptyText: "No hay postulaciones con ese criterio.",
    panelTitle: "Estado del proceso",
    panelDescription: "Tus postulaciones activas estan agrupadas por avance.",
    progressLabel: "Procesos activos",
    progress: 64,
    stats: [
      {
        label: "Enviadas",
        value: "8",
        detail: "este mes",
        icon: "send",
        tone: "bg-blue-50 text-blue-700",
      },
      {
        label: "En revision",
        value: "3",
        detail: "con reclutador",
        icon: "target",
        tone: "bg-emerald-50 text-emerald-700",
      },
      {
        label: "Entrevista",
        value: "2",
        detail: "siguiente etapa",
        icon: "calendar",
        tone: "bg-violet-50 text-violet-700",
      },
      {
        label: "Cerradas",
        value: "1",
        detail: "sin avance",
        icon: "file",
        tone: "bg-amber-50 text-amber-700",
      },
    ],
    records: [
      {
        title: "Frontend React Developer",
        subtitle: "NovaTech Solutions",
        meta: "Enviado el 14 jun",
        status: "Entrevista tecnica",
        score: "94%",
      },
      {
        title: "Desarrollador Next.js",
        subtitle: "CloudWorks",
        meta: "Enviado el 12 jun",
        status: "En revision",
        score: "91%",
      },
      {
        title: "UX/UI Designer Jr.",
        subtitle: "Talento Digital MX",
        meta: "Enviado el 10 jun",
        status: "Primer contacto",
        score: "89%",
      },
      {
        title: "Analista de Datos",
        subtitle: "DataBridge",
        meta: "Enviado el 8 jun",
        status: "Pendiente",
        score: "84%",
      },
    ],
    checklist: [
      "Preparar respuestas para entrevista tecnica.",
      "Enviar seguimiento a procesos sin respuesta.",
      "Actualizar notas despues de cada entrevista.",
    ],
  },
  entrevistas: {
    kicker: "Agenda",
    recordsTitle: "Entrevistas programadas",
    emptyText: "No hay entrevistas con esa busqueda.",
    panelTitle: "Preparacion",
    panelDescription: "La agenda prioriza sesiones cercanas y simulaciones pendientes.",
    progressLabel: "Preparacion completa",
    progress: 70,
    stats: [
      {
        label: "Programadas",
        value: "3",
        detail: "esta semana",
        icon: "calendar",
        tone: "bg-blue-50 text-blue-700",
      },
      {
        label: "Simulaciones",
        value: "2",
        detail: "recomendadas",
        icon: "video",
        tone: "bg-emerald-50 text-emerald-700",
      },
      {
        label: "Feedback",
        value: "5",
        detail: "puntos IA",
        icon: "sparkles",
        tone: "bg-violet-50 text-violet-700",
      },
      {
        label: "Pendientes",
        value: "1",
        detail: "por confirmar",
        icon: "target",
        tone: "bg-amber-50 text-amber-700",
      },
    ],
    records: [
      {
        title: "Entrevista tecnica",
        subtitle: "NovaTech Solutions",
        meta: "18 jun · 10:30 AM · Meet",
        status: "Confirmada",
        score: "94%",
      },
      {
        title: "Entrevista cultural",
        subtitle: "Talento Digital MX",
        meta: "19 jun · 4:00 PM · Zoom",
        status: "Por preparar",
        score: "89%",
      },
      {
        title: "Simulacion IA",
        subtitle: "Practica de preguntas",
        meta: "Hoy · 7:00 PM",
        status: "Sugerida",
        score: "70%",
      },
      {
        title: "Feedback de CV",
        subtitle: "Sesion corta",
        meta: "Pendiente de horario",
        status: "Por confirmar",
        score: "65%",
      },
    ],
    checklist: [
      "Practicar respuesta de experiencia clave.",
      "Revisar descripcion de la vacante antes de entrar.",
      "Tener preguntas listas para el reclutador.",
    ],
  },
  "mejora-cv": {
    kicker: "CV",
    recordsTitle: "Recomendaciones de mejora",
    emptyText: "No hay recomendaciones con esa busqueda.",
    panelTitle: "Analisis del CV",
    panelDescription: "La IA detecto mejoras para aumentar claridad y compatibilidad.",
    progressLabel: "Puntaje del CV",
    progress: 68,
    stats: [
      {
        label: "Puntaje",
        value: "68%",
        detail: "mejorable",
        icon: "file",
        tone: "bg-blue-50 text-blue-700",
      },
      {
        label: "Keywords",
        value: "14",
        detail: "detectadas",
        icon: "sparkles",
        tone: "bg-emerald-50 text-emerald-700",
      },
      {
        label: "Alertas",
        value: "3",
        detail: "por corregir",
        icon: "target",
        tone: "bg-violet-50 text-violet-700",
      },
      {
        label: "Versiones",
        value: "2",
        detail: "guardadas",
        icon: "check",
        tone: "bg-amber-50 text-amber-700",
      },
    ],
    records: [
      {
        title: "Resumen profesional",
        subtitle: "Agregar impacto medible",
        meta: "Prioridad alta",
        status: "Pendiente",
        score: "42%",
      },
      {
        title: "Habilidades tecnicas",
        subtitle: "Ordenar por relevancia",
        meta: "React, Next.js, SQL",
        status: "En progreso",
        score: "74%",
      },
      {
        title: "Experiencia reciente",
        subtitle: "Incluir logros y metricas",
        meta: "Ultimos 2 puestos",
        status: "Recomendado",
        score: "66%",
      },
      {
        title: "Formato ATS",
        subtitle: "Reducir elementos visuales",
        meta: "Compatible con filtros",
        status: "Revisar",
        score: "58%",
      },
    ],
    checklist: [
      "Agregar logros con numeros claros.",
      "Eliminar secciones repetidas del CV.",
      "Crear version enfocada a vacantes frontend.",
    ],
  },
  gamificacion: {
    kicker: "Progreso",
    recordsTitle: "Logros y retos",
    emptyText: "No hay logros con esa busqueda.",
    panelTitle: "Nivel del candidato",
    panelDescription: "Tu actividad reciente suma puntos para destacar el perfil.",
    progressLabel: "Nivel 4",
    progress: 58,
    stats: [
      {
        label: "Puntos",
        value: "1,240",
        detail: "acumulados",
        icon: "trophy",
        tone: "bg-blue-50 text-blue-700",
      },
      {
        label: "Racha",
        value: "6",
        detail: "dias activos",
        icon: "zap",
        tone: "bg-emerald-50 text-emerald-700",
      },
      {
        label: "Insignias",
        value: "9",
        detail: "ganadas",
        icon: "badge",
        tone: "bg-violet-50 text-violet-700",
      },
      {
        label: "Retos",
        value: "3",
        detail: "pendientes",
        icon: "target",
        tone: "bg-amber-50 text-amber-700",
      },
    ],
    records: [
      {
        title: "Perfil completo",
        subtitle: "Termina los bloques restantes",
        meta: "+120 puntos",
        status: "En progreso",
        score: "76%",
      },
      {
        title: "Postulador constante",
        subtitle: "Postula a 5 vacantes compatibles",
        meta: "+180 puntos",
        status: "2 de 5",
        score: "40%",
      },
      {
        title: "Entrevista preparada",
        subtitle: "Completa una simulacion IA",
        meta: "+90 puntos",
        status: "Disponible",
        score: "0%",
      },
      {
        title: "CV optimizado",
        subtitle: "Aplica 3 recomendaciones",
        meta: "+150 puntos",
        status: "1 de 3",
        score: "33%",
      },
    ],
    checklist: [
      "Completar un reto diario.",
      "Mantener racha de postulaciones.",
      "Usar una simulacion antes de entrevista real.",
    ],
  },
};

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function matchesRecord(record: CandidateRecord, query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return true;
  }

  return [record.title, record.subtitle, record.meta, record.status]
    .join(" ")
    .toLowerCase()
    .includes(normalizedQuery);
}

export function CandidateSectionContent({ item }: CandidateSectionContentProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const view = candidateViews[item.section] ?? candidateViews.dashboard;

  const filteredRecords = useMemo(
    () => view.records.filter((record) => matchesRecord(record, query)),
    [query, view.records],
  );
  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const firstRecord = (safePage - 1) * pageSize;
  const visibleRecords = filteredRecords.slice(firstRecord, firstRecord + pageSize);
  const showingFrom = filteredRecords.length === 0 ? 0 : firstRecord + 1;
  const showingTo = Math.min(firstRecord + pageSize, filteredRecords.length);

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {view.stats.map((stat) => {
          const Icon = candidateIconMap[stat.icon];

          return (
            <article
              key={stat.label}
              className="rounded-md border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-3xl font-bold text-slate-950">
                    {stat.value}
                  </p>
                </div>
                <span
                  className={classNames(
                    "grid h-11 w-11 place-items-center rounded-md",
                    stat.tone,
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-500">{stat.detail}</p>
            </article>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="rounded-md border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-600">
                {view.kicker}
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-950">
                {view.recordsTitle}
              </h2>
            </div>

            <label className="relative block w-full max-w-sm">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
                type="search"
                placeholder="Buscar en esta vista..."
                className="h-11 w-full rounded-md border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>
          </div>

          <div className="divide-y divide-slate-200">
            {visibleRecords.length > 0 ? (
              visibleRecords.map((record) => (
                <article
                  key={`${record.title}-${record.subtitle}`}
                  className="grid gap-4 p-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate text-base font-bold text-slate-950">
                        {record.title}
                      </h3>
                      <span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700">
                        {record.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-600">
                      {record.subtitle}
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{record.meta}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3 md:justify-end">
                    <div className="text-left md:text-right">
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        Match
                      </p>
                      <p className="text-2xl font-bold text-blue-600">
                        {record.score}
                      </p>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="flex min-h-44 flex-col items-center justify-center px-5 py-10 text-center">
                <CircleAlert className="h-9 w-9 text-slate-400" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium text-slate-600">
                  {view.emptyText}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              Mostrando {showingFrom}-{showingTo} de {filteredRecords.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((currentPage) => Math.max(1, currentPage - 1))}
                disabled={safePage === 1}
                className="grid h-10 w-10 place-items-center rounded-md border border-slate-300 text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Pagina anterior"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    className={classNames(
                      "h-10 min-w-10 rounded-md px-3 text-sm font-bold transition",
                      safePage === pageNumber
                        ? "bg-blue-600 text-white"
                        : "border border-slate-300 text-slate-700 hover:bg-slate-50",
                    )}
                    aria-label={`Pagina ${pageNumber}`}
                  >
                    {pageNumber}
                  </button>
                ),
              )}

              <button
                type="button"
                onClick={() =>
                  setPage((currentPage) => Math.min(totalPages, currentPage + 1))
                }
                disabled={safePage === totalPages}
                className="grid h-10 w-10 place-items-center rounded-md border border-slate-300 text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Pagina siguiente"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-md bg-blue-50 text-blue-700">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  {view.panelTitle}
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {view.panelDescription}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-700">
                  {view.progressLabel}
                </span>
                <span className="font-bold text-blue-600">{view.progress}%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-blue-600"
                  style={{ width: `${view.progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-bold text-slate-950">Siguientes pasos</h3>
            <div className="mt-4 space-y-3">
              {view.checklist.map((task) => (
                <div key={task} className="flex gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-6 text-slate-600">{task}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
