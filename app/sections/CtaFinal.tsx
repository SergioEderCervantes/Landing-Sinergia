// Cierre de la página (M7), como la última diapositiva del pitch.
// Va sobre una banda clara para separar dos bloques oscuros ("Por qué
// Sinergia" y el footer) sin saturar: un solo mensaje, una acción principal
// y una alternativa directa por WhatsApp.

import { FaWhatsapp } from "react-icons/fa6";
import { BandaClara, Fragmento } from "../components/brand";
import { Button } from "../components/ui";
import { CTA_FINAL } from "../content/inicio";
import { SITIO } from "../content/sitio";

export default function CtaFinal() {
  const { titulo } = CTA_FINAL;
  return (
    <BandaClara aria-labelledby="cta-titulo" sentido="izquierda">
      <div className="container-brand flex flex-col items-center text-center">
        <h2
          id="cta-titulo"
          className="max-w-4xl font-display text-[2.6rem] font-bold uppercase leading-[0.92] text-balance sm:text-6xl lg:text-7xl"
        >
          {titulo.antes} <span className="text-teal">{titulo.destacado}</span>
        </h2>

        <p className="mt-6 flex items-center gap-3 text-lg font-bold text-shock-pink sm:text-xl">
          <Fragmento giro={90} color="currentColor" className="h-5 sm:h-6" />
          {CTA_FINAL.pregunta}
          <Fragmento giro={270} color="currentColor" className="h-5 sm:h-6" />
        </p>
        <p className="mt-2 font-display text-2xl font-bold uppercase leading-none sm:text-3xl">{CTA_FINAL.subtitulo}</p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href={SITIO.cta.href} size="lg" arrow>
            {SITIO.cta.label}
          </Button>
          <Button href={SITIO.contacto.whatsappHref} variant="secondary" size="lg">
            <FaWhatsapp aria-hidden className="size-5" />
            WhatsApp
          </Button>
        </div>

        <p className="mt-5 max-w-md text-sm text-subtle">{CTA_FINAL.nota}</p>
      </div>
    </BandaClara>
  );
}
