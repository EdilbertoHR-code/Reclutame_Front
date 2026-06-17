"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

type TestimonialType = "candidatos" | "empresas";

interface Testimonial {
  id: number;
  type: TestimonialType;
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    type: "candidatos",
    quote: "Me ayudó a mejorar mi CV y encontrar vacantes más compatibles.",
    name: "Carlos Mendoza",
    role: "Fullstack",
    company: "Candidato",
    initials: "CM",
  },
  {
    id: 2,
    type: "candidatos",
    quote: "Ahora puedo seguir mis postulaciones desde un solo lugar.",
    name: "Daniel Vargas",
    role: "Analista de Datos",
    company: "Candidato",
    initials: "DV",
  },
  {
    id: 3,
    type: "candidatos",
    quote: "El simulador me ayudó a prepararme mejor para entrevistas.",
    name: "Ana Ruiz",
    role: "UX/UI Designer",
    company: "Candidata",
    initials: "AR",
  },
  {
    id: 4,
    type: "candidatos",
    quote: "Las recomendaciones se sienten más alineadas a mi perfil.",
    name: "Luis Torres",
    role: "Marketing",
    company: "Candidato",
    initials: "LT",
  },
  {
    id: 5,
    type: "candidatos",
    quote: "La plataforma facilita organizar CV, vacantes y procesos.",
    name: "Sofía Castro",
    role: "Product Manager",
    company: "Candidata",
    initials: "SC",
  },
  {
    id: 6,
    type: "candidatos",
    quote: "El flujo de búsqueda es claro, rápido y fácil de usar.",
    name: "Héctor Navarro",
    role: "DevOps",
    company: "Candidato",
    initials: "HN",
  },
  {
    id: 7,
    type: "empresas",
    quote: "El mockup muestra un flujo claro para publicar vacantes.",
    name: "Mariana Ríos",
    role: "RRHH",
    company: "Empresa",
    initials: "MR",
  },
  {
    id: 8,
    type: "empresas",
    quote: "El ranking ayuda a priorizar perfiles de forma ordenada.",
    name: "Alejandro Ruiz",
    role: "CTO",
    company: "Empresa",
    initials: "AR",
  },
  {
    id: 9,
    type: "empresas",
    quote: "Centralizar candidatos y entrevistas mejora el control.",
    name: "Javier Gómez",
    role: "Talent",
    company: "Empresa",
    initials: "JG",
  },
  {
    id: 10,
    type: "empresas",
    quote: "La IA ayuda a estructurar mejor la información del puesto.",
    name: "Roberto Silva",
    role: "Hiring Manager",
    company: "Empresa",
    initials: "RS",
  },
  {
    id: 11,
    type: "empresas",
    quote: "El panel permite visualizar mejor las etapas del proceso.",
    name: "Elena Torres",
    role: "Gerente",
    company: "Empresa",
    initials: "ET",
  },
  {
    id: 12,
    type: "empresas",
    quote: "Los reportes ayudan a revisar el avance de vacantes activas.",
    name: "Lorena Paz",
    role: "Culture",
    company: "Empresa",
    initials: "LP",
  },
];

function getVisibleCount(width: number) {
  if (width >= 1280) return 4;
  if (width >= 1024) return 3;
  if (width >= 768) return 2;
  return 1;
}

export default function TestimonialSlider() {
  const [activeFilter, setActiveFilter] =
    useState<TestimonialType>("candidatos");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(1024);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeAutoPlayRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentTestimonials = useMemo(
    () => testimonialsData.filter((item) => item.type === activeFilter),
    [activeFilter]
  );

  const isCandidato = activeFilter === "candidatos";
  const visibleCount = getVisibleCount(windowWidth);
  const maxIndex = Math.max(0, currentTestimonials.length - visibleCount);

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < maxIndex;

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleResize = () => {
      const width = window.innerWidth;
      const newVisibleCount = getVisibleCount(width);
      const newMaxIndex = Math.max(
        0,
        currentTestimonials.length - newVisibleCount
      );

      setWindowWidth(width);
      setCurrentIndex((prev) => Math.min(prev, newMaxIndex));
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [currentTestimonials.length]);

  useEffect(() => {
    if (!isAutoPlaying) return;

    autoPlayRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlaying, maxIndex]);

  useEffect(() => {
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
      if (resumeAutoPlayRef.current) clearTimeout(resumeAutoPlayRef.current);
    };
  }, []);

  const pauseAutoPlay = () => {
    setIsAutoPlaying(false);

    if (resumeAutoPlayRef.current) {
      clearTimeout(resumeAutoPlayRef.current);
    }

    resumeAutoPlayRef.current = setTimeout(() => {
      setIsAutoPlaying(true);
    }, 9000);
  };

  const goPrev = () => {
    if (!canGoPrev) return;
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
    pauseAutoPlay();
  };

  const goNext = () => {
    if (!canGoNext) return;
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
    pauseAutoPlay();
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipeThreshold = 40;

    if (info.offset.x < -swipeThreshold && canGoNext) goNext();
    if (info.offset.x > swipeThreshold && canGoPrev) goPrev();
  };

  return (
    <section className="relative overflow-hidden bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div
        className={`pointer-events-none absolute left-1/2 top-0 h-48 w-full max-w-[520px] -translate-x-1/2 rounded-full blur-[90px] ${
          isCandidato ? "bg-primary/10" : "bg-innovation/10"
        }`}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mb-5 text-center"
        >
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
              isCandidato
                ? "border-primary/20 bg-primary/5 text-primary"
                : "border-innovation/20 bg-innovation/5 text-innovation"
            }`}
          >
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <Star
                size={11}
                className={
                  isCandidato
                    ? "fill-primary text-primary"
                    : "fill-innovation text-innovation"
                }
              />
            </motion.span>
            Testimonios
          </span>

          <h2 className="mt-2 text-xl font-extrabold tracking-tight text-primary-dark sm:text-2xl">
            Historias de éxito
          </h2>

          <p className="mx-auto mt-2 max-w-lg text-xs leading-5 text-text-secondary sm:text-sm">
            Opiniones de muestra sobre cómo Reclútame apoyaría a candidatos y
            empresas.
          </p>
        </motion.div>

        <div className="mb-5 flex justify-center">
          <div className="relative flex rounded-full border border-border bg-surface p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveFilter("candidatos")}
              className={`relative z-10 h-7 rounded-full px-4 text-[11px] font-bold transition ${
                isCandidato
                  ? "text-surface"
                  : "text-text-secondary hover:text-primary"
              }`}
            >
              {isCandidato && (
                <motion.span
                  layoutId="testimonialSwitch"
                  className="absolute inset-0 rounded-full bg-primary shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                />
              )}
              <span className="relative">Candidatos</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter("empresas")}
              className={`relative z-10 h-7 rounded-full px-4 text-[11px] font-bold transition ${
                !isCandidato
                  ? "text-surface"
                  : "text-text-secondary hover:text-innovation"
              }`}
            >
              {!isCandidato && (
                <motion.span
                  layoutId="testimonialSwitch"
                  className="absolute inset-0 rounded-full bg-innovation shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                />
              )}
              <span className="relative">Empresas</span>
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="mb-2 flex justify-center gap-2 md:absolute md:-top-12 md:right-1 md:mb-0">
            <button
              type="button"
              onClick={goPrev}
              disabled={!canGoPrev}
              aria-label="Testimonio anterior"
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                canGoPrev
                  ? "border-border bg-surface text-primary shadow-sm hover:border-primary/30 hover:bg-primary/5"
                  : "cursor-not-allowed border-border/60 bg-surface/60 text-text-secondary/30"
              }`}
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={!canGoNext}
              aria-label="Siguiente testimonio"
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                canGoNext
                  ? "border-border bg-surface text-primary shadow-sm hover:border-primary/30 hover:bg-primary/5"
                  : "cursor-not-allowed border-border/60 bg-surface/60 text-text-secondary/30"
              }`}
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="relative overflow-hidden px-1 py-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex"
              >
                <motion.div
                  className="flex w-full"
                  animate={{
                    x: `-${currentIndex * (100 / visibleCount)}%`,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 28,
                  }}
                >
                  {currentTestimonials.map((testimonial) => (
                    <motion.div
                      key={testimonial.id}
                      className={`flex-shrink-0 p-1.5 ${
                        visibleCount === 4
                          ? "w-full xl:w-1/4"
                          : visibleCount === 3
                            ? "w-full lg:w-1/3"
                            : visibleCount === 2
                              ? "w-full md:w-1/2"
                              : "w-full"
                      }`}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.15}
                      onDragEnd={handleDragEnd}
                      whileTap={{ cursor: "grabbing", scale: 0.98 }}
                    >
                      <motion.article
                        whileHover={{ y: -4 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 25,
                        }}
                        className={`relative flex min-h-[165px] flex-col rounded-2xl border bg-surface p-4 shadow-sm transition hover:shadow-md ${
                          isCandidato
                            ? "border-border hover:border-primary/30"
                            : "border-border hover:border-innovation/30"
                        }`}
                      >
                        <Quote
                          size={20}
                          className={`absolute right-4 top-4 opacity-15 ${
                            isCandidato ? "text-primary" : "text-innovation"
                          }`}
                        />

                        <p className="mb-4 mt-1 flex-grow pr-4 text-[12px] leading-5 text-text-secondary">
                          &ldquo;{testimonial.quote}&rdquo;
                        </p>

                        <div className="mt-auto flex items-center border-t border-border/60 pt-3">
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[10px] font-extrabold ${
                              isCandidato
                                ? "border-primary/20 bg-primary/10 text-primary"
                                : "border-innovation/20 bg-innovation/10 text-innovation"
                            }`}
                          >
                            {testimonial.initials}
                          </div>

                          <div className="ml-2 min-w-0">
                            <h4 className="truncate text-[12px] font-bold leading-none text-primary-dark">
                              {testimonial.name}
                            </h4>
                            <p className="mt-1 truncate text-[10px] font-medium text-text-secondary">
                              {testimonial.role}
                              <span className="mx-1 opacity-40">•</span>
                              {testimonial.company}
                            </p>
                          </div>
                        </div>
                      </motion.article>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }, (_, index) => (
              <button
                type="button"
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  pauseAutoPlay();
                }}
                className={`rounded-full transition ${
                  index === currentIndex
                    ? `h-1.5 w-4 ${
                        isCandidato ? "bg-primary" : "bg-innovation"
                      }`
                    : `h-1.5 w-1.5 bg-border ${
                        isCandidato
                          ? "hover:bg-primary/50"
                          : "hover:bg-innovation/50"
                      }`
                }`}
                aria-label={`Ir al testimonio ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}