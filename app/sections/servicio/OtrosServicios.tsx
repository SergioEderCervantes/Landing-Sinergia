// Cierre de la página de servicio: los otros dos servicios, para seguir
// recorriendo el sitio. Toda la tarjeta es clicable con un solo enlace
// (el del título, estirado con after:inset-0).
// Va en una banda clara: cierra la página en claro antes del footer, como el
// CTA final del inicio.

import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { BandaClara } from "../../components/brand";
import { Card, IconBadge } from "../../components/ui";
import { LISTA_SERVICIOS, type ServicioId } from "../../content/servicios";

export default function OtrosServicios({ actual }: { actual: ServicioId }) {
  const otros = LISTA_SERVICIOS.filter((s) => s.id !== actual);
  return (
    <BandaClara aria-labelledby="otros-titulo" tamano="compacta" sentido="izquierda" className="mt-20 md:mt-28">
      <div className="container-brand">
        <h2 id="otros-titulo" className="font-display text-3xl font-bold uppercase leading-none sm:text-4xl" data-revelar>
          Todo en un <span className="text-teal">mismo equipo</span>
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted" data-revelar>
          Marketing, branding y software se potencian cuando los hace el mismo equipo. ¿También necesitas…?
        </p>

        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {otros.map((s) => {
            const Icono = s.icono;
            return (
              <li key={s.id} className="min-w-0">
                <Card interactive className="group flex h-full items-center gap-4 sm:gap-5">
                  <IconBadge variant="light" size="md" className="max-[380px]:hidden">
                    <Icono />
                  </IconBadge>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl font-bold uppercase leading-none [overflow-wrap:anywhere] min-[400px]:text-2xl sm:text-3xl">
                      <Link
                        href={s.href}
                        prefetch={false}
                        className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none"
                      >
                        {s.nombre}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.resumen}</p>
                  </div>
                  <LuArrowRight
                    aria-hidden
                    className="size-6 shrink-0 text-teal transition-transform duration-300 ease-brand group-hover:translate-x-1"
                  />
                </Card>
              </li>
            );
          })}
        </ul>
      </div>
    </BandaClara>
  );
}
