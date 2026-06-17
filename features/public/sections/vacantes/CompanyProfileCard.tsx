"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BellRing,
  Briefcase,
  CalendarDays,
  MessageSquare,
  ChevronDown,
  Clock,
  FileText,
  Heart,
  MapPin,
  Search,
  Share2,
  Sparkles,
  Wallet,
  Building2,
  CheckCircle2,
  Plus,
  BadgeCheck,
  EyeOff,
  MoreVertical,
  Printer,
  Flag,
  RefreshCw,
  Stethoscope,
  PiggyBank,
  Users,
  Tent,
  BadgePercent,
  GraduationCap,
  ThumbsUp,
  Star,
  ChevronLeft,
  ChevronRight,
  Bot,
  SlidersHorizontal,
  ArrowLeft,
  Globe
} from "lucide-react";

type CompanyLogoType =
  | "google"
  | "meta"
  | "microsoft"
  | "amazon"
  | "oracle";

type Vacancy = {
  id: number;
  title: string;
  company: string;
  logo: CompanyLogoType;
  category: string;
  location: string;
  mode: string;
  salary: string;
  experience: string;
  contract: string;
  published: string;
  description: string;
  tags: string[];
  matchScore: number;
  locationFullName?: string;
  requirementsList?: string[];
  aiProbability: number;
  aiFeedback: string;
  companyInfo?: {
    about: string;
    followers?: number;
    rating?: number;
    reviewsCount?: number;
  };
  benefitsDetailed?: boolean;
  reviewsDetailed?: {
    average: number;
    totalCount: number;
    recommendationPercentage: number;
    list: {
      rating: number;
      title: string;
      status: string;
      location: string;
      date: string;
      summary?: string;
      pros: string;
      cons: string;
      recommends: boolean;
    }[];
  };
};

// ---------------------------------------------------------
// BASE DE DATOS
// ---------------------------------------------------------
const vacancies: Vacancy[] = [
  {
    id: 1,
    title: "Frontend Developer React/Next.js",
    company: "Google",
    logo: "google",
    category: "Tecnología",
    location: "Ciudad de México",
    locationFullName: "Ciudad de México, CDMX",
    mode: "Remoto",
    salary: "$45,000 - $60,000 MXN",
    experience: "Mid Level",
    contract: "Indeterminado",
    published: "Hace 2 horas",
    description: `Únete al equipo de Google Cloud. Estamos buscando un Frontend Developer apasionado por la creación de interfaces modernas y accesibles. 
    
Serás responsable del desarrollo de componentes reutilizables y la optimización de Core Web Vitals para nuestras plataformas internas.`,
    requirementsList: [
      "Experiencia avanzada en React.js, Next.js y TypeScript.",
      "Dominio de estado global (Zustand, Redux) y consumo de APIs GraphQL.",
      "Inglés avanzado conversacional (B2/C1).",
    ],
    tags: ["React", "Next.js", "TypeScript", "GraphQL"],
    matchScore: 89,
    aiProbability: 92,
    aiFeedback: "Tu perfil hace match perfecto con el stack de React y Next.js. Alta probabilidad de entrevista inicial.",
    companyInfo: {
      about: "La misión de Google es organizar la información del mundo y hacerla universalmente accesible y útil.",
      followers: 1250400,
      rating: 4.8,
      reviewsCount: 34500,
    },
    benefitsDetailed: true,
    reviewsDetailed: {
      average: 4.8,
      totalCount: 34500,
      recommendationPercentage: 96,
      list: [
        {
          rating: 5,
          title: "Ingeniero de Software L3",
          status: "Actual empleado",
          location: "CDMX",
          date: "Mayo, 2026",
          summary: "El mejor lugar para crecer como desarrollador.",
          pros: "Cultura increíble y beneficios de salud insuperables.",
          cons: "Procesos de promoción algo lentos.",
          recommends: true,
        },
        {
          rating: 4,
          title: "Frontend UI Developer",
          status: "Actual empleado",
          location: "Remoto",
          date: "Abril, 2026",
          summary: "Gran impacto tecnológico.",
          pros: "Trabajas con herramientas de vanguardia antes que nadie.",
          cons: "La burocracia en proyectos open-source.",
          recommends: true,
        }
      ],
    },
  },
  {
    id: 2,
    title: "Backend Engineer (Node.js/Go)",
    company: "Oracle",
    logo: "oracle",
    category: "Tecnología",
    location: "Guadalajara",
    locationFullName: "Zapopan, Jalisco",
    mode: "Híbrido",
    salary: "$50,000 - $70,000 MXN",
    experience: "Senior",
    contract: "Indeterminado",
    published: "Hace 1 día",
    description: `Oracle Cloud Infrastructure (OCI) busca ingenieros de backend talentosos para construir servicios en la nube de próxima generación.
    
Diseñarás APIs resilientes y microservicios de alta disponibilidad para clientes empresariales a nivel global.`,
    requirementsList: [
      "Sólida experiencia construyendo APIs REST con Node.js y Go.",
      "Experiencia en bases de datos distribuidas y Kubernetes.",
      "Conocimientos en seguridad de redes y arquitecturas Cloud.",
    ],
    tags: ["Node.js", "Go", "Kubernetes", "Cloud"],
    matchScore: 82,
    aiProbability: 75,
    aiFeedback: "Tienes la experiencia en Node.js, pero podrías necesitar destacar tus conocimientos en Go y Kubernetes.",
    companyInfo: {
      about: "Oracle ofrece suites integradas de aplicaciones y una infraestructura segura y autónoma en la nube para transformar la operación diaria de las empresas.",
      followers: 450000,
      rating: 4.2,
      reviewsCount: 18200,
    },
    benefitsDetailed: true,
    reviewsDetailed: {
      average: 4.2,
      totalCount: 18200,
      recommendationPercentage: 85,
      list: [
        {
          rating: 4,
          title: "Backend Developer",
          status: "Actual empleado",
          location: "Guadalajara",
          date: "Marzo, 2026",
          pros: "Oportunidad de trabajar en sistemas verdaderamente globales y críticos.",
          cons: "Mucho código legacy en algunas áreas.",
          recommends: true,
        },
      ],
    },
  },
  {
    id: 3,
    title: "Mobile Dev (React Native / iOS)",
    company: "Amazon",
    logo: "amazon",
    category: "Desarrollo Móvil",
    location: "CDMX",
    locationFullName: "Polanco, Ciudad de México",
    mode: "Presencial",
    salary: "$55,000 - $75,000 MXN",
    experience: "Mid Level",
    contract: "Indeterminado",
    published: "Hace 5 horas",
    description: `Únete a Amazon Prime Video en LATAM. Buscamos desarrolladores móviles para mejorar la experiencia de streaming en dispositivos iOS y Android.
    
Trabajarás en optimización de video, reducción de latencia y creación de interfaces fluidas para millones de suscriptores.`,
    requirementsList: [
      "Dominio de React Native y conocimientos nativos en Swift/Objective-C.",
      "Experiencia en consumo de streaming multimedia (HLS, DASH).",
      "Obsesión por el performance y la gestión de memoria.",
    ],
    tags: ["React Native", "Swift", "Mobile", "Video"],
    matchScore: 91,
    aiProbability: 88,
    aiFeedback: "Excelente match. Destaca tus proyectos en React Native durante la entrevista para asegurar la vacante.",
    companyInfo: {
      about: "En Amazon nos guiamos por el enfoque en el consumidor, pasión por la invención y compromiso con la excelencia operativa.",
      followers: 850000,
      rating: 4.4,
      reviewsCount: 45000,
    },
    benefitsDetailed: true,
    reviewsDetailed: {
      average: 4.4,
      totalCount: 45000,
      recommendationPercentage: 88,
      list: [
        {
          rating: 5,
          title: "SDE II",
          status: "Actual empleado",
          location: "CDMX",
          date: "Diciembre, 2025",
          pros: "Impacto masivo de tu código y compensación agresiva.",
          cons: "Cultura de escritura de documentos ('6-pagers') muy intensa.",
          recommends: true,
        },
      ],
    },
  },
  {
    id: 4,
    title: "Full Stack Engineer (.NET/React)",
    company: "Microsoft",
    logo: "microsoft",
    category: "Tecnología",
    location: "Monterrey",
    locationFullName: "Monterrey, N.L.",
    mode: "Remoto",
    salary: "$60,000 - $80,000 MXN",
    experience: "Mid/Senior",
    contract: "Indeterminado",
    published: "Hace 2 días",
    description: `Forma parte del equipo de Azure Solutions. Buscamos un Full Stack Engineer para crear herramientas internas de monitoreo de servidores.
    
Construirás dashboards en tiempo real usando React y conectarás microservicios en C#/.NET.`,
    requirementsList: [
      "Experiencia sólida en C#, .NET Core y arquitecturas orientadas a eventos.",
      "Desarrollo frontend avanzado con React y TypeScript.",
      "Conocimiento profundo del ecosistema de Microsoft Azure.",
    ],
    tags: [".NET", "React", "C#", "Azure"],
    matchScore: 85,
    aiProbability: 80,
    aiFeedback: "Fuerte compatibilidad en Frontend, pero la IA sugiere resaltar certificaciones en Azure para aumentar tus posibilidades.",
    companyInfo: {
      about: "Nuestra misión es empoderar a cada persona y a cada organización en el planeta para que logren más.",
      followers: 780000,
      rating: 4.6,
      reviewsCount: 22000,
    },
    benefitsDetailed: true,
    reviewsDetailed: {
      average: 4.6,
      totalCount: 22000,
      recommendationPercentage: 94,
      list: [
        {
          rating: 5,
          title: "Software Engineer",
          status: "Actual empleado",
          location: "Remoto",
          date: "Enero, 2026",
          pros: "El mejor balance vida-trabajo y mucho respeto por el tiempo personal.",
          cons: "La migración de sistemas internos antiguos a la nube es lenta.",
          recommends: true,
        },
      ],
    },
  },
];

const companyBrandUrls: Record<CompanyLogoType, string> = {
  google: "https://cdn.simpleicons.org/google/4285F4",
  meta: "https://cdn.simpleicons.org/meta/0668E1",
  microsoft: "https://cdn.simpleicons.org/microsoft/5E5E5E",
  amazon: "https://cdn.simpleicons.org/amazon/FF9900",
  oracle: "https://cdn.simpleicons.org/oracle/F80000",
};

function uniqueValues<T extends string>(values: T[]) {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}

// ---------------------------------------------------------
// COMPONENTES AUXILIARES
// ---------------------------------------------------------

function CompanyLogo({ name, logo, size = "md" }: { name: string; logo: CompanyLogoType; size?: "sm" | "md" | "lg" | "xl" }) {
  const getUrl = () => companyBrandUrls[logo] || "/images/Logo.png";
  const [imgSrc, setImgSrc] = useState(getUrl());

  useEffect(() => {
    setImgSrc(getUrl());
  }, [logo]);

  let sizeClass = "h-12 w-12 p-2";
  if (size === "sm") sizeClass = "h-8 w-8 p-1.5";
  if (size === "lg") sizeClass = "h-14 w-14 p-2";
  if (size === "xl") sizeClass = "h-20 w-20 p-3"; // Tamaño extra grande para el Perfil de Empresa

  return (
    <div className={`flex shrink-0 items-center justify-center rounded-lg bg-white border border-gray-200 shadow-sm ${sizeClass}`}>
      <img
        src={imgSrc}
        alt={`Logo de ${name}`}
        className="h-full w-full object-contain"
        onError={() => setImgSrc("/images/Logo.png")} 
      />
    </div>
  );
}

function AIPrediction({ probability, feedback }: { probability: number, feedback: string }) {
  return (
    <div className="mb-5 rounded-md border border-[#ebd7f8] bg-[#faf5ff] p-3 shadow-sm flex items-center gap-4">
      <div className="flex flex-col items-center justify-center shrink-0">
         <div className="relative flex items-center justify-center w-[46px] h-[46px] rounded-full bg-white shadow-sm border border-purple-100">
           <svg className="w-full h-full transform -rotate-90 absolute" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f3f4f6" strokeWidth="8" />
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#a855f7" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * probability) / 100} strokeLinecap="round" />
           </svg>
           <span className="text-[12px] font-black text-purple-700">{probability}%</span>
         </div>
      </div>
      <div>
        <h4 className="text-[13px] font-bold text-purple-900 mb-0.5 flex items-center gap-1.5">
          <Bot size={14} className="text-purple-600"/> Predicción de IA
        </h4>
        <p className="text-[12px] text-[#715494] leading-snug">{feedback}</p>
      </div>
    </div>
  );
}

function PremiumBanner() {
  return (
    <div className="mb-5 rounded-md border border-gray-200 bg-[#fbfbfa] p-4 shadow-sm">
      <h3 className="text-[13px] font-bold text-gray-900 leading-tight">Búsqueda de empleo más rápida con Premium</h3>
      <p className="mt-1 text-xs text-gray-600 leading-relaxed">
        Regístrate y prueba esto para conseguir trabajo más rápido. Te mostraremos las vacantes en las que tienes más probabilidad de quedar, accede a información estratégica.
      </p>

      <div className="mt-3 flex items-center gap-2">
        <div className="flex -space-x-1.5">
          <img className="inline-block h-6 w-6 rounded-full ring-2 ring-[#fbfbfa] object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64" alt="Usuario" />
          <img className="inline-block h-6 w-6 rounded-full ring-2 ring-[#fbfbfa] object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64" alt="Usuario" />
          <img className="inline-block h-6 w-6 rounded-full ring-2 ring-[#fbfbfa] object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64" alt="Usuario" />
        </div>
        <span className="text-xs text-gray-500 font-medium">Ana y millones más usan Premium</span>
      </div>

      <div className="mt-4">
        <Link href="/registro">
          <button className="rounded-full bg-[#f8c77e] px-4 py-2 text-xs font-bold text-[#664d03] hover:bg-[#eab35b] transition shadow-sm">
            Probar Premium por 0 MXN
          </button>
        </Link>
      </div>

      <p className="mt-2.5 text-[10px] text-gray-500">
        Prueba gratuita de 7 días. Fácil de cancelar. Te avisaremos antes de terminar.
      </p>
    </div>
  );
}

function FilterPill({ label, value, onChange, options }: { label: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: string[] }) {
  return (
    <div className="relative inline-flex items-center shrink-0">
      <select
        value={value}
        onChange={onChange}
        className="appearance-none cursor-pointer rounded-full border border-gray-300 bg-white py-1.5 pl-3 pr-8 text-xs font-bold text-gray-700 hover:bg-gray-50 focus:outline-none transition-all"
      >
        <option value="">{label}</option>
        {options.map((opt) => ( <option key={opt} value={opt}>{opt}</option> ))}
      </select>
      <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
        <ChevronDown size={14} strokeWidth={2.5} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// COMPONENTES GRÁFICOS (RESEÑAS)
// ---------------------------------------------------------
function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} size={size} className={star <= Math.round(rating) ? "fill-[#ffc107] text-[#ffc107]" : "fill-gray-200 text-gray-200"} />
      ))}
    </div>
  );
}

function SemiCircleGauge({ value, label }: { value: number; label: string }) {
  const percentage = (value / 5) * 100;
  const circumference = Math.PI * 40;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg className="w-14 h-7 overflow-hidden" viewBox="0 0 100 50">
        <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#e5e7eb" strokeWidth="12" />
        <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#004481" strokeWidth="12" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" />
      </svg>
      <span className="font-bold text-[11px] mt-1 text-gray-900">{value.toFixed(2)}</span>
      <span className="text-[10px] text-gray-500 text-center leading-tight w-16 mt-0.5">{label}</span>
    </div>
  );
}

function StarDistributionBar({ stars, percent }: { stars: number; percent: number }) {
  const colorClass = stars >= 4 ? "bg-[#8cb43c]" : stars === 3 ? "bg-[#ffc107]" : "bg-gray-300";
  return (
    <div className="flex items-center gap-2 text-[11px]">
      <span className="w-2.5 text-gray-500 font-bold text-center">{stars}</span>
      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${colorClass}`} style={{ width: `${percent}%` }}></div>
      </div>
      <span className="w-6 text-right text-gray-500 font-medium">{percent}%</span>
    </div>
  );
}

// ---------------------------------------------------------
// COMPONENTE DERECHO: CompanyProfileCard (Perfil de Empresa)
// ---------------------------------------------------------
function CompanyProfileCard({
  vacancy,
  allVacancies,
  onBack,
  onSelectVacancy
}: {
  vacancy: Vacancy;
  allVacancies: Vacancy[];
  onBack: () => void;
  onSelectVacancy: (id: number) => void;
}) {
  const companyJobs = allVacancies.filter(v => v.company === vacancy.company);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      className="rounded-lg bg-white shadow-sm border border-gray-200 pb-8 overflow-hidden"
    >
      {/* 1. MIGAS DE PAN (BREADCRUMBS) */}
      <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 flex items-center gap-2 text-[11px] font-bold text-gray-500">
        <button 
          onClick={onBack} 
          className="flex items-center gap-1 text-[#004481] hover:underline"
        >
          <ArrowLeft size={14} /> Volver a la vacante
        </button>
        <span>/</span>
        <span>Empresas</span>
        <span>/</span>
        <span className="text-gray-900">{vacancy.company}</span>
      </div>

      {/* 2. PORTADA Y LOGO DE LA EMPRESA */}
      <div className="h-32 bg-gradient-to-r from-[#072146] to-[#004481] relative">
         <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>
      
      <div className="px-6 relative">
        <div className="mt-[-32px] mb-4 flex justify-between items-end">
          {/* Logo montado sobre la portada */}
          <div className="rounded-xl bg-white p-1 shadow-md inline-block">
             <CompanyLogo name={vacancy.company} logo={vacancy.logo} size="xl" />
          </div>
          <button className="rounded-full border-2 border-[#004481] px-5 py-1.5 text-[12px] font-bold text-[#004481] hover:bg-blue-50 transition shadow-sm bg-white">
            + Seguir empresa
          </button>
        </div>

        {/* INFO PRINCIPAL DE LA EMPRESA */}
        <h1 className="text-2xl font-black text-[#072146] leading-tight mb-1 flex items-center gap-2">
          {vacancy.company}
          <BadgeCheck size={20} className="text-[#004481]" />
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-[12px] text-gray-600 font-medium mb-6">
           <span className="flex items-center gap-1.5"><Building2 size={14} className="text-gray-400"/> Tecnología e Innovación</span>
           <span className="flex items-center gap-1.5"><Users size={14} className="text-gray-400"/> {vacancy.companyInfo?.followers?.toLocaleString() || "10,000+"} seguidores</span>
           <span className="flex items-center gap-1.5 text-blue-600 hover:underline cursor-pointer"><Globe size={14} /> Sitio web</span>
        </div>

        {/* RESUMEN DE CALIFICACIONES */}
        <div className="flex items-center gap-6 p-4 bg-gray-50 rounded-lg border border-gray-100 mb-8">
           <div className="text-center">
             <span className="text-3xl font-black text-[#072146] block">{vacancy.companyInfo?.rating || "4.5"}</span>
             <StarRating rating={vacancy.companyInfo?.rating || 4.5} size={12} />
           </div>
           <div className="w-px h-10 bg-gray-300"></div>
           <div>
             <h4 className="text-[12px] font-bold text-gray-900 mb-1">Empresa destacada</h4>
             <p className="text-[11px] text-gray-500">Basado en {vacancy.companyInfo?.reviewsCount?.toLocaleString()} evaluaciones de empleados.</p>
           </div>
        </div>

        {/* ACERCA DE LA EMPRESA */}
        <h3 className="text-[16px] font-bold text-[#072146] mb-3">Sobre nosotros</h3>
        <p className="text-[13px] text-gray-700 leading-relaxed mb-8">
          {vacancy.companyInfo?.about || "Somos una empresa líder en la industria, comprometida con la innovación tecnológica y el desarrollo profesional de nuestro talento."}
        </p>

        {/* OFERTAS ACTIVAS DE ESTA EMPRESA */}
        <h3 className="text-[16px] font-bold text-[#072146] mb-4 flex items-center gap-2">
          <Briefcase size={18} className="text-[#004481]" /> 
          Ofertas activas ({companyJobs.length})
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {companyJobs.map(job => (
            <div 
              key={job.id} 
              onClick={() => { onSelectVacancy(job.id); }}
              className="border border-gray-200 rounded-lg p-4 hover:border-blue-400 hover:shadow-md transition cursor-pointer bg-white"
            >
              <h4 className="text-[13px] font-bold text-blue-700 mb-1 leading-tight">{job.title}</h4>
              <p className="text-[11px] text-gray-500 mb-2">{job.location}</p>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-gray-900">{job.salary.split(" ")[0]}</span>
                <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-medium">{job.mode}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------
// COMPONENTE DERECHO: VacancyDetailCard
// ---------------------------------------------------------
function VacancyDetailCard({
  vacancy,
  similarVacancies,
  onSelectSimilar,
  onViewCompany
}: {
  vacancy: Vacancy;
  similarVacancies: Vacancy[];
  onSelectSimilar: (id: number) => void;
  onViewCompany: () => void;
}) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  useEffect(() => {
    setCurrentReviewIndex(0);
  }, [vacancy.id]);

  if (!vacancy) return null;

  const reviews = vacancy.reviewsDetailed?.list || [];
  
  const handlePrevReview = () => {
    setCurrentReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };
  
  const handleNextReview = () => {
    setCurrentReviewIndex((prev) => (prev + 1) % reviews.length);
  };

  const currentReview = reviews[currentReviewIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.15 }}
      className="rounded-lg bg-white shadow-sm border border-gray-200 pb-6"
    >
      {/* CABECERA */}
      <div className="border-b border-gray-100 px-5 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-[20px] font-bold text-[#072146] leading-tight">
              {vacancy.title}
            </h1>
            <p className="mt-1 text-[14px] font-bold text-[#004481]">
              {vacancy.location}
            </p>

            {vacancy.companyInfo && (
              <div className="mt-1.5 flex items-center gap-1">
                <span className="text-[12px] font-bold text-gray-900">{vacancy.companyInfo.rating}</span>
                <StarRating rating={vacancy.companyInfo.rating || 4.6} size={12} />
                <span 
                  onClick={onViewCompany}
                  className="text-[12px] font-bold text-[#004481] ml-1 cursor-pointer hover:underline"
                >
                  {vacancy.company}
                </span>
                <span className="text-[12px] text-gray-500 ml-1">
                  ({vacancy.companyInfo.reviewsCount?.toLocaleString()})
                </span>
              </div>
            )}
            
            <p className="text-[12px] text-gray-500 mt-1.5">{vacancy.locationFullName || vacancy.location}</p>
            <div className="mt-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#004481]">
              <BadgeCheck size={14} className="text-[#004481]" /> Empresa verificada
            </div>
          </div>
          <div onClick={onViewCompany} className="cursor-pointer hover:opacity-80 transition">
             <CompanyLogo name={vacancy.company} logo={vacancy.logo} size="lg" />
          </div>
        </div>

        {/* BOTONES */}
        <div className="mt-4 flex items-center gap-2">
          <button className="rounded-md px-5 py-2 text-[13px] font-bold bg-[#072146] text-white hover:bg-[#004481] transition shadow-sm">
            Postularme
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-md bg-[#f0f4f8] text-[#004481] hover:bg-blue-100 transition">
            <Heart size={16} />
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-md bg-[#f0f4f8] text-[#004481] hover:bg-blue-100 transition">
            <Share2 size={16} />
          </button>
        </div>
      </div>

      <div className="px-5 py-5">
        
        {/* IA PREDICTION INTEGRADA */}
        <AIPrediction probability={vacancy.aiProbability} feedback={vacancy.aiFeedback} />

        <PremiumBanner />

        {/* INFO RÁPIDA */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 mb-6 text-[13px] font-medium text-gray-700">
          <div className="flex items-center gap-2"><Wallet size={16} className="text-gray-400" /> {vacancy.salary}</div>
          <div className="flex items-center gap-2"><Briefcase size={16} className="text-gray-400" /> {vacancy.contract}</div>
          <div className="flex items-center gap-2"><Building2 size={16} className="text-gray-400" /> {vacancy.mode}</div>
        </div>

        <div className="text-[13px] text-gray-700 leading-relaxed whitespace-pre-line mb-6">
          {vacancy.description}
        </div>

        {/* REQUERIMIENTOS */}
        {vacancy.requirementsList && (
          <div className="mb-6">
            <h3 className="text-[14px] font-bold text-gray-900 mb-3">Requerimientos</h3>
            <ul className="space-y-1.5 text-[13px] text-gray-700 list-disc pl-5">
              {vacancy.requirementsList.map((req, i) => <li key={i}>{req}</li>)}
            </ul>
          </div>
        )}

        {/* ACERCA DE LA EMPRESA */}
        {vacancy.companyInfo && (
          <div className="mt-6 pt-5 border-t border-gray-100">
            <h3 className="text-[14px] font-bold text-[#072146] mb-4">Acerca de {vacancy.company}</h3>
            <div className="flex items-center justify-between mb-3">
              <div onClick={onViewCompany} className="cursor-pointer hover:opacity-80 transition">
                 <CompanyLogo name={vacancy.company} logo={vacancy.logo} size="sm" />
              </div>
              <button
                onClick={() => setIsFollowing(!isFollowing)}
                className="flex items-center gap-1.5 rounded-full border border-[#004481] px-3 py-1 text-[11px] font-bold text-[#004481] hover:bg-blue-50 transition"
              >
                {isFollowing ? <CheckCircle2 size={14} /> : <Plus size={14} />} {isFollowing ? "Siguiendo" : "Seguir"}
              </button>
            </div>
            <p className="text-[12px] text-gray-600 leading-relaxed mb-2">{vacancy.companyInfo.about}</p>
            <button onClick={onViewCompany} className="text-[12px] text-[#004481] font-bold hover:underline">
              Ver más sobre la empresa
            </button>
          </div>
        )}

        {/* BENEFICIOS GRID */}
        {vacancy.benefitsDetailed && (
          <div className="mt-6">
            <h3 className="text-[14px] font-bold text-[#072146] mb-4">Beneficios</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex gap-2">
                <Stethoscope className="text-gray-400 shrink-0 mt-0.5" size={16} />
                <div>
                  <h4 className="font-bold text-[12px] text-gray-900 mb-0.5">Salud y bienestar</h4>
                  <p className="text-[10px] text-gray-500 leading-tight">Seguro de vida, SGM</p>
                </div>
              </div>
              <div className="flex gap-2">
                <PiggyBank className="text-gray-400 shrink-0 mt-0.5" size={16} />
                <div>
                  <h4 className="font-bold text-[12px] text-gray-900 mb-0.5">Finanzas</h4>
                  <p className="text-[10px] text-gray-500 leading-tight">Bonos, Ahorro</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Users className="text-gray-400 shrink-0 mt-0.5" size={16} />
                <div>
                  <h4 className="font-bold text-[12px] text-gray-900 mb-0.5">Familia</h4>
                  <p className="text-[10px] text-gray-500 leading-tight">Permisos, Home Office</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Tent className="text-gray-400 shrink-0 mt-0.5" size={16} />
                <div>
                  <h4 className="font-bold text-[12px] text-gray-900 mb-0.5">Tiempo libre</h4>
                  <p className="text-[10px] text-gray-500 leading-tight">Vacaciones superiores</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RESEÑAS CON PAGINACIÓN */}
        {vacancy.reviewsDetailed && reviews.length > 0 && (
          <div className="mt-8 pt-5 border-t border-gray-100">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 shrink-0 text-center">
                <div className="text-3xl font-black text-[#072146] leading-none mb-1">{vacancy.reviewsDetailed.average}</div>
                <div className="my-1 flex justify-center"><StarRating rating={vacancy.reviewsDetailed.average} size={10} /></div>
                <p className="text-[9px] text-gray-500">{vacancy.reviewsDetailed.totalCount.toLocaleString()} Eval.</p>
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <StarDistributionBar stars={5} percent={70} />
                <StarDistributionBar stars={4} percent={25} />
                <StarDistributionBar stars={3} percent={5} />
              </div>
            </div>

            <div className="flex justify-between gap-1 mb-6 px-2">
              <SemiCircleGauge value={4.26} label="Ambiente" />
              <SemiCircleGauge value={4.39} label="Salario" />
              <SemiCircleGauge value={4.17} label="Carrera" />
            </div>

            <div className="bg-gray-50 rounded-lg p-4 border border-gray-100 relative">
              <h4 className="font-bold text-[#072146] text-[12px] mb-3 flex items-center gap-1.5">
                <MessageSquare size={14} /> Testimonios Destacados
              </h4>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReviewIndex}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.15 }}
                  className="min-h-[120px]"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <h5 className="font-bold text-[12px] text-gray-900">{currentReview.title}</h5>
                    <StarRating rating={currentReview.rating} size={10} />
                  </div>
                  <p className="text-[10px] text-gray-500 mb-2">{currentReview.status} · {currentReview.date}</p>
                  {currentReview.summary && <p className="text-[12px] text-gray-700 italic mb-2.5">"{currentReview.summary}"</p>}
                  <div className="space-y-1.5 mb-3">
                    <p className="text-[11px] text-gray-600"><span className="font-bold text-gray-800">Lo mejor:</span> {currentReview.pros}</p>
                    <p className="text-[11px] text-gray-600"><span className="font-bold text-gray-800">A mejorar:</span> {currentReview.cons}</p>
                  </div>
                  {currentReview.recommends && (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-[#8cb43c]">
                      <ThumbsUp size={12} /> Recomienda trabajar aquí
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {reviews.length > 1 && (
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                  <button onClick={handlePrevReview} className="p-1.5 text-gray-500 hover:text-[#004481] hover:bg-gray-200 rounded-md transition">
                    <ChevronLeft size={14} />
                  </button>
                  <span className="text-[10px] font-bold text-gray-500">
                    {currentReviewIndex + 1} de {reviews.length}
                  </span>
                  <button onClick={handleNextReview} className="p-1.5 text-gray-500 hover:text-[#004481] hover:bg-gray-200 rounded-md transition">
                    <ChevronRight size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------
// PÁGINA PRINCIPAL
// ---------------------------------------------------------

export function PublicVacanciesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<string>("");

  const [isJobMenuOpen, setIsJobMenuOpen] = useState(false);
  const [isLocationMenuOpen, setIsLocationMenuOpen] = useState(false);
  
  const recentSearches = ["abogado", "contador", "desarrollador web"];
  const popularLocations = ["Mi ubicación", "Ciudad de México DF", "Estado de México", "Jalisco", "Nuevo León", "Querétaro"];

  const [selectedVacancyId, setSelectedVacancyId] = useState<number>(vacancies[0].id);

  // NUEVO ESTADO PARA CONTROLAR LA VISTA DERECHA (job o company)
  const [rightView, setRightView] = useState<"job" | "company">("job");

  const selectedVacancy = vacancies.find((v) => v.id === selectedVacancyId);

  // Función para cuando se hace clic en una vacante de la lista izquierda
  const handleSelectJobFromList = (id: number) => {
    setSelectedVacancyId(id);
    setRightView("job"); // Siempre muestra la vacante al cambiar de item en la lista
  };

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      
      {/* BARRA DE BÚSQUEDA Y FILTROS PREMIUM */}
      <div className="bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm sticky top-0 z-30">
        <div className="mx-auto max-w-5xl px-4 py-3.5">
          
          <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
            
            <div className="flex flex-1 flex-col md:flex-row rounded-full border border-gray-300 bg-white shadow-sm overflow-visible focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all max-w-3xl relative">
              
              {/* --- 1. INPUT CARGO --- */}
              <div className="relative flex flex-1 items-center px-5 py-1.5 bg-white group rounded-l-full">
                <Briefcase size={18} className="text-gray-400 group-focus-within:text-[#004481] transition-colors shrink-0" />
                <input 
                  type="text" 
                  placeholder="Cargo o categoría" 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)} 
                  onFocus={() => { setIsJobMenuOpen(true); setIsLocationMenuOpen(false); }}
                  onBlur={() => setTimeout(() => setIsJobMenuOpen(false), 200)}
                  className="w-full bg-transparent pl-3 text-[13px] font-medium text-gray-900 placeholder:text-gray-400 outline-none h-8" 
                />
                
                <AnimatePresence>
                  {isJobMenuOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
                      className="absolute top-[110%] left-0 w-full md:w-[350px] bg-white border border-gray-200 rounded-lg shadow-xl py-3 z-50"
                    >
                      <p className="px-4 text-[11px] font-extrabold text-[#072146] uppercase mb-2">Últimas Búsquedas</p>
                      {recentSearches.map((search) => (
                         <div 
                           key={search} 
                           className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 cursor-pointer" 
                           onMouseDown={(e) => {
                             e.preventDefault();
                             setSearchTerm(search);
                             setIsJobMenuOpen(false);
                           }}
                         >
                           <Clock size={14} className="text-gray-400" />
                           <span className="text-[13px] text-gray-700">{search}</span>
                         </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="hidden md:block w-px bg-gray-300 my-1.5"></div>
              <div className="block md:hidden h-px bg-gray-200 mx-5"></div>

              {/* --- 2. INPUT LUGAR --- */}
              <div className="relative flex flex-1 items-center pl-5 pr-2 py-1.5 bg-gray-50/30 group rounded-r-full">
                <MapPin size={18} className="text-gray-400 group-focus-within:text-[#004481] transition-colors shrink-0" />
                <input 
                  type="text" 
                  placeholder="Lugar" 
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  onFocus={() => { setIsLocationMenuOpen(true); setIsJobMenuOpen(false); }}
                  onBlur={() => setTimeout(() => setIsLocationMenuOpen(false), 200)}
                  className="w-full bg-transparent pl-3 pr-12 text-[13px] font-medium text-gray-900 placeholder:text-gray-400 outline-none h-8" 
                />
                
                <button className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#072146] text-white hover:bg-[#004481] shrink-0 shadow-sm transition-transform active:scale-95">
                  <Search size={14} strokeWidth={2.5} />
                </button>

                <AnimatePresence>
                  {isLocationMenuOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
                      className="absolute top-[110%] left-0 w-full md:w-[350px] bg-white border border-gray-200 rounded-lg shadow-xl py-2 z-50 max-h-[300px] overflow-y-auto custom-scrollbar"
                    >
                      {popularLocations.map((loc, i) => (
                         <div 
                           key={loc} 
                           className="flex items-start gap-3 px-4 py-2.5 hover:bg-gray-50 cursor-pointer" 
                           onMouseDown={(e) => {
                             e.preventDefault();
                             setSelectedLocation(loc === "Mi ubicación" ? "" : loc);
                             setIsLocationMenuOpen(false);
                           }}
                         >
                           <MapPin size={16} className={i === 0 ? "text-gray-400 mt-0.5" : "text-gray-300 mt-0.5"} />
                           <div>
                             <span className="text-[13px] font-medium text-gray-700 block">{loc}</span>
                             {i !== 0 && <span className="text-[11px] text-gray-400">Estado</span>}
                           </div>
                         </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Botón Crear CV */}
            <Link 
              href="/cv" 
              className="flex items-center justify-center gap-1.5 rounded-full border-2 border-[#072146] bg-white px-5 py-2 text-[13px] font-bold text-[#072146] hover:bg-blue-50 shrink-0 shadow-sm transition-colors"
            >
              <FileText size={16} />
              Crear CV
            </Link>
          </div>

          {/* ZONA DE FILTROS */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
            <div className="flex items-center gap-1.5 pr-3 mr-1 border-r border-gray-200 shrink-0">
               <SlidersHorizontal size={14} className="text-gray-500" />
               <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">Filtros</span>
            </div>
            <FilterPill label="Fecha de publicación" value="" onChange={() => {}} options={["Hoy", "Últimos 3 días", "Última semana"]} />
            <FilterPill label="Categoría" value="" onChange={() => {}} options={["Tecnología", "Legal", "Finanzas"]} />
            <FilterPill label="Experiencia" value="" onChange={() => {}} options={["Trainee", "Junior", "Mid", "Senior"]} />
            <FilterPill label="Modalidad" value="" onChange={() => {}} options={["Remoto", "Híbrido", "Presencial"]} />
          </div>
          
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-3 py-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr]">
          
          {/* LISTA IZQUIERDA */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between bg-white px-3 py-2.5 rounded-lg border border-gray-200">
              <p className="text-[13px] font-bold text-gray-600">{vacancies.length} ofertas</p>
              <button className="text-[12px] font-bold text-blue-600 flex items-center gap-1.5 hover:underline">
                <BellRing size={14} /> Alerta
              </button>
            </div>
            
            <div className="flex flex-col gap-3 h-[calc(100vh-160px)] overflow-y-auto pr-2 custom-scrollbar">
              {vacancies.map((vacancy) => {
                const isSelected = selectedVacancyId === vacancy.id;
                return (
                  <article
                    key={vacancy.id}
                    onClick={() => handleSelectJobFromList(vacancy.id)}
                    className={`cursor-pointer rounded-lg border bg-white p-4 transition-all ${
                      isSelected 
                        ? "border-blue-500 ring-1 ring-blue-500/30 shadow-md" 
                        : "border-gray-200 hover:border-gray-300 shadow-sm"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <CompanyLogo name={vacancy.company} logo={vacancy.logo} size="md" />
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-[14px] font-extrabold leading-tight ${isSelected ? "text-blue-700" : "text-gray-900"}`}>
                          {vacancy.title}
                        </h3>
                        <p className="text-[12px] text-gray-500 mt-1">
                          {vacancy.company} · {vacancy.location}
                        </p>
                        <span className="text-[13px] font-bold text-gray-900 mt-2 block">
                          {vacancy.salary}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* DETALLE DERECHO MODULAR Y DINÁMICO */}
          <section className="hidden lg:block h-[calc(100vh-160px)] overflow-y-auto custom-scrollbar pr-1">
            <AnimatePresence mode="wait">
              {rightView === "job" && selectedVacancy && (
                <VacancyDetailCard
                  key={`job-${selectedVacancy.id}`}
                  vacancy={selectedVacancy}
                  similarVacancies={[]}
                  onSelectSimilar={handleSelectJobFromList}
                  onViewCompany={() => setRightView("company")}
                />
              )}

              {rightView === "company" && selectedVacancy && (
                <CompanyProfileCard
                  key={`company-${selectedVacancy.company}`}
                  vacancy={selectedVacancy}
                  allVacancies={vacancies}
                  onBack={() => setRightView("job")}
                  onSelectVacancy={handleSelectJobFromList}
                />
              )}
            </AnimatePresence>
          </section>

        </div>
      </div>
    </main>
  );
}