"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, User, Building2 } from "lucide-react";
// Importamos tu súper botón personalizado y el Modal
import { ReclutameButton } from "@/components/buttons/button";
import { Modal } from "@/components/ui/modal";

// --- ICONOS SOCIALES ---
const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s12-5.373 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z" />
    <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="#0A66C2" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// --- DATOS DEL CARRUSEL ---
const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop",
    quote: "Crear mi perfil me tomó menos de dos minutos. A la semana siguiente ya tenía mi primera entrevista.",
    name: "Desarrollador Full Stack",
    role: "Nuevo Ingreso",
    initials: "DF"
  },
  {
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&auto=format&fit=crop",
    quote: "Nuestra base de talento creció exponencialmente desde que mudamos nuestro reclutamiento aquí.",
    name: "Líder de Adquisición",
    role: "Reclutador Senior",
    initials: "LA"
  }
];

export function RegisterPage() {
  const router = useRouter();

  // Estados generales
  const [activeTab, setActiveTab] = useState<"candidato" | "empresa">("candidato");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  
  // 🔴 Estado para controlar el Modal de Términos
  const [isTermsOpen, setIsTermsOpen] = useState<boolean>(false);

  // Animaciones y Carrusel
  const [isMounted, setIsMounted] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // --- Manejo del Submit ---
  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    if (activeTab === "empresa" && data.password !== data.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      setLoading(false);
      return;
    }

    setTimeout(() => {
      setLoading(false);
      console.log(`Registro de ${activeTab} intentado con:`, data);
    }, 1500);
  };

  const getAnimatedClass = (delayMs: number) => {
    return `transition-all duration-700 ease-out transform ${
      isMounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
    }`;
  };

  return (
    <>
      <main className="flex min-h-screen w-full items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background font-sans overflow-hidden">
        
        <section 
          className={`flex w-full max-w-[950px] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-xl transition-all duration-1000 ${isMounted ? "scale-100 opacity-100" : "scale-95 opacity-0"} md:flex-row`}
        >
          
          {/* --- COLUMNA IZQUIERDA: FORMULARIO --- */}
          <div className="flex w-full flex-col justify-center p-6 md:w-[55%] lg:p-10 relative z-10 bg-white">
            <div className="mx-auto w-full max-w-[400px]">
              
              {/* TABS (Alternador Candidato/Empresa) */}
              <div className={`mb-8 flex rounded-xl bg-gray-100/80 p-1 shadow-inner ${getAnimatedClass(0)}`}>
                <button
                  type="button"
                  onClick={() => { setActiveTab("candidato"); setError(null); }}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-[13px] font-semibold transition-all duration-300 ${
                    activeTab === "candidato"
                      ? "bg-white text-primary shadow-sm"
                      : "text-text-secondary hover:text-primary-dark"
                  }`}
                >
                  <User className="h-4 w-4" />
                  Soy Candidato
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveTab("empresa"); setError(null); }}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-[13px] font-semibold transition-all duration-300 ${
                    activeTab === "empresa"
                      ? "bg-primary text-white shadow-sm" 
                      : "text-text-secondary hover:text-primary-dark"
                  }`}
                >
                  <Building2 className="h-4 w-4" />
                  Soy Empresa
                </button>
              </div>

              <div className={getAnimatedClass(100)}>
                <h1 className="text-2xl font-bold tracking-tight text-primary-dark">
                  {activeTab === "candidato" ? "Crea tu perfil profesional" : "Registra tu empresa"}
                </h1>
                <p className="mt-1 text-[13px] text-text-secondary">
                  {activeTab === "candidato" 
                    ? "Únete a miles de candidatos y encuentra tu próximo reto." 
                    : "Publica vacantes y gestiona a tu equipo de reclutamiento."}
                </p>
              </div>

              {error && (
                <div className={`mt-4 rounded-md bg-red-50 p-3 text-[13px] text-red-600 border border-red-100 ${getAnimatedClass(150)}`}>
                  {error}
                </div>
              )}

              <form key={activeTab} onSubmit={handleRegister} className="mt-6 space-y-4">
                
                {/* --- CAMPOS: SOY CANDIDATO --- */}
                {activeTab === "candidato" && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-primary-dark">Nombre completo</label>
                      <input name="fullName" type="text" required placeholder="Ej. Juan Pérez"
                        className="h-10 w-full rounded-md border border-border bg-transparent px-3 text-[14px] outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                        disabled={loading} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-primary-dark">Correo electrónico</label>
                      <input name="email" type="email" required placeholder="juan@ejemplo.com"
                        className="h-10 w-full rounded-md border border-border bg-transparent px-3 text-[14px] outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                        disabled={loading} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-primary-dark">Contraseña</label>
                      <div className="relative">
                        <input name="password" type={showPassword ? "text" : "password"} required placeholder="Mínimo 6 caracteres" minLength={6}
                          className="h-10 w-full rounded-md border border-border bg-transparent px-3 pr-10 text-[14px] outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                          disabled={loading} />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary">
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* --- CAMPOS: SOY EMPRESA --- */}
                {activeTab === "empresa" && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-primary-dark">Nombre de la empresa</label>
                      <input name="companyName" type="text" required placeholder="Ej. CONSTRUC-MAX"
                        className="h-10 w-full rounded-md border border-border bg-transparent px-3 text-[14px] outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                        disabled={loading} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-primary-dark">Nombre del contacto</label>
                      <input name="contactName" type="text" required placeholder="Ej. Gerardo Rosales"
                        className="h-10 w-full rounded-md border border-border bg-transparent px-3 text-[14px] outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                        disabled={loading} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-primary-dark">Correo electrónico corporativo</label>
                      <input name="email" type="email" required placeholder="gerardo@construcmax.com"
                        className="h-10 w-full rounded-md border border-border bg-transparent px-3 text-[14px] outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                        disabled={loading} />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-semibold text-primary-dark">Contraseña</label>
                        <input name="password" type={showPassword ? "text" : "password"} required placeholder="••••••••" minLength={6}
                          className="h-10 w-full rounded-md border border-border bg-transparent px-3 text-[14px] outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                          disabled={loading} />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-semibold text-primary-dark">Confirmar contraseña</label>
                        <input name="confirmPassword" type={showPassword ? "text" : "password"} required placeholder="••••••••"
                          className="h-10 w-full rounded-md border border-border bg-transparent px-3 text-[14px] outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                          disabled={loading} />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-semibold text-primary-dark">Industria</label>
                        <select name="industry" required className="h-10 w-full rounded-md border border-border bg-transparent px-3 text-[13px] text-text-secondary outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50">
                          <option value="">Selecciona...</option>
                          <option value="tecnologia">Tecnología</option>
                          <option value="construccion">Construcción</option>
                          <option value="salud">Salud</option>
                          <option value="otro">Otro</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[13px] font-semibold text-primary-dark">Tamaño</label>
                        <select name="size" required className="h-10 w-full rounded-md border border-border bg-transparent px-3 text-[13px] text-text-secondary outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50">
                          <option value="">Empleados...</option>
                          <option value="1-10">1-10 empleados</option>
                          <option value="11-50">11-50 empleados</option>
                          <option value="51-200">51-200 empleados</option>
                          <option value="201+">Más de 200</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Checkbox de Términos */}
                <div className="pt-2 flex items-center gap-2">
                  <input type="checkbox" required className="h-4 w-4 rounded border-border text-primary focus:ring-primary" />
                  <span className="text-[13px] text-text-secondary">
                    Acepto los {" "}
                    {/* 🔴 Aquí abrimos el Modal. Es importante el type="button" para no enviar el form por accidente */}
                    <ReclutameButton 
                      type="button" 
                      variant="link" 
                      className="!p-0"
                      onClick={() => setIsTermsOpen(true)}
                    >
                      términos y condiciones
                    </ReclutameButton>
                  </span>
                </div>

                {/* Botón Submit */}
                <ReclutameButton type="submit" variant="primary" size="md" disabled={loading} className="w-full h-11 mt-2">
                  {loading ? "Creando cuenta..." : "Crear cuenta"}
                </ReclutameButton>
              </form>

              {/* LOGIN SOCIAL */}
              {activeTab === "candidato" && (
                <div className="mt-6 animate-in fade-in duration-700">
                  <div className="relative my-5 flex items-center justify-center">
                    <span className="w-full border-t border-border"></span>
                    <span className="absolute bg-white px-3 text-[11px] font-bold text-text-secondary uppercase tracking-wider">
                      O registrarse con
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <ReclutameButton type="button" variant="outline" size="sm" className="flex-1 font-medium">
                      <GoogleIcon /> Google
                    </ReclutameButton>
                    <ReclutameButton type="button" variant="outline" size="sm" className="flex-1 font-medium">
                      <LinkedInIcon /> LinkedIn
                    </ReclutameButton>
                  </div>
                </div>
              )}

              <div className={`mt-6 text-center ${getAnimatedClass(500)}`}>
                <p className="flex items-center justify-center gap-1 text-[13px] text-text-secondary">
                  ¿Ya tienes cuenta?
                  <ReclutameButton href="/login" variant="link">
                    Iniciar sesión
                  </ReclutameButton>
                </p>
              </div>
              
            </div>
          </div>

          {/* --- COLUMNA DERECHA: CARRUSEL --- */}
          <div className="hidden relative p-2 md:block md:w-[45%] bg-gray-50">
            <div className="relative h-full w-full rounded-xl overflow-hidden bg-zinc-900 shadow-inner">
              {SLIDES.map((slide, index) => (
                <div 
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
                    index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                >
                  <Image src={slide.image} alt={slide.role} fill priority={index === 0} className="object-cover" sizes="(max-width: 768px) 0vw, 50vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                  
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="rounded-xl border border-white/10 bg-black/40 p-5 backdrop-blur-md shadow-2xl">
                      <p className="text-[14px] font-medium leading-relaxed text-white">"{slide.quote}"</p>
                      <div className="mt-4 flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/80 flex items-center justify-center border border-white/20">
                          <span className="text-white text-xs font-bold">{slide.initials}</span>
                        </div>
                        <div>
                          <p className="text-[12px] font-bold text-white">{slide.name}</p>
                          <p className="text-[11px] text-white/70">{slide.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="absolute top-4 right-4 z-20 flex gap-1.5">
                {SLIDES.map((_, index) => (
                  <div key={index} className={`h-1.5 rounded-full transition-all duration-700 ${index === currentSlide ? "w-6 bg-primary" : "w-1.5 bg-white/50"}`} />
                ))}
              </div>
            </div>
          </div>

        </section>
      </main>

      {/* 🔴 --- ZONA DE MODALES --- 🔴 */}
      <Modal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        title="Términos y Condiciones"
        footer={
          <div className="flex w-full flex-col-reverse justify-end gap-3 sm:flex-row">
            <ReclutameButton href="/terminos" variant="outline">
              Leer completo
            </ReclutameButton>
            <ReclutameButton variant="primary" onClick={() => setIsTermsOpen(false)}>
              Entendido
            </ReclutameButton>
          </div>
        }
      >
        <div className="space-y-3 leading-relaxed">
          <p>Bienvenido a <strong>Reclutame</strong>. Estos términos y condiciones describen las reglas y regulaciones para el uso de nuestra plataforma de reclutamiento.</p>
          <h3 className="font-semibold text-primary-dark mt-4">1. Aceptación de los términos</h3>
          <p>Al acceder a este sitio web asumimos que aceptas estos términos y condiciones en su totalidad. No continúes usando Reclutame si no aceptas todos los términos y condiciones estipulados en esta página.</p>
          <h3 className="font-semibold text-primary-dark mt-4">2. Uso de la plataforma</h3>
          <p>Nuestra plataforma está destinada a facilitar la conexión entre profesionales y empresas. Te comprometes a proporcionar información veraz, precisa y actualizada en tu perfil, y a no utilizar la plataforma para fines ilícitos o de spam.</p>
          <h3 className="font-semibold text-primary-dark mt-4">3. Privacidad de los Datos</h3>
          <p>La información compartida, como los CVs y vacantes, se manejará de acuerdo con nuestra Política de Privacidad. Como candidato, aceptas que tu perfil pueda ser visible para las empresas registradas.</p>
        </div>
      </Modal>
    </>
  );
}