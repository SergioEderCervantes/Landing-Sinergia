"use client";

// Explorador de "¿En qué te podemos ayudar?". En vez de una rejilla de
// tarjetas iguales, una lista numerada que se explora:
//  - lg+: lista a la izquierda y UN panel fijo a la derecha (marco con muescas)
//    que muestra lo elegido. Cambia al pasar el cursor o al hacer clic.
//  - < lg: acordeón. Cada renglón se abre y cierra por su cuenta, en su lugar
//    (grid-rows 0fr → 1fr). No se cierran los demás a propósito: cerrar el de
//    arriba movía todo el contenido y obligaba a corregir el scroll (se sentía
//    trabado). Así nada de lo que está arriba del renglón tocado se mueve.
// Cada renglón es un botón con aria-expanded/aria-controls; lo cerrado lleva
// `inert` para que no se pueda tabular dentro.

import { useState, type ReactNode } from "react";
import { LuArrowRight, LuCheck, LuPlus } from "react-icons/lu";
import { Fragmento, MarcoMuesca } from "../../components/brand";
import { Button } from "../../components/ui";
import { cn } from "../../lib/utils";

export type ItemExplorador = {
  titulo: string;
  texto: string;
  entregables: string[];
  /** Ícono ya renderizado (los componentes no cruzan del servidor al cliente). */
  icono: ReactNode;
};

type Props = {
  items: ItemExplorador[];
  /** Colores del acento del servicio (fragmento decorativo del panel). */
  colorA: string;
  colorB: string;
};

const num = (i: number) => String(i + 1).padStart(2, "0");

function Entregables({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((e) => (
        <li
          key={e}
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3 py-1.5 text-sm font-medium"
        >
          <LuCheck aria-hidden className="size-3.5 shrink-0 stroke-[3] text-[var(--pink-marca)]" />
          {e}
        </li>
      ))}
    </ul>
  );
}

export default function ExploradorAyuda({ items, colorA, colorB }: Props) {
  // Móvil: renglones abiertos (independientes). Escritorio: el que muestra el panel.
  const [abiertos, setAbiertos] = useState<ReadonlySet<number>>(() => new Set([0]));
  const [mostrado, setMostrado] = useState(0);

  // Clic / toque: en móvil alterna ese renglón; en escritorio lo muestra en el panel.
  const alTocar = (i: number) => {
    setMostrado(i);
    if (window.matchMedia("(min-width: 64rem)").matches) return;
    setAbiertos((prev) => {
      const sig = new Set(prev);
      if (sig.has(i)) sig.delete(i);
      else sig.add(i);
      return sig;
    });
  };

  const actual = items[mostrado];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
      {/* Lista (y acordeón en móvil) */}
      <ol className="border-t border-line lg:col-span-6">
        {items.map((item, i) => {
          const abierto = abiertos.has(i);
          const elegido = mostrado === i;
          const panelId = `ayuda-panel-${i}`;
          return (
            <li key={item.titulo} className="border-b border-line" data-revelar>
              <button
                type="button"
                aria-expanded={abierto}
                aria-controls={`${panelId} ayuda-panel-escritorio`}
                onClick={() => alTocar(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setMostrado(i)}
                className="group relative flex w-full cursor-pointer items-center gap-4 py-5 text-left sm:gap-6 lg:py-6"
              >
                {/* Barra rosa del elegido (escritorio) */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1/2 -left-4 hidden h-10 w-1 -translate-y-1/2 origin-center rounded-full bg-[var(--pink-marca)] transition-transform duration-500 ease-brand lg:block",
                    elegido ? "scale-y-100" : "scale-y-0",
                  )}
                />
                <span
                  aria-hidden
                  className={cn(
                    "w-8 shrink-0 font-display text-lg font-bold transition-colors duration-300",
                    abierto ? "text-pink-texto" : "text-subtle",
                    elegido ? "lg:text-pink-texto" : "lg:text-subtle",
                  )}
                >
                  {num(i)}
                </span>
                <span
                  className={cn(
                    "min-w-0 flex-1 font-display text-[1.4rem] font-bold uppercase leading-none transition-colors duration-300 [overflow-wrap:anywhere] min-[400px]:text-[1.65rem] sm:text-3xl",
                    abierto ? "text-teal" : "text-lavender-web/85",
                    // En escritorio manda el elegido, no el abierto
                    elegido ? "lg:text-teal" : "lg:text-lavender-web/60 lg:group-hover:text-lavender-web",
                  )}
                >
                  {item.titulo}
                </span>
                {/* Móvil: + que gira a × · Escritorio: flecha en el elegido */}
                <span
                  aria-hidden
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full border-2 transition-[transform,border-color,background-color,color] duration-300 ease-out lg:hidden",
                    abierto ? "rotate-45 border-shock-pink bg-shock-pink text-white" : "border-line-strong text-teal",
                  )}
                >
                  <LuPlus className="size-5 stroke-[2.5]" />
                </span>
                <LuArrowRight
                  aria-hidden
                  className={cn(
                    "hidden size-6 shrink-0 text-teal transition-[opacity,translate] duration-500 ease-brand lg:block",
                    elegido ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0",
                  )}
                />
              </button>

              {/* Panel del acordeón (solo < lg) */}
              <div
                id={panelId}
                inert={!abierto}
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-out lg:hidden",
                  abierto ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <div className={cn("pb-6 pl-12 transition-opacity duration-300 sm:pl-14", abierto ? "opacity-100" : "opacity-0")}>
                    <p className="text-base leading-relaxed text-muted">{item.texto}</p>
                    <Entregables items={item.entregables} className="mt-4" />
                    <a
                      href="#evalua"
                      className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-[0.06em] text-teal"
                    >
                      Quiero esto <LuArrowRight aria-hidden className="size-4" />
                    </a>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Panel de escritorio: fijo mientras se recorre la lista */}
      <div id="ayuda-panel-escritorio" aria-live="polite" className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
        <MarcoMuesca variante="brand" grosor={3} relleno="var(--surface)">
          {/* El fondo lo pinta el marco (relleno con muescas). Este contenedor
              no lleva fondo propio: se asomaría por las muescas. */}
          <div className="relative isolate min-h-[30rem] overflow-hidden rounded-[1.25rem] p-10 pt-14 xl:p-12 xl:pt-16">
            {/* Fondo: halftone y fragmentos */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <div className="bg-halftone absolute inset-0 opacity-60" />
              <Fragmento color={colorA} className="absolute top-6 right-6 w-14 opacity-25" />
              <Fragmento color={colorB} giro={180} className="absolute right-10 bottom-24 w-8 opacity-40" />
            </div>

            {/* key: cada cambio entra con animación */}
            <div key={mostrado} className="animate-entrada">
              <span className="grid size-20 place-items-center rounded-card border-4 border-(--teal-marca)/60 bg-gunmetal text-(--teal-marca) [&_svg]:size-10 [&_svg]:stroke-[2.25]">
                {actual.icono}
              </span>
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-pink-texto">
                {num(mostrado)} / {num(items.length - 1)}
              </p>
              <h3 className="mt-2 font-display text-4xl font-bold uppercase leading-[0.95] text-balance xl:text-5xl">
                {actual.titulo}
              </h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{actual.texto}</p>
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-subtle">Lo que incluye</p>
              <Entregables items={actual.entregables} className="mt-3" />
              <Button href="#evalua" arrow fullWidth={false} className="mt-9">
                Quiero esto
              </Button>
            </div>
          </div>
        </MarcoMuesca>
      </div>
    </div>
  );
}
