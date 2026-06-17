import { roleNavigation } from "@/shared/config/navigation";
import { CandidateSectionPage } from "@/features/candidatos/pages/candidate-section-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return roleNavigation.candidato.map((item) => ({ section: item.section }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;

  return <CandidateSectionPage section={section} />;
}
