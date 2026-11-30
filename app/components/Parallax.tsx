"use client";

// Parallax ligero: desplaza su contenido en vertical mientras cruza la
// pantalla (solo transform, sin repintar). `desde` / `hasta` en % de su propia
// altura: valores negativos suben. Con prefers-reduced-motion no se mueve.

import { useRef, type ReactNode } from "react";
import { ensureGsap, gsap, useGSAP } from "../lib/gsapClient";

type ParallaxProps = {
  children: ReactNode;
  desde?: number;
  hasta?: number;
  className?: string;
};

export default function Parallax({ children, desde = -8, hasta = 8, className = "" }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsap();
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          { yPercent: desde },
          {
            yPercent: hasta,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: 0.5 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
