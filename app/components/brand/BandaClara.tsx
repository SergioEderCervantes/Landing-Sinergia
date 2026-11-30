"use client";

// Banda clara diagonal: un tramo de fondo en lavanda de marca, de borde a
// borde y sin redondeo, con los bordes en diagonal y una cinta teal desfasada
// detrás. Al hacer scroll la banda se inclina un poco (skewY) y sus fragmentos
// hacen parallax; todo con transform, para no repintar en cada cuadro.
// Con prefers-reduced-motion queda fija.
//
// Tamaños (para que el claro no domine la página):
//  - "normal"    → envuelve un bloque con aire alrededor.
//  - "compacta"  → envuelve un bloque corto (una fila de tarjetas, unos pasos).
//  - "parcial"   → la banda ocupa solo la franja central del contenido; arriba
//                  y abajo se ve el fondo oscuro. Para bloques altos (casos).
//  - "inferior"  → la banda arranca a media altura y llega hasta abajo: el
//                  final de un bloque "se asienta" sobre ella.
//  - "cinta"     → solo decoración: una franja delgada entre secciones.
// Dentro, todo usa el tema claro (.tema-claro en globals.css), salvo "cinta".

import { useRef, type CSSProperties, type ReactNode } from "react";
import { ensureGsap, gsap, useGSAP } from "../../lib/gsapClient";
import Fragmento from "./Fragmento";

type Tamano = "normal" | "compacta" | "parcial" | "inferior" | "cinta";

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
  inferior: {
    inclinacion: "max(22px, 4vw)",
    padding: "pb-[calc(max(22px,4vw)+6rem)] md:pb-[calc(max(22px,4vw)+8rem)]",
    zona: "inset-x-0 top-[50%] bottom-0",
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
      const capa = el.querySelector<HTMLElement>("[data-capa]");
      const fragmentos = gsap.utils.toArray<HTMLElement>("[data-frag]", el);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 };
        // Movimiento con transform (lo resuelve la GPU, sin repintar): la banda
        // se inclina un poco al pasar. El recorte (clip-path) no cambia.
        if (capa) {
          gsap.fromTo(
            capa,
            { skewY: alto === 1 ? 1.4 : -1.4 },
            { skewY: alto === 1 ? -0.6 : 0.6, ease: "none", scrollTrigger: st },
          );
        }
        // Parallax: los fragmentos se desplazan más lento que la página
        fragmentos.forEach((f, n) => {
          gsap.fromTo(f, { yPercent: n % 2 ? -25 : 25 }, { yPercent: n % 2 ? 25 : -25, ease: "none", scrollTrigger: st });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  // Recorte fijo: --t = 1 → la esquina izquierda baja; 0 → la derecha.
  const forma =
    `polygon(0 calc(var(--i) * var(--t)), 100% calc(var(--i) * (1 - var(--t))), ` +
    `100% calc(100% - var(--i) * var(--t)), 0 calc(100% - var(--i) * (1 - var(--t))))`;

  // Brillos con degradados radiales en vez de blur: no cuestan al hacer scroll.
  const brillos =
    "radial-gradient(60% 55% at 92% 8%, rgb(71 191 215 / 0.28), transparent 70%), " +
    "radial-gradient(45% 50% at 5% 95%, rgb(252 43 182 / 0.12), transparent 70%), " +
    "linear-gradient(135deg, var(--banda-a), var(--banda-b) 50%, var(--banda-c))";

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
        <div data-capa className="absolute inset-0 will-change-transform">
          {/* Cinta teal detrás, desfasada unos px: efecto de banda doble */}
          <div
            className="absolute inset-x-0 -inset-y-2 bg-[var(--teal-marca)]"
            style={{ clipPath: forma, transform: "translateY(8px)" }}
          />
          {/* Banda: lavanda de marca → tinte teal, brillos, halftone y fragmentos */}
          <div className="absolute inset-0 overflow-hidden" style={{ clipPath: forma, backgroundImage: brillos }}>
            <div className="bg-halftone-oscuro absolute inset-0" />
            {!decorativa && (
              <>
                <div data-frag className="absolute top-[12%] -right-10 md:-right-6">
                  <Fragmento giro={90} color="var(--teal-marca)" className="h-32 opacity-25 md:h-52" />
                </div>
                <div data-frag className="absolute bottom-[10%] -left-8">
                  <Fragmento giro={270} reflejo color="var(--pink-marca)" className="h-24 opacity-15 md:h-36" />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      {children}
    </Tag>
  );
}
