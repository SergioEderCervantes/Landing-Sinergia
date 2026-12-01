// Sección "El problema" (M4). Tres tarjetas de la familia nueva (Card surface +
// IconBadge). Móvil primero: una columna; tres desde lg. Sin efectos de cursor:
// en móvil la tarjeta ya se ve completa.

import { LuMegaphoneOff, LuShapes, LuUnplug } from "react-icons/lu";
import { BandaClara } from "../components/brand";
import { Card, IconBadge, SectionHeader } from "../components/ui";
import { PROBLEMA } from "../content/inicio";

const ICONOS = {
  contenido: LuMegaphoneOff,
  marca: LuShapes,
  sistema: LuUnplug,
} as const;

export default function Problematica() {
  const { titulo } = PROBLEMA;
  return (
    // Escritorio: toda la sección va sobre una banda grande.
    // Móvil: el título queda en oscuro y solo las tarjetas van sobre una banda chica.
    <BandaClara
      aria-labelledby="problema-titulo"
      sentido="izquierda"
      rango="escritorio"
      sinPadding
      className="pt-20 md:pt-28 lg:py-[calc(max(28px,6vw)+4rem)]"
    >
      <div className="container-brand">
        <SectionHeader
          id="problema-titulo"
          eyebrow={PROBLEMA.eyebrow}
          accent="pink"
          title={
            <>
              {titulo.antes} <em>{titulo.destacado}</em> {titulo.despues}
            </>
          }
          description={PROBLEMA.bajada}
        />
      </div>

      <BandaClara
        as="div"
        tamano="compacta"
        sentido="izquierda"
        rango="movil"
        sinPadding
        className="mt-8 py-[calc(max(22px,4vw)+1.5rem)] md:mt-10 md:py-[calc(max(22px,4vw)+2.5rem)] lg:mt-14 lg:py-0"
      >
        <div className="container-brand">
        <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {PROBLEMA.items.map((item, i) => {
            const Icono = ICONOS[item.icono];
            return (
              <li key={item.titulo}>
                <Card interactive className="flex h-full gap-4 sm:gap-5 lg:flex-col">
                  <IconBadge variant="pink">
                    <Icono />
                  </IconBadge>
                  <div>
                    <p className="font-display text-sm font-bold text-subtle">0{i + 1}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold uppercase leading-none sm:text-[1.75rem]">
                      {item.titulo}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted">{item.texto}</p>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
        </div>
      </BandaClara>
    </BandaClara>
  );
}
