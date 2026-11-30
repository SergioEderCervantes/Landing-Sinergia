// Casos de éxito (M5). Prueba antes de pedir la acción.
// Los casos alternan fondo: claro (banda diagonal) → oscuro → claro…

import CaseStudyCard from "../components/CaseStudyCard";
import { BandaClara } from "../components/brand";
import { Button, SectionHeader } from "../components/ui";
import { SITIO } from "../content/sitio";
import { CASOS } from "../model/EXITO";

export default function CasosSistema() {
  return (
    <section id="casos" aria-labelledby="casos-titulo" className="pt-20 pb-20 md:pt-28 md:pb-28">
      <div className="container-brand">
        <SectionHeader
          id="casos-titulo"
          eyebrow="Casos de éxito"
          title={
            <>
              Marcas que ya son <em>imposibles de ignorar</em>
            </>
          }
          description="Resultados reales de clientes en Aguascalientes: estrategia, creatividad y tecnología trabajando juntas."
        />
      </div>

      <div className="mt-8 md:mt-12">
        {/* Cada caso va sobre una banda parcial. Las tarjetas alternan:
            claras (1, 3) y oscuras sobre la banda (2). */}
        {CASOS.map((caso, i) => (
          <BandaClara
            key={caso.slug}
            as="div"
            tamano="parcial"
            tema={i % 2 === 0}
            sinPadding
            sentido={i % 2 === 0 ? "derecha" : "izquierda"}
            className="py-12 md:py-16"
          >
            <div className="container-brand">
              <CaseStudyCard caso={caso} index={i} />
            </div>
          </BandaClara>
        ))}
      </div>

      <div className="container-brand mt-14 flex flex-col items-center gap-3 text-center md:mt-20">
        <p className="text-muted">¿Quieres que tu marca sea el próximo caso?</p>
        <Button href={SITIO.cta.href} size="lg" arrow>
          {SITIO.cta.label}
        </Button>
      </div>
    </section>
  );
}
