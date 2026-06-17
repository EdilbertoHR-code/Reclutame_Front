import { notFound } from "next/navigation";
import { getDashboardSection } from "@/shared/config/navigation";
import { RecruiterSectionContent } from "../components/recruiter-section-content";

type RecruiterSectionPageProps = {
  section: string;
};

export function RecruiterSectionPage({ section }: RecruiterSectionPageProps) {
  const item = getDashboardSection("reclutador", section);

  if (!item) {
    notFound();
  }

  return <RecruiterSectionContent item={item} />;
}
