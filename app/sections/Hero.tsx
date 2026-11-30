// Hero (M3). Limpio a propósito: titular gigante en Apotek, bajada, dos
// acciones y el isotipo que se arma. Sin marco ni adornos extra.
// Móvil primero: en 375 px el titular, la bajada y la acción principal caben
// en la primera pantalla; el isotipo va como acento detrás del texto.
// Sin JavaScript: las animaciones son CSS y se apagan con prefers-reduced-motion.

import { Isotipo } from "../components/brand";
import Parallax from "../components/Parallax";
import { Button } from "../components/ui";
import { HERO } from "../content/inicio";
import { SITIO } from "../content/sitio";

const retraso = (ms: number) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-titulo"
      className="relative flex min-h-svh flex-col overflow-x-clip pt-[calc(4rem+env(safe-area-inset-top))] pb-6 md:pt-24 md:pb-10"
    >
      {/* Brillos de fondo (ligeros: sin canvas ni blur gigante en móvil) */}
      {/* Se extiende por debajo del hero y se desvanece: así no hay un corte
          en seco contra la siguiente sección. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-64 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_45%,transparent)]"
      >
        <div className="absolute -top-24 -right-24 size-72 rounded-full bg-teal/15 blur-3xl md:size-[28rem]" />
        <div className="absolute bottom-48 -left-24 size-64 rounded-full bg-shock-pink/10 blur-3xl md:size-96" />
      </div>

      <div className="container-brand relative flex flex-1 items-center py-10 md:py-14">
          <div className="relative grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Isotipo: acento detrás del texto en móvil, columna propia en escritorio */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-6 -right-10 w-44 opacity-25 md:w-64 md:opacity-20 lg:static lg:order-2 lg:col-span-5 lg:w-full lg:opacity-100"
            >
              <Parallax desde={6} hasta={-14}>
              <div className="lg:animate-flotar">
                <Isotipo
                  color="var(--lavender-web)"
                  colorBloque="var(--teal)"
                  className="mx-auto w-full max-w-md drop-shadow-[0_30px_60px_rgb(0_15_22/0.6)] [&_.iso-bloque]:origin-center [&_.iso-bloque]:animate-iso-bloque [&_.iso-bloque]:[transform-box:fill-box] [&_.iso-pieza]:origin-center [&_.iso-pieza]:animate-iso-pieza [&_.iso-pieza]:[transform-box:fill-box]"
                />
              </div>
              </Parallax>
            </div>

            <div className="relative lg:order-1 lg:col-span-7">
              <p className="animate-entrada font-display text-base font-bold uppercase tracking-[0.02em] text-teal sm:text-lg" style={retraso(0)}>
                {HERO.eyebrow}
              </p>

              <h1
                id="hero-titulo"
                className="mt-3 animate-entrada font-display text-[clamp(2.75rem,12.5vw,5.5rem)] lg:text-[5.5rem] xl:text-[6.5rem] font-bold uppercase leading-[0.88] tracking-[-0.01em]"
                style={retraso(120)}
              >
                {HERO.titulo.antes}{" "}
                <span className="text-teal">{HERO.titulo.destacado}</span>
              </h1>

              <p
                className="mt-5 max-w-xl animate-entrada text-lg leading-relaxed text-muted text-pretty md:text-xl"
                style={retraso(240)}
              >
                {HERO.bajada}
              </p>

              <div className="mt-7 flex animate-entrada flex-col gap-3 sm:flex-row" style={retraso(360)}>
                <Button href={SITIO.cta.href} size="lg" arrow>
                  {SITIO.cta.label}
                </Button>
                <Button href={HERO.ctaSecundario.href} variant="secondary" size="lg">
                  {HERO.ctaSecundario.label}
                </Button>
              </div>
            </div>
          </div>
      </div>

      {/* Prueba de confianza: clientes reales de los casos */}
      <div className="container-brand relative mt-6 animate-entrada" style={retraso(600)}>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-subtle">{HERO.confianza.texto}</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {HERO.confianza.marcas.map((m) => (
              <li key={m} className="font-display text-lg font-bold uppercase text-lavender-web/60">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
