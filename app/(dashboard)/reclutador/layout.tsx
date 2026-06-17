import { DashboardShell } from "@/features/layouts/dashboard/components/dashboard-shell";

export default function ReclutadorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell role="reclutador">{children}</DashboardShell>;
}
