// Tarjeta de marca: UNA familia para toda la landing. Todas comparten radio,
// padding y comportamiento; solo cambia la superficie.
//  - surface   → tarjeta oscura estándar (problemas, servicios, casos)
//  - highlight → teal suave, para resultados y datos
//  - light     → blanca con marco teal grueso, como "Lo hacemos por ti" del pitch
//  - outline   → solo borde, para contenido secundario
// `interactive` agrega el hover (solo en dispositivos con cursor; en móvil no
// hay hover, así que la tarjeta ya debe verse completa sin él).

import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/utils";

type Variant = "surface" | "highlight" | "light" | "outline";
type Padding = "none" | "sm" | "md" | "lg";

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  variant?: Variant;
  padding?: Padding;
  interactive?: boolean;
  children?: ReactNode;
};

const variants: Record<Variant, string> = {
  surface: "bg-surface border border-line text-lavender-web shadow-card",
  // Opaca (mezcla con la superficie) para que funcione sobre cualquier fondo
  highlight: "bg-[color-mix(in_oklab,var(--teal)_12%,var(--surface))] border border-teal/30 text-lavender-web",
  light: "bg-white border-[6px] border-teal text-gunmetal shadow-teal",
  outline: "border border-line-strong text-lavender-web",
};

const paddings: Record<Padding, string> = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-5 sm:p-6 lg:p-8",
  lg: "p-6 sm:p-8 lg:p-10",
};

const interactiveByVariant: Record<Variant, string> = {
  surface: "hover:border-teal/50 hover:bg-surface-2 hover:-translate-y-1",
  highlight: "hover:border-teal/60 hover:-translate-y-1",
  light: "hover:-translate-y-1 hover:border-shock-pink",
  outline: "hover:border-teal/60 hover:bg-surface",
};

export function Card({
  as: Tag = "div",
  variant = "surface",
  padding = "md",
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <Tag
      className={cn(
        "relative rounded-card transition-[transform,background-color,border-color] duration-300 ease-brand",
        variants[variant],
        paddings[padding],
        interactive && interactiveByVariant[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default Card;
