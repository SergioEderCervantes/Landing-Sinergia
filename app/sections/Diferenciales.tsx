// "No necesitas otra agencia, necesitas resultados" (M6). Pitch, diapositiva 7.
// Sin colores planos: el manifiesto va en grande con sus frases clave en
// teal y rosa sólidos, y los cuatro pilares son tarjetas oscuras con borde
// en degradado y brillos de fondo. Móvil primero: manifiesto arriba, pilares
// en 1 columna (2 desde sm).

import { LuPuzzle, LuSparkles, LuTarget, LuUsers } from "react-icons/lu";
import { SectionHeader } from "../components/ui";
import { DIFERENCIALES } from "../content/inicio";

const ICONOS = [LuTarget, LuSparkles, LuUsers, LuPuzzle];

/** Convierte **texto** en un resaltado de color sólido, alternando teal y rosa. */
function conResaltados(texto: string) {
  let n = 0;
  return texto.split(/(\*\*[^*]+\*\*)/g).map((parte, i) =>
    parte.startsWith("**") ? (
      <strong key={i} className={`font-bold ${n++ % 2 === 0 ? "text-teal" : "text-pink-texto"}`}>
        {parte.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{parte}</span>
    ),
  );
}

export default function Diferenciales() {
  const { titulo } = DIFERENCIALES;
  return (
    <section aria-labelledby="diferenciales-titulo" className="relative isolate overflow-x-clip py-20 md:py-28">
      {/* Brillos de fondo para que la sección no se sienta plana */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 -left-32 size-96 rounded-full bg-[var(--pink-marca)]/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 size-[28rem] rounded-full bg-[var(--teal-marca)]/12 blur-3xl" />
      </div>

      <div className="container-brand">
        <SectionHeader
          id="diferenciales-titulo"
          eyebrow={DIFERENCIALES.eyebrow}
          title={
            <>
              {titulo.antes} <em>{titulo.destacado}</em>
            </>
          }
        />

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Manifiesto */}
          <div className="relative pl-5 lg:col-span-5 lg:pl-7">
            <span aria-hidden className="absolute inset-y-1 left-0 w-1 rounded-full bg-linear-to-b from-[var(--teal-marca)] to-[var(--pink-marca)]" />
            <p className="text-xl leading-relaxed text-lavender-web/85 text-pretty sm:text-2xl sm:leading-relaxed">
              {conResaltados(DIFERENCIALES.manifiesto)}
            </p>
          </div>

          {/* Pilares */}
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-7">
            {DIFERENCIALES.pilares.map((p, i) => {
              const Icono = ICONOS[i];
              const rosa = i % 2 === 0;
              return (
                <li
                  key={p.titulo}
                  className={[
                    "rounded-card p-px",
                    rosa
                      ? "bg-linear-to-br from-[var(--pink-marca)]/70 via-line to-[var(--teal-marca)]/30"
                      : "bg-linear-to-br from-[var(--teal-marca)]/70 via-line to-[var(--pink-marca)]/30",
                  ].join(" ")}
                >
                  <div className="relative h-full overflow-hidden rounded-[calc(var(--radius-card)-1px)] bg-surface p-5 sm:p-6">
                    <div
                      aria-hidden
                      className={[
                        "absolute -top-12 -right-12 size-36 rounded-full blur-2xl",
                        rosa ? "bg-[var(--pink-marca)]/20" : "bg-[var(--teal-marca)]/20",
                      ].join(" ")}
                    />
                    <span
                      aria-hidden
                      className={[
                        "relative inline-flex size-11 items-center justify-center rounded-ui [&_svg]:size-6 [&_svg]:stroke-[2.25]",
                        rosa ? "bg-[var(--pink-marca)]/15 text-[var(--pink-marca)]" : "bg-[var(--teal-marca)]/15 text-[var(--teal-marca)]",
                      ].join(" ")}
                    >
                      <Icono />
                    </span>
                    <h3 className="relative mt-4 font-display text-2xl font-bold uppercase leading-none">{p.titulo}</h3>
                    <p className="relative mt-2 text-base leading-snug text-muted">{p.texto}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
