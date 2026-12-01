"use client";

// Marco con muescas del pitch deck: borde redondeado con un escalón en la
// esquina superior izquierda y otro en la inferior derecha.
// El trazo se calcula con el tamaño real del elemento (ResizeObserver), así los
// radios nunca se deforman, ni en móvil ni en escritorio.

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type Variante = "brand" | "pink" | "teal" | "lavender";

type MarcoMuescaProps = {
  children?: ReactNode;
  className?: string;
  variante?: Variante;
  /** Grosor del trazo en px. */
  grosor?: number;
  /** Relleno con la misma forma (muescas incluidas). Sin él, solo el trazo. */
  relleno?: string;
};

const COLORES: Record<Exclude<Variante, "brand">, string> = {
  pink: "var(--shock-pink)",
  teal: "var(--teal)",
  lavender: "var(--line-strong)",
};

function trazo(W: number, H: number, s: number) {
  const r = Math.min(20, W / 8, H / 8);
  // Muesca: más pequeña en móvil, proporcional en pantallas grandes.
  const cw = Math.min(Math.max(W * 0.1, 40), 96);
  const ch = Math.min(Math.max(H * 0.06, 18), 34);
  const ri = Math.min(r, ch / 2); // radio de los codos de la muesca
  const x0 = s, y0 = s, x1 = W - s, y1 = H - s;

  return [
    `M ${x0 + cw + ri} ${y0}`,
    `H ${x1 - r}`,
    `A ${r} ${r} 0 0 1 ${x1} ${y0 + r}`,
    `V ${y1 - ch - ri}`,
    `A ${ri} ${ri} 0 0 1 ${x1 - ri} ${y1 - ch}`,
    `H ${x1 - cw + ri}`,
    `A ${ri} ${ri} 0 0 0 ${x1 - cw} ${y1 - ch + ri}`,
    `V ${y1 - r}`,
    `A ${r} ${r} 0 0 1 ${x1 - cw - r} ${y1}`,
    `H ${x0 + r}`,
    `A ${r} ${r} 0 0 1 ${x0} ${y1 - r}`,
    `V ${y0 + ch + ri}`,
    `A ${ri} ${ri} 0 0 1 ${x0 + ri} ${y0 + ch}`,
    `H ${x0 + cw - ri}`,
    `A ${ri} ${ri} 0 0 0 ${x0 + cw} ${y0 + ch - ri}`,
    `V ${y0 + ri}`,
    `A ${ri} ${ri} 0 0 1 ${x0 + cw + ri} ${y0}`,
    "Z",
  ].join(" ");
}

export default function MarcoMuesca({
  children,
  className = "",
  variante = "brand",
  grosor = 2,
  relleno,
}: MarcoMuescaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const gradId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.round(width), h: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stroke = variante === "brand" ? `url(#${gradId})` : COLORES[variante];

  return (
    <div ref={ref} className={`relative ${className}`}>
      {size && size.w > 0 && (
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          viewBox={`0 0 ${size.w} ${size.h}`}
        >
          {variante === "brand" && (
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2={size.w} y2={size.h} gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--teal)" />
                <stop offset="55%" stopColor="var(--lavender-web)" stopOpacity="0.8" />
                <stop offset="100%" stopColor="var(--shock-pink)" />
              </linearGradient>
            </defs>
          )}
          <path d={trazo(size.w, size.h, grosor / 2)} fill={relleno ?? "none"} stroke={stroke} strokeWidth={grosor} />
        </svg>
      )}
      {children}
    </div>
  );
}
