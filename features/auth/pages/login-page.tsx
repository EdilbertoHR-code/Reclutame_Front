"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { ReclutameButton } from "@/components/buttons/button";
import { Modal } from "@/components/ui/modal";

// --- ICONOS ---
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

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&auto=format&fit=crop",
    quote: "Centralizamos todas nuestras vacantes y el talento fluye más rápido que nunca. Una herramienta indispensable.",
    name: "Director de RH",
    role: "Reclutador",
    initials: "DR"
  },
  {
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop",
    quote: "Postularme y dar seguimiento a mis entrevistas fue súper sencillo. Conseguí el empleo de mis sueños aquí.",
    name: "Desarrollador Web",
    role: "Candidato",
    initials: "DW"
  },
  {
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop",
    quote: "Gestionar los permisos, roles y accesos de toda la empresa es seguro, rápido y sin complicaciones.",
    name: "Soporte Técnico",
    role: "Administrador",
    initials: "ST"
  }
];

export function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [activeModal, setActiveModal] = useState<"terminos" | "privacidad" | null>(null);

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

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setLoading(false);
      console.log("Login intentado con:", { email, password });
    }, 1500);
  };

  const getAnimatedClass = (delayMs: number) => {
    return `transition-all duration-700 ease-out transform ${
      isMounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
    }`;
  };

  return (
    <>
      <main className="flex w-full items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-background font-sans overflow-hidden">
        <section className={`flex w-full max-w-[900px] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-xl transition-all duration-1000 ${isMounted ? "scale-100 opacity-100" : "scale-95 opacity-0"} md:flex-row`}>
          
          {/* --- COLUMNA IZQUIERDA: FORMULARIO --- */}
          <div className="flex w-full flex-col justify-center p-8 md:w-1/2 lg:p-12 relative z-10 bg-white">
            <div className="mx-auto w-full max-w-[340px]">
              
              <div className={getAnimatedClass(0)}>
                <h1 className="text-2xl font-bold tracking-tight text-primary-dark">
                  Iniciar sesión
                </h1>
                <p className="mt-1.5 text-[14px] text-text-secondary">
                  Accede a Reclutame y continúa donde te quedaste.
                </p>
              </div>

              {error && (
                <div className={`mt-5 rounded-md bg-red-50 p-3 text-[13px] text-red-600 border border-red-100 ${getAnimatedClass(100)}`}>
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin} className="mt-8 space-y-5">
                <div className={getAnimatedClass(100)} style={{ transitionDelay: '100ms' }}>
                  <label className="text-[13px] font-semibold text-primary-dark">Correo electrónico</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="nombre@ejemplo.com"
                    className="mt-1.5 h-10 w-full rounded-md border border-border bg-transparent px-3 text-[14px] outline-none transition-all duration-300 focus:-translate-y-0.5 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-sm disabled:opacity-50"
                    disabled={loading}
                  />
                </div>

                <div className={getAnimatedClass(200)} style={{ transitionDelay: '200ms' }}>
                  <label className="text-[13px] font-semibold text-primary-dark">Contraseña</label>
                  <div className="relative mt-1.5">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="Ingresa tu contraseña"
                      className="h-10 w-full rounded-md border border-border bg-transparent px-3 pr-10 text-[14px] outline-none transition-all duration-300 focus:-translate-y-0.5 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-sm disabled:opacity-50"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className={`flex items-center justify-between text-[13px] ${getAnimatedClass(300)}`} style={{ transitionDelay: '300ms' }}>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="h-3.5 w-3.5 rounded border-border text-primary focus:ring-primary transition-transform group-hover:scale-110" />
                    <span className="text-text-secondary">Recordarme</span>
                  </label>
                  
                  <ReclutameButton href="/auth/recuperar" variant="link">
                    ¿Olvidaste tu contraseña?
                  </ReclutameButton>
                </div>

                <div className={getAnimatedClass(400)} style={{ transitionDelay: '400ms' }}>
                  <ReclutameButton type="submit" variant="primary" size="md" disabled={loading} className="mt-2 w-full">
                    {loading ? "Cargando..." : "Entrar"}
                  </ReclutameButton>
                </div>
              </form>

              <div className={`relative my-6 flex items-center justify-center ${getAnimatedClass(500)}`} style={{ transitionDelay: '500ms' }}>
                <span className="w-full border-t border-border"></span>
                <span className="absolute bg-white px-3 text-[12px] font-medium text-text-secondary uppercase tracking-wider">O continuar con</span>
              </div>

              <div className={`flex gap-3 ${getAnimatedClass(600)}`} style={{ transitionDelay: '600ms' }}>
                <ReclutameButton type="button" variant="outline" size="sm" className="flex-1 font-medium">
                  <GoogleIcon /> Google
                </ReclutameButton>
                <ReclutameButton type="button" variant="outline" size="sm" className="flex-1 font-medium">
                  <LinkedInIcon /> LinkedIn
                </ReclutameButton>
              </div>

              <div className={getAnimatedClass(700)} style={{ transitionDelay: '700ms' }}>
                <p className="mt-6 text-center flex items-center justify-center gap-1 text-[13px] text-text-secondary">
                  ¿No tienes cuenta?
                  <ReclutameButton href="/auth/registro" variant="link">Crear cuenta</ReclutameButton>
                </p>

                <p className="mt-5 text-center text-[12px] text-text-secondary/80 leading-relaxed flex flex-wrap justify-center items-center gap-x-1">
                  Al iniciar sesión, aceptas nuestros
                  <ReclutameButton 
                    type="button" 
                    variant="link" 
                    onClick={() => setActiveModal("terminos")} 
                    className="font-medium !text-[12px]"
                  >
                    Términos
                  </ReclutameButton>
                  y
                  <ReclutameButton 
                    type="button" 
                    variant="link" 
                    onClick={() => setActiveModal("privacidad")} 
                    className="font-medium !text-[12px]"
                  >
                    Privacidad
                  </ReclutameButton>.
                </p>
              </div>
            </div>
          </div>

          {/* --- COLUMNA DERECHA: CARRUSEL MULTI-ROL --- */}
          <div className="hidden relative p-2 md:block md:w-1/2 bg-gray-50">
            <div className="relative h-full w-full rounded-xl overflow-hidden bg-zinc-900 shadow-inner">
              {SLIDES.map((slide, index) => (
                <div 
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}
                >
                  <Image src={slide.image} alt={`Reclutame - ${slide.role}`} fill priority={index === 0} className="object-cover" sizes="(max-width: 768px) 0vw, 50vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                  
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="rounded-xl border border-white/10 bg-black/40 p-5 backdrop-blur-md shadow-2xl">
                      <p className="text-[14px] font-medium leading-relaxed text-white">"{slide.quote}"</p>
                      <div className="mt-4 flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/80 flex items-center justify-center border border-white/20">
                          <span className="text-white text-xs font-bold">{slide.initials}</span>
                        </div>
                        <div>
                          <p className="text-[12px] font-bold text-white">{slide.name}</p>
                          <p className="text-[11px] text-primary-200 text-white/70">{slide.role}</p>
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
      
      {/* Modal de Términos */}
      <Modal
        isOpen={activeModal === "terminos"}
        onClose={() => setActiveModal(null)}
        title="Términos y Condiciones"
        footer={
          // 🔴 Aquí agregamos el botón de LEER MÁS
          <div className="flex w-full flex-col-reverse justify-end gap-3 sm:flex-row">
            <ReclutameButton href="/terminos" variant="outline">
              Leer completo
            </ReclutameButton>
            <ReclutameButton variant="primary" onClick={() => setActiveModal(null)}>
              Entendido
            </ReclutameButton>
          </div>
        }
      >
        <div className="space-y-3 leading-relaxed">
          <p>Bienvenido a <strong>Reclutame</strong>. Estos términos y condiciones describen las reglas y regulaciones para el uso de nuestra plataforma.</p>
          <h3 className="font-semibold text-primary-dark mt-4">1. Aceptación de los términos</h3>
          <p>Al acceder a este sitio web asumimos que aceptas estos términos y condiciones en su totalidad. No continúes usando Reclutame si no aceptas todos los términos y condiciones.</p>
          <h3 className="font-semibold text-primary-dark mt-4">2. Uso de la plataforma</h3>
          <p>Nuestra plataforma está destinada a facilitar la conexión entre profesionales y empresas. Te comprometes a proporcionar información veraz, precisa y actualizada en tu perfil.</p>
        </div>
      </Modal>

      {/* Modal de Privacidad */}
      <Modal
        isOpen={activeModal === "privacidad"}
        onClose={() => setActiveModal(null)}
        title="Política de Privacidad"
        footer={
          // 🔴 Aquí agregamos el botón de LEER MÁS
          <div className="flex w-full flex-col-reverse justify-end gap-3 sm:flex-row">
            <ReclutameButton href="/privacidad" variant="outline">
              Leer completo
            </ReclutameButton>
            <ReclutameButton variant="primary" onClick={() => setActiveModal(null)}>
              Entendido
            </ReclutameButton>
          </div>
        }
      >
        <div className="space-y-3 leading-relaxed">
          <p>En <strong>Reclutame</strong>, la privacidad de nuestros visitantes y usuarios es de extrema importancia para nosotros. Esta política detalla los tipos de información personal que recopilamos.</p>
          <h3 className="font-semibold text-primary-dark mt-4">1. Recopilación de Datos</h3>
          <p>Recopilamos información que nos proporcionas directamente al registrarte, como tu nombre, correo electrónico y datos profesionales (CV, experiencia).</p>
          <h3 className="font-semibold text-primary-dark mt-4">2. Uso y Protección</h3>
          <p>Tu información se utiliza exclusivamente para mejorar el emparejamiento entre vacantes y candidatos. Protegemos tus datos con los más altos estándares de encriptación y seguridad.</p>
        </div>
      </Modal>

    </>
  );
}