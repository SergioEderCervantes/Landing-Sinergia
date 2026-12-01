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
  surface: "card-textura bg-surface border border-line text-lavender-web shadow-card",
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

// Hover sin saltos: el borde se pinta con el degradado de marca (borde-pintado
// en globals.css) y el fondo se aclara un poco.
const interactiveByVariant: Record<Variant, string> = {
  surface: "borde-pintado hover:bg-surface-2",
  highlight: "borde-pintado",
  light: "borde-pintado",
  outline: "borde-pintado hover:bg-surface",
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
      data-revelar
      className={cn(
        "relative rounded-card transition-[background-color,border-color] duration-300 ease-brand",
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
