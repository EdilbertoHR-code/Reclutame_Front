"use client";

import { LegalTemplate, type DocSection } from "@/components/ui/legalTemplate";
import {
  BookOpen,
  ShieldAlert,
  Users,
  CheckCircle2,
  LockKeyhole,
  BriefcaseBusiness,
  Brain,
  CreditCard,
  FileWarning,
  Scale,
  Mail,
} from "lucide-react";

const terminosSections: DocSection[] = [
  {
    id: "contenido-general",
    title: "Contenido general",
    icon: <BookOpen className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p className="text-[15px] font-semibold text-primary-dark">
          Bienvenido a Reclútame.
        </p>

        <p>
          Estos Términos y Condiciones regulan el acceso, navegación, registro y uso
          de la plataforma <strong className="text-primary-dark">Reclútame</strong>,
          una solución digital orientada a conectar candidatos con empresas mediante
          herramientas tecnológicas, publicación de vacantes, gestión de postulaciones
          y funciones asistidas por inteligencia artificial.
        </p>

        <p>
          Al utilizar la plataforma, el usuario confirma que ha leído, comprendido y
          aceptado las condiciones aquí descritas. Estas condiciones aplican para
          visitantes, candidatos, empresas, reclutadores y cualquier usuario que acceda
          a los servicios de Reclútame.
        </p>

        <div className="rounded-xl border border-primary/15 bg-primary/5 p-4">
          <p className="text-[13px] leading-relaxed">
            <strong className="font-bold text-primary">Nota importante:</strong>{" "}
            si no estás de acuerdo con alguna disposición de este documento, deberás
            suspender el uso de la plataforma. El uso continuo del servicio se entenderá
            como aceptación expresa de estos términos.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "uso-plataforma",
    title: "Uso permitido de la plataforma",
    icon: <BriefcaseBusiness className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>
          Reclútame debe utilizarse únicamente para fines profesionales relacionados
          con búsqueda de empleo, publicación de vacantes, gestión de candidatos,
          procesos de selección y comunicación entre empresas y postulantes.
        </p>

        <ul className="space-y-3">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              <strong className="text-primary-dark">Candidatos:</strong> pueden crear
              su perfil, cargar currículum, buscar vacantes, postularse y consultar
              recomendaciones de compatibilidad.
            </span>
          </li>

          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              <strong className="text-primary-dark">Empresas:</strong> pueden registrar
              su perfil corporativo, publicar vacantes, administrar postulaciones,
              revisar candidatos y gestionar procesos de entrevistas.
            </span>
          </li>

          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              <strong className="text-primary-dark">Reclutadores:</strong> pueden operar
              vacantes asignadas, consultar candidatos, aplicar filtros y utilizar
              herramientas disponibles según el plan contratado.
            </span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "responsabilidades",
    title: "Responsabilidades operativas",
    icon: <Users className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>
          Para mantener un entorno profesional, seguro y eficiente, todos los usuarios
          se comprometen a cumplir estrictamente con las siguientes normas operativas:
        </p>

        <ul className="space-y-3">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              <strong className="text-primary-dark">Veracidad absoluta:</strong>{" "}
              proporcionar información real, exacta y comprobable en perfiles,
              currículums, vacantes, salarios, beneficios y experiencia profesional.
            </span>
          </li>

          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              <strong className="text-primary-dark">Buenas prácticas:</strong> no usar
              la plataforma para spam, fraudes, suplantación de identidad, esquemas
              piramidales, ofertas engañosas o actividades ilícitas.
            </span>
          </li>

          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              <strong className="text-primary-dark">Confidencialidad:</strong> respetar
              la privacidad de candidatos, empresas, vacantes, entrevistas y procesos
              internos de selección.
            </span>
          </li>

          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              <strong className="text-primary-dark">Uso responsable:</strong> no intentar
              vulnerar, manipular, alterar o interferir con el funcionamiento técnico
              de Reclútame.
            </span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "inteligencia-artificial",
    title: "Uso de inteligencia artificial",
    icon: <Brain className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>
          Reclútame puede integrar funciones de inteligencia artificial para apoyar el
          proceso de reclutamiento, tales como análisis de currículum, generación de
          vacantes, recomendaciones, filtros de compatibilidad, ranking de candidatos
          y asistencia en entrevistas.
        </p>

        <p>
          Las recomendaciones generadas por IA tienen carácter orientativo y no deben
          considerarse como una decisión definitiva de contratación, rechazo o selección.
          La decisión final siempre corresponde al usuario, empresa o reclutador
          responsable del proceso.
        </p>

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
          <p className="text-[13px] leading-relaxed text-blue-900">
            <strong>Importante:</strong> la IA puede ayudar a priorizar información,
            pero no reemplaza la evaluación humana, entrevistas, validación documental
            ni criterios internos de contratación.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "datos-personales",
    title: "Datos personales y privacidad",
    icon: <LockKeyhole className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>
          El usuario acepta que Reclútame podrá recopilar y procesar información
          necesaria para operar la plataforma, incluyendo datos de cuenta, información
          profesional, currículums, historial de postulaciones, vacantes publicadas,
          entrevistas y métricas de uso.
        </p>

        <p>
          Reclútame se compromete a implementar medidas razonables de seguridad para
          proteger la información registrada. Sin embargo, el usuario también es
          responsable de mantener segura su cuenta, contraseña y accesos personales.
        </p>

        <ul className="space-y-3">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>No compartir contraseñas ni credenciales de acceso.</span>
          </li>

          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>No publicar datos sensibles innecesarios dentro del perfil o vacantes.</span>
          </li>

          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>Reportar cualquier uso indebido, acceso no autorizado o actividad sospechosa.</span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "planes-pagos",
    title: "Planes, pagos y funciones premium",
    icon: <CreditCard className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>
          Algunas funciones de Reclútame pueden estar sujetas a planes de pago,
          suscripciones o activaciones premium. Entre estas funciones pueden incluirse
          análisis avanzado de CV, filtros inteligentes, ranking IA, entrevistas
          asistidas, mayor visibilidad de vacantes o herramientas adicionales para
          empresas.
        </p>

        <p>
          Los precios, beneficios, límites y condiciones de cada plan serán mostrados
          dentro de la plataforma antes de realizar cualquier contratación. El usuario
          es responsable de revisar las características del plan antes de confirmar el
          pago.
        </p>

        <div className="rounded-xl border border-border bg-gray-50 p-4">
          <p className="text-[13px]">
            Las funciones bloqueadas o deshabilitadas dentro de la plataforma pueden
            mostrarse únicamente como vista previa para informar al usuario sobre
            beneficios disponibles al registrarse o contratar un plan.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "vacantes-postulaciones",
    title: "Vacantes y postulaciones",
    icon: <FileWarning className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>
          Las empresas son responsables de la información publicada en sus vacantes,
          incluyendo descripción del puesto, salario, modalidad, ubicación, requisitos,
          beneficios y condiciones laborales.
        </p>

        <p>
          Los candidatos son responsables de la información enviada durante una
          postulación. Reclútame no garantiza la contratación, entrevista o aceptación
          en una vacante, ya que el proceso depende de la empresa contratante.
        </p>

        <ul className="space-y-3">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>Las vacantes falsas, engañosas o discriminatorias podrán ser eliminadas.</span>
          </li>

          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>Las postulaciones pueden ser revisadas por reclutadores o herramientas automatizadas.</span>
          </li>

          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>El candidato puede actualizar su perfil para mejorar la calidad de sus postulaciones.</span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "propiedad-intelectual",
    title: "Propiedad intelectual",
    icon: <ShieldAlert className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>
          Todo el contenido alojado en <strong className="text-primary-dark">Reclútame</strong>,
          incluyendo logotipos, identidad visual, código fuente, diseño de interfaces,
          bases de datos, textos, componentes, flujos, algoritmos y elementos gráficos,
          es propiedad de Reclútame o de sus respectivos licenciantes.
        </p>

        <p>
          Queda prohibida la reproducción, distribución, modificación, extracción,
          ingeniería inversa o uso no autorizado de cualquier elemento de la plataforma.
        </p>
      </div>
    ),
  },
  {
    id: "limitacion-responsabilidad",
    title: "Limitación de responsabilidad",
    icon: <Scale className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>
          Reclútame no será responsable por decisiones de contratación tomadas por
          empresas, información proporcionada por usuarios, resultados de entrevistas,
          ofertas laborales externas, cambios en procesos de selección o comunicación
          directa entre candidatos y reclutadores.
        </p>

        <p>
          La plataforma se ofrece como una herramienta tecnológica de apoyo para
          facilitar procesos de reclutamiento, pero no garantiza empleo, contratación,
          permanencia laboral ni resultados específicos.
        </p>
      </div>
    ),
  },
  {
    id: "modificaciones",
    title: "Modificaciones del documento",
    icon: <ShieldAlert className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>
          Reclútame podrá actualizar estos Términos y Condiciones cuando sea necesario
          por cambios legales, operativos, tecnológicos o comerciales. La versión
          vigente será publicada dentro de la plataforma.
        </p>

        <p>
          El uso continuo de Reclútame después de una actualización implica la aceptación
          de los nuevos términos.
        </p>
      </div>
    ),
  },
  {
    id: "contacto",
    title: "Contacto y soporte",
    icon: <Mail className="h-4 w-4" />,
    content: (
      <div className="space-y-4 text-[14px] leading-relaxed text-text-secondary">
        <p>
          Para dudas, aclaraciones, reportes de uso indebido, solicitudes relacionadas
          con datos personales o soporte general, el usuario podrá contactar al equipo
          de Reclútame mediante los canales oficiales disponibles dentro de la plataforma.
        </p>

        <div className="rounded-xl border border-border bg-gray-50 p-4">
          <p className="text-[13px]">
            Se recomienda incluir nombre completo, correo registrado, tipo de usuario
            y una descripción clara del caso para facilitar la atención.
          </p>
        </div>
      </div>
    ),
  },
];

export default function TerminosPage() {
  return (
    <LegalTemplate
      backUrl="/"
      documentType="Términos y Condiciones"
      documentTitle="TÉRMINOS RECLÚTAME"
      version="1.0"
      lastUpdated="16 JUN 2026"
      sections={terminosSections}
    />
  );
}