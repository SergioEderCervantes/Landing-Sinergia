// Footer del sitio (M2). Móvil primero: todo apilado, enlaces de 44 px.
// Contiene lo que da confianza y faltaba: contacto, redes y aviso de privacidad.

import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { LuMail, LuMapPin } from "react-icons/lu";
import { Fragmento } from "../components/brand";
import { Button } from "../components/ui";
import { SITIO } from "../content/sitio";
import RedesSociales from "./RedesSociales";

function Columna({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-subtle">{titulo}</h2>
      {children}
    </div>
  );
}

const enlace =
  "inline-flex min-h-11 items-center gap-2.5 text-base text-lavender-web/85 transition-colors hover:text-teal md:min-h-9";

export default function Footer() {
  const year = new Date().getFullYear();
  const { contacto } = SITIO;

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-line bg-gunmetal pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div aria-hidden className="bg-brand-line absolute inset-x-0 top-0 h-px opacity-70" />
      <Fragmento
        giro={90}
        className="pointer-events-none absolute -right-16 -bottom-20 h-72 text-deep/70 md:-right-10 md:h-96"
      />

      <div className="container-brand relative grid gap-10 pt-14 pb-10 md:grid-cols-12 md:gap-8 md:pt-20">
        {/* Marca */}
        <div className="md:col-span-5">
          <Link href="/" aria-label={`${SITIO.nombre}, inicio`} className="inline-block rounded-md">
            <Image src="/logos/logotipo_blanco.svg" alt="" width={1080} height={303} className="h-9 w-auto" />
          </Link>
          <p className="mt-5 font-display text-2xl font-bold uppercase leading-none text-teal">{SITIO.lema}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{SITIO.descripcion}</p>
          <Button href={SITIO.cta.href} arrow className="mt-6">
            {SITIO.cta.label}
          </Button>
        </div>

        {/* Navegación */}
        <div className="md:col-span-2">
          <Columna titulo="Explora">
            <ul>
              {SITIO.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={enlace}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={SITIO.cta.href} className={enlace}>
                  Contacto
                </Link>
              </li>
            </ul>
          </Columna>
        </div>

        {/* Contacto */}
        <div className="md:col-span-5">
          <Columna titulo="Contacto">
            <ul>
              <li>
                <a href={contacto.whatsappHref} className={enlace}>
                  <FaWhatsapp aria-hidden className="size-5 shrink-0 text-teal" />
                  {contacto.whatsapp}
                </a>
              </li>
              <li>
                <a href={contacto.emailHref} className={`${enlace} break-all`}>
                  <LuMail aria-hidden className="size-5 shrink-0 text-teal" />
                  {contacto.email}
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-2.5 text-base text-lavender-web/85 md:min-h-9">
                <LuMapPin aria-hidden className="size-5 shrink-0 text-teal" />
                {contacto.ubicacion}
              </li>
              <li className="pl-[30px] text-sm text-subtle">{contacto.horario}</li>
            </ul>
            <RedesSociales className="mt-5" />
          </Columna>
        </div>
      </div>

      <div className="container-brand relative">
        <div className="flex flex-col gap-3 border-t border-line pt-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITIO.nombre}. Todos los derechos reservados.
          </p>
          <Link href={SITIO.legal.avisoPrivacidad} className="inline-flex min-h-11 items-center hover:text-teal sm:min-h-0">
            Aviso de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
