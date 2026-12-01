// "¿En qué te podemos ayudar?": lo que incluye el servicio, como un explorador
// (lista numerada + panel en escritorio, acordeón en móvil) en lugar de una
// rejilla de tarjetas. Ver ExploradorAyuda.tsx.
// Va sobre una banda clara (tema claro), como "El problema" en el inicio:
// rompe el oscuro después del hero.

import { BandaClara } from "../../components/brand";
import { SectionHeader } from "../../components/ui";
import type { Servicio } from "../../content/servicios";
import { ACENTOS } from "./acento";
import ExploradorAyuda from "./ExploradorAyuda";

export default function Ayuda({ servicio }: { servicio: Servicio }) {
  const { ayuda } = servicio;
  const acento = ACENTOS[servicio.acento];
  // Los íconos se renderizan aquí: un componente no puede pasar del servidor
  // al cliente, un elemento sí.
  const items = ayuda.items.map(({ icono: Icono, ...resto }) => ({ ...resto, icono: <Icono /> }));

  return (
    // En lg todo debe caber en una pantalla: menos aire en la banda, título y
    // bajada lado a lado, y renglones más bajos (ver ExploradorAyuda).
    <BandaClara
      id="ayuda"
      aria-labelledby="ayuda-titulo"
      sentido="derecha"
      sinPadding
      className="mt-12 py-[calc(max(28px,6vw)+3rem)] md:mt-16 md:py-[calc(max(28px,6vw)+4rem)] lg:py-[calc(max(22px,4vw)+2rem)]"
    >
      <div className="container-brand">
        <SectionHeader
          id="ayuda-titulo"
          align="left"
          eyebrow={servicio.nombre}
          title={
            <>
              {ayuda.titulo.antes} <em>{ayuda.titulo.destacado}</em>
            </>
          }
          description={ayuda.bajada}
          className="lg:grid lg:grid-cols-2 lg:items-end lg:gap-x-12 lg:[&>*:first-child]:col-span-2 lg:[&>*:first-child]:justify-self-start lg:[&_h2]:text-5xl"
        />
        <div className="mt-10 md:mt-14 lg:mt-8">
          <ExploradorAyuda items={items} colorA={acento.a} colorB={acento.b} />
        </div>
      </div>
    </BandaClara>
  );
}
