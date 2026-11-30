"use client";

// "¿Cómo lo hacemos?" (M4). Los 4 pasos del pitch con StepNumber.
// Una línea rosa avanza con el scroll y va encendiendo cada paso.
// Móvil primero: línea vertical a la izquierda (sin pin, para que el scroll
// del celular no se trabe); en lg la línea es horizontal y los pasos van en 4
// columnas. Con prefers-reduced-motion todo se muestra encendido, sin animar.

import { useRef } from "react";
import { SectionHeader, StepNumber } from "../components/ui";
import { PROCESO } from "../content/inicio";
import { ensureGsap, gsap, useGSAP } from "../lib/gsapClient";

export default function Proceso() {
  const ref = useRef<HTMLElement>(null);
  const { titulo, pasos } = PROCESO;

  useGSAP(
    () => {
      ensureGsap();
      const root = ref.current;
      if (!root) return;
      const lista = root.querySelector<HTMLElement>("[data-pasos]");
      const fill = root.querySelector<HTMLElement>("[data-fill]");
      const riel = root.querySelector<HTMLElement>("[data-riel]");
      const items = gsap.utils.toArray<HTMLElement>("[data-paso]", root);
      if (!lista || !fill || !riel || items.length === 0) return;

      // Punto en el que la línea "llega" a cada paso (0 → 1). En escritorio los
      // pasos están equiespaciados; en móvil se mide, porque cada texto tiene
      // distinta altura.
      let umbrales = items.map((_, i) => (items.length === 1 ? 0 : i / (items.length - 1)));

      // Móvil: la línea termina exactamente en el centro del último número.
      const ajustar = () => {
        const centros = items.map((li) => {
          const num = li.firstElementChild as HTMLElement;
          return li.offsetTop + num.offsetTop + num.offsetHeight / 2;
        });
        if (window.innerWidth < 1024) {
          const inicio = centros[0];
          const fin = centros[centros.length - 1];
          riel.style.top = `${inicio}px`;
          riel.style.bottom = `${lista.clientHeight - fin}px`;
          const largo = Math.max(fin - inicio, 1);
          umbrales = centros.map((c) => (c - inicio) / largo);
        } else {
          riel.style.top = "";
          riel.style.bottom = "";
          umbrales = items.map((_, i) => (items.length === 1 ? 0 : i / (items.length - 1)));
        }
      };
      ajustar();
      window.addEventListener("resize", ajustar);

      const encender = (progreso: number) => {
        items.forEach((el, i) => {
          // Un paso se enciende cuando la línea llega a él
          el.dataset.activo = String(progreso >= umbrales[i] - 0.02);
        });
      };

      const mm = gsap.matchMedia();
      mm.add(
        {
          movil: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          escritorio: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { movil } = ctx.conditions as { movil: boolean; escritorio: boolean };
          gsap.set(fill, movil ? { scaleY: 0, scaleX: 1 } : { scaleX: 0, scaleY: 1 });
          encender(0);
          gsap.to(fill, {
            [movil ? "scaleY" : "scaleX"]: 1,
            ease: "none",
            scrollTrigger: {
              trigger: lista,
              start: movil ? "top 70%" : "top 75%",
              end: movil ? "bottom 60%" : "top 35%",
              scrub: 0.6,
              onUpdate: (st) => encender(st.progress),
            },
          });
        },
      );
      return () => {
        mm.revert();
        window.removeEventListener("resize", ajustar);
      };
    },
    { scope: ref },
  );

  return (
    <section id="proceso" ref={ref} aria-labelledby="proceso-titulo" className="py-20 md:py-28">
      <div className="container-brand">
        <SectionHeader
          id="proceso-titulo"
          eyebrow={PROCESO.eyebrow}
          title={
            <>
              {titulo.antes} <em>{titulo.destacado}</em>
            </>
          }
          description={PROCESO.bajada}
        />

        <ol data-pasos className="relative mx-auto mt-12 max-w-xl md:mt-16 lg:grid lg:max-w-none lg:grid-cols-4 lg:gap-8">
          {/* Riel y relleno de la línea. Móvil: vertical, centrado en los números (28 px). lg: horizontal. */}
          <div
            aria-hidden
            data-riel
            // lg: de centro a centro del primer y último número. Columna = (100% - 3 × 32px) / 4, su mitad = 12.5% - 12px.
            className="absolute top-7 bottom-7 left-7 w-0.5 -translate-x-1/2 rounded-full bg-line lg:top-7 lg:right-[calc(12.5%-12px)] lg:bottom-auto lg:left-[calc(12.5%-12px)] lg:h-0.5 lg:w-auto lg:translate-x-0 lg:-translate-y-1/2"
          >
            <div data-fill className="h-full w-full origin-top rounded-full bg-shock-pink lg:origin-left" />
          </div>

          {pasos.map((paso, i) => (
            <li
              key={paso.titulo}
              data-paso
              data-activo="true"
              className="group relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-6 lg:pb-0 lg:text-center"
            >
              <StepNumber
                n={i + 1}
                // Inactivo: colores sólidos (sin opacidad) para que la línea no se vea a través del número
                className="relative transition-[background-color,color,box-shadow,transform] duration-500 ease-brand group-data-[activo=false]:scale-90 group-data-[activo=false]:bg-surface group-data-[activo=false]:text-subtle group-data-[activo=false]:shadow-none group-data-[activo=false]:ring-2 group-data-[activo=false]:ring-line-strong"
              />
              <div className="pt-1.5 lg:max-w-60 lg:pt-0">
                <h3 className="font-display text-2xl font-bold uppercase leading-none transition-colors duration-500 group-data-[activo=false]:text-lavender-web/50 sm:text-[1.75rem]">
                  {paso.titulo}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">{paso.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
