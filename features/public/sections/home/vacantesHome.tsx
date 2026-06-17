import {
    ArrowRight,
    Banknote,
    Clock3,
    MapPin,
    Sparkles,
} from "lucide-react";
import { ReclutameButton } from "@/components/buttons/button";

type Vacancy = {
    title: string;
    company: string;
    location: string;
    type: string;
    salary: string;
    description: string;
    tags: string[];
    
    logo: "microsoft" | "google" | "mercado-libre";
};

const featuredVacancies: Vacancy[] = [
    {
        title: "Desarrollador Frontend Senior",
        company: "Microsoft México",
        location: "Ciudad de México",
        type: "Tiempo Completo",
        salary: "$40K - $55K MXN",
        description:
            "Buscamos un desarrollador frontend senior con experiencia en React y TypeScript para unirse a nuestro equipo de productos.",
        tags: ["React", "TypeScript", "JavaScript"],
       
        logo: "microsoft",
    },
    {
        title: "UX/UI Designer",
        company: "Google México",
        location: "Remoto",
        type: "Tiempo Completo",
        salary: "$35K - $50K MXN",
        description:
            "Estamos buscando un diseñador UX/UI con experiencia en diseño de interfaces para aplicaciones web y móviles.",
        tags: ["Figma", "UI/UX", "Prototipos"],
      
        logo: "google",
    },
    {
        title: "Data Scientist",
        company: "Mercado Libre",
        location: "Guadalajara",
        type: "Tiempo Completo",
        salary: "$45K - $60K MXN",
        description:
            "Buscamos un científico de datos para analizar grandes volúmenes de información y crear modelos predictivos.",
        tags: ["Python", "Machine Learning", "SQL"],
      
        logo: "mercado-libre",
    },
];

function CompanyLogo({ logo }: { logo: Vacancy["logo"] }) {
    if (logo === "microsoft") {
        return (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-surface shadow-sm">
                <svg
                    className="h-9 w-9"
                    viewBox="0 0 23 23"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Microsoft"
                >
                    <path fill="#f35325" d="M1 1h10v10H1z" />
                    <path fill="#81bc06" d="M12 1h10v10H12z" />
                    <path fill="#05a6f0" d="M1 12h10v10H1z" />
                    <path fill="#ffba08" d="M12 12h10v10H12z" />
                </svg>
            </div>
        );
    }

    if (logo === "google") {
        return (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-surface shadow-sm">
                <svg
                    className="h-9 w-9"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Google"
                >
                    <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.827-.066-1.605-.189-2.355H12.24v4.305h6.634c-.266 1.488-1.077 2.766-2.316 3.655v3.01h3.69c2.15-2.02 3.497-5.014 3.497-8.615Z"
                    />
                    <path
                        fill="#34A853"
                        d="M12.24 24c3.24 0 5.957-1.08 7.943-2.915l-3.69-3.01c-1.076.74-2.457 1.155-4.253 1.155-3.23 0-5.967-2.18-6.94-5.11H1.472v3.085C3.475 21.2 7.53 24 12.24 24Z"
                    />
                    <path
                        fill="#FBBC05"
                        d="M5.3 14.12A6.9 6.9 0 0 1 4.935 12 6.9 6.9 0 0 1 5.3 9.88V6.795H1.472A11.758 11.758 0 0 0 0 12c0 1.895.452 3.68 1.472 5.205L5.3 14.12Z"
                    />
                    <path
                        fill="#EA4335"
                        d="M12.24 4.77c1.764 0 3.344.607 4.588 1.8l3.438-3.44C18.188 1.185 15.47 0 12.24 0 7.53 0 3.475 2.8 1.472 6.795l3.828 3.085c.973-2.93 3.71-5.11 6.94-5.11Z"
                    />
                </svg>
            </div>
        );
    }

    return (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-warning/20 shadow-sm">
            <svg
                className="h-10 w-10"
                viewBox="0 0 100 100"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Mercado Libre"
            >
                <circle cx="50" cy="50" r="50" fill="#FFF159" />
                <path
                    d="M72.2 41.5c-1.3-1.6-3.8-2.1-5.7-1.1l-14.7 7.5-6.6-6.4c-1.6-1.5-4-1.6-5.7-.1l-13.8 12c-1.2 1.1-1.3 2.9-.2 4.1 1.1 1.2 2.9 1.3 4.1.2L42 47.4l6.4 6.2c1.6 1.5 4.1 1.4 5.6-.2l16.1-8.2c1.9-1 4.3-.4 5.2 1.3.8 1.6.2 3.5-1.4 4.5l-16.7 9.8c-1.6.9-3.7.8-5.2-.4L41.3 52c-1.2-1.1-3.1-1-4.2.2-1.1 1.2-1 3.1.2 4.2l10.8 8.4c2.8 2.2 6.7 2.3 9.6.6l17-10c2.6-1.5 3.5-4.9 2-7.8l-4.5-6.1z"
                    fill="#2D3277"
                />
            </svg>
        </div>
    );
}


export function VacantesHome() {
    return (
        <section className="relative w-full overflow-hidden bg-background px-4 py-16 sm:px-6 lg:px-8">
            <style>{`
        @keyframes vacancyCardIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .vacancy-card-in {
          animation: vacancyCardIn 600ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .vacancy-card-in {
            animation: none !important;
          }
        }
      `}</style>

            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-40 top-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute left-1/2 top-20 h-60 w-60 -translate-x-1/2 rounded-full bg-innovation/10 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-[1100px]">
                <div className="mb-14 flex flex-col items-center justify-center text-center">
                    <h2 className="text-3xl font-extrabold text-primary-dark sm:text-4xl">
                        Vacantes Destacadas
                    </h2>

                    <div className="mt-3 h-1 w-16 rounded-full bg-primary" />

                    <p className="mt-5 max-w-2xl text-sm font-medium leading-6 text-text-secondary">
                        Explora algunas de las mejores oportunidades disponibles en nuestra
                        plataforma.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {featuredVacancies.map((vacancy, index) => (
                        <article
                            key={vacancy.title}
                            className="vacancy-card-in group relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
                            style={{ animationDelay: `${index * 120}ms` }}
                        >
                          

                            <div className="mb-5 flex items-center gap-4 pr-16">
                                <CompanyLogo logo={vacancy.logo} />

                                <div>
                                    <h3 className="text-[15px] font-extrabold leading-tight text-foreground transition-colors group-hover:text-primary">
                                        {vacancy.title}
                                    </h3>

                                    <p className="mt-0.5 text-xs font-medium text-text-secondary">
                                        {vacancy.company}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-y-2.5 text-[11px] font-bold text-foreground sm:grid-cols-2">
                                <div className="flex items-center gap-1.5">
                                    <MapPin size={13} className="text-primary" />
                                    {vacancy.location}
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <Clock3 size={13} className="text-primary" />
                                    {vacancy.type}
                                </div>

                                <div className="flex items-center gap-1.5 sm:col-span-2">
                                    <Banknote size={13} className="text-primary" />
                                    {vacancy.salary}
                                </div>
                            </div>

                            <p className="mt-5 line-clamp-3 text-[13px] font-medium leading-relaxed text-foreground">
                                {vacancy.description}
                            </p>

                            <div className="mb-6 mt-5 flex flex-wrap gap-2">
                                {vacancy.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-md bg-primary px-2.5 py-1 text-[10px] font-extrabold text-white shadow-sm"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <ReclutameButton
                                href="/vacantes"
                                variant="outline"
                                size="sm"
                                className="mt-auto w-full"
                            >
                                Ver Detalles
                            </ReclutameButton>
                        </article>
                    ))}
                </div>

                <div className="mt-12 flex justify-center">
                    <ReclutameButton href="/vacantes" variant="primary" size="md">
                        Ver Todas las Vacantes
                        <ArrowRight size={15} />
                    </ReclutameButton>
                </div>
            </div>
        </section>
    );
}