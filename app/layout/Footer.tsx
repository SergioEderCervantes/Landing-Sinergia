// Footer del sitio (M2). Móvil primero: todo apilado, enlaces de 44 px.
// Contiene lo que da confianza y faltaba: contacto, redes y aviso de privacidad.

import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { LuMail, LuMapPin } from "react-icons/lu";
import { Fragmento } from "../components/brand";
import { LISTA_SERVICIOS } from "../content/servicios";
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

// Móvil: 40 px de alto y texto de 15 px para que el footer no se alargue.
const enlace =
  "inline-flex min-h-10 items-center gap-2.5 text-[15px] text-lavender-web/85 transition-colors hover:text-teal md:min-h-9 md:text-base";

export default function Footer() {
  const year = new Date().getFullYear();
  const { contacto } = SITIO;

  return (
    <footer className="relative mt-10 overflow-hidden md:mt-16 border-t border-line bg-gunmetal pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div aria-hidden className="bg-brand-line absolute inset-x-0 top-0 h-px opacity-70" />
      <Fragmento
        giro={90}
        className="pointer-events-none absolute right-4 bottom-16 h-40 text-deep/70 md:right-8 md:bottom-20 md:h-56"
      />

      <div className="container-brand relative grid grid-cols-2 gap-x-6 gap-y-8 pt-10 pb-8 md:grid-cols-12 md:gap-8 md:pt-20 md:pb-10">
        {/* Marca */}
        <div className="col-span-2 md:col-span-4">
          <Link href="/" aria-label={`${SITIO.nombre}, inicio`} className="inline-block rounded-md">
            <Image src="/logos/logotipo_blanco.svg" alt="" width={1080} height={303} className="h-8 w-auto md:h-9" />
          </Link>
          <p className="mt-4 hidden max-w-sm text-sm leading-relaxed text-muted md:block">{SITIO.descripcion}</p>
        </div>

        {/* Servicios */}
        <div className="col-span-1 md:col-span-3">
          <Columna titulo="Servicios">
            <ul>
              {LISTA_SERVICIOS.map((s) => (
                <li key={s.id}>
                  <Link href={s.href} prefetch={false} className={enlace}>
                    {s.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </Columna>
        </div>

        {/* Navegación (los servicios ya tienen su columna) */}
        <div className="col-span-1 md:col-span-2">
          <Columna titulo="Explora">
            <ul>
              {SITIO.explora.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} className={enlace}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Columna>
        </div>

        {/* Contacto */}
        <div className="col-span-2 md:col-span-3">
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
              <li className="flex min-h-10 items-center gap-2.5 text-[15px] text-lavender-web/85 md:min-h-9 md:text-base">
                <LuMapPin aria-hidden className="size-5 shrink-0 text-teal" />
                {contacto.ubicacion}
              </li>
              <li className="pl-[30px] text-sm text-subtle">{contacto.horario}</li>
            </ul>
            <RedesSociales className="mt-5 hidden md:flex" />
          </Columna>
        </div>

        {/* Redes en móvil: una sola hilera, debajo del contacto */}
        <div className="col-span-2 md:hidden">
          <Columna titulo="Síguenos">
            <RedesSociales className="flex-nowrap" />
          </Columna>
        </div>
      </div>

      <div className="container-brand relative">
        <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-xs text-subtle md:pt-6 md:text-sm">
          <p>
            © {year} {SITIO.nombre}<span className="hidden sm:inline">. Todos los derechos reservados</span>.
          </p>
          <Link href={SITIO.legal.avisoPrivacidad} prefetch={false} className="inline-flex min-h-10 shrink-0 items-center hover:text-teal md:min-h-0">
            Aviso de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
