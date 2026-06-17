"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
    ArrowRight,
    BriefcaseBusiness,
    MapPin,
    Search,
    Sparkles,
} from "lucide-react";
import { TrustedCompaniesSection } from "./home/trusted-companies-section";
import { DashboardHeroIllustration } from "./home/dasboarCliente";
import { ReclutameButton } from "@/components/buttons/button";


const quickFilters = ["Desarrollador", "Marketing", "Ventas", "Remoto"];

const phrases = ["Inteligente con IA", "Ágil con IA", "Preciso con IA"];

function TypewriterText() {
    const [displayText, setDisplayText] = useState("");
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isWaiting, setIsWaiting] = useState(false);

    const typingSpeed = 70;
    const deletingSpeed = 38;
    const pauseAfterPhrase = 1600;

    const tick = useCallback(() => {
        const currentPhrase = phrases[phraseIndex];

        if (!isDeleting && !isWaiting) {
            if (displayText.length < currentPhrase.length) {
                setDisplayText(currentPhrase.slice(0, displayText.length + 1));
            } else {
                setIsWaiting(true);

                window.setTimeout(() => {
                    setIsWaiting(false);
                    setIsDeleting(true);
                }, pauseAfterPhrase);
            }

            return;
        }

        if (isDeleting && !isWaiting) {
            if (displayText.length > 0) {
                setDisplayText(displayText.slice(0, -1));
            } else {
                setIsDeleting(false);
                setPhraseIndex((prev) => (prev + 1) % phrases.length);
            }
        }
    }, [displayText, phraseIndex, isDeleting, isWaiting]);

    useEffect(() => {
        const speed = isDeleting ? deletingSpeed : typingSpeed;
        const timer = window.setTimeout(tick, speed);

        return () => window.clearTimeout(timer);
    }, [tick, isDeleting]);

    return (
        <span className="inline-grid min-h-[1.12em] min-w-[18ch] max-w-full items-center">
            <span className="col-start-1 row-start-1 whitespace-nowrap">
                {displayText}
                <span className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[2px] rounded-full bg-cyan-200 align-middle animate-pulse" />
            </span>

            {/* Texto invisible para reservar espacio y evitar brincos */}
            <span
                aria-hidden="true"
                className="invisible col-start-1 row-start-1 whitespace-nowrap"
            >
                Inteligente con IA
            </span>
        </span>
    );
}

export function HomeHeroSection() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#4F46E5]">
            <style>{`
        @keyframes fadeUpSoft {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes floatSoft {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.35;
          }
        }

        .hero-fade-up {
          animation: fadeUpSoft 650ms ease-out both;
        }

        .hero-fade-up-delay-1 {
          animation: fadeUpSoft 650ms ease-out 120ms both;
        }

        .hero-fade-up-delay-2 {
          animation: fadeUpSoft 650ms ease-out 240ms both;
        }

        .hero-fade-up-delay-3 {
          animation: fadeUpSoft 650ms ease-out 360ms both;
        }

        .hero-float {
          animation: floatSoft 5s ease-in-out infinite;
        }

        .animate-pulse {
          animation: pulse 1s ease-in-out infinite;
        }

        .circle-glow {
          background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.22) 0%, transparent 70%);
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-fade-up,
          .hero-fade-up-delay-1,
          .hero-fade-up-delay-2,
          .hero-fade-up-delay-3,
          .hero-float,
          .animate-pulse {
            animation: none !important;
          }
        }
      `}</style>

            {/* Fondo decorativo */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute right-[-80px] top-20 h-56 w-56 rounded-full bg-teal-400/10 blur-3xl" />
                <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-violet-400/10 blur-2xl" />
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                        maskImage: "linear-gradient(to top, black, transparent)",
                    }}
                />
            </div>

            <div className="relative mx-auto grid max-w-6xl items-center gap-7 px-4 py-9 sm:px-6 sm:py-11 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-14">
                {/* Columna izquierda */}
                <div className="text-white">

                    <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                        <span className="block hero-fade-up-delay-1">Reclutamiento</span>

                        <span className="mt-2 block min-h-[1.12em] text-cyan-200">
                            <TypewriterText />
                        </span>
                    </h1>

                    <p className="hero-fade-up-delay-2 mt-4 max-w-lg text-sm leading-7 text-blue-100/90 sm:text-base">
                        Conectamos empresas y talento mediante inteligencia artificial,
                        automatizando búsqueda, entrevistas y coincidencias de empleo.
                    </p>

                    {/* Buscador */}
                    <div className="hero-fade-up-delay-3 mt-6 w-full max-w-2xl rounded-2xl bg-white/95 p-4 shadow-xl shadow-blue-950/30 backdrop-blur-md sm:p-5">
                        <h2 className="text-lg font-extrabold tracking-tight text-gray-900 sm:text-xl">
                            Encuentra tu próximo empleo
                        </h2>

                        <form className="mt-4 flex flex-col gap-3 sm:flex-row">
                            <label className="relative flex-1">
                                <span className="sr-only">Puesto, habilidad o empresa</span>
                                <Search
                                    size={16}
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="search"
                                    placeholder="Puesto, habilidad o empresa"
                                    className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3 text-sm font-semibold text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />
                            </label>

                            <label className="relative sm:w-44">
                                <span className="sr-only">Ubicación</span>
                                <MapPin
                                    size={16}
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <select
                                    defaultValue=""
                                    className="h-11 w-full appearance-none rounded-xl border border-gray-200 bg-white pl-10 pr-7 text-sm font-semibold text-gray-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                >
                                    <option value="" disabled>
                                        Ubicación
                                    </option>
                                    <option>Remoto</option>
                                    <option>Ciudad de México</option>
                                    <option>Guadalajara</option>
                                    <option>Monterrey</option>
                                </select>
                            </label>

                            <ReclutameButton
                                href="/vacantes"
                                variant="primary"
                                size="md"
                                className="h-11 rounded-xl px-5 text-sm shadow-md shadow-primary/20 hover:shadow-lg"
                            >
                                Buscar
                                <ArrowRight size={15} />
                            </ReclutameButton>
                        </form>

                        {/* Populares más visibles */}
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                            <span className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-[#0F172A]">
                                Popular:
                            </span>

                            {quickFilters.map((filter) => (
                                <Link
                                    key={filter}
                                    href="/vacantes"
                                    style={{ color: "#2563EB" }}
                                    className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-extrabold shadow-sm transition hover:border-[#2563EB] hover:bg-[#DBEAFE] hover:shadow-md"
                                >
                                    {filter}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>


                {/* Columna derecha */}
                <div className="relative mt-6 flex items-center justify-center lg:mt-0">
                    <div className="hero-float relative h-[230px] w-[230px] sm:h-[295px] sm:w-[295px] lg:h-[355px] lg:w-[355px]">
                        <DashboardHeroIllustration />
                    </div>
                </div>

            </div>
            <div className="relative w-full overflow-hidden pt-4 pb-10 text-white sm:pb-12 lg:pb-14">
                <TrustedCompaniesSection />
            </div>

        </section>
    );
}