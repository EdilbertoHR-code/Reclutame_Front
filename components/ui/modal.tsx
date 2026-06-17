"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode; // Opcional: para poner botones abajo
}

export function Modal({ isOpen, onClose, title, children, footer }: ModalProps) {
  // Bloquear el scroll de la página de fondo cuando el modal está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Si no está abierto, no renderizamos nada
  if (!isOpen) return null;

  return (
    // Backdrop (Fondo oscuro borroso)
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6 backdrop-blur-sm animate-in fade-in duration-300">
      
      {/* Contenedor del Modal */}
      <div 
        className="relative flex w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-in zoom-in-95 duration-300"
        // Evitar que el click dentro del modal lo cierre (si quisieras cerrar al hacer clic afuera)
        onClick={(e) => e.stopPropagation()} 
      >
        
        {/* Cabecera del Modal */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-bold text-primary-dark">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-text-secondary transition-colors hover:bg-gray-100 hover:text-primary-dark"
            aria-label="Cerrar modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cuerpo del Modal (Con scroll si el texto es muy largo) */}
        <div className="max-h-[60vh] overflow-y-auto px-6 py-5 text-[14px] text-text-secondary">
          {children}
        </div>

        {/* Pie del Modal (Footer para botones) */}
        {footer && (
          <div className="border-t border-border bg-gray-50/50 px-6 py-4">
            {footer}
          </div>
        )}

      </div>
    </div>
  );
}