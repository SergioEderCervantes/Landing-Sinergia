"use client";

// Banda clara diagonal: un tramo de fondo claro, de borde a borde y sin
// redondeo, con los bordes superior e inferior en diagonal. Detrás asoma una
// segunda banda teal, un poco desfasada, como cinta. Al hacer scroll la
// inclinación se invierte poco a poco, así la banda "se mueve" con la página.
// Dentro, todo usa el tema claro (.tema-claro en globals.css).
// Con prefers-reduced-motion la banda queda fija en su inclinación inicial.

import { useRef, type ReactNode } from "react";
import { ensureGsap, gsap, useGSAP } from "../../lib/gsapClient";
import Fragmento from "./Fragmento";

type BandaClaraProps = {
  children: ReactNode;
  id?: string;
  "aria-labelledby"?: string;
  /** Hacia dónde sube la diagonal al inicio. Alternar entre bandas da ritmo. */
  sentido?: "izquierda" | "derecha";
  as?: "section" | "div";
  className?: string;
};

// Inclinación máxima: 6vw en escritorio (≈86 px a 1440) y nunca menos de 28 px.
const INCLINACION = "max(28px, 6vw)";

export default function BandaClara({
  children,
  id,
  sentido = "derecha",
  as: Tag = "section",
  className = "",
  ...aria
}: BandaClaraProps) {
  const ref = useRef<HTMLElement>(null);
  const alto = sentido === "derecha" ? 1 : 0; // 1 = esquina izquierda más baja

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
      {...aria}
      style={{ "--i": INCLINACION, "--t": alto } as React.CSSProperties}
      className={`tema-claro relative isolate py-[calc(max(28px,6vw)+3.5rem)] md:py-[calc(max(28px,6vw)+4.5rem)] ${className}`}
    >
      {/* Cinta teal detrás, desfasada unos px: da el efecto de banda doble */}
      <div
        aria-hidden
        className="absolute inset-x-0 -inset-y-2 -z-20 bg-[var(--teal-marca)]"
        style={{ clipPath: forma, transform: "translateY(10px)" }}
      />
      {/* Banda clara: lavanda de marca con degradado suave hacia teal, brillos
          de color y fragmentos del isotipo. Las tarjetas blancas resaltan encima. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 overflow-hidden bg-linear-to-br from-[var(--banda-a)] via-[var(--banda-b)] to-[var(--banda-c)]"
        style={{ clipPath: forma }}
      >
        <div className="absolute -top-32 -right-24 size-[28rem] rounded-full bg-[var(--teal-marca)]/25 blur-3xl md:size-[40rem]" />
        <div className="absolute -bottom-40 -left-24 size-80 rounded-full bg-[var(--pink-marca)]/12 blur-3xl md:size-[32rem]" />
        <div className="bg-halftone-oscuro absolute inset-0" />
        <Fragmento
          giro={90}
          color="var(--teal-marca)"
          className="absolute top-[12%] -right-10 h-40 opacity-25 md:-right-6 md:h-64"
        />
        <Fragmento
          giro={270}
          reflejo
          color="var(--pink-marca)"
          className="absolute bottom-[10%] -left-8 h-28 opacity-15 md:h-44"
        />
      </div>
      {children}
    </Tag>
  );
}
