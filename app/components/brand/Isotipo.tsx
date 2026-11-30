// Isotipo de Sinergia: dos piezas que encajan (la grande y el bloque).
// Se exponen por separado (`.iso-pieza` y `.iso-bloque`) para animarlas.
// Trazos tomados de /public/logos/isotipo.svg (viewBox 305 × 305).

type IsotipoProps = {
  className?: string;
  /** Color de la pieza grande. Por defecto, el color del texto. */
  color?: string;
  /** Color del bloque pequeño. Por defecto, igual que `color`. */
  colorBloque?: string;
  title?: string;
};

export const ISO_PIEZA =
  "M185.24,268.78c-19.76,0-35.84-16.08-35.84-35.84v-29.39c0-19.66-15.94-35.59-35.59-35.59h-56.63c-19.76,0-35.84-16.08-35.84-35.84v-60.05c0-19.76,16.08-35.84,35.84-35.84h62.6c19.76,0,35.84,16.08,35.84,35.84v29.39c0,19.66,15.94,35.59,35.59,35.59h56.63c19.76,0,35.84,16.08,35.84,35.84v60.05c0,19.76-16.08,35.84-35.84,35.84h-62.6Z";

export default function Isotipo({
  className,
  color = "currentColor",
  colorBloque,
  title,
}: IsotipoProps) {
  return (
    <svg
      viewBox="0 0 305 305"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <path className="iso-pieza" d={ISO_PIEZA} fill={color} />
      <rect
        className="iso-bloque"
        x="179"
        y="37.01"
        width="104.62"
        height="77.42"
        rx="23.25"
        fill={colorBloque ?? color}
      />
    </svg>
  );
}
