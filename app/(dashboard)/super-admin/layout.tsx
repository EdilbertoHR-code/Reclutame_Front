import { DashboardShell } from "@/features/layouts/dashboard/components/dashboard-shell";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell role="super-admin">{children}</DashboardShell>;
}
