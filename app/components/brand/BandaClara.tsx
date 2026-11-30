"use client";

// Banda clara diagonal: un tramo de fondo en lavanda de marca, de borde a
// borde y sin redondeo, con los bordes en diagonal y una cinta teal desfasada
// detrás. Al hacer scroll la inclinación se suaviza (sin quedar plana), así la
// banda "se mueve" con la página. Con prefers-reduced-motion queda fija.
//
// Tamaños (para que el claro no domine la página):
//  - "normal"    → envuelve un bloque con aire alrededor.
//  - "compacta"  → envuelve un bloque corto (una fila de tarjetas, unos pasos).
//  - "parcial"   → la banda ocupa solo la franja central del contenido; arriba
//                  y abajo se ve el fondo oscuro. Para bloques altos (casos).
//  - "cinta"     → solo decoración: una franja delgada entre secciones.
// Dentro, todo usa el tema claro (.tema-claro en globals.css), salvo "cinta".

import { useRef, type CSSProperties, type ReactNode } from "react";
import { ensureGsap, gsap, useGSAP } from "../../lib/gsapClient";
import Fragmento from "./Fragmento";

type Tamano = "normal" | "compacta" | "parcial" | "cinta";

type BandaClaraProps = {
  children?: ReactNode;
  id?: string;
  "aria-labelledby"?: string;
  /** Hacia dónde sube la diagonal al inicio. Alternar entre bandas da ritmo. */
  sentido?: "izquierda" | "derecha";
  tamano?: Tamano;
  /** En qué pantallas se ve la banda (y aplica su tema claro). */
  rango?: "siempre" | "movil" | "escritorio";
  /** false: la banda se ve, pero el contenido conserva el tema oscuro. */
  tema?: boolean;
  /** Quita el padding del tamaño; el que llama lo pone en className. */
  sinPadding?: boolean;
  as?: "section" | "div";
  className?: string;
};

const RANGO = {
  siempre: { tema: "tema-claro", fondo: "" },
  movil: { tema: "tema-claro-movil", fondo: "lg:hidden" },
  escritorio: { tema: "tema-claro-escritorio", fondo: "hidden lg:block" },
} as const;

const CONFIG: Record<Tamano, { inclinacion: string; padding: string; zona: string }> = {
  normal: {
    inclinacion: "max(28px, 6vw)",
    padding: "py-[calc(max(28px,6vw)+3rem)] md:py-[calc(max(28px,6vw)+4rem)]",
    zona: "inset-0",
  },
  compacta: {
    inclinacion: "max(22px, 4vw)",
    padding: "py-[calc(max(22px,4vw)+1.5rem)] md:py-[calc(max(22px,4vw)+2.5rem)]",
    zona: "inset-0",
  },
  parcial: {
    inclinacion: "max(22px, 4vw)",
    padding: "py-10 md:py-14",
    zona: "inset-x-0 top-[22%] bottom-[22%]",
  },
  cinta: {
    inclinacion: "max(14px, 2.5vw)",
    padding: "h-[calc(max(14px,2.5vw)+2.5rem)] md:h-[calc(max(14px,2.5vw)+3.5rem)]",
    zona: "inset-0",
  },
};

export default function BandaClara({
  children,
  id,
  sentido = "derecha",
  tamano = "normal",
  rango = "siempre",
  tema = true,
  sinPadding = false,
  as: Tag = "section",
  className = "",
  ...aria
}: BandaClaraProps) {
  const ref = useRef<HTMLElement>(null);
  const alto = sentido === "derecha" ? 1 : 0; // 1 = esquina izquierda más baja
  const cfg = CONFIG[tamano];
  const decorativa = tamano === "cinta";

  useGSAP(
    () => {
      ensureGsap();
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // La diagonal se suaviza mientras la banda cruza la pantalla, pero
        // nunca llega a quedar plana (0.5 sería horizontal).
        gsap.fromTo(
          el,
          { "--t": alto },
          {
            "--t": alto === 1 ? 0.72 : 0.28,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  // --t va de 0 a 1: a la izquierda baja lo que a la derecha sube.
  const forma =
    `polygon(0 calc(var(--i) * var(--t)), 100% calc(var(--i) * (1 - var(--t))), ` +
    `100% calc(100% - var(--i) * var(--t)), 0 calc(100% - var(--i) * (1 - var(--t))))`;

  return (
    <Tag
      ref={ref as never}
      id={id}
      aria-hidden={decorativa || undefined}
      {...aria}
      style={{ "--i": cfg.inclinacion, "--t": alto } as CSSProperties}
      className={`${decorativa || !tema ? "" : RANGO[rango].tema} relative isolate ${sinPadding ? "" : cfg.padding} ${className}`}
    >
      <div aria-hidden className={`pointer-events-none absolute -z-10 ${cfg.zona} ${RANGO[rango].fondo}`}>
        {/* Cinta teal detrás, desfasada unos px: efecto de banda doble */}
        <div
          className="absolute inset-x-0 -inset-y-2 bg-[var(--teal-marca)]"
          style={{ clipPath: forma, transform: "translateY(8px)" }}
        />
        {/* Banda: lavanda de marca → tinte teal, brillos, halftone y fragmentos */}
        <div
          className="absolute inset-0 overflow-hidden bg-linear-to-br from-[var(--banda-a)] via-[var(--banda-b)] to-[var(--banda-c)]"
          style={{ clipPath: forma }}
        >
          <div className="absolute -top-32 -right-24 size-[24rem] rounded-full bg-[var(--teal-marca)]/25 blur-3xl md:size-[36rem]" />
          <div className="absolute -bottom-40 -left-24 size-72 rounded-full bg-[var(--pink-marca)]/12 blur-3xl md:size-[28rem]" />
          <div className="bg-halftone-oscuro absolute inset-0" />
          {!decorativa && (
            <>
              <Fragmento
                giro={90}
                color="var(--teal-marca)"
                className="absolute top-[12%] -right-10 h-32 opacity-25 md:-right-6 md:h-52"
              />
              <Fragmento
                giro={270}
                reflejo
                color="var(--pink-marca)"
                className="absolute bottom-[10%] -left-8 h-24 opacity-15 md:h-36"
              />
            </>
          )}
        </div>
      </div>
      {children}
    </Tag>
  );
}
