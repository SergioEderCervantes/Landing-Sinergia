// Íconos de redes sociales. Cada uno es un objetivo táctil de 44 px.

import type { ComponentType } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa6";
import { SITIO, type Red } from "../content/sitio";

const ICONOS: Record<Red["nombre"], ComponentType<{ className?: string }>> = {
  Instagram: FaInstagram,
  TikTok: FaTiktok,
  Facebook: FaFacebookF,
  LinkedIn: FaLinkedinIn,
};

export default function RedesSociales({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {SITIO.redes.map((red) => {
        const Icono = ICONOS[red.nombre];
        return (
          <li key={red.nombre}>
            <a
              href={red.url}
              target={red.url.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={`${SITIO.nombre} en ${red.nombre}`}
              className="inline-flex size-11 items-center justify-center rounded-ui border border-line-strong text-lavender-web transition-colors duration-300 hover:border-teal hover:text-teal"
            >
              <Icono className="size-[18px]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
