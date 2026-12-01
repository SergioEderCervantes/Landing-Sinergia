// Número de paso del pitch ("¿Cómo lo hacemos?"): recuadro rosa ligeramente
// girado con el número en Apotek. Alterna el giro según el número.

import { cn } from "../../lib/utils";

type StepNumberProps = {
  n: number;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "size-10 text-2xl",
  md: "size-14 text-4xl",
  lg: "size-20 text-6xl",
};

export function StepNumber({ n, size = "md", className }: StepNumberProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[0.6rem] bg-shock-pink font-display font-bold leading-none text-white shadow-pink",
        n % 2 === 0 ? "rotate-3" : "-rotate-3",
        sizes[size],
        className,
      )}
    >
      {n}
    </span>
  );
}

export default StepNumber;
