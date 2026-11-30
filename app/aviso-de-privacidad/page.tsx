// Aviso de privacidad (LFPDPPP, México). Estructura base con placeholders:
// el texto legal definitivo lo debe redactar o validar el responsable legal.

import type { Metadata } from "next";
import { SITIO } from "../content/sitio";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  alternates: { canonical: "/aviso-de-privacidad" },
  description: `Cómo ${SITIO.nombre} trata los datos personales que recibe a través de este sitio.`,
};

const secciones = [
  {
    titulo: "Responsable",
    texto: `${SITIO.legal.razonSocial}, con domicilio en [PLACEHOLDER: domicilio], es responsable del tratamiento de tus datos personales.`,
  },
  {
    titulo: "Datos que recabamos",
    texto:
      "A través del formulario «Evalúa mi negocio» recabamos: nombre, correo electrónico, nombre de tu marca o negocio, descripción del proyecto, sitio web o redes sociales, presupuesto estimado y cómo nos conociste. [PLACEHOLDER: confirmar lista final]",
  },
  {
    titulo: "Finalidades",
    texto:
      "[PLACEHOLDER: finalidades primarias (p. ej., contactarte y elaborar la evaluación de tu negocio) y secundarias (p. ej., enviarte información comercial), con la opción de negarte a las secundarias.]",
  },
  {
    titulo: "Transferencias",
    texto: "[PLACEHOLDER: con quién se comparten los datos, p. ej., proveedores de correo o CRM, y con qué fin.]",
  },
  {
    titulo: "Derechos ARCO",
    texto: `Puedes acceder, rectificar, cancelar u oponerte al tratamiento de tus datos, así como revocar tu consentimiento, escribiendo a ${SITIO.contacto.email}. [PLACEHOLDER: procedimiento y plazos]`,
  },
  {
    titulo: "Cambios a este aviso",
    texto: "[PLACEHOLDER: cómo se notificarán los cambios.] Última actualización: [PLACEHOLDER: fecha].",
  },
];

export default function AvisoPrivacidad() {
  return (
    <main className="container-brand pt-28 pb-10 md:pt-36">
      <article className="mx-auto max-w-3xl">
        <h1 className="font-display text-[2.5rem] font-bold uppercase leading-[0.95] sm:text-6xl">
          Aviso de <span className="text-teal">privacidad</span>
        </h1>
        <div className="mt-10 space-y-8">
          {secciones.map((s) => (
            <section key={s.titulo}>
              <h2 className="font-display text-2xl font-bold uppercase leading-none">{s.titulo}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{s.texto}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
