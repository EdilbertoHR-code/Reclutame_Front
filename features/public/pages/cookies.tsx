import { LegalTemplate, type DocSection } from "@/components/ui/legalTemplate";
import { Cookie, Settings, Zap } from "lucide-react";

const cookiesSections: DocSection[] = [
  {
    id: "que-son",
    title: "¿Qué son las cookies?",
    icon: <Cookie className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>Las cookies son archivos de texto que se instalan en tu dispositivo para que Reclútame pueda:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Mantener tu sesión iniciada de forma segura.</li>
          <li>Recordar tus preferencias de navegación.</li>
          <li>Analizar el tráfico de manera anónima para mejorar el rendimiento del sitio.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "gestion",
    title: "Gestión de cookies",
    icon: <Settings className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>Puedes configurar tu navegador para bloquear o eliminar cookies en cualquier momento. Ten en cuenta que, al bloquearlas, es posible que algunas funciones esenciales de Reclútame (como el inicio de sesión) no operen correctamente.</p>
      </div>
    ),
  },
];

export default function CookiesPage() {
  return (
    <LegalTemplate
      backUrl="/login"
      documentType="Cookies"
      documentTitle="POLÍTICA DE COOKIES"
      version="1.0"
      lastUpdated="16 JUN 2026"
      sections={cookiesSections}
    />
  );
}