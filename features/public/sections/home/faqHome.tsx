"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, ShieldCheck, CreditCard, Lock, Loader2, CheckCircle2 } from "lucide-react";

// --- DATOS DINÁMICOS: PREGUNTAS FRECUENTES ---
const faqsData = {
  candidatos: [
    {
      question: "¿Es totalmente gratis usar la plataforma?",
      answer: "Sí, el plan Freemium es 100% gratis para siempre. Ofrecemos planes Pro y Premium con herramientas avanzadas para destacar tu perfil más rápido.",
    },
    {
      question: "¿Cómo funciona la mejora de CV con IA?",
      answer: "Nuestro algoritmo analiza tu experiencia y sugiere palabras clave, métricas y formatos específicos para aumentar tu compatibilidad con las vacantes ideales.",
    },
    {
      question: "¿Quién puede ver mi perfil y mis datos personales?",
      answer: "Tu privacidad es prioridad. Solo las empresas a las que te postulas o con las que haces 'Match' podrán acceder a tu información de contacto.",
    },
    {
      question: "¿Qué es el 'Swipe matching'?",
      answer: "Es una herramienta rápida donde puedes descartar o aceptar vacantes. Si a la empresa también le interesa tu perfil, ¡se genera una conexión inmediata!",
    },
    {
      question: "¿Cómo me preparan para las entrevistas?",
      answer: "El plan Premium incluye un simulador con IA que te hace preguntas reales basadas en la vacante a la que aplicaste y te da retroalimentación para mejorar.",
    },
    {
      question: "¿Puedo cancelar mi suscripción Premium?",
      answer: "Absolutamente. Puedes cancelar en cualquier momento desde tu panel de configuración sin contratos forzosos ni penalizaciones.",
    },
  ],
  empresas: [
    {
      question: "¿Cuántas vacantes puedo publicar gratis?",
      answer: "Con el plan Freemium puedes mantener hasta 3 vacantes activas de forma simultánea, ideal para probar la efectividad de nuestra red de talentos.",
    },
    {
      question: "¿Cómo me ayuda la IA a filtrar candidatos?",
      answer: "Nuestra IA analiza los CVs recibidos y te muestra un porcentaje exacto de compatibilidad, destacando a los mejores talentos para que no pierdas tiempo.",
    },
    {
      question: "¿Emiten facturas (CFDI) para mi empresa?",
      answer: "Sí, todos nuestros planes de pago incluyen facturación electrónica automática deducible de impuestos de acuerdo a las normativas vigentes.",
    },
    {
      question: "¿Puedo cambiar de plan si mi reclutamiento crece?",
      answer: "Por supuesto. Puedes escalar al plan Pro o Enterprise en cualquier momento. El sistema ajustará el costo automáticamente por el tiempo restante.",
    },
    {
      question: "¿Qué incluye el soporte prioritario?",
      answer: "Recibirás atención directa por chat y correo en menos de 2 horas, además de asistencia técnica para optimizar el alcance de tus publicaciones.",
    },
    {
      question: "¿Cómo funcionan las entrevistas virtuales?",
      answer: "Los planes Pro y Enterprise incluyen una sala virtual integrada en la plataforma, permitiéndote entrevistar candidatos sin salir del sistema.",
    },
  ],
};

// --- SUB-COMPONENTE: ACORDEÓN ---
const AccordionItem = ({ faq, isOpen, onToggle, isCandidato }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`border rounded-[0.85rem] transition-all duration-300 overflow-hidden cursor-pointer shadow-sm hover:shadow-md ${
        isOpen 
          ? isCandidato ? "bg-surface border-primary/40 shadow-primary/5" : "bg-surface border-innovation/40 shadow-innovation/5"
          : isCandidato ? "bg-surface border-border hover:border-primary/40" : "bg-surface border-border hover:border-innovation/40"
      }`}
      onClick={onToggle}
    >
      <div className="flex items-center justify-between p-3.5">
        <div className="flex items-center gap-2">
          <HelpCircle size={15} className={`flex-shrink-0 transition-colors duration-300 ${
            isOpen ? (isCandidato ? "text-primary" : "text-innovation") : "text-text-secondary"
          }`} />
          <h4 className={`text-[12.5px] font-bold leading-tight transition-colors duration-300 ${
            isOpen ? "text-primary-dark" : "text-primary-dark/80"
          }`}>
            {faq.question}
          </h4>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className={`flex-shrink-0 ml-2 ${isOpen ? (isCandidato ? "text-primary" : "text-innovation") : "text-text-secondary"}`}
        >
          <ChevronDown size={14} />
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="px-4 sm:px-9"
          >
            <p className="text-[11.5px] leading-relaxed text-text-secondary pb-3.5 pt-1 border-t border-border/50">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// --- COMPONENTE PRINCIPAL ---
export default function FaqAndPayment() {
  const [userType, setUserType] = useState<"candidatos" | "empresas">("candidatos");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "paypal">("stripe");
  
  // Estados de la simulación
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [cardData, setCardData] = useState({ number: "", expiry: "", cvc: "", name: "" });

  const isCandidato = userType === "candidatos";
  const currentFaqs = faqsData[userType];

  // Funciones para formatear los inputs
  const handleCardNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, ""); 
    val = val.replace(/(.{4})/g, "$1 ").trim(); 
    setCardData({ ...cardData, number: val });
  };

  const handleExpiry = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 2) val = val.slice(0, 2) + "/" + val.slice(2, 4); 
    setCardData({ ...cardData, expiry: val });
  };

  const handleCVC = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardData({ ...cardData, cvc: e.target.value.replace(/\D/g, "") });
  };

  const isFormValid = cardData.number.length >= 19 && cardData.expiry.length === 5 && cardData.cvc.length >= 3 && cardData.name.trim().length > 3;

  const handleSimulatePayment = () => {
    if (isProcessing || paymentSuccess) return;
    setIsProcessing(true);
    
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      
      setTimeout(() => {
        setPaymentSuccess(false);
        setCardData({ number: "", expiry: "", cvc: "", name: "" });
      }, 3000);
    }, 2000);
  };

  return (
    <section className="bg-background px-4 py-10 relative overflow-hidden">
      
    
      {/* 1. SECCIÓN: PREGUNTAS FRECUENTES */}
      <div className="max-w-[850px] mx-auto mb-1 relative z-10">
        <motion.div initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-extrabold text-primary-dark mb-1.5">
            Preguntas Frecuentes
          </h2>
          <p className="text-[12px] text-text-secondary">
            Resolvemos las dudas principales para {isCandidato ? "potenciar tu carrera" : "optimizar tu reclutamiento"}.
          </p>
        </motion.div>

        <div className="flex justify-center mb-10 relative z-20">
        <div className="relative mx-auto flex w-fit rounded-full bg-surface border border-border p-1 shadow-sm">
          <button
            onClick={() => { setUserType("candidatos"); setOpenIndex(0); }}
            className={`relative z-10 w-fit h-8 rounded-full px-5 text-[11px] font-bold transition-colors duration-300 ${
              isCandidato ? "text-surface" : "text-text-secondary hover:text-primary"
            }`}
          >
            {isCandidato && (
              <motion.span layoutId="faqSwitch" className="absolute inset-0 h-full w-full rounded-full bg-primary shadow-sm" transition={{ type: "spring", stiffness: 500, damping: 30 }} />
            )}
            <span className="relative">Candidatos</span>
          </button>

          <button
            onClick={() => { setUserType("empresas"); setOpenIndex(0); }}
            className={`relative z-10 w-fit h-8 flex-shrink-0 rounded-full px-5 text-[11px] font-bold transition-colors duration-300 ${
              !isCandidato ? "text-surface" : "text-text-secondary hover:text-innovation"
            }`}
          >
            {!isCandidato && (
              <motion.span layoutId="faqSwitch" className="absolute inset-0 h-full w-full rounded-full bg-innovation shadow-sm" transition={{ type: "spring", stiffness: 500, damping: 30 }} />
            )}
            <span className="relative">Empresas</span>
          </button>
        </div>
      </div>

        <div key={userType} className="grid md:grid-cols-2 gap-3 items-start">
          <div className="flex flex-col gap-3">
            {currentFaqs.filter((_, i) => i % 2 === 0).map((faq, index) => {
              const actualIndex = index * 2;
              return <AccordionItem key={actualIndex} faq={faq} isOpen={openIndex === actualIndex} onToggle={() => setOpenIndex(openIndex === actualIndex ? null : actualIndex)} isCandidato={isCandidato} />;
            })}
          </div>
          <div className="flex flex-col gap-3">
            {currentFaqs.filter((_, i) => i % 2 !== 0).map((faq, index) => {
              const actualIndex = index * 2 + 1;
              return <AccordionItem key={actualIndex} faq={faq} isOpen={openIndex === actualIndex} onToggle={() => setOpenIndex(openIndex === actualIndex ? null : actualIndex)} isCandidato={isCandidato} />;
            })}
          </div>
        </div>
      </div>

      {/* 2. SECCIÓN: MÉTODOS DE PAGO */}
      <div className="max-w-[750px] mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-surface rounded-[1.25rem] border border-border shadow-md overflow-hidden flex flex-col md:flex-row"
        >
          {/* Información */}
          <div className="flex-1 p-6 flex flex-col justify-center border-b md:border-b-0 md:border-r border-border/50 bg-background/40">
            <h3 className="text-base font-extrabold text-primary-dark mb-1.5">
              Pago 100% Seguro
            </h3>
            <p className="text-[11.5px] text-text-secondary leading-relaxed mb-5">
              Tus datos están protegidos. Procesamos los pagos a través de infraestructuras globales de máxima seguridad.
            </p>

            <div className="flex items-center gap-2 mb-6 opacity-80">
              <span className="h-6 w-9 border border-border/80 bg-surface rounded flex items-center justify-center text-[8px] font-extrabold text-[#1A1F71] shadow-sm">VISA</span>
              <span className="h-6 w-9 border border-border/80 bg-surface rounded flex items-center justify-center text-[8px] font-extrabold text-[#EB001B] shadow-sm">MC</span>
              <span className="h-6 w-9 border border-border/80 bg-surface rounded flex items-center justify-center text-[8px] font-extrabold text-[#2E77BC] shadow-sm">AMEX</span>
              <span className="h-6 w-auto px-2 border border-border/80 bg-surface rounded flex items-center justify-center text-[9px] font-bold text-[#003087] italic shadow-sm">PayPal</span>
            </div>

            <div className={`border rounded-lg p-3 flex items-start gap-2.5 transition-colors duration-300 ${isCandidato ? "bg-primary/5 border-primary/10" : "bg-innovation/5 border-innovation/10"}`}>
              <ShieldCheck className={`shrink-0 mt-0.5 transition-colors duration-300 ${isCandidato ? "text-primary" : "text-innovation"}`} size={15} />
              <p className="text-[10.5px] font-medium text-primary-dark leading-tight">
                Encriptación AES-256. Infraestructura certificada por <span className="font-bold text-[#635BFF]">Stripe</span> y <span className="font-bold text-[#003087]">PayPal</span>.
              </p>
            </div>
          </div>

          {/* Formulario Interactivo */}
          <div className="flex-[1.1] p-6 bg-surface">
            <div className="flex p-1 bg-background border border-border rounded-lg mb-5">
              <button 
                onClick={() => { setPaymentMethod("stripe"); setPaymentSuccess(false); }}
                className={`flex-1 py-1.5 text-[11px] font-bold rounded-md transition-all ${paymentMethod === "stripe" ? "bg-surface shadow-sm border border-border/50 text-[#635BFF]" : "text-text-secondary hover:text-primary-dark"}`}
              >
                Tarjeta (Stripe)
              </button>
              <button 
                onClick={() => { setPaymentMethod("paypal"); setPaymentSuccess(false); }}
                className={`flex-1 py-1.5 text-[11px] font-bold rounded-md transition-all ${paymentMethod === "paypal" ? "bg-surface shadow-sm border border-border/50 text-[#003087]" : "text-text-secondary hover:text-primary-dark"}`}
              >
                PayPal
              </button>
            </div>

            <AnimatePresence mode="wait">
              {paymentMethod === "stripe" ? (
                <motion.div key="stripe" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.2 }} className="space-y-3 relative">
                  <AnimatePresence>
                    {paymentSuccess && (
                      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-10 bg-surface/90 backdrop-blur-sm flex flex-col items-center justify-center rounded-lg border border-success/30 shadow-sm">
                        <CheckCircle2 className="text-success mb-2" size={32} />
                        <p className="text-success font-bold text-sm">¡Pago Simulado Exitoso!</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div>
                    <label className="block text-[10px] font-bold text-text-secondary mb-1">Datos de la tarjeta</label>
                    <div className="flex items-center bg-background border border-border/80 rounded-md px-3 h-8 shadow-sm focus-within:border-[#635BFF] focus-within:ring-1 focus-within:ring-[#635BFF]/30 transition-all overflow-hidden">
                      <CreditCard size={13} className="text-text-secondary/60 mr-2 shrink-0" />
                      <input type="text" placeholder="1234 5678 9012 3456" value={cardData.number} onChange={handleCardNumber} className="w-full bg-transparent text-[11px] text-foreground focus:outline-none border-r border-border/50 mr-2 placeholder:text-text-secondary/50" maxLength={19} />
                      <input type="text" placeholder="MM/AA" value={cardData.expiry} onChange={handleExpiry} className="w-12 bg-transparent text-[11px] text-foreground text-center focus:outline-none border-r border-border/50 mr-2 shrink-0 placeholder:text-text-secondary/50" maxLength={5} />
                      <input type="text" placeholder="CVC" value={cardData.cvc} onChange={handleCVC} className="w-8 bg-transparent text-[11px] text-foreground text-center focus:outline-none shrink-0 placeholder:text-text-secondary/50" maxLength={4} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-text-secondary mb-1">Nombre en la tarjeta</label>
                    <input type="text" placeholder="Ej. Juan Pérez" value={cardData.name} onChange={(e) => setCardData({...cardData, name: e.target.value})} className="w-full h-8 bg-background border border-border/80 rounded-md px-3 text-[11px] text-foreground focus:outline-none focus:border-[#635BFF] focus:ring-1 focus:ring-[#635BFF]/30 shadow-sm transition-all placeholder:text-text-secondary/50" />
                  </div>

                  <button 
                    onClick={handleSimulatePayment} disabled={!isFormValid || isProcessing}
                    className={`w-full mt-3 flex items-center justify-center gap-1.5 text-white font-bold text-[12px] py-2 rounded-md transition-all h-9 ${
                      isFormValid ? "bg-[#635BFF] shadow-md shadow-[#635BFF]/20 hover:bg-[#635BFF]/90 active:scale-[0.98] cursor-pointer" : "bg-text-secondary/40 cursor-not-allowed"
                    }`}
                  >
                    {isProcessing ? <Loader2 size={14} className="animate-spin" /> : <><Lock size={12} /> Pagar de forma segura</>}
                  </button>
                </motion.div>
              ) : (
                <motion.div key="paypal" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }} className="relative flex flex-col items-center justify-center h-[164px] border border-dashed border-border rounded-lg bg-background/50 overflow-hidden">
                  <AnimatePresence>
                    {paymentSuccess && (
                      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-10 bg-surface/90 backdrop-blur-sm flex flex-col items-center justify-center rounded-lg">
                        <CheckCircle2 className="text-[#003087] mb-2" size={32} />
                        <p className="text-[#003087] font-bold text-sm">Conexión Simulada</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <p className="text-[11px] text-text-secondary mb-4 text-center px-6">Serás redirigido a PayPal para completar tu compra de forma segura.</p>
                  <button onClick={handleSimulatePayment} disabled={isProcessing} className="w-[80%] flex items-center justify-center gap-1.5 bg-[#FFC439] text-[#003087] font-extrabold italic text-[13px] py-2 rounded-full shadow-sm hover:brightness-95 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed h-9">
                    {isProcessing ? <Loader2 size={14} className="animate-spin text-[#003087]" /> : "PayPal"}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="text-center text-[9px] text-text-secondary/60 mt-3">
              * Esto es una simulación interactiva. No se procesan datos reales.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}