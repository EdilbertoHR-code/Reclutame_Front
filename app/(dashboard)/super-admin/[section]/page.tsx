import { roleNavigation } from "@/shared/config/navigation";
import { AdminSectionPage } from "@/features/super-admin/pages/admin-section-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return roleNavigation["super-admin"].map((item) => ({
    section: item.section,
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;

  return <AdminSectionPage section={section} />;
}
