// Fragmento de marca: la pieza grande del isotipo, girada o reflejada.
// Recrea los "fragmentos sueltos" del brandboard para usarlos como acentos
// decorativos (esquinas de secciones, CTA, fondos). Siempre decorativo.

import { ISO_PIEZA } from "./Isotipo";

type Giro = 0 | 90 | 180 | 270;

type FragmentoProps = {
  className?: string;
  color?: string;
  giro?: Giro;
  reflejo?: boolean;
};

export default function Fragmento({
  className,
  color = "currentColor",
  giro = 0,
  reflejo = false,
}: FragmentoProps) {
  // La pieza ocupa aprox. x 21–257, y 20–269 dentro del viewBox de 305.
  const transform = `rotate(${giro} 139 144)${reflejo ? " translate(278 0) scale(-1 1)" : ""}`;
  return (
    <svg viewBox="12 12 254 266" className={className} aria-hidden>
      <path d={ISO_PIEZA} fill={color} transform={transform} />
    </svg>
  );
}
