import { notFound } from "next/navigation";
import { getDashboardSection } from "@/shared/config/navigation";
import { CompanySectionContent } from "../components/company-section-content";

type CompanySectionPageProps = {
  section: string;
};

export function CompanySectionPage({ section }: CompanySectionPageProps) {
  const item = getDashboardSection("empresa", section);

  if (!item) {
    notFound();
  }

  return <CompanySectionContent item={item} />;
}
