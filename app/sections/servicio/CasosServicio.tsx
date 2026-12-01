// Casos de éxito del servicio (tarjeta compacta).
// Móvil: carrusel horizontal con snap (la siguiente tarjeta se asoma para
// invitar a deslizar). md: 2 columnas. lg: 3 (o 2 → 4 en xl si hay cuatro).
// Tarjetas blancas sobre una banda parcial, como los casos del inicio.

import CasoCompacto from "../../components/CasoCompacto";
import { BandaClara } from "../../components/brand";
import { SectionHeader } from "../../components/ui";
import type { Servicio } from "../../content/servicios";
import { casosDe } from "../../model/EXITO";

export default function CasosServicio({ servicio }: { servicio: Servicio }) {
  const casos = casosDe(servicio.id);
  if (!casos.length) return null;
  const columnas = casos.length === 4 ? "lg:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-3";

  return (
    <section id="casos-servicio" aria-labelledby="casos-servicio-titulo" className="pt-20 md:pt-28">
      <div className="container-brand">
        <SectionHeader
          id="casos-servicio-titulo"
          eyebrow="Casos de éxito"
          title={
            <>
              {servicio.casos.titulo.antes} <em>{servicio.casos.titulo.destacado}</em>
            </>
          }
          description={servicio.casos.bajada}
        />
      </div>

      <BandaClara as="div" tamano="parcial" sentido="izquierda" sinPadding className="mt-6 py-6 md:mt-10 md:py-10">
      <div className="container-brand">
        <ul
          aria-label={`Casos de ${servicio.corto}`}
          className={`-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:gap-5 ${columnas}`}
        >
          {casos.map((caso, i) => (
            <li key={caso.slug} className="w-[85%] shrink-0 snap-start sm:w-[60%] md:w-auto">
              <CasoCompacto caso={caso} indice={i} />
            </li>
          ))}
        </ul>
        <p aria-hidden className="mt-2 text-center text-xs font-bold uppercase tracking-[0.16em] text-subtle md:hidden">
          Desliza para ver más →
        </p>
      </div>
      </BandaClara>
    </section>
  );
}
