"use client";

type Company = {
  name: string;
  logo:
    | "google"
    | "microsoft"
    | "amazon"
    | "meta"
    | "apple"
    | "oracle"
    | "ibm"
    | "salesforce";
};

const companies: Company[] = [
  { name: "Google", logo: "google" },
  { name: "Microsoft", logo: "microsoft" },
  { name: "Amazon", logo: "amazon" },
  { name: "Meta", logo: "meta" },
  { name: "Apple", logo: "apple" },
  { name: "Oracle", logo: "oracle" },
  { name: "IBM", logo: "ibm" },
  { name: "Salesforce", logo: "salesforce" },
];

function CompanyLogoIcon({ logo }: { logo: Company["logo"] }) {
  if (logo === "google") {
    return <span className="text-xl font-black text-[#4285F4]">G</span>;
  }

  if (logo === "microsoft") {
    return (
      <span className="grid h-6 w-6 grid-cols-2 gap-0.5">
        <span className="rounded-[2px] bg-[#F25022]" />
        <span className="rounded-[2px] bg-[#7FBA00]" />
        <span className="rounded-[2px] bg-[#00A4EF]" />
        <span className="rounded-[2px] bg-[#FFB900]" />
      </span>
    );
  }

  if (logo === "amazon") {
    return (
      <span className="flex items-center gap-1 text-base font-black tracking-tight text-white">
        amazon
        <span className="mt-2 h-1 w-6 rounded-full bg-[#FF9900]" />
      </span>
    );
  }

  if (logo === "meta") {
    return (
      <span className="text-xl font-black tracking-tight text-[#60A5FA]">
        ∞
      </span>
    );
  }

  if (logo === "apple") {
    return <span className="text-xl font-black text-white"></span>;
  }

  if (logo === "oracle") {
    return (
      <span className="text-sm font-black tracking-tight text-[#FF4B4B]">
        ORACLE
      </span>
    );
  }

  if (logo === "ibm") {
    return (
      <span className="text-base font-black tracking-[0.12em] text-white">
        IBM
      </span>
    );
  }

  return (
    <span className="text-sm font-black tracking-tight text-[#7DD3FC]">
      salesforce
    </span>
  );
}

function CompanyLogo({ company }: { company: Company }) {
  return (
    <div
      aria-label={company.name}
      className="group relative flex h-10 min-w-[112px] items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white/10 px-4 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/20 hover:shadow-md hover:shadow-primary/20"
    >
      <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative z-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <CompanyLogoIcon logo={company.logo} />
      </div>
    </div>
  );
}

export function TrustedCompaniesSection() {
  return (
    <section className="relative w-full overflow-hidden text-white">
      <style>{`
        @keyframes companyMarquee {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @keyframes trustFadeUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .trust-fade-up {
          animation: trustFadeUp 600ms ease-out both;
        }

        .company-marquee-container {
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 12%,
            black 88%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 12%,
            black 88%,
            transparent 100%
          );
        }

        .company-marquee {
          display: flex;
          width: max-content;
          animation: companyMarquee 30s linear infinite;
          will-change: transform;
        }

        .company-marquee:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .trust-fade-up,
          .company-marquee {
            animation: none !important;
          }
        }
      `}</style>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="trust-fade-up text-center">
          <p className="mx-auto max-w-3xl text-sm font-medium leading-6 text-blue-100 sm:text-base">
            Hoy hay{" "}
            <span className="font-black text-white drop-shadow-sm">
              18,196
            </span>{" "}
            empresas contratando con las mejores vacantes para ti
          </p>

          <div className="mx-auto mt-3 h-0.5 w-14 rounded-full bg-cyan-300" />

          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.26em] text-cyan-200/90">
            Empresas líderes
          </p>
        </div>

        <div className="company-marquee-container relative mt-5 hidden overflow-hidden md:block">
          <div className="company-marquee gap-3 py-1.5">
            {[...companies, ...companies].map((company, index) => (
              <CompanyLogo key={`${company.name}-${index}`} company={company} />
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 md:hidden">
          {companies.map((company) => (
            <div
              key={company.name}
              aria-label={company.name}
              className="flex h-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 px-3 shadow-sm backdrop-blur-md"
            >
              <CompanyLogoIcon logo={company.logo} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}