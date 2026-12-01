// Fragmento de marca: la pieza grande del isotipo, girada o reflejada.
// Recrea los "fragmentos sueltos" del brandboard para usarlos como acentos
// decorativos (esquinas de secciones, CTA, fondos). Siempre decorativo.
//
// Geometría (medida con getBBox): la pieza ocupa x 21–284, y 36–269 dentro
// del sistema de 305 × 305 del isotipo; su centro es (152.5, 152.5). Se gira y
// refleja sobre ESE centro y el viewBox se arma con su tamaño real, así la
// pieza nunca queda recortada por el propio SVG, en ningún giro.
// (Antes el viewBox era fijo y suponía x 21–257: se cortaba siempre.)

import { ISO_PIEZA } from "./Isotipo";

type Giro = 0 | 90 | 180 | 270;

type FragmentoProps = {
  className?: string;
  color?: string;
  giro?: Giro;
  reflejo?: boolean;
};

const C = 152.5; // centro de la pieza
const ANCHO = 263; // 284 − 21
const ALTO = 233; // 269 − 36
const MARGEN = 2; // aire para el antialiasing del borde

export default function Fragmento({
  className,
  color = "currentColor",
  giro = 0,
  reflejo = false,
}: FragmentoProps) {
  const vertical = giro === 90 || giro === 270;
  const w = (vertical ? ALTO : ANCHO) + MARGEN * 2;
  const h = (vertical ? ANCHO : ALTO) + MARGEN * 2;
  const viewBox = `${C - w / 2} ${C - h / 2} ${w} ${h}`;
  const transform = `rotate(${giro} ${C} ${C})${reflejo ? ` translate(${C * 2} 0) scale(-1 1)` : ""}`;
  return (
    <svg viewBox={viewBox} className={className} aria-hidden>
      <path d={ISO_PIEZA} fill={color} transform={transform} />
    </svg>
  );
}
