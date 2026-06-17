import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  FileSearch,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
  UsersRound,
  WandSparkles,
} from "lucide-react";
import { HomeHeroSection } from "../sections/sectionHome ";
import { AiPoweredSection } from "../sections/home/ai-powered-section";
import { VacantesHome } from "../sections/home/vacantesHome";
import { EmpresaHome } from "../sections/home/empresaHome";
import { CandidatoHome } from "../sections/home/candidatoHome";
import PricingSection from "../sections/home/PrecionHome";
import FaqAndPayment from "../sections/home/faqHome";
import TestimonialSlider from "../sections/home/testimonioHome";
import { LandingCta } from "../sections/home/ladingHome";


const featuredVacancies = [
  {
    title: "Desarrollador Frontend",
    location: "Ciudad de México",
    type: "Remoto",
    salary: "$35k - $45k",
    match: "96%",
    tags: ["React", "Next.js", "Tailwind"],
  },
  {
    title: "Especialista de Reclutamiento",
    location: "Guadalajara",
    type: "Híbrido",
    salary: "$25k - $32k",
    match: "91%",
    tags: ["RH", "Entrevistas", "ATS"],
  },
  {
    title: "Analista de Datos RH",
    location: "Monterrey",
    type: "Presencial",
    salary: "$30k - $40k",
    match: "88%",
    tags: ["SQL", "Reportes", "People Analytics"],
  },
];

const companyBenefits = [
  "Publicación de vacantes con descripción estructurada.",
  "Candidatos recomendados con ranking automático.",
  "Evaluaciones técnicas y psicométricas preparadas.",
  "Análisis de entrevistas y reportes con IA.",
];

const candidateBenefits = [
  "Mejora automática de CV y perfil profesional.",
  "Recomendaciones de empleo personalizadas.",
  "Simuladores de entrevista y retroalimentación.",
  "Historial de postulaciones y progreso.",
];

const plans = [
  {
    name: "Candidato",
    price: "$0",
    period: "gratis",
    description: "Perfil, postulaciones y recomendaciones inteligentes.",
    features: ["Perfil profesional", "Búsqueda de vacantes", "Postulaciones"],
    highlighted: false,
  },
  {
    name: "Empresa",
    price: "$499",
    period: "mensual",
    description: "Vacantes, candidatos, reclutadores y reportes.",
    features: ["Publicar vacantes", "Gestionar candidatos", "Reportes básicos"],
    highlighted: true,
  },
  {
    name: "Pro IA",
    price: "$999",
    period: "mensual",
    description: "Ranking, entrevistas y automatización avanzada.",
    features: ["Ranking con IA", "Entrevistas inteligentes", "Reportes avanzados"],
    highlighted: false,
  },
];

export function HomePage() {
  return (
    <div className="overflow-hidden bg-[#F8FAFC]">

      <HomeHeroSection />
      <AiPoweredSection />
      <VacantesHome />

      <EmpresaHome/>
      <CandidatoHome/>
      <PricingSection/>
      < FaqAndPayment/>
    <TestimonialSlider/>
    < LandingCta />

    

    


  

    </div>
  );
}

type AudienceSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  benefits: string[];
  accentColor: string;
  icon: React.ElementType;
  reverse: boolean;
};

function AudienceSection({
  id,
  eyebrow,
  title,
  description,
  benefits,
  accentColor,
  icon: Icon,
  reverse,
}: AudienceSectionProps) {
  return (
    <section id={id} className="py-16">
      <div
        className={`mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 ${reverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
      >
        <div>
          <p
            className="inline-flex items-center gap-2 text-sm font-bold"
            style={{ color: accentColor }}
          >
            <Icon size={18} />
            {eyebrow}
          </p>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            {title}
          </h2>

          <p className="mt-4 max-w-xl text-base leading-8 text-[#64748B]">
            {description}
          </p>

          <ul className="mt-7 space-y-4">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3 text-sm text-[#334155]">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0"
                  style={{ color: accentColor }}
                />
                <span className="leading-6">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[2rem] border border-[#E5E7EB] bg-white p-5 shadow-xl shadow-slate-200/70">
          <div className="rounded-[1.5rem] bg-[#F8FAFC] p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="h-3 w-24 rounded-full bg-[#CBD5E1]" />
                <div className="mt-3 h-4 w-40 rounded-full bg-[#E2E8F0]" />
              </div>

              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                style={{ backgroundColor: accentColor }}
              >
                <Icon size={22} />
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="h-4 w-36 rounded-full bg-[#CBD5E1]" />
                      <div className="mt-3 h-3 w-52 max-w-full rounded-full bg-[#E2E8F0]" />
                    </div>

                    <BadgeCheck
                      size={22}
                      className="shrink-0"
                      style={{ color: accentColor }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <MiniMetric label="Match" value="96%" />
              <MiniMetric label="CV" value="IA" />
              <MiniMetric label="Tiempo" value="-45%" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-3 text-center shadow-sm">
      <p className="text-lg font-extrabold text-[#0F172A]">{value}</p>
      <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-[#94A3B8]">
        {label}
      </p>
    </div>
  );
}