"use client";

export function DashboardHeroIllustration() {
  return (
    <div className="relative mt-6 flex items-center justify-center w-full lg:mt-0">
      <style>{`
        /* 1. ANIMACIONES BASE (Optimizadas para GPU) */
        @keyframes dhiFadeInUp {
          from { opacity: 0; transform: translateY(15px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes dhiFadeInLeft {
          from { opacity: 0; transform: translateX(-15px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes dhiDrawBar {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        @keyframes dhiDrawStroke {
          from { stroke-dashoffset: 226; } 
          to   { stroke-dashoffset: 45; }  
        }
        @keyframes dhiDrawBarVertical {
          from { transform: scaleY(0); transform-origin: bottom; }
          to   { transform: scaleY(1); transform-origin: bottom; }
        }
        @keyframes dhiPulseOpacity {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(1.1); }
        }
        @keyframes dhiFloatFinal {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        /* 🔥 NUEVAS ANIMACIONES DEL ROBOT IA 🔥 */
        @keyframes dhiRobotMove {
          0%   { transform: translate(280px, 550px); opacity: 0; } /* Entra desde abajo */
          8%   { transform: translate(165px, 126px); opacity: 1; } /* Viaja a Ana Vargas */
          12%  { transform: translate(165px, 126px) scale(0.8); }  /* Hace CLIC (1.2s: Inician barras) */
          16%  { transform: translate(165px, 126px) scale(1); }
          25%  { transform: translate(449px, 155px); }             /* Viaja al Donut Chart */
          28%  { transform: translate(449px, 155px) scale(0.8); }  /* Hace CLIC (2.8s: Termina Donut) */
          32%  { transform: translate(449px, 155px) scale(1); }
          42%  { transform: translate(460px, 470px); }             /* Viaja al botón "Ver Perfil" */
          46%  { transform: translate(460px, 470px) scale(0.8); }  /* Hace CLIC */
          50%  { transform: translate(460px, 470px) scale(1); }
          70%  { transform: translate(460px, 470px); opacity: 1; } /* Se queda esperando un poco */
          85%  { transform: translate(280px, 550px); opacity: 0; } /* Sale por abajo */
          100% { transform: translate(280px, 550px); opacity: 0; }
        }
        
        @keyframes dhiRobotSpin {
          100% { transform: rotate(360deg); }
        }

        /* 2. CLASES UTILITARIAS DE ANIMACIÓN */
        .dhi-entry { animation: dhiFadeInUp 600ms ease-out both; }
        .dhi-candidate { animation: dhiFadeInLeft 500ms ease-out both; }
        .dhi-bar-draw { animation: dhiDrawBar 800ms cubic-bezier(0.34, 1.56, 0.64, 1) both; transform-origin: left; }
        .dhi-stroke-draw { animation: dhiDrawStroke 1200ms ease-out both; }
        .dhi-bar-v-draw { animation: dhiDrawBarVertical 600ms ease-out both; }
        .dhi-pulse { animation: dhiPulseOpacity 2s ease-in-out infinite; transform-origin: center; }
        .dhi-final-float { animation: dhiFloatFinal 4s ease-in-out infinite; }

        /* Clases del Robot */
        .ai-robot-agent { animation: dhiRobotMove 10s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .ai-robot-ring { animation: dhiRobotSpin 4s linear infinite; transform-origin: center; }

        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
      `}</style>

      <div className="w-full max-w-[600px] px-4 sm:px-0">
        <svg
          className="w-full h-auto drop-shadow-2xl"
          viewBox="0 0 560 520"
          role="img"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Dashboard de reclutamiento IA de Reclútame"
        >
          <defs>
            <linearGradient id="dhi-barBlue" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#60A5FA" />
            </linearGradient>
            <linearGradient id="dhi-barCyan" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#5EEAD4" />
            </linearGradient>
            <linearGradient id="dhi-barGreen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#86EFAC" />
            </linearGradient>
            <linearGradient id="dhi-avatarA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E40AF" />
            </linearGradient>
            <linearGradient id="dhi-avatarB" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="dhi-avatarC" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
            <linearGradient id="dhi-matchRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            
            <filter id="dhi-softShadow" x="-8%" y="-8%" width="120%" height="135%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#0F172A" floodOpacity="0.08" />
            </filter>
            <filter id="dhi-subtleShadow" x="-8%" y="-8%" width="120%" height="130%">
              <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#0F172A" floodOpacity="0.06" />
            </filter>
            {/* Sombra brillante para el robot IA */}
            <filter id="dhi-glowRobot" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#14B8A6" floodOpacity="0.6" />
            </filter>
          </defs>

          {/* FONDOS */}
          <ellipse cx="490" cy="70" rx="100" ry="85" fill="#2563EB" fillOpacity="0.05" />
          <ellipse cx="80" cy="420" rx="75" ry="65" fill="#14B8A6" fillOpacity="0.05" />

          {/* MAIN DASHBOARD CARD */}
          <g className="dhi-entry" style={{ animationDelay: '0ms' }}>
            <rect x="30" y="20" width="500" height="350" rx="16" fill="#FFFFFF" fillOpacity="0.95" filter="url(#dhi-softShadow)" stroke="#E5E7EB" strokeWidth="1" />
            <path d="M30 36C30 27.1634 37.1634 20 46 20H514C522.837 20 530 27.1634 530 36V66H30V36Z" fill="#0F172A" />
            <text x="280" y="47" textAnchor="middle" fill="#FFFFFF" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="600" letterSpacing="0.5">
              Panel de Reclutamiento IA · Reclútame
            </text>

            {/* COLUMNA IZQUIERDA */}
            <g className="dhi-entry" style={{ animationDelay: '200ms' }}>
                <text x="48" y="88" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="700" letterSpacing="0.5">CANDIDATOS DESTACADOS</text>
            </g>

            <g className="dhi-candidate" style={{ animationDelay: '400ms' }}>
                <rect x="42" y="98" width="152" height="64" rx="10" fill="#FFFFFF" filter="url(#dhi-subtleShadow)" stroke="#E5E7EB" strokeWidth="1" />
                <circle cx="66" cy="126" r="16" fill="url(#dhi-avatarA)" />
                <text x="66" y="130" textAnchor="middle" fill="#FFFFFF" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700">AV</text>
                <text x="90" y="119" fill="#111827" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700">Ana Vargas</text>
                <text x="90" y="132" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="9">Diseñadora UX/UI</text>
                <text x="180" y="122" textAnchor="middle" fill="#F59E0B" fontFamily="system-ui, sans-serif" fontSize="14">★</text>
            </g>

            <g className="dhi-candidate" style={{ animationDelay: '600ms' }}>
                <rect x="42" y="170" width="152" height="64" rx="10" fill="#FFFFFF" filter="url(#dhi-subtleShadow)" stroke="#E5E7EB" strokeWidth="1" />
                <circle cx="66" cy="198" r="16" fill="url(#dhi-avatarB)" />
                <text x="66" y="202" textAnchor="middle" fill="#FFFFFF" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700">LM</text>
                <text x="90" y="191" fill="#111827" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700">Luis Méndez</text>
                <text x="90" y="204" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="9">Dev Full Stack</text>
            </g>

            <g className="dhi-candidate" style={{ animationDelay: '800ms' }}>
                <rect x="42" y="242" width="152" height="64" rx="10" fill="#FFFFFF" filter="url(#dhi-subtleShadow)" stroke="#E5E7EB" strokeWidth="1" />
                <circle cx="66" cy="270" r="16" fill="url(#dhi-avatarC)" />
                <text x="66" y="274" textAnchor="middle" fill="#FFFFFF" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700">SM</text>
                <text x="90" y="263" fill="#111827" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700">Sara Morales</text>
                <text x="90" y="276" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="9">Data Scientist</text>
            </g>

            {/* COLUMNA CENTRAL */}
            <g className="dhi-entry" style={{ animationDelay: '1000ms' }}>
                <text x="212" y="88" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="700" letterSpacing="0.5">ANÁLISIS DE CV</text>
                <rect x="206" y="98" width="168" height="140" rx="10" fill="#FFFFFF" filter="url(#dhi-subtleShadow)" stroke="#E5E7EB" strokeWidth="1" />
                <text x="220" y="118" fill="#111827" fontFamily="system-ui, sans-serif" fontSize="10" fontWeight="600">Habilidades técnicas</text>

                <text x="220" y="134" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="8.5">React / Next.js</text>
                <rect x="220" y="138" width="130" height="4" rx="2" fill="#F8FAFC" />
                <rect x="220" y="138" width="114" height="4" rx="2" fill="url(#dhi-barBlue)" className="dhi-bar-draw" style={{ animationDelay: '1200ms' }} />
                
                <text x="220" y="156" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="8.5">Python / ML</text>
                <rect x="220" y="160" width="130" height="4" rx="2" fill="#F8FAFC" />
                <rect x="220" y="160" width="99" height="4" rx="2" fill="url(#dhi-barCyan)" className="dhi-bar-draw" style={{ animationDelay: '1400ms' }} />
                
                <text x="220" y="178" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="8.5">Liderazgo</text>
                <rect x="220" y="182" width="130" height="4" rx="2" fill="#F8FAFC" />
                <rect x="220" y="182" width="124" height="4" rx="2" fill="url(#dhi-barGreen)" className="dhi-bar-draw" style={{ animationDelay: '1600ms' }} />

                <rect x="206" y="246" width="168" height="60" rx="10" fill="#FFFFFF" filter="url(#dhi-subtleShadow)" stroke="#E5E7EB" strokeWidth="1" />
                <text x="220" y="264" fill="#111827" fontFamily="system-ui, sans-serif" fontSize="10" fontWeight="600">Próximas entrevistas</text>
                <circle cx="224" cy="278" r="4" fill="#2563EB" className="dhi-pulse" style={{ animationDelay: '0s' }}/>
                <text x="234" y="281" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="8.5">Ana V. - Hoy 15:00</text>
                <circle cx="224" cy="292" r="4" fill="#14B8A6" className="dhi-pulse" style={{ animationDelay: '0.5s' }}/>
                <text x="234" y="295" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="8.5">Luis M. - Mañana</text>
            </g>

            {/* COLUMNA DERECHA */}
            <g className="dhi-entry" style={{ animationDelay: '1800ms' }}>
                <text x="396" y="88" textAnchor="middle" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="700" letterSpacing="0.5">COMPATIBILIDAD IA</text>

                <rect x="384" y="98" width="130" height="120" rx="10" fill="#FFFFFF" filter="url(#dhi-subtleShadow)" stroke="#E5E7EB" strokeWidth="1" />
                <circle cx="449" cy="155" r="36" fill="none" stroke="#F8FAFC" strokeWidth="8" />
                <circle cx="449" cy="155" r="36" fill="none" stroke="url(#dhi-matchRing)" strokeWidth="8"
                  strokeDasharray="226" strokeDashoffset="226" strokeLinecap="round"
                  transform="rotate(-90 449 155)" className="dhi-stroke-draw" style={{ animationDelay: '2000ms' }} />
                
                <g className="dhi-entry" style={{ animationDelay: '2800ms' }}>
                    <text x="449" y="153" textAnchor="middle" fill="#0F172A" fontFamily="system-ui, sans-serif" fontSize="20" fontWeight="800">92%</text>
                    <text x="449" y="166" textAnchor="middle" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="8">Global Match</text>
                </g>

                <rect x="384" y="226" width="130" height="80" rx="10" fill="#FFFFFF" filter="url(#dhi-subtleShadow)" stroke="#E5E7EB" strokeWidth="1" />
                <text x="398" y="243" fill="#111827" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="600">Contrataciones</text>
                <line x1="404" y1="285" x2="494" y2="285" stroke="#E5E7EB" strokeWidth="1" />
                
                <rect x="407" y="272" width="10" height="13" rx="2" fill="#64748B" opacity="0.4" className="dhi-bar-v-draw" style={{ animationDelay: '2200ms' }}/>
                <rect x="421" y="266" width="10" height="19" rx="2" fill="#64748B" opacity="0.6" className="dhi-bar-v-draw" style={{ animationDelay: '2300ms' }}/>
                <rect x="435" y="259" width="10" height="26" rx="2" fill="#14B8A6" className="dhi-bar-v-draw" style={{ animationDelay: '2400ms' }}/>
                <rect x="449" y="262" width="10" height="23" rx="2" fill="#2563EB" opacity="0.8" className="dhi-bar-v-draw" style={{ animationDelay: '2500ms' }}/>
                <rect x="463" y="252" width="10" height="33" rx="2" fill="#2563EB" className="dhi-bar-v-draw" style={{ animationDelay: '2600ms' }}/>
                <rect x="477" y="248" width="10" height="37" rx="2" fill="#0F172A" className="dhi-bar-v-draw" style={{ animationDelay: '2700ms' }}/>
            </g>

            {/* BOTTOM STATS */}
            <g className="dhi-entry" style={{ animationDelay: '3000ms' }}>
                <rect x="42" y="322" width="476" height="32" rx="8" fill="#F8FAFC" stroke="#E5E7EB" strokeWidth="1" />
                <text x="112" y="342" textAnchor="middle" fill="#0F172A" fontFamily="system-ui, sans-serif" fontSize="12" fontWeight="800">2,847</text>
                <text x="183" y="341" textAnchor="middle" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="9">candidatos</text>
                <text x="268" y="342" textAnchor="middle" fill="#14B8A6" fontFamily="system-ui, sans-serif" fontSize="12" fontWeight="800">98.3%</text>
                <text x="320" y="341" textAnchor="middle" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="9">precisión IA</text>
                <text x="396" y="342" textAnchor="middle" fill="#2563EB" fontFamily="system-ui, sans-serif" fontSize="12" fontWeight="800">4.2 días</text>
                <text x="445" y="341" textAnchor="middle" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="9">tiempo de cierre</text>
            </g>
          </g>

          {/* CARDS FLOTANTES FINALIZADAS */}
          <g className="dhi-entry dhi-final-float" style={{ animationDelay: '3200ms' }}>
            <rect x="10" y="375" width="190" height="56" rx="12" fill="#FFFFFF" fillOpacity="0.95" filter="url(#dhi-subtleShadow)" stroke="#E5E7EB" strokeWidth="1" />
            <circle cx="38" cy="403" r="16" fill="#14B8A6" fillOpacity="0.1" />
            <path d="M38 393L32 402H38L36 411L44 400H38L38 393Z" fill="#14B8A6" />
            <text x="64" y="398" fill="#111827" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700">Nuevo match IA</text>
            <text x="64" y="413" fill="#64748B" fontFamily="system-ui, sans-serif" fontSize="9.5">Candidato ideal encontrado</text>
          </g>

          <g className="dhi-entry dhi-final-float" style={{ animationDelay: '3400ms, 3400ms' }}>
            <rect x="234" y="380" width="292" height="52" rx="12" fill="#FFFFFF" fillOpacity="0.95" filter="url(#dhi-subtleShadow)" stroke="#E5E7EB" strokeWidth="1" />
            <text x="250" y="400" fill="#111827" fontFamily="system-ui, sans-serif" fontSize="10" fontWeight="700">Pipeline de selección</text>
            <rect x="306" y="408" width="50" height="16" rx="4" fill="#2563EB" fillOpacity="0.1" />
            <text x="331" y="419" textAnchor="middle" fill="#2563EB" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="700">Entrevista</text>
            <rect x="426" y="408" width="50" height="16" rx="4" fill="#22C55E" fillOpacity="0.1" />
            <text x="451" y="419" textAnchor="middle" fill="#22C55E" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="700">Oferta ✓</text>
          </g>

          <g className="dhi-entry dhi-final-float" style={{ animationDelay: '3600ms' }}>
            <rect x="40" y="445" width="170" height="50" rx="12" fill="#FFFFFF" fillOpacity="0.95" filter="url(#dhi-subtleShadow)" stroke="#E5E7EB" strokeWidth="1" />
            <rect x="52" y="456" width="20" height="26" rx="4" fill="#F8FAFC" stroke="#E5E7EB" strokeWidth="1" />
            <line x1="56" y1="463" x2="68" y2="463" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="56" y1="468" x2="68" y2="468" stroke="#14B8A6" strokeWidth="1.5" strokeLinecap="round" />
            <text x="82" y="466" fill="#111827" fontFamily="system-ui, sans-serif" fontSize="10.5" fontWeight="700">CV procesado</text>
            <text x="82" y="480" fill="#22C55E" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="600">✓ Aprobado por IA</text>
          </g>

          <g className="dhi-entry dhi-final-float" style={{ animationDelay: '3800ms' }}>
            <rect x="234" y="445" width="292" height="50" rx="12" fill="#FFFFFF" fillOpacity="0.95" filter="url(#dhi-subtleShadow)" stroke="#E5E7EB" strokeWidth="1" />
            <circle cx="264" cy="470" r="16" fill="none" stroke="#2563EB" strokeWidth="4"
              strokeDasharray="100" strokeDashoffset="25" strokeLinecap="round"
              transform="rotate(-90 264 470)" />
            <text x="264" y="474" textAnchor="middle" fill="#0F172A" fontFamily="system-ui, sans-serif" fontSize="10" fontWeight="800">96%</text>
            <text x="296" y="464" fill="#111827" fontFamily="system-ui, sans-serif" fontSize="10" fontWeight="700">Score de Ana</text>
            <rect x="410" y="459" width="100" height="22" rx="6" fill="#0F172A" />
            <text x="460" y="473" textAnchor="middle" fill="#FFFFFF" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="600">Ver perfil</text>
          </g>

          {/* ───────────────────────────────────────────────────────── */}
          {/* 🤖 EL AGENTE / ROBOT IA (El "Cursor" que interactúa) 🤖 */}
          {/* ───────────────────────────────────────────────────────── */}
          <g className="ai-robot-agent" filter="url(#dhi-glowRobot)">
            {/* Halo de pulso externo */}
            <circle cx="0" cy="0" r="18" fill="#14B8A6" fillOpacity="0.15" className="dhi-pulse" />
            
            {/* Anillos giratorios de tecnología */}
            <g className="ai-robot-ring">
              <circle cx="0" cy="0" r="12" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="12 6" />
              <circle cx="0" cy="0" r="15" fill="none" stroke="#14B8A6" strokeWidth="1" strokeDasharray="4 8" opacity="0.6" />
            </g>

            {/* Núcleo del Robot/Cursor */}
            <path d="M -5 -5 L 12 5 L -2 8 Z" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="-1" cy="0" r="3" fill="#14B8A6" />
          </g>

        </svg>
      </div>
    </div>
  );
}