import { DashboardShell } from "@/features/layouts/dashboard/components/dashboard-shell";

export default function EmpresaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell role="empresa">{children}</DashboardShell>;
}
