"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    BriefcaseBusiness,
    Sparkles,
    UserRound,
} from "lucide-react";
import { ReclutameButton } from "@/components/buttons/button";

export function LandingCta() {
    return (
        <section className="bg-background px-4 py-10 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-primary/15 bg-surface px-5 py-6 shadow-md shadow-primary/5 sm:px-6 sm:py-7"
            >
                {/* Brillo interior mínimo */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 via-transparent to-transparent" />

                <div className="relative z-10 flex flex-col items-center text-center">
                    {/* Icono animado */}
                    <motion.div
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"
                    >
                        <Sparkles size={18} />
                    </motion.div>

                    <h2 className="max-w-xl text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                        ¿Listo para impulsar tu carrera o encontrar al mejor talento?
                    </h2>

                    <p className="mt-2 max-w-md text-xs leading-5 text-text-secondary sm:text-sm">
                        Explora Reclútame y conecta candidatos con empresas de forma más
                        clara, rápida e inteligente.
                    </p>

                    <div className="mt-5 flex w-full flex-col items-center justify-center gap-2 sm:w-auto sm:flex-row">
                        {/* Botón Candidato */}
                        <ReclutameButton
                            href="/registro?tipo=candidato"
                            variant="outline"
                            size="sm"
                            className="group inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-white shadow-sm shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary/25 sm:w-auto"
                        >
                            <UserRound size={14} />
                            Soy Candidato
                            <ArrowRight
                                size={12}
                                className="transition-transform group-hover:translate-x-0.5"
                            />
                        </ReclutameButton>

                        {/* Botón Empresa */}
                        <ReclutameButton
                            href="/registro?tipo=empresa"
                            variant="outline"
                            size="sm"
                            className="mt-auto w-full"
                        >
                            <BriefcaseBusiness size={14} />
                            Soy Empresa
                            <ArrowRight
                                size={12}
                                className="transition-transform group-hover:translate-x-0.5"
                            />
                        </ReclutameButton>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}