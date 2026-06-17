import { LegalTemplate, type DocSection } from "@/components/ui/legalTemplate"
import { ShieldCheck, LockKeyhole, Eye, Database } from "lucide-react";

const privacidadSections: DocSection[] = [
  {
    id: "recoleccion",
    title: "Recolección de datos",
    icon: <Database className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>En <strong className="text-primary-dark">Reclútame</strong>, tratamos tu información personal con la máxima confidencialidad. Recopilamos únicamente datos necesarios para la gestión del talento.</p>
        <ul className="space-y-2">
          <li>Datos de cuenta: Nombre, correo y teléfono.</li>
          <li>Datos profesionales: CVs, trayectoria, portafolios.</li>
          <li>Datos empresariales: Nombre de contacto, giro y vacantes.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "uso",
    title: "Uso de la información",
    icon: <Eye className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>Tu información se utiliza para:</p>
        <p>1. Facilitar el emparejamiento entre vacantes y candidatos.</p>
        <p>2. Enviar notificaciones sobre el estado de procesos de selección.</p>
        <p>3. Mejorar nuestros algoritmos de IA para ofrecer mejores recomendaciones.</p>
      </div>
    ),
  },
];

export default function PrivacidadPage() {
  return (
    <LegalTemplate
      backUrl="/login"
      documentType="Políticas de Privacidad"
      documentTitle="POLÍTICA DE PRIVACIDAD"
      version="1.0"
      lastUpdated="16 JUN 2026"
      sections={privacidadSections}
    />
  );
}