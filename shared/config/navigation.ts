export type Role = "candidato" | "empresa" | "reclutador" | "super-admin";

export type DashboardIconName =
  | "dashboard"
  | "user"
  | "briefcase"
  | "send"
  | "calendar"
  | "file"
  | "trophy"
  | "users"
  | "building"
  | "userCog"
  | "chart"
  | "creditCard"
  | "brain"
  | "tags"
  | "settings"
  | "listChecks"
  | "activity";

export type DashboardNavItem = {
  label: string;
  href: string;
  section: string;
  description: string;
  group: string;
  icon: DashboardIconName;
};

export type RoleConfig = {
  title: string;
  roleName: string;
  description: string;
  roleColor: string;
  activeLink: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
};

export const roleConfig: Record<Role, RoleConfig> = {
  candidato: {
    title: "Panel del candidato",
    roleName: "Candidato",
    description: "Vacantes compatibles, postulaciones, perfil y mejora de CV.",
    roleColor: "#2563EB",
    activeLink: "bg-blue-600 text-white",
    accentText: "text-blue-600",
    accentBg: "bg-blue-50",
    accentBorder: "border-blue-200",
  },
  empresa: {
    title: "Panel de empresa",
    roleName: "Empresa",
    description: "Gestion de reclutadores, vacantes, candidatos y pagos.",
    roleColor: "#14B8A6",
    activeLink: "bg-teal-600 text-white",
    accentText: "text-teal-600",
    accentBg: "bg-teal-50",
    accentBorder: "border-teal-200",
  },
  reclutador: {
    title: "Panel del reclutador",
    roleName: "Reclutador",
    description: "Seguimiento de vacantes, ranking IA y entrevistas.",
    roleColor: "#7C3AED",
    activeLink: "bg-violet-600 text-white",
    accentText: "text-violet-600",
    accentBg: "bg-violet-50",
    accentBorder: "border-violet-200",
  },
  "super-admin": {
    title: "Panel del superadministrador",
    roleName: "Superadministrador",
    description: "Administracion global de usuarios, empresas, pagos y logs.",
    roleColor: "#0F172A",
    activeLink: "bg-slate-900 text-white",
    accentText: "text-slate-900",
    accentBg: "bg-slate-100",
    accentBorder: "border-slate-300",
  },
};

export const roleNavigation: Record<Role, DashboardNavItem[]> = {
  candidato: [
    {
      label: "Dashboard",
      href: "/candidato/dashboard",
      section: "dashboard",
      description: "Resumen de compatibilidad, postulaciones y actividad reciente.",
      group: "Principal",
      icon: "dashboard",
    },
    {
      label: "Perfil",
      href: "/candidato/perfil",
      section: "perfil",
      description: "Datos personales, experiencia, habilidades y preferencias.",
      group: "Cuenta",
      icon: "user",
    },
    {
      label: "Vacantes",
      href: "/candidato/vacantes",
      section: "vacantes",
      description: "Vacantes compatibles y oportunidades recomendadas.",
      group: "Oportunidades",
      icon: "briefcase",
    },
    {
      label: "Postulaciones",
      href: "/candidato/postulaciones",
      section: "postulaciones",
      description: "Seguimiento de postulaciones enviadas y su estado.",
      group: "Oportunidades",
      icon: "send",
    },
    {
      label: "Entrevistas",
      href: "/candidato/entrevistas",
      section: "entrevistas",
      description: "Agenda, simulaciones y retroalimentacion de entrevistas.",
      group: "Oportunidades",
      icon: "calendar",
    },
    {
      label: "Mejora de CV",
      href: "/candidato/mejora-cv",
      section: "mejora-cv",
      description: "Analisis, recomendaciones y version mejorada del CV.",
      group: "Crecimiento",
      icon: "file",
    },
    {
      label: "Gamificacion",
      href: "/candidato/gamificacion",
      section: "gamificacion",
      description: "Progreso, logros y actividad dentro de la plataforma.",
      group: "Crecimiento",
      icon: "trophy",
    },
  ],
  empresa: [
    {
      label: "Dashboard",
      href: "/empresa/dashboard",
      section: "dashboard",
      description: "Indicadores de vacantes, candidatos y actividad empresarial.",
      group: "Principal",
      icon: "dashboard",
    },
    {
      label: "Perfil de empresa",
      href: "/empresa/perfil",
      section: "perfil",
      description: "Informacion corporativa, marca empleadora y redes.",
      group: "Empresa",
      icon: "building",
    },
    {
      label: "Reclutadores",
      href: "/empresa/reclutadores",
      section: "reclutadores",
      description: "Gestion de reclutadores, permisos y equipo interno.",
      group: "Empresa",
      icon: "users",
    },
    {
      label: "Vacantes",
      href: "/empresa/vacantes",
      section: "vacantes",
      description: "Publicacion, edicion y seguimiento de vacantes.",
      group: "Reclutamiento",
      icon: "briefcase",
    },
    {
      label: "Candidatos",
      href: "/empresa/candidatos",
      section: "candidatos",
      description: "Candidatos asociados a vacantes y ranking por compatibilidad.",
      group: "Reclutamiento",
      icon: "user",
    },
    {
      label: "Entrevistas",
      href: "/empresa/entrevistas",
      section: "entrevistas",
      description: "Programacion, seguimiento y opinion de IA en entrevistas.",
      group: "Reclutamiento",
      icon: "calendar",
    },
    {
      label: "Reportes",
      href: "/empresa/reportes",
      section: "reportes",
      description: "Metricas de reclutamiento y rendimiento de vacantes.",
      group: "Gestion",
      icon: "chart",
    },
    {
      label: "Pagos",
      href: "/empresa/pagos",
      section: "pagos",
      description: "Planes, facturacion y pagos realizados.",
      group: "Gestion",
      icon: "creditCard",
    },
  ],
  reclutador: [
    {
      label: "Dashboard",
      href: "/reclutador/dashboard",
      section: "dashboard",
      description: "Resumen de vacantes asignadas, candidatos y entrevistas.",
      group: "Principal",
      icon: "dashboard",
    },
    {
      label: "Perfil",
      href: "/reclutador/perfil",
      section: "perfil",
      description: "Informacion profesional y datos del reclutador.",
      group: "Principal",
      icon: "user",
    },
    {
      label: "Vacantes",
      href: "/reclutador/vacantes",
      section: "vacantes",
      description: "Vacantes asignadas y estado de los procesos.",
      group: "Procesos",
      icon: "briefcase",
    },
    {
      label: "Candidatos",
      href: "/reclutador/candidatos",
      section: "candidatos",
      description: "Candidatos en evaluacion y seguimiento.",
      group: "Procesos",
      icon: "users",
    },
    {
      label: "Ranking IA",
      href: "/reclutador/ranking",
      section: "ranking",
      description: "Ranking de compatibilidad entre candidatos y vacantes.",
      group: "Procesos",
      icon: "brain",
    },
    {
      label: "Entrevistas",
      href: "/reclutador/entrevistas",
      section: "entrevistas",
      description: "Programacion y control de entrevistas.",
      group: "Procesos",
      icon: "calendar",
    },
    {
      label: "Reportes",
      href: "/reclutador/reportes",
      section: "reportes",
      description: "Indicadores de avance y resultados del reclutamiento.",
      group: "Reportes",
      icon: "chart",
    },
  ],
  "super-admin": [
    {
      label: "Dashboard",
      href: "/super-admin/dashboard",
      section: "dashboard",
      description: "Vista global de usuarios, empresas, pagos y actividad.",
      group: "Principal",
      icon: "dashboard",
    },
    {
      label: "Usuarios",
      href: "/super-admin/usuarios",
      section: "usuarios",
      description: "Administracion global de candidatos, empresas y reclutadores.",
      group: "Principal",
      icon: "users",
    },
    {
      label: "Empresas",
      href: "/super-admin/empresas",
      section: "empresas",
      description: "Gestion y supervision de empresas registradas.",
      group: "Principal",
      icon: "building",
    },
    {
      label: "Planes y Precios",
      href: "/super-admin/planes",
      section: "planes",
      description: "Configuracion de planes, limites y beneficios.",
      group: "Configuracion",
      icon: "tags",
    },
    {
      label: "Pasarelas de Pago",
      href: "/super-admin/pagos",
      section: "pagos",
      description: "Revision de pagos, facturacion y pasarelas.",
      group: "Configuracion",
      icon: "creditCard",
    },
    {
      label: "Configuracion IA",
      href: "/super-admin/configuracion-ia",
      section: "configuracion-ia",
      description: "Ajustes de compatibilidad, ranking y procesos inteligentes.",
      group: "Configuracion",
      icon: "settings",
    },
    {
      label: "Vacantes",
      href: "/super-admin/vacantes",
      section: "vacantes",
      description: "Monitoreo global de vacantes publicadas.",
      group: "Contenido",
      icon: "briefcase",
    },
    {
      label: "Habilidades",
      href: "/super-admin/habilidades",
      section: "habilidades",
      description: "Catalogo global de habilidades y etiquetas profesionales.",
      group: "Contenido",
      icon: "listChecks",
    },
    {
      label: "Gamificacion",
      href: "/super-admin/gamificacion",
      section: "gamificacion",
      description: "Insignias, logros y reglas de progreso de la plataforma.",
      group: "Contenido",
      icon: "trophy",
    },
    {
      label: "Estadisticas",
      href: "/super-admin/estadisticas",
      section: "estadisticas",
      description: "Metricas globales de crecimiento, actividad y conversion.",
      group: "Reportes",
      icon: "chart",
    },
    {
      label: "Logs del Sistema",
      href: "/super-admin/logs",
      section: "logs",
      description: "Eventos del sistema, auditoria y trazabilidad.",
      group: "Reportes",
      icon: "activity",
    },
  ],
};

export function getDashboardSection(role: Role, section: string) {
  return roleNavigation[role].find((item) => item.section === section);
}
