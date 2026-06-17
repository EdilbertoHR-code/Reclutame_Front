import { DashboardShell } from "@/features/layouts/dashboard/components/dashboard-shell";

export default function CandidatoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell role="candidato">{children}</DashboardShell>;
}
