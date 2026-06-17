"use client";

import Link, { type LinkProps } from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

// 1. Agregamos "link" a las variantes
type ButtonVariant = "primary" | "outline" | "primaryRounded" | "link";
// 2. Agregamos "none" a los tamaños para los enlaces de texto puro
type ButtonSize = "sm" | "md" | "none";

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type ReclutameLinkButtonProps = CommonProps &
  LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | "href"> & {
    href: LinkProps["href"];
  };

type ReclutameNativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ReclutameButtonProps =
  | ReclutameLinkButtonProps
  | ReclutameNativeButtonProps;

function cn(...classes: Array<string | undefined | false | null>) {
  return classes.filter(Boolean).join(" ");
}

// Quitamos el hover general de desplazamiento en los enlaces para que no "brinque" raro el texto
const baseClasses =
  "inline-flex items-center justify-center gap-2 font-extrabold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-primary !bg-[var(--primary)] !text-white shadow-lg shadow-primary/20 hover:-translate-y-0.5 hover:!brightness-90 hover:shadow-xl hover:shadow-primary/25",

  outline:
    "border border-primary/45 !bg-[var(--surface)] !text-[var(--primary)] shadow-sm hover:-translate-y-0.5 hover:border-primary hover:!bg-[var(--primary)] hover:!text-white hover:shadow-lg hover:shadow-primary/20",

  primaryRounded:
    "border border-primary/45 !rounded-xl !bg-[var(--surface)] !text-[var(--primary)] shadow-sm hover:-translate-y-0.5 hover:border-primary hover:!bg-[var(--primary)] hover:!text-white hover:shadow-lg hover:shadow-primary/20",

  // NUEVO: Variante para texto azul puro, exactamente como tu imagen
  link: "!bg-transparent !border-none !shadow-none !text-[var(--primary)] hover:!text-primary-dark hover:underline hover:-translate-y-0 font-semibold",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "rounded-lg px-4 py-2 text-xs",
  md: "rounded-md px-6 py-2.5 text-[13px]",
  none: "!p-0 !h-auto", // NUEVO: Elimina el relleno para que se alinee perfectamente con otros textos
};

export function ReclutameButton({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ReclutameButtonProps) {
  
  // Inteligencia del componente: Si eliges "link", el tamaño por defecto pasa a ser "none"
  // para no tener cajas invisibles gigantes alrededor del texto.
  const finalSize = variant === "link" && size === "md" ? "none" : size;

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[finalSize],
    className
  );

  if ("href" in props && props.href !== undefined) {
    const linkProps = props as ReclutameLinkButtonProps;

    return (
      <Link {...linkProps} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } =
    props as ReclutameNativeButtonProps;

  return (
    <button {...buttonProps} type={type} className={classes}>
      {children}
    </button>
  );
}