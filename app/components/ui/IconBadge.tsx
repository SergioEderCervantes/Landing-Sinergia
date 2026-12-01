// Contenedor de ícono con el estilo del brandboard: trazo grueso, esquinas
// redondeadas y marco teal.
//  - light → caja blanca con marco teal e ícono gunmetal (como el pitch)
//  - dark  → caja oscura con marco teal e ícono teal (sobre tarjetas surface)
//  - pink  → para resaltar un ícono puntual

import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type IconBadgeProps = {
  children: ReactNode;
  variant?: "light" | "dark" | "pink";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const variants = {
  light: "bg-white border-teal text-gunmetal",
  dark: "bg-gunmetal border-teal/60 text-teal",
  pink: "bg-shock-pink/10 border-shock-pink/70 text-shock-pink",
};

const sizes = {
  sm: "size-10 border-2 rounded-[0.7rem] [&_svg]:size-5",
  md: "size-14 border-[3px] rounded-ui [&_svg]:size-7",
  lg: "size-20 border-4 rounded-card [&_svg]:size-10",
};

export function IconBadge({ children, variant = "dark", size = "md", className }: IconBadgeProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center [&_svg]:stroke-[2.25]",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </span>
  );
}

export default IconBadge;
