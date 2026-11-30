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
        {CASOS.map((caso, i) =>
          i % 2 === 0 ? (
            <BandaClara key={caso.slug} as="div" sentido={i % 4 === 0 ? "derecha" : "izquierda"}>
              <div className="container-brand">
                <CaseStudyCard caso={caso} index={i} />
              </div>
            </BandaClara>
          ) : (
            <div key={caso.slug} className="container-brand py-14 md:py-20">
              <CaseStudyCard caso={caso} index={i} />
            </div>
          ),
        )}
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
