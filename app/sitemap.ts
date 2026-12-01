// sitemap.xml (se genera estático con el export).

import type { MetadataRoute } from "next";
import { LISTA_SERVICIOS } from "./content/servicios";
import { SITIO } from "./content/sitio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const hoy = new Date();
  return [
    { url: `${SITIO.url}/`, lastModified: hoy, changeFrequency: "monthly", priority: 1 },
    ...LISTA_SERVICIOS.map((s) => ({
      url: `${SITIO.url}${s.href}`,
      lastModified: hoy,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${SITIO.url}/contacto`, lastModified: hoy, changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITIO.url}/aviso-de-privacidad`, lastModified: hoy, changeFrequency: "yearly", priority: 0.2 },
  ];
}
