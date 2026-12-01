// "Evalúa mi negocio" dentro de la página de servicio (#evalua). El
// formulario va incrustado con las preguntas propias del servicio: quien llega
// aquí ya sabe qué necesita, no hay que mandarlo a otra página.
// Móvil primero: encabezado y promesas arriba, formulario debajo. En lg, dos
// columnas; el formulario va en una tarjeta sólida, sin bordes de color ni
// degradados (como /contacto).

import { LuClock, LuMessageCircle, LuShieldCheck } from "react-icons/lu";
import ContactForm from "../../components/ContactForm";
import { Fragmento } from "../../components/brand";
import { IconBadge, SectionHeader } from "../../components/ui";
import type { Servicio } from "../../content/servicios";

const ICONOS = [LuMessageCircle, LuShieldCheck, LuClock];

export default function EvaluaServicio({ servicio }: { servicio: Servicio }) {
  const { evaluacion } = servicio;
  return (
    <section id="evalua" aria-labelledby="evalua-titulo" className="relative overflow-x-clip pt-20 md:pt-28">
        <div className="container-brand grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              id="evalua-titulo"
              align="left"
              accent="pink"
              eyebrow="Evaluación sin costo"
              title={
                <>
                  {evaluacion.titulo.antes} <em>{evaluacion.titulo.destacado}</em>
                </>
              }
              description={evaluacion.bajada}
            />
            <ul className="mt-8 space-y-3">
              {evaluacion.promesas.map((p, i) => {
                const Icono = ICONOS[i % ICONOS.length];
                return (
                  <li key={p} className="flex items-center gap-3 text-base font-medium">
                    <IconBadge variant="dark" size="sm">
                      <Icono />
                    </IconBadge>
                    {p}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative lg:col-span-7">
            {/* Un fragmento rosa completo sobre la esquina (el teal se fundía con el bloque teal) */}
            <Fragmento color="var(--pink-marca)" className="pointer-events-none absolute -top-5 right-6 z-10 w-10 rotate-12 md:w-14" />
            {/* Las anclas apuntan aquí (#evalua-form): en móvil se llega directo al formulario, que cabe en pantalla */}
            <div id="evalua-form" className="relative rounded-card border border-line-strong bg-surface px-4 py-5 sm:p-8 lg:p-10">
              <ContactForm servicio={servicio.id} incrustado />
            </div>
          </div>
        </div>
    </section>
  );
}
