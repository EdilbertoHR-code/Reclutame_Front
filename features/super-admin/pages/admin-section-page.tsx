import { notFound } from "next/navigation";
import { getDashboardSection } from "@/shared/config/navigation";
import { AdminSectionContent } from "../components/admin-section-content";

type AdminSectionPageProps = {
  section: string;
};

export function AdminSectionPage({ section }: AdminSectionPageProps) {
  const item = getDashboardSection("super-admin", section);

  if (!item) {
    notFound();
  }

  return <AdminSectionContent item={item} />;
}
