// Tarjeta compacta de caso de éxito (páginas de servicio). El bento completo
// se queda en el inicio; aquí basta con: imagen, quién es, qué hicimos y dos
// cifras grandes. Si el caso no tiene imagen se muestra una composición de
// marca (halftone + fragmentos + iniciales).

import Image from "next/image";
import type { Exito } from "../model/EXITO";
import { Fragmento } from "./brand";
import { Card, Pill } from "./ui";

const PARES = [
  ["var(--pink-marca)", "var(--teal-marca)"],
  ["var(--teal-marca)", "var(--pink-marca)"],
  ["var(--lavender-web)", "var(--teal-marca)"],
] as const;

function VisualMarca({ nombre, indice }: { nombre: string; indice: number }) {
  const [a, b] = PARES[indice % PARES.length];
  const iniciales = nombre
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-linear-to-br from-deep to-gunmetal">
      <div className="bg-halftone absolute inset-0" />
      <Fragmento color={a === "var(--lavender-web)" ? "#e1e5f2" : a} giro={indice % 2 ? 90 : 0} className="absolute top-[10%] left-[6%] w-1/4 opacity-90" />
      <Fragmento color={b} giro={180} className="absolute right-[6%] bottom-[12%] w-1/6" />
      <span className="absolute inset-0 grid place-items-center font-display text-7xl font-bold uppercase text-[#e1e5f2] drop-shadow-[0_6px_18px_rgb(0_15_22/0.6)]">
        {iniciales}
      </span>
    </div>
  );
}

export default function CasoCompacto({ caso, indice }: { caso: Exito; indice: number }) {
  return (
    <Card
      as="article"
      interactive
      padding="none"
      aria-labelledby={`caso-${caso.slug}`}
      className="flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {caso.imagen ? (
          <>
            <Image
              src={caso.imagen.src}
              alt={`Trabajo de Sinergia para ${caso.name}`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 85vw"
              className="object-cover"
              style={{ objectPosition: caso.imagen.posicion ?? "50% 50%" }}
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-gunmetal/60 via-transparent to-transparent" />
          </>
        ) : (
          <VisualMarca nombre={caso.name} indice={indice} />
        )}
        <Pill variant="lavender" className="absolute bottom-3 left-3 bg-[#e1e5f2] text-[#022b3a]">
          {caso.categoria}
        </Pill>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 id={`caso-${caso.slug}`} className="font-display text-3xl font-bold uppercase leading-none">
          {caso.name}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted">{caso.shortDesc}</p>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
          {caso.services.slice(0, 3).map((s) => (
            <li key={s} className="flex items-center gap-2 text-sm font-medium text-lavender-web/85">
              <span aria-hidden className="size-1.5 shrink-0 rounded-[2px] bg-shock-pink" />
              {s}
            </li>
          ))}
        </ul>

        {/* mt-auto: las cifras quedan alineadas al fondo en toda la fila */}
        <dl className="mt-auto grid grid-cols-2 gap-4 pt-6 text-center">
          {caso.metricas.map((m) => (
            <div key={m.valor} className="flex flex-col items-center border-t-2 border-teal/50 pt-3">
              <dd className="font-display text-4xl font-bold uppercase leading-none text-teal">{m.valor}</dd>
              <dt className="mt-2 text-sm leading-snug text-lavender-web/75">{m.etiqueta}</dt>
            </div>
          ))}
        </dl>
      </div>
    </Card>
  );
}
