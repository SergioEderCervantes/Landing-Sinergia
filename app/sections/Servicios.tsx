// "Lo hacemos por ti" (M6). Los 4 servicios del pitch con la tarjeta oscura del
// sistema (Card surface + IconBadge teal).
// Móvil primero: 1 columna → 2 en sm → 4 en xl.

import { LuChartNoAxesColumnIncreasing, LuCheck, LuCode, LuMegaphone, LuPenTool } from "react-icons/lu";
import { Card, IconBadge, SectionHeader } from "../components/ui";
import { SERVICIOS } from "../content/inicio";

const ICONOS = {
  marketing: LuMegaphone,
  branding: LuPenTool,
  datos: LuChartNoAxesColumnIncreasing,
  web: LuCode,
} as const;

export default function Servicios() {
  const { titulo } = SERVICIOS;
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="py-20 md:py-28">
      <div className="container-brand">
        <SectionHeader
          id="servicios-titulo"
          eyebrow={SERVICIOS.eyebrow}
          title={
            <>
              {titulo.antes} <em>{titulo.destacado}</em>
            </>
          }
          description={SERVICIOS.bajada}
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:gap-5 xl:grid-cols-4">
          {SERVICIOS.items.map((s) => {
            const Icono = ICONOS[s.icono];
            return (
              <li key={s.titulo}>
                <Card interactive className="flex h-full flex-col">
                  <IconBadge variant="dark" size="lg">
                    <Icono />
                  </IconBadge>
                  <h3 className="mt-6 font-display text-2xl font-bold uppercase leading-none sm:text-[1.65rem]">
                    {s.titulo}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">{s.texto}</p>
                  <ul className="mt-5 space-y-2 border-t border-line pt-5">
                    {s.incluye.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm font-medium leading-snug">
                        <LuCheck aria-hidden className="mt-0.5 size-4 shrink-0 stroke-[3] text-[var(--pink-marca)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
