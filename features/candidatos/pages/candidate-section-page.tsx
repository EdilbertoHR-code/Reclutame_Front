import { notFound } from "next/navigation";
import { getDashboardSection } from "@/shared/config/navigation";
import { CandidateSectionContent } from "../components/candidate-section-content";

type CandidateSectionPageProps = {
  section: string;
};

export function CandidateSectionPage({ section }: CandidateSectionPageProps) {
  const item = getDashboardSection("candidato", section);

  if (!item) {
    notFound();
  }

  return <CandidateSectionContent key={item.section} item={item} />;
}
