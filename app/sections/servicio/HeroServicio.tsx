// Hero de una página de servicio. No repite el hero del inicio (isotipo +
// dos botones) ni las tarjetas de las secciones: cada servicio muestra una
// escena propia que enseña el trabajo (escenas/), y las cifras van como una
// fila editorial con divisores, no como tarjetas.
// Móvil primero: texto → acción → escena → cifras. En lg, texto y escena en
// dos columnas y las cifras debajo, a todo el ancho.
// Sin JavaScript: animaciones CSS que se apagan con movimiento reducido.

import Link from "next/link";
import type { ComponentType } from "react";
import { LuArrowDown } from "react-icons/lu";
import { Button } from "../../components/ui";
import type { Servicio, ServicioId } from "../../content/servicios";
import { ACENTOS } from "./acento";
import EscenaBranding from "./escenas/EscenaBranding";
import EscenaMarketing from "./escenas/EscenaMarketing";
import EscenaSoftware from "./escenas/EscenaSoftware";

const ESCENAS: Record<ServicioId, ComponentType> = {
  marketing: EscenaMarketing,
  branding: EscenaBranding,
  software: EscenaSoftware,
};

const retraso = (ms: number) => ({ animationDelay: `${ms}ms` });

export default function HeroServicio({ servicio }: { servicio: Servicio }) {
  const { hero } = servicio;
  const acento = ACENTOS[servicio.acento];
  const Escena = ESCENAS[servicio.id];

  return (
    <section
      aria-labelledby="servicio-titulo"
      className="relative overflow-x-clip pt-[calc(4rem+env(safe-area-inset-top))] md:pt-24"
    >
      {/* Brillo de fondo detrás de la escena */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className={`absolute top-10 -right-32 size-[30rem] rounded-full blur-3xl md:size-[40rem] ${acento.brillo}`} />
      </div>

      <div className="container-brand relative">
        {/* Migas */}
        <nav aria-label="Ruta" className="animate-entrada pt-6 md:pt-8" style={retraso(0)}>
          <ol className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-subtle">
            <li>
              <Link href="/" className="transition-colors hover:text-teal">
                Inicio
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-lavender-web/80">
              {servicio.nombre}
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-10 py-10 md:py-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p
              className={`animate-entrada font-display text-base font-bold uppercase tracking-[0.02em] sm:text-lg ${acento.texto}`}
              style={retraso(60)}
            >
              {hero.eyebrow}
            </p>
            <h1
              id="servicio-titulo"
              className="mt-3 animate-entrada font-display text-[clamp(2.6rem,11.5vw,5rem)] font-bold uppercase leading-[0.9] tracking-[-0.01em] text-balance lg:text-[4.5rem] xl:text-[5.25rem]"
              style={retraso(160)}
            >
              {hero.titulo.antes} <span className={acento.texto}>{hero.titulo.destacado}</span>
            </h1>
            <p
              className="mt-5 max-w-xl animate-entrada text-lg leading-relaxed text-muted text-pretty md:text-xl"
              style={retraso(260)}
            >
              {hero.bajada}
            </p>
            <div className="mt-7 flex animate-entrada flex-col gap-4 sm:flex-row sm:items-center sm:gap-7" style={retraso(360)}>
              <Button href="#evalua-form" size="lg" arrow>
                Evalúa mi negocio
              </Button>
              <a
                href="#casos-servicio"
                className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-bold uppercase tracking-[0.06em] text-lavender-web/80 underline-offset-8 transition-colors hover:text-teal hover:underline"
              >
                Ver resultados <LuArrowDown aria-hidden className="size-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Escena />
          </div>
        </div>

        {/* Cifras: fila editorial [PLACEHOLDER: datos de ejemplo] */}
        <dl className="grid animate-entrada border-y border-line sm:grid-cols-3" style={retraso(500)}>
          {hero.cifras.map((c, i) => (
            <div
              key={c.valor}
              className={`flex items-baseline gap-4 py-5 sm:flex-col sm:gap-2 sm:px-6 sm:py-7 ${i > 0 ? "border-t border-line sm:border-t-0 sm:border-l" : "sm:pl-0"}`}
            >
              <dd className="order-first shrink-0 font-display text-4xl font-bold uppercase leading-none text-lavender-web sm:text-5xl">
                {c.valor}
              </dd>
              <dt className="text-sm leading-snug text-muted">{c.etiqueta}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
