import Hero from "./sections/Hero";
import Problematica from "./sections/Problematica";
import Servicios from "./sections/Servicios";
import Proceso from "./sections/Proceso";
import CasosSistema from "./sections/CasosSistema";
import Diferenciales from "./sections/Diferenciales";
import CtaFinal from "./sections/CtaFinal";
import { SITIO } from "./content/sitio";

// Recorrido: promesa → problema → solución (servicios) → cómo → prueba (casos)
// → por qué nosotros → acción.
// Datos estructurados (schema.org) para buscadores. Las redes con "#" (aún
// placeholder) no se incluyen.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITIO.nombre,
  description: SITIO.seoDescripcion,
  slogan: SITIO.lema,
  url: SITIO.url,
  logo: `${SITIO.url}/logos/logotipo_gunmetal.svg`,
  image: `${SITIO.url}/opengraph-image.png`,
  areaServed: { "@type": "City", name: "Aguascalientes" },
  address: { "@type": "PostalAddress", addressLocality: "Aguascalientes", addressCountry: "MX" },
  knowsAbout: ["Marketing digital", "Branding", "Diseño gráfico", "Estrategia de datos", "Desarrollo web", "Automatización"],
  sameAs: SITIO.redes.map((r) => r.url).filter((u) => u.startsWith("http")),
};

export default function Home() {
  return (
    <main className="relative text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div aria-hidden className="bg-halftone pointer-events-none absolute inset-x-0 top-0 h-[120vh]" />

      <Hero />
      <Problematica />
      <Servicios />
      <Proceso />
      <CasosSistema />
      <Diferenciales />
      <CtaFinal />
    </main>
  );
}
