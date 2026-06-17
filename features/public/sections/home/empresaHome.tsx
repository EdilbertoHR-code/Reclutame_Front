"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  FileText,
  ShieldCheck,
  UsersRound,
  Video,
} from "lucide-react";
import { ReclutameButton } from "@/components/buttons/button";


const benefits = [
  {
    icon: FileText,
    text: "Publicación de vacantes con descripción estructurada",
  },
  {
    icon: UsersRound,
    text: "Recepción de candidatos recomendados con ranking automático",
  },
  {
    icon: ShieldCheck,
    text: "Evaluaciones psicométricas y técnicas automatizadas",
  },
  {
    icon: Video,
    text: "Análisis de entrevistas en video con IA",
  },
];

export function EmpresaHome() {
  return (
    <section
      id="empresas"
      className="relative overflow-hidden bg-background px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Fondos suaves */}
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-innovation/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_380px]">
        {/* CONTENIDO */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary">
            <BriefcaseBusiness size={14} />
            Para Empresas y Reclutadores
          </span>

          <h2 className="mt-4 max-w-2xl text-2xl font-extrabold tracking-tight text-primary-dark sm:text-3xl lg:text-4xl">
            Optimice su proceso de contratación con inteligencia artificial
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-6 text-text-secondary sm:text-base">
            Reclútame ayuda a las empresas a publicar vacantes estructuradas,
            recibir candidatos recomendados y dar seguimiento al proceso de
            selección desde una sola plataforma.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.08,
                    ease: "easeOut",
                  }}
                  className="group flex items-start gap-3 rounded-2xl border border-border bg-surface p-3 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon size={17} />
                  </span>

                  <p className="text-sm font-semibold leading-6 text-foreground">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-7">
            <ReclutameButton href="#planes" variant="primaryRounded" size="md">
              Conocer más
              <ArrowRight size={16} />
            </ReclutameButton>
          </div>
        </motion.div>

        {/* IMAGEN */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mx-auto flex h-[290px] w-full max-w-[330px] items-center justify-center sm:h-[330px] sm:max-w-[370px]"
        >
          {/* Forma azul principal */}
          <motion.div
            animate={{
              rotate: [-5, 2, -5],
              y: [0, -6, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-[220px] w-[270px] rounded-[44px] bg-gradient-to-br from-innovation via-primary to-primary shadow-xl shadow-primary/20 sm:h-[250px] sm:w-[310px]"
          />

          {/* Sombra secundaria */}
          <motion.div
            animate={{
              rotate: [8, 2, 8],
              y: [0, 7, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[72px] h-[210px] w-[250px] rounded-[42px] bg-innovation/35 sm:h-[240px] sm:w-[290px]"
          />

          {/* Imagen encima */}
          <motion.div
            animate={{
              y: [0, 6, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative h-[210px] w-[235px] overflow-hidden rounded-[46px] bg-surface shadow-2xl shadow-primary-dark/15 sm:h-[240px] sm:w-[270px]"
          >
            <Image
              src="/images/personasempresa.jpg"
              alt="Equipo de reclutamiento usando Reclútame"
              fill
              sizes="(max-width: 640px) 235px, 270px"
              className="object-cover"
              priority={false}
            />
          </motion.div>
        </motion.div>
     
      </div>
  
    </section>
    
  );
}