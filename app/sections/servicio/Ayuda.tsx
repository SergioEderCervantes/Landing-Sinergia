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
    <BandaClara id="ayuda" aria-labelledby="ayuda-titulo" sentido="derecha" className="mt-12 md:mt-16">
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
        />
        <div className="mt-10 md:mt-14">
          <ExploradorAyuda items={items} colorA={acento.a} colorB={acento.b} />
        </div>
      </div>
    </BandaClara>
  );
}
