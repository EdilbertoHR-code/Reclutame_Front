import { roleNavigation } from "@/shared/config/navigation";
import { RecruiterSectionPage } from "@/features/reclutador/pages/recruiter-section-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return roleNavigation.reclutador.map((item) => ({ section: item.section }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;

  return <RecruiterSectionPage section={section} />;
}
