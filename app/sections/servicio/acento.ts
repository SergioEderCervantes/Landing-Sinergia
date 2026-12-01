// Acento de cada servicio. Solo se usa en detalles (eyebrow, palabra
// destacada, fragmentos y brillos): la paleta de marca no cambia.

import type { Servicio } from "../../content/servicios";

type Acento = {
  /** Clase para el texto destacado (título, eyebrow). */
  texto: string;
  /** Color principal y secundario de los fragmentos decorativos. */
  a: string;
  b: string;
  /** Brillo de fondo. */
  brillo: string;
};

export const ACENTOS: Record<Servicio["acento"], Acento> = {
  pink: { texto: "text-pink-texto", a: "var(--pink-marca)", b: "var(--teal-marca)", brillo: "bg-shock-pink/15" },
  teal: { texto: "text-teal", a: "var(--teal-marca)", b: "var(--pink-marca)", brillo: "bg-teal/15" },
  mixto: { texto: "text-brand-gradient", a: "var(--teal-marca)", b: "var(--pink-marca)", brillo: "bg-teal/10" },
};
