"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TimelineContent } from "@/components/ui/timeline-animation";
import NumberFlow from "@number-flow/react";
import { Check, Sparkles, X, Info } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { ReclutameButton } from "@/components/buttons/button";

// --- DATOS DE PRECIOS ---
const pricingData = {
  candidatos: [
    {
      name: "Freemium",
      description: "Ideal para explorar la plataforma.",
      priceMonthly: 0,
      priceYearly: 0,
      buttonText: "Comenzar gratis",
      popular: false,
      features: ["Perfil básico", "3 postulaciones al mes", "Soporte por email"],
    },
    {
      name: "Pro",
      description: "Perfecto para destacar tu perfil.",
      priceMonthly: 9,
      priceYearly: 86,
      buttonText: "Elegir Pro",
      popular: true,
      features: ["Perfil destacado", "25 postulaciones", "Análisis de CV con IA"],
    },
    {
      name: "Premium",
      description: "Para perfiles con necesidades avanzadas.",
      priceMonthly: 19,
      priceYearly: 182,
      buttonText: "Elegir Premium",
      popular: false,
      features: ["Postulaciones ilimitadas", "Simulador de entrevistas", "Soporte 24/7"],
    },
  ],
  empresas: [
    {
      name: "Freemium",
      description: "Ideal para probar el reclutamiento básico.",
      priceMonthly: 0,
      priceYearly: 0,
      buttonText: "Comenzar gratis",
      popular: false,
      features: ["Perfil de empresa básico", "3 vacantes activas", "Soporte por email"],
    },
    {
      name: "Pro",
      description: "Para profesionales y pequeñas empresas.",
      priceMonthly: 29,
      priceYearly: 278,
      buttonText: "Elegir Pro",
      popular: true,
      features: ["25 vacantes activas", "Análisis con IA", "Soporte prioritario"],
    },
    {
      name: "Enterprise",
      description: "Para operaciones masivas y avanzadas.",
      priceMonthly: 99,
      priceYearly: 950,
      buttonText: "Contactar ventas",
      popular: false,
      features: ["Vacantes ilimitadas", "API y automatización", "Gerente dedicado"],
    },
  ],
};

// --- DATOS DE LA TABLA DE COMPARACIÓN ---
const comparisonData = {
  candidatos: [
    { feature: "Perfil de candidato", free: "Básico", pro: "Destacado", premium: "Verificado + Destacado" },
    { feature: "Postulaciones mensuales", free: "3", pro: "25", premium: "Ilimitadas" },
    { feature: "Swipe matching diario", free: "10", pro: "Ilimitado", premium: "Ilimitado" },
    { feature: "Análisis de CV con IA", free: false, pro: true, premium: true },
    { feature: "Prioridad en búsquedas", free: false, pro: true, premium: true },
    { feature: "Simuladores de entrevista", free: false, pro: false, premium: true },
    { feature: "Insignia de verificación", free: false, pro: false, premium: true },
    { feature: "Soporte", free: "Email", pro: "Prioritario", premium: "24/7 Personalizado" },
  ],
  empresas: [
    { feature: "Publicación de vacantes", free: "3 activas", pro: "25 activas", premium: "Ilimitadas" },
    { feature: "Base de candidatos", free: "Limitada", pro: "Avanzada", premium: "Acceso Total" },
    { feature: "Swipe matching diario", free: "10", pro: "Ilimitado", premium: "Ilimitado" },
    { feature: "Filtros con IA", free: false, pro: true, premium: true },
    { feature: "Entrevistas virtuales", free: false, pro: "5 al mes", premium: "Ilimitadas" },
    { feature: "Marca empleadora", free: false, pro: false, premium: true },
    { feature: "API y automatización", free: false, pro: false, premium: true },
    { feature: "Soporte", free: "Email", pro: "Prioritario", premium: "Gerente dedicado" },
  ],
};

const PricingSwitch = ({ selected, onSwitch }: { selected: string; onSwitch: any }) => (
  <div className="flex justify-center mb-6">
    <div className="relative z-50 mx-auto flex w-fit rounded-full bg-surface border border-border p-1 shadow-sm">
      <button
        onClick={() => onSwitch("candidatos")}
        className={`relative z-10 w-fit h-8 rounded-full px-5 text-xs font-bold transition-colors duration-300 ${
          selected === "candidatos" ? "text-surface" : "text-text-secondary hover:text-primary"
        }`}
      >
        {selected === "candidatos" && (
          <motion.span
            layoutId="roleSwitch"
            className="absolute inset-0 h-full w-full rounded-full bg-primary shadow-sm"
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        )}
        <span className="relative">Para Candidatos</span>
      </button>

      <button
        onClick={() => onSwitch("empresas")}
        className={`relative z-10 w-fit h-8 flex-shrink-0 rounded-full px-5 text-xs font-bold transition-colors duration-300 ${
          selected === "empresas" ? "text-surface" : "text-text-secondary hover:text-innovation"
        }`}
      >
        {selected === "empresas" && (
          <motion.span
            layoutId="roleSwitch"
            className="absolute inset-0 h-full w-full rounded-full bg-innovation shadow-sm"
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        )}
        <span className="relative">Para Empresas</span>
      </button>
    </div>
  </div>
);

const BooleanIcon = ({ value, isCandidato }: { value: boolean; isCandidato: boolean }) => {
  if (value) {
    return <Check strokeWidth={3} className={`mx-auto h-3.5 w-3.5 ${isCandidato ? "text-primary" : "text-innovation"}`} />;
  }
  return <X strokeWidth={2} className="mx-auto h-3.5 w-3.5 text-error/40" />;
};

export default function PricingSection() {
  const [userType, setUserType] = useState<"candidatos" | "empresas">("candidatos");
  const [isYearly, setIsYearly] = useState(false);
  const pricingRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({ y: 0, opacity: 1, filter: "blur(0px)", transition: { delay: i * 0.1, duration: 0.4 } }),
    hidden: { filter: "blur(8px)", y: 15, opacity: 0 },
  };

  const currentPlans = pricingData[userType];
  const currentTable = comparisonData[userType];
  const isCandidato = userType === "candidatos";

  return (
    <section  id="precios" className="px-4 py-12 md:py-16 min-h-screen flex flex-col items-center mx-auto relative bg-background overflow-hidden" ref={pricingRef}>
      {/* Fondo Premium Sutil */}
      <div 
        className={`absolute top-[-10%] left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[300px] rounded-[100%] blur-[100px] pointer-events-none transition-colors duration-700 ${
          isCandidato ? "bg-primary/10" : "bg-innovation/10"
        }`} 
      />

      {/* HEADER */}
      <div className="relative z-10 text-center mb-5 max-w-2xl mx-auto">
        <TimelineContent as="h2" animationNum={0} timelineRef={pricingRef} customVariants={revealVariants} className="text-2xl sm:text-3xl font-extrabold text-primary-dark tracking-tight mb-1.5">
          Planes y Precios
        </TimelineContent>
        <TimelineContent as="p" animationNum={1} timelineRef={pricingRef} customVariants={revealVariants} className="text-xs sm:text-sm text-text-secondary sm:w-[80%] mx-auto">
          Soluciones escalables diseñadas para potenciar tu crecimiento.
        </TimelineContent>
      </div>

      <TimelineContent as="div" animationNum={2} timelineRef={pricingRef} customVariants={revealVariants}>
        <PricingSwitch selected={userType} onSwitch={setUserType} />
      </TimelineContent>

      {/* TARJETAS DE PRECIOS */}
      <div className="grid md:grid-cols-3 max-w-[900px] gap-4 md:gap-5 mx-auto relative z-10 w-full items-start">
        {currentPlans.map((plan, index) => (
          <TimelineContent key={`${userType}-${plan.name}`} as="div" animationNum={3 + index} timelineRef={pricingRef} customVariants={revealVariants} className={plan.popular ? "md:-mt-3" : ""}>
            <Card className={`relative flex flex-col h-full min-h-[340px] transition-all duration-300 rounded-[1rem] ${
              plan.popular
                ? `border bg-surface shadow-lg z-10 overflow-visible ${isCandidato ? "shadow-primary/10 border-primary/30" : "shadow-innovation/10 border-innovation/30"}`
                : `border border-border/80 bg-surface/80 shadow-sm hover:shadow-md transition-colors ${isCandidato ? "hover:border-primary/20" : "hover:border-innovation/20"}`
            }`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className={`flex items-center gap-1 text-surface px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm transition-colors duration-300 ${isCandidato ? "bg-primary" : "bg-innovation"}`}>
                    <Sparkles size={10} /> Popular
                  </span>
                </div>
              )}

              <CardHeader className="text-center pb-0 pt-6 px-4">
                <h3 className={`text-base font-bold mb-0.5 transition-colors duration-300 ${plan.popular ? (isCandidato ? "text-primary" : "text-innovation") : "text-primary-dark"}`}>
                  {plan.name}
                </h3>
                
                <div className="flex items-end justify-center text-primary-dark my-1.5">
                  <span className={`text-xl font-bold mb-1 mr-0.5 transition-colors duration-300 ${isCandidato ? "text-primary" : "text-innovation"}`}>$</span>
                  <NumberFlow value={isYearly ? plan.priceYearly : plan.priceMonthly} className="text-4xl font-extrabold tracking-tighter leading-none" />
                  <span className="text-text-secondary text-[11px] ml-1 font-medium mb-1.5">/{isYearly ? "año" : "mes"}</span>
                </div>
                <p className="text-[12px] leading-tight text-text-secondary h-[32px] px-1">{plan.description}</p>
              </CardHeader>

              <CardContent className="flex-grow flex flex-col pt-3 px-4 pb-4">
                <ul className="space-y-2.5 text-[12px] font-medium py-3 flex-grow border-t border-border/50">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2">
                      <span className={`flex-shrink-0 rounded-full p-0.5 transition-colors duration-300 ${isCandidato ? "bg-primary/10" : "bg-innovation/10"}`}>
                        <Check strokeWidth={3} className={`h-2.5 w-2.5 transition-colors duration-300 ${isCandidato ? "text-primary" : "text-innovation"}`} />
                      </span>
                      <span className="text-foreground/90">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-2 w-full">
                  <ReclutameButton
                    href="/registro"
                    variant={plan.popular ? "primaryRounded" : "outline"}
                    size="sm"
                    className={`w-full text-xs py-1.5 ${
                      plan.popular 
                        ? isCandidato ? "bg-primary" : "bg-innovation hover:bg-innovation/90 border-innovation"
                        : isCandidato ? "hover:text-primary hover:border-primary" : "hover:text-innovation hover:border-innovation"
                    }`}
                  >
                    {plan.buttonText}
                  </ReclutameButton>
                </div>
              </CardContent>
            </Card>
          </TimelineContent>
        ))}
      </div>

  

      {/* TABLA DE COMPARACIÓN */}
      <TimelineContent as="div" animationNum={7} timelineRef={pricingRef} customVariants={revealVariants} className="mt-12 w-full max-w-[900px] mx-auto relative z-10">
        <div className="text-center mb-4">
          <h3 className="text-lg font-bold text-primary-dark">Comparación Detallada</h3>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border/60 shadow-sm bg-surface scrollbar-hide">
          <table className="w-full text-left text-[12px] min-w-[600px]">
            <thead className="bg-primary-dark text-surface">
              <tr>
                <th className="py-3 px-5 font-semibold w-1/3 border-r border-white/5">Características</th>
                <th className="py-3 px-5 font-semibold text-center w-[22%] border-r border-white/5 opacity-90">Freemium</th>
                <th className="py-3 px-5 font-semibold text-center w-[22%] border-r border-white/5 bg-white/5">Pro</th>
                <th className="py-3 px-5 font-semibold text-center w-[22%] bg-white/5">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {currentTable.map((row, i) => (
                <tr key={i} className="hover:bg-background/50 transition-colors group">
                  <td className="py-2.5 px-5 font-medium text-primary-dark border-r border-border/50">{row.feature}</td>
                  
                  <td className="py-2.5 px-5 text-center text-text-secondary border-r border-border/50">
                    {typeof row.free === "boolean" ? <BooleanIcon value={row.free} isCandidato={isCandidato} /> : row.free}
                  </td>
                  
                  <td className={`py-2.5 px-5 text-center font-medium border-r border-border/50 transition-colors ${
                    isCandidato ? "bg-primary/5 group-hover:bg-primary/10 text-primary-dark" : "bg-innovation/5 group-hover:bg-innovation/10 text-primary-dark"
                  }`}>
                    {typeof row.pro === "boolean" ? <BooleanIcon value={row.pro} isCandidato={isCandidato} /> : row.pro}
                  </td>
                  
                  <td className={`py-2.5 px-5 text-center font-medium transition-colors ${
                    isCandidato ? "bg-primary/5 group-hover:bg-primary/10 text-primary-dark" : "bg-innovation/5 group-hover:bg-innovation/10 text-primary-dark"
                  }`}>
                    {typeof row.premium === "boolean" ? <BooleanIcon value={row.premium} isCandidato={isCandidato} /> : row.premium}
                  </td>
                </tr>
              ))}
              
              {/* Fila final resumen precio */}
              <tr className={`font-bold border-t-2 border-border transition-colors duration-300 ${isCandidato ? "text-primary bg-primary/5" : "text-innovation bg-innovation/5"}`}>
                <td className="py-3 px-5 border-r border-border/50 text-primary-dark">Precio {isYearly ? "Anual" : "Mensual"}</td>
                <td className="py-3 px-5 text-center border-r border-border/50 text-text-secondary">$0</td>
                <td className="py-3 px-5 text-center border-r border-border/50">${isYearly ? currentPlans[1].priceYearly : currentPlans[1].priceMonthly}</td>
                <td className="py-3 px-5 text-center">${isYearly ? currentPlans[2].priceYearly : currentPlans[2].priceMonthly}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </TimelineContent>
    </section>
  );
}