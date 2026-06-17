import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdOutlineMail, MdLanguage } from "react-icons/md";

const footerGroups = [
  {
    title: "Plataforma",
    links: [
      { label: "Para empresas", href: "/#empresas" },
      { label: "Para candidatos", href: "/#candidatos" },
      { label: "Vacantes", href: "/vacantes" },
      { label: "Planes y precios", href: "/#precios" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Guías", href: "/guias" },
      { label: "Tutoriales", href: "/tutoriales" },
      { label: "Centro de soporte", href: "/soporte" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacidad", href: "/privacidad" },
      { label: "Términos", href: "/terminos" },
      { label: "Cookies", href: "/cookies" },
      { label: "Accesibilidad", href: "/accesibilidad" },
    ],
  },
  {
    title: "Contacto",
    links: [
      { label: "Soporte", href: "/soporte" },
      { label: "Ventas", href: "/ventas" },
      { label: "Prensa", href: "/prensa" },
      { label: "Seguridad", href: "/seguridad" },
    ],
  },
];

const socialLinks = [
  { label: "X / Twitter", href: "#", icon: FaXTwitter },
  { label: "Facebook", href: "#", icon: FaFacebookF },
  { label: "LinkedIn", href: "#", icon: FaLinkedinIn },
  { label: "Instagram", href: "#", icon: FaInstagram },
  { label: "Correo", href: "mailto:contacto@reclutame.com", icon: MdOutlineMail },
];

export function PublicFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-[#1E293B] bg-[#0F172A] text-white">
      {/* Fondo decorativo */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#2563EB]/10 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#14B8A6]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_2.65fr]">
          {/* Marca */}
          <div>
            <Link href="/" className="inline-flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-white">
                Reclútame
              </span>
              <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#94A3B8]">
                Empleo inteligente
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-6 text-[#94A3B8]">
              Plataforma SaaS de reclutamiento inteligente que conecta empresas
              y candidatos mediante tecnología, datos e inteligencia artificial.
            </p>

            {/* Redes sociales */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#334155] bg-transparent text-[#CBD5E1] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white hover:shadow-lg hover:shadow-blue-950/30"
                  >
                    <Icon
                      size={18}
                      className="transition-transform duration-150 group-hover:scale-110"
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Links */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-bold text-white">
                  {group.title}
                </h3>

                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm font-medium text-[#CBD5E1] transition hover:text-[#38BDF8]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* PARTE INFERIOR: Estrictamente alineada según tu imagen */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-[#1E293B] pt-6 text-sm text-[#94A3B8] lg:flex-row">
          
          {/* Izquierda: Copyright */}
          <p>© 2026 Reclútame. Todos los derechos reservados.</p>

          {/* Derecha: Enlaces Legales | País | Idioma */}
          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-end">
            
            {/* Enlaces legales */}
            <div className="flex items-center gap-5">
              <Link href="/privacidad" className="transition hover:text-white">Privacidad</Link>
              <Link href="/terminos" className="transition hover:text-white">Términos</Link>
              <Link href="/cookies" className="transition hover:text-white">Cookies</Link>
            </div>

            {/* Separador visual (la línea vertical) */}
            <div className="hidden h-5 w-px bg-[#334155] sm:block"></div>

            {/* Botones selectores */}
            <div className="flex items-center gap-3">
              
              {/* Selector de País (Hover Dropdown) */}
              <div className="group relative">
                <button className="flex items-center gap-2 rounded-md border border-[#334155] bg-transparent px-3 py-1.5 transition hover:bg-[#1E293B]">
                  <img src="https://flagcdn.com/w40/ar.png" width="18" alt="Argentina" className="rounded-sm"/>
                  <span className="font-medium text-white">Argentina</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#94A3B8] transition-transform group-hover:rotate-180">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </button>
                
                {/* Opciones de País */}
                <div className="absolute bottom-full right-0 mb-2 hidden w-40 flex-col overflow-hidden rounded-md border border-[#334155] bg-[#0F172A] shadow-xl group-hover:flex z-10">
                  <button className="flex w-full items-center gap-3 px-3 py-2 text-left text-white bg-[#1E293B] transition">
                    <img src="https://flagcdn.com/w40/ar.png" width="18" alt="Argentina" className="rounded-sm"/> Argentina
                  </button>
                  <button className="flex w-full items-center gap-3 px-3 py-2 text-left text-[#CBD5E1] transition hover:bg-[#1E293B] hover:text-white">
                    <img src="https://flagcdn.com/w40/mx.png" width="18" alt="México" className="rounded-sm"/> México
                  </button>
                  <button className="flex w-full items-center gap-3 px-3 py-2 text-left text-[#CBD5E1] transition hover:bg-[#1E293B] hover:text-white">
                    <img src="https://flagcdn.com/w40/pe.png" width="18" alt="Perú" className="rounded-sm"/> Perú
                  </button>
                  <button className="flex w-full items-center gap-3 px-3 py-2 text-left text-[#CBD5E1] transition hover:bg-[#1E293B] hover:text-white">
                    <img src="https://flagcdn.com/w40/es.png" width="18" alt="España" className="rounded-sm"/> España
                  </button>
                </div>
              </div>

              {/* Selector de Idioma (Hover Dropdown) */}
              <div className="group relative">
                <button className="flex items-center gap-2 rounded-md border border-[#334155] bg-transparent px-3 py-1.5 transition hover:bg-[#1E293B]">
                  <MdLanguage size={18} className="text-[#CBD5E1]" />
                  <span className="font-medium text-white">Español</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#94A3B8] transition-transform group-hover:rotate-180">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </button>

                {/* Opciones de Idioma */}
                <div className="absolute bottom-full right-0 mb-2 hidden w-32 flex-col overflow-hidden rounded-md border border-[#334155] bg-[#0F172A] shadow-xl group-hover:flex z-10">
                  <button className="flex w-full items-center px-3 py-2 text-left text-white bg-[#1E293B] transition">
                    Español
                  </button>
                  <button className="flex w-full items-center px-3 py-2 text-left text-[#CBD5E1] transition hover:bg-[#1E293B] hover:text-white">
                    English
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}