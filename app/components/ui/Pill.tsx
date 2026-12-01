// Pill / etiqueta de marca, como las del pitch ("ESTRATEGIA QUE CONVIERTE").
// `hueso` aplica la muesca central de las muestras de color del brandboard.

import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type Variant = "pink" | "teal" | "lavender" | "outline";

type PillProps = {
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md";
  hueso?: boolean;
  className?: string;
};

const variants: Record<Variant, string> = {
  pink: "bg-shock-pink text-white",
  teal: "bg-teal text-gunmetal",
  lavender: "bg-lavender-web text-gunmetal",
  outline: "border border-teal/50 text-teal",
};

const sizes = {
  sm: "px-3 py-1 text-[11px]",
  md: "px-4 py-1.5 text-xs sm:text-sm",
};

export function Pill({ children, variant = "teal", size = "sm", hueso = false, className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-ui font-sans font-bold uppercase leading-tight tracking-[0.08em]",
        variants[variant],
        sizes[size],
        hueso && "pill-hueso",
        className,
      )}
    >
      {children}
    </span>
  );
}

export default Pill;
