"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  FileText,
  MessageSquareText,
  Sparkles,
  UserRound,
  LineChart
} from "lucide-react";
import { ReclutameButton } from "@/components/buttons/button";

const cards = [
  {
    image: "/images/image.png",
    title: "Mejora tu CV con IA",
    description: "Sube tu currículum y recibe recomendaciones al instante para fortalecer tu perfil.",
    icon: FileText,
  },
  {
    image: "/images/para _empresas.jpg",
    title: "Vacantes compatibles",
    description: "Recomendaciones personalizadas según tu experiencia y habilidades.",
    icon: BellRing,
  },
  {
    image: "/images/dummy.png",
    title: "Sigue tus postulaciones",
    description: "Consulta el avance de tus procesos y entrevistas en una sola plataforma.",
    icon: CheckCircle2,
  },
];

const benefits = [
  { text: "Mejora automática con IA", icon: Sparkles },
  { text: "Empleos personalizados", icon: UserRound },
  { text: "Simuladores de entrevista", icon: MessageSquareText },
  { text: "Historial de progreso", icon: LineChart },
];

export function CandidatoHome() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section
      id="candidatos"
      className="relative overflow-hidden bg-background px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute -left-20 top-0 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-48 w-48 rounded-full bg-innovation/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* ENCABEZADO */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
            <UserRound size={14} />
            Para Candidatos
          </span>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary-dark sm:text-3xl lg:text-4xl">
            Encuentra tu próximo empleo
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            Mejora tu CV, recibe recomendaciones y da seguimiento a tus postulaciones sin complicaciones.
          </p>
        </motion.div>

        {/* TARJETAS EXPANDIBLES (Animación súper fluida) */}
        <div className="mt-8 flex flex-col gap-3 lg:h-[340px] lg:flex-row">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const isActive = activeIndex === index;

            return (
              <motion.article
                key={card.title}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                // En lugar de layout, animamos el flex directamente con un easing premium
                animate={{ flex: isActive ? 2.5 : 1 }}
                transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                className="group relative min-h-[220px] cursor-pointer overflow-hidden rounded-[1.25rem] border border-border bg-surface shadow-sm"
              >
                {/* Imagen de fondo con zoom sutil cuando está activa */}
                <motion.div
                  className="absolute inset-0 h-full w-full"
                  animate={{ scale: isActive ? 1.05 : 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-cover"
                    priority={index === 1}
                  />
                </motion.div>

                {/* Overlays dinámicos: Más oscuros cuando están inactivos para dar contraste */}
                <div 
                  className={`absolute inset-0 transition-all duration-500 ${
                    isActive 
                      ? "bg-gradient-to-t from-primary-dark/95 via-primary-dark/70 to-transparent lg:bg-gradient-to-r" 
                      : "bg-black/40 group-hover:bg-black/30"
                  }`} 
                />

                {/* CONTENIDO ACTIVO (Aparece sin deformarse) */}
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.1 } }}
                      transition={{ duration: 0.3, delay: 0.15 }}
                      className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6 lg:justify-center w-full lg:w-[85%]"
                    >
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-md">
                        <Icon size={18} />
                      </div>

                      <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl">
                        {card.title}
                      </h3>

                      <p className="mt-2 max-w-sm text-sm leading-snug text-white/80 line-clamp-2">
                        {card.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <ReclutameButton href="/registro" variant="primaryRounded" size="sm">
                          Crear cuenta <ArrowRight size={14} className="ml-1" />
                        </ReclutameButton>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* TÍTULO PARA TARJETAS INACTIVAS */}
                <AnimatePresence>
                  {!isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-xl bg-white/95 p-2.5 shadow-sm backdrop-blur lg:bottom-4 lg:left-3 lg:right-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon size={16} />
                      </span>
                      <p className="truncate text-xs font-bold text-primary-dark hidden lg:block">
                        {card.title}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        {/* BENEFICIOS CON ANIMACIÓN HOVER AÑADIDA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {benefits.map((item) => {
            const BIcon = item.icon;
            return (
              <motion.div
                key={item.text}
                whileHover={{ y: -3, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border/50 bg-surface/50 p-3 shadow-sm transition-colors hover:border-primary/30 hover:bg-surface hover:shadow-md"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <BIcon size={15} />
                </span>
                <p className="text-xs font-semibold leading-tight text-foreground">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}