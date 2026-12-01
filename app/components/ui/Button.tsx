// Botón de marca. Una sola familia para toda la landing:
//  - primary   → rosa, la acción principal (máx. una por pantalla)
//  - secondary → contorno lavanda, acción alternativa
//  - light     → lavanda sólido sobre gunmetal (como las pills del pitch)
//  - link      → texto teal, para acciones terciarias
// Móvil primero: altura mínima de 48 px y ancho completo en móvil por defecto.

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "../../lib/utils";

type Variant = "primary" | "secondary" | "light" | "link" | "outline";
type Size = "sm" | "md" | "lg";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** `true`: siempre ancho completo · `"mobile"`: solo en móvil · `false`: según contenido. */
  fullWidth?: boolean | "mobile";
  /** Agrega una flecha que avanza al pasar el cursor. */
  arrow?: boolean;
};

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-ui font-sans font-bold uppercase tracking-[0.04em] " +
  "transition-[transform,background-color,color,border-color,box-shadow] duration-300 ease-brand cursor-pointer select-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal " +
  "disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98]";

// Hover sin saltos: el botón no se mueve. Un destello cruza el botón, aparece
// un halo del color de marca y la flecha avanza.
const destello =
  "relative isolate overflow-hidden " +
  "before:pointer-events-none before:absolute before:inset-y-0 before:-left-3/4 before:-z-10 before:w-1/2 before:skew-x-[-20deg] " +
  "before:bg-linear-to-r before:from-transparent before:via-white/35 before:to-transparent " +
  "before:transition-[left] before:duration-700 before:ease-brand hover:before:left-[125%]";

const variants: Record<Variant, string> = {
  // Rosa de marca (#FC2BB6). Decisión de marca: el texto blanco queda en 3.4:1.
  primary: `${destello} bg-[var(--pink-marca)] text-white hover:shadow-pink`,
  secondary:
    "border-2 border-line-strong text-lavender-web hover:border-teal hover:text-teal hover:bg-surface",
  light: `${destello} bg-lavender-web text-gunmetal hover:shadow-teal`,
  link: "px-0! h-auto! text-teal normal-case tracking-normal underline-offset-4 hover:underline",
  // Alias de compatibilidad para el código anterior
  outline:
    "border-2 border-line-strong text-lavender-web hover:border-teal hover:text-teal hover:bg-surface",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-xs",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-8 text-sm md:text-base",
};

const widths = {
  true: "w-full",
  mobile: "w-full sm:w-auto",
  false: "w-auto",
};

function Flecha() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="size-4 transition-transform duration-300 ease-brand group-hover/btn:translate-x-1"
    >
      <path d="M4 10h11m-4-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button(props: ButtonProps | AnchorProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    fullWidth = "mobile",
    arrow = false,
    className,
    ...rest
  } = props;

  const classes = cn(base, variants[variant], sizes[size], widths[String(fullWidth) as keyof typeof widths], className);
  const content = (
    <>
      {children}
      {arrow && <Flecha />}
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, ...anchor } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) {
      return (
        <a href={href} className={classes} {...anchor}>
          {content}
        </a>
      );
    }
    return (
      // prefetch desactivado: con output "export", Next 16 pide la precarga con un
      // nombre de archivo que no genera (404 en consola sin beneficio).
      <Link href={href} prefetch={false} className={classes} {...anchor}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}

export default Button;
