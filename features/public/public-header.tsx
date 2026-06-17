"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Building2,
  Home,
  LogIn,
  Menu,
  Sparkles,
  Tags,
  UserPlus,
  UserRound,
  X,
} from "lucide-react";
import { ReclutameButton } from "@/components/buttons/button";

const navItems = [
  { label: "Inicio", href: "/", icon: Home },
  { label: "Para empresas", href: "/#empresas", icon: Building2 },
  { label: "Para candidatos", href: "/#candidatos", icon: UserRound },
  { label: "Vacantes", href: "/vacantes", icon: BriefcaseBusiness },
  { label: "Planes", href: "/#precios", icon: Tags },
];

export function PublicHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("/");
  const pathname = usePathname();

  useEffect(() => {
    const syncActiveRoute = () => {
      const hash = window.location.hash;

      if (pathname === "/" && hash === "#empresas") {
        setActiveHref("/#empresas");
        return;
      }

      if (pathname === "/" && hash === "#candidatos") {
        setActiveHref("/#candidatos");
        return;
      }

      if (pathname === "/") {
        setActiveHref("/");
        return;
      }

      setActiveHref(pathname);
    };

    syncActiveRoute();

    window.addEventListener("hashchange", syncActiveRoute);

    return () => {
      window.removeEventListener("hashchange", syncActiveRoute);
    };
  }, [pathname]);

  const closeMenu = () => setIsOpen(false);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    closeMenu();
  };

  const isActive = (href: string) => activeHref === href;

  const isLoginActive = pathname === "/login";
  const isRegistroActive = pathname === "/registro";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => handleNavClick("/")}
          aria-label="Ir al inicio de Reclútame"
          className="flex shrink-0 items-center rounded-xl bg-surface px-1.5 py-1"
        >
          <Image
            src="/images/Logo.png"
            alt="Reclútame"
            width={185}
            height={56}
            priority
            className="h-10 w-auto object-contain transition-transform duration-150 hover:scale-[1.01] sm:h-11"
          />
        </Link>

        {/* Navegación desktop */}
        <nav className="hidden flex-1 items-center justify-center gap-6 lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`group relative flex h-16 items-center text-sm transition-colors duration-150 ${active
                    ? "font-extrabold text-primary-dark"
                    : "font-semibold text-foreground hover:text-primary"
                  }`}
              >
                <span>{item.label}</span>

                <span
                  className={`absolute bottom-3.5 left-0 h-[2px] rounded-full bg-primary transition-all duration-150 ease-out ${active
                      ? "w-full opacity-100"
                      : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                    }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Botones desktop */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">

          <ReclutameButton href="/login" variant="primaryRounded" size="sm">
            <LogIn size={17} />
            Iniciar sesión
          </ReclutameButton>


          <ReclutameButton
            href="/registro" variant="primaryRounded" size="sm">
            <UserPlus size={17} />
            Registrarse

          </ReclutameButton>
        </div>

        {/* Botón mobile */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-primary-dark transition-colors duration-150 hover:bg-primary/10 hover:text-primary lg:hidden"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Menú mobile */}
      <div
        className={`overflow-hidden border-t border-border bg-surface shadow-xl transition-all duration-150 lg:hidden ${isOpen ? "max-h-[560px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="mb-3 flex items-center gap-2 rounded-2xl bg-background px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-text-secondary">
            <Sparkles size={15} className="text-innovation" />
            Empleo inteligente
          </div>

          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`group relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors duration-150 ${active
                      ? "bg-primary/10 text-primary"
                      : "text-text-secondary hover:bg-background hover:text-primary"
                    }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-150 ${active
                        ? "bg-surface text-primary shadow-sm"
                        : "bg-background text-text-secondary group-hover:text-primary"
                      }`}
                  >
                    <Icon size={18} />
                  </span>

                  <span>{item.label}</span>

                  <span
                    className={`absolute bottom-1.5 left-[68px] h-[2px] rounded-full bg-primary transition-all duration-150 ${active
                        ? "w-10 opacity-100"
                        : "w-0 opacity-0 group-hover:w-10 group-hover:opacity-100"
                      }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
            <ReclutameButton
              href="/login" variant="primaryRounded" size="sm">
              <LogIn size={17} />
              Iniciar sesión
            </ReclutameButton>

            <ReclutameButton
              href="/registro" variant="primaryRounded" size="sm">
              <UserPlus size={17} />
              Registrarse
            </ReclutameButton>
          </div>
        </div>
      </div>
    </header>
  );
}