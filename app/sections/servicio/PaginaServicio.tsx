// Plantilla de las páginas de servicio (/marketing, /branding, /software).
// Recorrido: promesa del servicio → en qué te ayudamos → prueba (casos) →
// evaluación con preguntas propias → otros servicios.
// Cada ruta solo elige el servicio; el contenido vive en content/servicios.ts.

import type { Metadata } from "next";
import { SERVICIOS_PAGINAS, type ServicioId } from "../../content/servicios";
import { SITIO } from "../../content/sitio";
import Ayuda from "./Ayuda";
import CasosServicio from "./CasosServicio";
import EvaluaServicio from "./EvaluaServicio";
import HeroServicio from "./HeroServicio";
import OtrosServicios from "./OtrosServicios";

export function metadataServicio(id: ServicioId): Metadata {
  const s = SERVICIOS_PAGINAS[id];
  return {
    title: s.seo.titulo,
    description: s.seo.descripcion,
    alternates: { canonical: s.href },
    openGraph: { title: `${s.nombre} · ${SITIO.nombre}`, description: s.seo.descripcion, url: s.href },
    twitter: { title: `${s.nombre} · ${SITIO.nombre}`, description: s.seo.descripcion },
  };
}

export default function PaginaServicio({ id }: { id: ServicioId }) {
  const servicio = SERVICIOS_PAGINAS[id];

  // Datos estructurados: el servicio y su ruta de migas.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: servicio.nombre,
      description: servicio.seo.descripcion,
      url: `${SITIO.url}${servicio.href}`,
      areaServed: { "@type": "City", name: "Aguascalientes" },
      provider: { "@type": "ProfessionalService", name: SITIO.nombre, url: SITIO.url },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: servicio.nombre,
        itemListElement: servicio.ayuda.items.map((i) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: i.titulo, description: i.texto },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITIO.url}/` },
        { "@type": "ListItem", position: 2, name: servicio.nombre, item: `${SITIO.url}${servicio.href}` },
      ],
    },
  ];

  return (
    <main className="relative text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div aria-hidden className="bg-halftone pointer-events-none absolute inset-x-0 top-0 h-[100vh]" />

      <HeroServicio servicio={servicio} />
      <Ayuda servicio={servicio} />
      {/* cv-movil: ver globals.css (acordeón fluido en móvil) */}
      <div className="cv-movil">
        <CasosServicio servicio={servicio} />
      </div>
      <div className="cv-movil">
        <EvaluaServicio servicio={servicio} />
      </div>
      {/* Sin cv-movil: la cinta teal de su banda sobresale por abajo y se recortaría */}
      <OtrosServicios actual={servicio.id} />
    </main>
  );
}
