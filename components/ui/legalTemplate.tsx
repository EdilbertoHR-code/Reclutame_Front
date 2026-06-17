"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Scale, ShieldCheck, Tag, Activity, FileText, ChevronRight } from "lucide-react";

export interface DocSection {
  id: string;
  title: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
}

interface LegalTemplateProps {
  backUrl?: string; // Ruta para el botón "Volver al inicio" (ej. "/login")
  documentType: "Términos y Condiciones" | "Políticas de Privacidad" | "Cookies" | "Manual de Usuario";
  documentTitle: string; // Ej. "TERMINOS RECLUTAME"
  version: string; // Ej. "1.0"
  lastUpdated: string; // Ej. "11 MAY 2026"
  sections: DocSection[];
}

export function LegalTemplate({
  backUrl = "/",
  documentType,
  documentTitle,
  version,
  lastUpdated,
  sections,
}: LegalTemplateProps) {
  const [activeTab, setActiveTab] = useState<string>("");

  // Inicializa la primera sección al cargar la página
  useEffect(() => {
    if (sections.length > 0) {
      setActiveTab(sections[0].id);
    }
  }, [sections]);

  const activeContent = sections.find((s) => s.id === activeTab);

  // Seleccionar icono del badge principal según el tipo de documento
  const getBadgeIcon = () => {
    if (documentType.includes("Términos")) return <Scale className="h-3.5 w-3.5" />;
    if (documentType.includes("Privacidad")) return <ShieldCheck className="h-3.5 w-3.5" />;
    return <FileText className="h-3.5 w-3.5" />;
  };

  return (
    // Contenedor principal a pantalla completa usando tu color de fondo
    <main className="flex min-h-screen w-full flex-col bg-background font-sans md:flex-row">
      
    <aside className="z-10 flex flex-col border-r border-border bg-white shadow-[4px_0_24px_rgba(0,0,0,0.02)] md:sticky md:top-0 md:h-screen md:w-[380px] md:min-w-[380px]">  
        {/* Header de la Barra Lateral (Botón Volver) */}
        <div className="border-b border-border p-6">
          <Link 
            href={backUrl}
            className="group flex w-max items-center gap-2 text-[12px] font-extrabold tracking-wide text-text-secondary transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            VOLVER AL INICIO
          </Link>
        </div>

        {/* Índice de navegación */}
      <div className="min-h-0 flex-1 overflow-y-auto p-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <h3 className="mb-5 text-[11px] font-black uppercase tracking-[0.15em] text-primary">
            Índice de Secciones
          </h3>
          <nav className="flex flex-col gap-1.5">
            {sections.map((section, index) => {
              const isActive = activeTab === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveTab(section.id)}
                  className={`group flex items-center justify-between rounded-xl px-4 py-3.5 text-left text-[14px] font-semibold transition-all duration-300 ${
                    isActive 
                      ? "bg-primary/10 text-primary shadow-sm" 
                      : "text-text-secondary hover:bg-gray-50 hover:text-primary-dark"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`transition-colors ${isActive ? "text-primary" : "text-gray-400 group-hover:text-primary-dark"}`}>
                      {section.icon || <FileText className="h-4 w-4" />}
                    </span>
                    <span className="truncate">
                      {String(index + 1).padStart(2, '0')}. {section.title}
                    </span>
                  </div>
                  {isActive && <ChevronRight className="h-4 w-4 text-primary animate-in fade-in slide-in-from-left-1" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tarjeta de Transparencia Total (Adaptada a tus colores) */}
        <div className="p-6">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-[12px] font-black uppercase tracking-wide text-teal-600">
              <Activity className="h-4 w-4" />
              TRANSPARENCIA TOTAL
            </div>
            <p className="mt-2.5 text-[13px] leading-relaxed text-text-secondary">
              Nos regimos bajo estrictos estándares de privacidad y seguridad para garantizar la protección operativa y de datos de nuestros clientes.
            </p>
          </div>
        </div>
      </aside>

      {/* --- CONTENIDO PRINCIPAL DERECHO --- */}
      <section className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
          
          {/* BADGES SUPERIORES */}
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm shadow-primary/20">
              {getBadgeIcon()}
              {documentType}
            </div>
            
            <div className="flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-text-secondary shadow-sm">
              <Calendar className="h-3.5 w-3.5 text-gray-400" />
              Vigente desde: {lastUpdated}
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-text-secondary shadow-sm">
              <Tag className="h-3.5 w-3.5 text-gray-400" />
              Versión {version}
            </div>
          </div>

          {/* TÍTULO PRINCIPAL */}
          <h1 className="mb-14 text-4xl font-black italic tracking-tight text-primary-dark sm:text-5xl lg:text-5xl">
            {documentTitle.toUpperCase()}{" "}
            <span className="text-primary underline decoration-primary/30 underline-offset-8">V{version}</span>
          </h1>

          {/* CONTENIDO DE LA SECCIÓN ACTIVA */}
          {activeContent && (
            <div key={activeContent.id} className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              
              {/* Título de la sección */}
              <h2 className="mb-8 flex items-baseline gap-3 text-2xl font-black tracking-tight text-primary-dark sm:text-3xl">
                <span className="text-primary">
                  {String(sections.findIndex((s) => s.id === activeTab) + 1).padStart(2, '0')}.
                </span> 
                {activeContent.title.toUpperCase()}
              </h2>
              
              {/* Cuerpo del texto (Ajustado para que herede tus colores) */}
              <div className="prose prose-sm max-w-none text-[15px] leading-relaxed text-text-secondary sm:text-[16px] 
                prose-headings:font-bold prose-headings:text-primary-dark 
                prose-a:font-semibold prose-a:text-primary hover:prose-a:text-primary-dark
                prose-strong:text-primary-dark prose-strong:font-bold
                prose-ul:marker:text-primary"
              >
                {activeContent.content}
              </div>

            </div>
          )}
          
        </div>
      </section>

    </main>
  );
}