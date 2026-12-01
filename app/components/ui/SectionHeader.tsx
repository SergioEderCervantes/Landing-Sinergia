// Encabezado de sección estándar: eyebrow + título display + bajada.
// Reemplaza los <h2> hechos a mano. Para resaltar una palabra del título,
// envuélvela en <em>: se pinta de teal (o de rosa con `accent="pink"`).

import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import Pill from "./Pill";

type SectionHeaderProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  accent?: "teal" | "pink";
  as?: "h1" | "h2" | "h3";
  /** id del título, para aria-labelledby de la sección. */
  id?: string;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  accent = "teal",
  as: Heading = "h2",
  id,
  className,
}: SectionHeaderProps) {
  return (
    <header
      data-revelar
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && <Pill variant="outline">{eyebrow}</Pill>}
      <Heading
        id={id}
        className={cn(
          "font-display font-bold uppercase tracking-[-0.005em] text-balance",
          // El tamaño va antes del interlineado: tailwind-merge descarta un
          // leading-* que aparezca antes de un text-*.
          "text-[2.5rem] sm:text-5xl lg:text-6xl",
          "leading-[0.95]",
          "[&_em]:not-italic",
          accent === "teal" ? "[&_em]:text-teal" : "[&_em]:text-shock-pink",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className={cn("max-w-2xl text-base leading-relaxed text-muted sm:text-lg text-pretty", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </header>
  );
}

export default SectionHeader;
