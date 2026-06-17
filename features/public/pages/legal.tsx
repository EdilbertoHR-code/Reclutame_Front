import { LegalTemplate, type DocSection } from "@/components/ui/legalTemplate";
import { Scale, Info, MapPin, Mail, Globe } from "lucide-react";

const avisoLegalSections: DocSection[] = [
  {
    id: "identificacion",
    title: "Identificación del titular",
    icon: <Info className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>En cumplimiento con la normativa vigente, se informa que el titular de la plataforma <strong className="text-primary-dark">Reclútame</strong> es:</p>
        <div className="rounded-lg border border-border bg-gray-50/50 p-4">
          <p className="font-semibold text-primary-dark">Razón Social: Fabric Soft S.A. de C.V.</p>
          <p>Registro Federal de Contribuyentes: FAB260516XXX</p>
          <p>Dirección Fiscal: Naucalpan, Estado de México, México.</p>
        </div>
      </div>
    ),
  },
  {
    id: "contacto",
    title: "Información de contacto",
    icon: <Mail className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>Para cualquier comunicación relacionada con el aviso legal, puede contactarnos a través de los siguientes canales:</p>
        <ul className="space-y-2">
          <li className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" /> Correo: legal@reclutame.com
          </li>
          <li className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary" /> Web: www.reclutame.com
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" /> Sede: Naucalpan, Estado de México.
          </li>
        </ul>
      </div>
    ),
  },
];

export default function AvisoLegalPage() {
  return (
    <LegalTemplate
      backUrl="/login"
      documentType="Manual de Usuario" // O puedes usar el tipo que prefieras
      documentTitle="AVISO LEGAL"
      version="1.0"
      lastUpdated="16 JUN 2026"
      sections={avisoLegalSections}
    />
  );
}