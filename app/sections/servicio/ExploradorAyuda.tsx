"use client";

// Explorador de "¿En qué te podemos ayudar?". En vez de una rejilla de
// tarjetas iguales, una lista numerada que se explora:
//  - lg+: lista a la izquierda y UN panel fijo a la derecha (marco con muescas)
//    que muestra lo elegido. Cambia al pasar el cursor o al hacer clic.
//  - < lg: lista en una caja de alto fijo. Al tocar una fila, las demás se
//    apartan y se desvanecen, la fila sube hasta arriba y su contenido se
//    despliega debajo (como el acordeón de antes). Abajo aparecen las dos
//    opciones siguientes con el mismo formato de fila. Tocar la fila abierta
//    (la ×) lo deshace y vuelve a la lista.
//    Decisión 2026-12-01: antes era un acordeón que crecía (grid-rows 0fr → 1fr)
//    y en Android se trababa: cada cuadro cambiaba el alto de la sección y la
//    banda de fondo (clip-path, degradados, halftone) se volvía a pintar
//    completa. Ahora el alto nunca cambia y la animación es solo transform,
//    opacity y el recorte (clip-path) del panel, con Web Animations (FLIP).
// Mismo truco en ambos casos: todas las vistas van apiladas en la misma celda
// de un grid, así el alto lo marca la más larga y no hay saltos. Lo oculto
// lleva `inert` (no se tabula, no se toca, sale del árbol de accesibilidad).

import { useEffect, useLayoutEffect, useRef, useState, type ComponentPropsWithRef, type ReactNode } from "react";
import { flushSync } from "react-dom";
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

/** Alto del header fijo + aire: si el bloque queda debajo, se lleva a la vista. */
const BORDE_SUPERIOR = 88;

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

// ── Móvil: la fila tocada se extiende dentro de una caja de alto fijo ──────
const CURVA = "cubic-bezier(0.22, 1, 0.36, 1)"; // ease-brand
const DURACION = 500;

/** Una fila con el mismo formato en la lista, en la cabecera del detalle y en "otras opciones". */
function FilaMovil({
  i,
  titulo,
  abierta = false,
  icono,
  ...boton
}: {
  i: number;
  titulo: string;
  abierta?: boolean;
  icono?: (el: HTMLSpanElement | null) => void;
} & ComponentPropsWithRef<"button">) {
  return (
    <button type="button" {...boton} className="group flex w-full cursor-pointer items-center gap-4 py-5 text-left sm:gap-6">
      <span
        aria-hidden
        className={cn("w-8 shrink-0 font-display text-lg font-bold", abierta ? "text-pink-texto" : "text-subtle")}
      >
        {num(i)}
      </span>
      <span
        className={cn(
          "min-w-0 flex-1 font-display text-[1.4rem] font-bold uppercase leading-none [overflow-wrap:anywhere] min-[400px]:text-[1.65rem] sm:text-3xl",
          abierta ? "text-teal" : "text-lavender-web/85",
        )}
      >
        {titulo}
      </span>
      <span
        ref={icono}
        aria-hidden
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-full border-2",
          abierta ? "rotate-45 border-shock-pink bg-shock-pink text-white" : "border-line-strong text-teal",
        )}
      >
        <LuPlus className="size-5 stroke-[2.5]" />
      </span>
    </button>
  );
}

function ExploradorMovil({ items }: { items: ItemExplorador[] }) {
  // null = se ve la lista; un número = esa fila extendida.
  const [activo, setActivo] = useState<number | null>(null);
  const caja = useRef<HTMLDivElement>(null);
  const filas = useRef<(HTMLDivElement | null)[]>([]); // filas de la lista
  const botonesLista = useRef<(HTMLButtonElement | null)[]>([]);
  const detalles = useRef<(HTMLElement | null)[]>([]);
  const bloques = useRef<(HTMLDivElement | null)[]>([]); // cabecera + panel
  const paneles = useRef<(HTMLDivElement | null)[]>([]);
  const otras = useRef<(HTMLDivElement | null)[]>([]);
  const iconos = useRef<(HTMLSpanElement | null)[]>([]);
  const cabeceras = useRef<(HTMLButtonElement | null)[]>([]);
  const ocupado = useRef(false);
  // Lo que necesita la animación de apertura: desde qué altura sube la fila.
  const pendiente = useRef<{ desde: number; previo: number | null } | null>(null);

  const sinMovimiento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const alturaEnCaja = (el: Element | null | undefined) =>
    el && caja.current ? el.getBoundingClientRect().top - caja.current.getBoundingClientRect().top : 0;

  // Abrir: desde la lista o desde "otras opciones". `origen` es la fila tocada.
  const abrir = (i: number, origen: Element | null) => {
    if (ocupado.current || i === activo) return;
    pendiente.current = { desde: alturaEnCaja(origen), previo: activo };
    setActivo(i);
    // La fila sube hasta arriba de la caja: si esa parte quedó fuera de la
    // pantalla (se tocó una fila de abajo), se acompaña con scroll suave.
    const arriba = caja.current?.getBoundingClientRect().top ?? 0;
    if (arriba < BORDE_SUPERIOR) window.scrollBy({ top: arriba - BORDE_SUPERIOR, behavior: "smooth" });
  };

  // Animación de apertura: corre antes de pintar el nuevo estado (sin parpadeo).
  // Solo transform, opacity y clip-path de elementos chicos: el alto de la
  // caja no cambia y la banda de fondo no se vuelve a pintar.
  useLayoutEffect(() => {
    const p = pendiente.current;
    pendiente.current = null;
    if (!p || activo === null) return;
    cabeceras.current[activo]?.focus({ preventScroll: true });
    if (sinMovimiento()) return;
    ocupado.current = true;
    const anims: Animation[] = [];
    if (p.previo === null) {
      // Las demás filas se apartan: las de arriba suben y las de abajo bajan,
      // como si la fila extendida las empujara.
      filas.current.forEach((fila, k) => {
        if (!fila || k === activo) return;
        const y = k < activo ? -12 : 48;
        anims.push(
          fila.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateY(${y}px)` }], {
            duration: 300,
            easing: "ease-out",
          }),
        );
      });
    } else {
      const previo = detalles.current[p.previo];
      if (previo) anims.push(previo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, easing: "ease-out" }));
    }
    const bloque = bloques.current[activo];
    const panel = paneles.current[activo];
    const otra = otras.current[activo];
    const icono = iconos.current[activo];
    if (bloque) {
      anims.push(
        bloque.animate([{ transform: `translateY(${p.desde}px)` }, { transform: "none" }], {
          duration: DURACION,
          easing: CURVA,
        }),
      );
    }
    if (panel) {
      anims.push(
        panel.animate(
          [
            { clipPath: "inset(0 0 100% 0)", opacity: 0 },
            { clipPath: "inset(0 0 0% 0)", opacity: 1 },
          ],
          { duration: DURACION + 100, delay: 80, easing: CURVA, fill: "backwards" },
        ),
      );
    }
    if (otra) {
      anims.push(
        otra.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], {
          duration: 450,
          delay: 250,
          easing: CURVA,
          fill: "backwards",
        }),
      );
    }
    if (icono) anims.push(icono.animate([{ rotate: "0deg" }, { rotate: "45deg" }], { duration: DURACION, easing: CURVA }));
    void Promise.allSettled(anims.map((a) => a.finished)).then(() => {
      ocupado.current = false;
    });
  }, [activo]);

  // Cerrar: lo mismo al revés y, al terminar, se vuelve a la lista.
  const cerrar = async () => {
    if (ocupado.current || activo === null) return;
    const i = activo;
    if (sinMovimiento()) {
      setActivo(null);
      botonesLista.current[i]?.focus({ preventScroll: true });
      return;
    }
    ocupado.current = true;
    const hasta = alturaEnCaja(filas.current[i]);
    const anims: Animation[] = [];
    const animar = (el: Element | null | undefined, cuadros: Keyframe[], opciones: KeyframeAnimationOptions) => {
      if (el) anims.push(el.animate(cuadros, { fill: "forwards", ...opciones }));
    };
    animar(
      paneles.current[i],
      [
        { clipPath: "inset(0 0 0% 0)", opacity: 1 },
        { clipPath: "inset(0 0 100% 0)", opacity: 0 },
      ],
      { duration: 350, easing: "ease-in" },
    );
    animar(otras.current[i], [{ opacity: 1 }, { opacity: 0, transform: "translateY(24px)" }], { duration: 200, easing: "ease-in" });
    animar(bloques.current[i], [{ transform: "none" }, { transform: `translateY(${hasta}px)` }], {
      duration: DURACION,
      delay: 100,
      easing: CURVA,
    });
    animar(iconos.current[i], [{ rotate: "45deg" }, { rotate: "0deg" }], { duration: DURACION, delay: 100, easing: CURVA });
    filas.current.forEach((fila, k) => {
      if (k === i) return;
      const y = k < i ? -12 : 48;
      animar(fila, [{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: "none" }], {
        duration: 450,
        delay: 200,
        easing: CURVA,
        fill: "both",
      });
    });
    await Promise.allSettled(anims.map((a) => a.finished));
    // El cambio de estado y el fin de las animaciones van en el mismo cuadro:
    // la fila de la lista queda exactamente donde terminó la cabecera.
    flushSync(() => setActivo(null));
    anims.forEach((a) => a.cancel());
    ocupado.current = false;
    botonesLista.current[i]?.focus({ preventScroll: true });
  };

  return (
    <div ref={caja} className="grid lg:hidden" onKeyDown={(e) => e.key === "Escape" && void cerrar()}>
      {/* Lista */}
      <ol inert={activo !== null} className="self-start border-t border-line [grid-area:1/1]">
        {items.map((item, i) => (
          // data-revelar va en el li; lo que se oculta/anima es el div de adentro
          // (la animación de revelado dejaría el li siempre visible).
          <li key={item.titulo} data-revelar>
            <div
              ref={(el) => {
                filas.current[i] = el;
              }}
              className={cn("border-b border-line", activo === null ? "opacity-100" : "opacity-0")}
            >
              <FilaMovil
                ref={(el) => {
                  botonesLista.current[i] = el;
                }}
                i={i}
                titulo={item.titulo}
                aria-expanded={false}
                aria-controls={`ayuda-detalle-${i}`}
                onClick={(e) => abrir(i, e.currentTarget)}
              />
            </div>
          </li>
        ))}
      </ol>

      {/* Una vista por servicio: su fila arriba, extendida, y abajo otras opciones */}
      {items.map((item, i) => {
        const visible = activo === i;
        const siguientes = [1, 2].map((d) => (i + d) % items.length);
        return (
          <section
            key={item.titulo}
            ref={(el) => {
              detalles.current[i] = el;
            }}
            id={`ayuda-detalle-${i}`}
            aria-label={item.titulo}
            inert={!visible}
            className={cn(
              "flex flex-col border-t border-line [grid-area:1/1]",
              visible ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <div
              ref={(el) => {
                bloques.current[i] = el;
              }}
              className="border-b border-line"
            >
              <FilaMovil
                ref={(el) => {
                  cabeceras.current[i] = el;
                }}
                icono={(el) => {
                  iconos.current[i] = el;
                }}
                i={i}
                titulo={item.titulo}
                abierta
                aria-expanded
                aria-label={`${item.titulo}: cerrar y volver a la lista`}
                onClick={() => void cerrar()}
              />
              <div
                ref={(el) => {
                  paneles.current[i] = el;
                }}
                className="pb-6 pl-12 sm:pl-14"
              >
                <p className="text-base leading-relaxed text-muted">{item.texto}</p>
                <Entregables items={item.entregables} className="mt-4" />
                <a
                  href="#evalua-form"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-[0.06em] text-teal"
                >
                  Quiero esto <LuArrowRight aria-hidden className="size-4" />
                </a>
              </div>
            </div>

            {/* Justo debajo, con el mismo formato de fila: las siguientes
                opciones, como si la lista continuara */}
            <div
              ref={(el) => {
                otras.current[i] = el;
              }}
            >
              <ul>
                {siguientes.map((j) => (
                  <li key={items[j].titulo} className="border-b border-line">
                    <FilaMovil
                      i={j}
                      titulo={items[j].titulo}
                      aria-controls={`ayuda-detalle-${j}`}
                      onClick={(e) => abrir(j, e.currentTarget)}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </div>
  );
}

// ── Escritorio: lista + panel fijo ─────────────────────────────────────────
function ExploradorEscritorio({ items, colorA, colorB }: Props) {
  const [mostrado, setMostrado] = useState(0);
  // Al pasar el cursor hay una pausa corta para no parpadear al cruzar la lista.
  const pausa = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(pausa.current), []);

  const alPasar = (i: number) => {
    clearTimeout(pausa.current);
    pausa.current = setTimeout(() => setMostrado(i), 90);
  };
  const alTocar = (i: number) => {
    clearTimeout(pausa.current);
    setMostrado(i);
  };

  return (
    <div className="hidden lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-12">
      {/* Lista: los renglones se reparten el alto del panel */}
      <ol className="col-span-6 flex flex-col border-t border-line" onPointerLeave={() => clearTimeout(pausa.current)}>
        {items.map((item, i) => {
          const elegido = mostrado === i;
          return (
            <li key={item.titulo} className="flex flex-1 border-b border-line" data-revelar>
              <button
                type="button"
                aria-expanded={elegido}
                aria-controls="ayuda-panel-escritorio"
                onClick={() => alTocar(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && alPasar(i)}
                className="group relative flex w-full cursor-pointer items-center gap-6 py-3 text-left"
              >
                {/* Barra rosa del elegido */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1/2 -left-4 h-9 w-1 -translate-y-1/2 origin-center rounded-full bg-[var(--pink-marca)] transition-transform duration-500 ease-brand",
                    elegido ? "scale-y-100" : "scale-y-0",
                  )}
                />
                <span
                  aria-hidden
                  className={cn(
                    "w-8 shrink-0 font-display text-lg font-bold transition-colors duration-300",
                    elegido ? "text-pink-texto" : "text-subtle",
                  )}
                >
                  {num(i)}
                </span>
                <span
                  className={cn(
                    "min-w-0 flex-1 font-display text-[1.75rem] font-bold uppercase leading-none transition-colors duration-300 xl:text-3xl",
                    elegido ? "text-teal" : "text-lavender-web/60 group-hover:text-lavender-web",
                  )}
                >
                  {item.titulo}
                </span>
                <LuArrowRight
                  aria-hidden
                  className={cn(
                    "size-6 shrink-0 text-teal transition-[opacity,translate] duration-500 ease-brand",
                    elegido ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ol>

      {/* Panel */}
      <div id="ayuda-panel-escritorio" className="col-span-6">
        <MarcoMuesca variante="brand" grosor={3} relleno="var(--surface)">
          {/* El fondo lo pinta el marco (relleno con muescas). Este contenedor
              no lleva fondo propio: se asomaría por las muescas. */}
          <div className="relative isolate overflow-hidden rounded-[1.25rem] p-8 pt-9 xl:p-9 xl:pt-10">
            {/* Fondo: halftone y fragmentos */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <div className="bg-halftone absolute inset-0 opacity-60" />
              <Fragmento color={colorA} className="absolute top-6 right-6 w-12 opacity-25" />
              <Fragmento color={colorB} giro={180} className="absolute right-10 bottom-20 w-7 opacity-40" />
            </div>

            <p className="sr-only" aria-live="polite">
              {items[mostrado].titulo}
            </p>

            <div className="grid">
              {items.map((item, i) => {
                const activo = i === mostrado;
                return (
                  <div
                    key={item.titulo}
                    inert={!activo}
                    aria-hidden={!activo}
                    className={cn(
                      "[grid-area:1/1] transition-[opacity,translate,visibility] motion-reduce:transition-none",
                      activo
                        ? "visible translate-y-0 opacity-100 delay-100 duration-500 ease-brand"
                        : "invisible translate-y-2 opacity-0 duration-200 ease-out",
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <span className="grid size-14 shrink-0 place-items-center rounded-card border-4 border-(--teal-marca)/60 bg-gunmetal text-(--teal-marca) [&_svg]:size-7 [&_svg]:stroke-[2.25]">
                        {item.icono}
                      </span>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-pink-texto">
                        {num(i)} / {num(items.length - 1)}
                      </p>
                    </div>
                    <h3 className="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] text-balance xl:text-4xl">
                      {item.titulo}
                    </h3>
                    <p className="mt-2 max-w-md text-base leading-relaxed text-muted xl:text-lg">{item.texto}</p>
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-subtle">Lo que incluye</p>
                    <Entregables items={item.entregables} className="mt-3" />
                    <Button href="#evalua-form" arrow fullWidth={false} className="mt-6">
                      Quiero esto
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </MarcoMuesca>
      </div>
    </div>
  );
}

export default function ExploradorAyuda(props: Props) {
  return (
    <>
      <ExploradorMovil items={props.items} />
      <ExploradorEscritorio {...props} />
    </>
  );
}
