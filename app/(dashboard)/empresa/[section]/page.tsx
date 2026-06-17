import { roleNavigation } from "@/shared/config/navigation";
import { CompanySectionPage } from "@/features/empresa/pages/company-section-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return roleNavigation.empresa.map((item) => ({ section: item.section }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;

  return <CompanySectionPage section={section} />;
}
