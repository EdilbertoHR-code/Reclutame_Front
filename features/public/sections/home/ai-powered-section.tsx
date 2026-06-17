"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  FileText,
  MessageCircle,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import type { ElementType } from "react";

type AiFeature = {
  title: string;
  description: string;
  modalTitle: string;
  modalDescription: string;
  benefits: string[];
  icon: ElementType;
};

const aiFeatures: AiFeature[] = [
  {
    title: "Análisis de CV",
    description:
      "Extracción inteligente de datos para crear perfiles estructurados y facilitar el matching automático.",
    modalTitle: "Análisis Inteligente de CV",
    modalDescription:
      "Nuestra tecnología analiza el currículum del candidato para identificar experiencia, habilidades, educación, tecnologías y palabras clave. Con esa información se genera un perfil estructurado que facilita comparar al candidato con las vacantes disponibles.",
    benefits: [
      "Reduce la revisión manual de currículums.",
      "Detecta habilidades y experiencia clave.",
      "Mejora el matching entre candidato y vacante.",
    ],
    icon: FileText,
  },
  {
    title: "Entrevistas Asistidas",
    description:
      "Evaluación completa mediante análisis de patrones, tono de voz y criterios predefinidos.",
    modalTitle: "Entrevistas Asistidas por Sistema",
    modalDescription:
      "La plataforma apoya el proceso de entrevistas mediante análisis asistido, revisión de respuestas, historial del candidato y criterios definidos por la empresa para tomar decisiones con mayor contexto.",
    benefits: [
      "Apoya la evaluación del candidato.",
      "Permite revisar entrevistas grabadas.",
      "Organiza criterios del proceso de forma centralizada.",
    ],
    icon: MessageCircle,
  },
  {
    title: "Ranking de Candidatos",
    description:
      "Ordenamiento predictivo basado en compatibilidad real y casos de contrataciones exitosas.",
    modalTitle: "Ranking Automático",
    modalDescription:
      "El sistema organiza a los candidatos de acuerdo con su compatibilidad con la vacante, considerando experiencia, habilidades, requisitos del puesto y datos del proceso de selección.",
    benefits: [
      "Prioriza candidatos altamente compatibles.",
      "Facilita la toma de decisiones objetivas.",
      "Optimiza los tiempos de cierre de vacantes.",
    ],
    icon: BarChart3,
  },
];

export function AiPoweredSection() {
  const [selectedFeature, setSelectedFeature] = useState<AiFeature | null>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedFeature(null);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedFeature ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedFeature]);

  const SelectedIcon = selectedFeature?.icon;

  return (
    <>
      <style>{`
        @keyframes ai-fade-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes ai-modal-in {
          from {
            opacity: 0;
            transform: scale(0.96) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .ai-animate-fade-up {
          animation: ai-fade-up 0.6s ease-out both;
        }

        .ai-animate-modal-in {
          animation: ai-modal-in 0.2s ease-out;
        }

        .ai-delay-1 { animation-delay: 0.1s; }
        .ai-delay-2 { animation-delay: 0.2s; }
        .ai-delay-3 { animation-delay: 0.3s; }

        @media (prefers-reduced-motion: reduce) {
          .ai-animate-fade-up,
          .ai-animate-modal-in {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

     <section className="relative overflow-hidden bg-background px-4 py-10 sm:px-6 lg:px-8">      {/* Fondos decorativos azules */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-primary/8 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(#2563EB 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl">
          {/* Encabezado centrado más pequeño */}
          <div className="mb-12 flex flex-col items-center text-center">
            <div className="max-w-3xl">
          

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Procesos potenciados con inteligencia
              </h2>

              <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-primary" />

              <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                Dejamos atrás la magia abstracta. Implementamos algoritmos precisos que automatizan el trabajo pesado, permitiéndote enfocarte en el talento humano.
              </p>
            </div>
          </div>

          {/* Tarjetas con animación y solo azul */}
          <div className="grid gap-5 lg:grid-cols-3">
            {aiFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              const delayClass = `ai-delay-${idx + 1}`;

              return (
                <button
                  key={feature.title}
                  type="button"
                  onClick={() => setSelectedFeature(feature)}
                  className={`ai-animate-fade-up ${delayClass} group relative flex flex-col items-start overflow-hidden rounded-xl border border-primary/20 bg-surface p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-xl hover:shadow-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2`}
                >
                  {/* Línea superior azul */}
                  <div className="absolute top-0 left-0 h-1 w-full bg-primary rounded-t-xl" />

                  {/* Brillo azul */}
                  <div className="absolute -right-14 -top-14 h-28 w-28 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/20" />

                  <div className="relative flex h-11 w-11 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                    <Icon size={20} strokeWidth={2.5} />
                  </div>

                  <h3 className="relative mt-5 text-lg font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="relative mt-2 flex-grow text-sm leading-6 text-text-secondary">
                    {feature.description}
                  </p>

                  <div className="relative mt-5 flex items-center text-sm font-semibold text-primary">
                    Conocer más
                    <ArrowRight size={15} className="ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Modal solo azul y animado */}
        {selectedFeature && SelectedIcon && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-dark/50 px-4 py-8 backdrop-blur-sm"
            onClick={() => setSelectedFeature(null)}
          >
            <div
              className="ai-animate-modal-in relative w-full max-w-xl overflow-hidden rounded-2xl border border-primary/20 bg-surface shadow-2xl shadow-primary/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cabecera */}
              <div className="flex items-center justify-between border-b border-primary/15 bg-primary/5 px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white shadow-sm">
                    <SelectedIcon size={16} />
                  </div>
                  <span className="text-sm font-extrabold uppercase tracking-wider text-primary">
                    Detalle del módulo
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFeature(null)}
                  className="rounded-full border border-primary/20 bg-surface p-1.5 text-text-secondary transition hover:bg-primary hover:text-white"
                  aria-label="Cerrar modal"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Contenido */}
              <div className="p-5 sm:p-6">
                <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
                  {selectedFeature.modalTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                  {selectedFeature.modalDescription}
                </p>

                <div className="mt-6">
                  <h4 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-foreground">
                    Beneficios clave
                  </h4>
                  <div className="grid gap-3">
                    {selectedFeature.benefits.map((benefit, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 rounded-lg border border-primary/15 bg-primary/5 p-3 transition-colors hover:border-primary/30 hover:bg-primary/10"
                      >
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                        <p className="text-sm font-medium text-foreground">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}