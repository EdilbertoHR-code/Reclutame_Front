"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  Activity,
  BarChart3,
  Bell,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileText,
  Home,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Search,
  Send,
  Settings,
  Tags,
  Trophy,
  UserCog,
  UserRound,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";

import {
  roleConfig,
  roleNavigation,
  type DashboardIconName,
  type DashboardNavItem,
  type Role,
  type RoleConfig,
} from "@/shared/config/navigation";

type DashboardShellProps = {
  children: ReactNode;
  role: Role;
};

const iconMap: Record<DashboardIconName, LucideIcon> = {
  dashboard: LayoutDashboard,
  user: UserRound,
  briefcase: BriefcaseBusiness,
  send: Send,
  calendar: CalendarDays,
  file: FileText,
  trophy: Trophy,
  users: UsersRound,
  building: Building2,
  userCog: UserCog,
  chart: BarChart3,
  creditCard: CreditCard,
  brain: BrainCircuit,
  tags: Tags,
  settings: Settings,
  listChecks: ListChecks,
  activity: Activity,
};

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/* ======================================================== */
/* COMPONENTE INTERNO DEL SIDEBAR                           */
/* ======================================================== */
function SidebarContent({
  config,
  navigation,
  pathname,
  onNavigate,
  isCollapsed = false,
  onToggleCollapse,
}: {
  config: RoleConfig;
  navigation: DashboardNavItem[];
  pathname: string;
  onNavigate?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}) {
  return (
    <div className="flex h-full w-full flex-col bg-white border-r border-slate-200 text-slate-900 transition-all duration-300">
      
      {/* 1. Cabecera del Sidebar (Menú Hamburguesa + Título) */}
      <div className={classNames(
        "flex h-[72px] shrink-0 items-center border-b border-slate-200 transition-all",
        isCollapsed ? "justify-center px-0" : "px-6"
      )}>
        {/* Usamos el ícono de Menú como botón para colapsar/expandir en Desktop */}
        <button 
          onClick={onToggleCollapse}
          className="flex items-center gap-4 transition-opacity hover:opacity-70 focus:outline-none"
        >
          <Menu className="h-6 w-6 text-slate-900 shrink-0" />
          {!isCollapsed && (
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Empresa
            </span>
          )}
        </button>
      </div>

      {/* 2. Navegación Principal */}
      <nav className="mt-4 min-h-0 flex-1 overflow-y-auto px-4 pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
        <div className="space-y-1">
          {navigation.map((item) => {
            const Icon = iconMap[item.icon] || LayoutDashboard;
            const active = isActive(pathname, item.href);

            return (
              <div key={item.href} className="relative group">
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={classNames(
                    "flex items-center transition-all duration-200",
                    isCollapsed 
                      ? "justify-center w-12 h-12 mx-auto rounded-xl" 
                      : "gap-4 px-4 py-3 rounded-xl w-full",
                    active
                      ? "bg-slate-100 text-slate-900 font-bold" 
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium"
                  )}
                >
                  <Icon
                    className={classNames(
                      "shrink-0",
                      isCollapsed ? "h-[22px] w-[22px]" : "h-5 w-5",
                      active ? "text-slate-900" : "text-slate-500 group-hover:text-slate-900"
                    )}
                    strokeWidth={active ? 2.5 : 2}
                  />
                  
                  {!isCollapsed && (
                    <span className="truncate text-[15px]">
                      {item.label}
                    </span>
                  )}
                </Link>

                {/* Tooltip Oscuro para cuando está colapsado */}
                {isCollapsed && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 hidden items-center z-50 group-hover:flex">
                    <div className="relative rounded-lg bg-slate-800 px-3 py-2 text-[14px] font-semibold text-white shadow-xl whitespace-nowrap">
                      {item.label}
                      <div className="absolute -left-1 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 rounded-[2px] bg-slate-800"></div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* 3. Área Inferior (Settings u otras opciones si se requieren) */}
      {/* Se puede omitir si en tu diseño final no va nada abajo, pero lo dejamos estructurado */}
      <div className="mt-auto shrink-0 p-4 border-t border-slate-100">
        {/* Oculto perfil aquí porque en tu imagen va arriba a la derecha */}
      </div>
    </div>
  );
}

/* ======================================================== */
/* ESTRUCTURA PRINCIPAL DEL DASHBOARD                       */
/* ======================================================== */
export function DashboardShell({ children, role }: DashboardShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const config = roleConfig[role];
  const navigation = roleNavigation[role] || [];
  const currentItem = navigation.find((item) => isActive(pathname, item.href)) ?? navigation[0];

  return (
    <div className="min-h-screen w-full bg-[#fafafa] font-sans text-slate-900 antialiased">
      
      {/* SIDEBAR MÓVIL */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-[260px] flex-col bg-white shadow-2xl animate-in slide-in-from-left">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute -right-14 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-xl"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent
              config={config}
              navigation={navigation}
              pathname={pathname}
              onNavigate={() => setMobileOpen(false)}
              isCollapsed={false}
              onToggleCollapse={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* SIDEBAR DESKTOP */}
      <aside 
        className={classNames(
          "fixed inset-y-0 left-0 z-50 hidden h-screen transition-all duration-300 ease-in-out lg:block",
          isCollapsed ? "w-[88px]" : "w-[280px]" // Un poco más ancho (280px) para acomodar el texto grande
        )}
      >
        <SidebarContent
          config={config}
          navigation={navigation}
          pathname={pathname}
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
        />
      </aside>

      {/* CONTENEDOR PRINCIPAL */}
      <div 
        className={classNames(
          "flex min-h-screen flex-1 flex-col transition-all duration-300 ease-in-out",
          isCollapsed ? "lg:pl-[88px]" : "lg:pl-[280px]"
        )}
      >
        {/* HEADER IDÉNTICO A TU NUEVA IMAGEN */}
        <header className="sticky top-0 z-40 flex h-[72px] shrink-0 items-center border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-1 items-center justify-between">
            
            {/* LADO IZQUIERDO: Miga de pan (Breadcrumb) */}
            <div className="flex items-center gap-4">
              {/* Menú Móvil */}
              <button
                onClick={() => setMobileOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Breadcrumb con ícono Home */}
              <div className="hidden lg:flex items-center gap-2 text-[14px] text-slate-600">
                <Home className="h-[18px] w-[18px] text-slate-700" />
                <ChevronRight className="h-4 w-4 text-slate-400" />
                <span className="font-medium text-slate-900">
                  {currentItem?.label || "Dashboard"}
                </span>
              </div>
            </div>

            {/* LADO DERECHO: Perfil de Usuario Limpio */}
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-3 transition-colors hover:bg-slate-50 py-1.5 px-2 rounded-lg">
                <div className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  <UserRound className="h-[18px] w-[18px]" strokeWidth={2.5} />
                </div>
                <div className="hidden items-center gap-2 sm:flex">
                  <span className="text-[14px] font-medium text-slate-900">
                    Usuario
                  </span>
                  <ChevronDown className="h-4 w-4 text-slate-500" />
                </div>
              </button>
            </div>
            
          </div>
        </header>

        {/* CONTENIDO PRINCIPAL */}
        {/* Ajustado con un fondo gris súper claro para que resalten las tarjetas blancas de tu contenido */}
        <main className="flex-1 p-6 lg:p-8 bg-[#fafafa]">
          <div className="mx-auto w-full max-w-[1600px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}