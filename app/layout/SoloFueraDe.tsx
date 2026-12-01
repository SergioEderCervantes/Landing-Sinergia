"use client";

// Muestra su contenido en todo el sitio excepto en las rutas indicadas.
// Se usa para que el flujo "Evalúa mi negocio" (/contacto) no tenga header
// ni footer: solo el formulario, sin distracciones.

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function SoloFueraDe({ rutas, children }: { rutas: string[]; children: ReactNode }) {
  // Normaliza: según el hosting la ruta puede llegar como /contacto, /contacto/ o /contacto.html
  const ruta = (usePathname() ?? "/").replace(/\.html$/, "").replace(/\/$/, "") || "/";
  const oculto = rutas.some((r) => ruta === r || ruta.startsWith(`${r}/`));
  return oculto ? null : <>{children}</>;
}
