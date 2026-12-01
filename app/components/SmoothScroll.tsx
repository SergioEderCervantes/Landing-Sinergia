"use client";

// Scroll suave con Lenis, sincronizado con GSAP ScrollTrigger (las animaciones
// ligadas al scroll siguen el mismo ritmo). En pantallas táctiles el scroll se
// queda nativo (es lo que el usuario espera en el celular) y con
// prefers-reduced-motion no se activa.
// Otros componentes pueden pausarlo con los eventos "lenis:stop" / "lenis:start"
// (p. ej. el menú móvil).

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { ensureGsap, gsap, ScrollTrigger } from "../lib/gsapClient";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ensureGsap();

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      // Anclas (#casos, #proceso…) con el desfase del header fijo
      anchors: { offset: -88 },
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const stop = () => lenis.stop();
    const start = () => lenis.start();
    window.addEventListener("lenis:stop", stop);
    window.addEventListener("lenis:start", start);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("lenis:stop", stop);
      window.removeEventListener("lenis:start", start);
      lenis.destroy();
    };
  }, []);

  // En táctil no hay hover: el borde de las tarjetas (.borde-pintado) se pinta
  // cuando la tarjeta entra en pantalla. Se vuelve a buscar al cambiar de página.
  const pathname = usePathname();
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.enVista = "";
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll(".borde-pintado").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Revelado al hacer scroll ([data-revelar] → data-revelado). Los que entran
  // juntos aparecen en cascada (70 ms entre uno y otro).
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => {
        let n = 0;
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.animationDelay = `${Math.min(n++, 5) * 70}ms`;
          el.dataset.revelado = "";
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll("[data-revelar]:not([data-revelado])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
