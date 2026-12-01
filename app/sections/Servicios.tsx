// "Lo hacemos por ti". Los 3 servicios con la tarjeta oscura del sistema
// (Card surface + IconBadge teal). Cada tarjeta lleva a su página: el botón
// es el único enlace y se estira (after:inset-0) para que toda la tarjeta
// sea clicable sin enlaces duplicados para lectores de pantalla.
// Móvil primero: 1 columna → 3 en lg.

import Link from "next/link";
import { BandaClara } from "../components/brand";
import { Card, IconBadge, SectionHeader } from "../components/ui";
import { SERVICIOS } from "../content/inicio";
import { SERVICIOS_PAGINAS } from "../content/servicios";

export default function Servicios() {
  const { titulo } = SERVICIOS;
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="pt-20 md:pt-28">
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
      </div>

      {/* La mitad inferior de las tarjetas "se asienta" en una banda clara */}
      <BandaClara as="div" tamano="inferior" tema={false} sentido="derecha" className="mt-12 md:mt-16">
        <div className="container-brand">
          <ul className="grid gap-4 lg:grid-cols-3 lg:gap-5">
            {SERVICIOS.items.map((s) => {
              const pagina = SERVICIOS_PAGINAS[s.servicio];
              const Icono = pagina.icono;
              return (
                <li key={s.titulo}>
                  <Card interactive className="group flex h-full flex-col">
                    <IconBadge variant="dark" size="lg">
                      <Icono />
                    </IconBadge>
                    <h3 className="mt-6 font-display text-2xl font-bold uppercase leading-none sm:text-[1.65rem]">
                      {s.titulo}
                    </h3>
                    <p className="mt-3 flex-1 text-base leading-relaxed text-muted">{s.texto}</p>
                    <Link
                      href={pagina.href}
                      prefetch={false}
                      className="mt-6 inline-flex h-12 items-center justify-center gap-2 self-start rounded-ui border-2 border-line-strong px-6 text-sm font-bold uppercase tracking-[0.04em] text-lavender-web transition-colors duration-300 ease-brand group-hover:border-teal group-hover:text-teal after:absolute after:inset-0 after:rounded-card focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal"
                    >
                      Conoce {pagina.corto}
                      <svg
                        aria-hidden
                        viewBox="0 0 20 20"
                        className="size-4 transition-transform duration-300 ease-brand group-hover:translate-x-1"
                      >
                        <path
                          d="M4 10h11m-4-5 5 5-5 5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  </Card>
                </li>
              );
            })}
          </ul>
        </div>
      </BandaClara>
    </section>
  );
}
