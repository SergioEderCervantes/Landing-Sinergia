"use client";

// Muestra su contenido en todo el sitio excepto en las rutas indicadas.
// Se usa para que el flujo "Evalúa mi negocio" (/contacto) no tenga header
// ni footer: solo el formulario, sin distracciones.

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function SoloFueraDe({ rutas, children }: { rutas: string[]; children: ReactNode }) {
  const pathname = usePathname();
  const oculto = rutas.some((r) => pathname === r || pathname.startsWith(`${r}/`));
  return oculto ? null : <>{children}</>;
}
