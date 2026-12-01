// /contacto: flujo general "Evalúa mi negocio" (la primera pregunta elige el
// servicio). Sin header ni footer del sitio (ver SoloFueraDe en app/layout.tsx):
// el foco es el formulario. Para que no se sienta plano:
//  - barra mínima propia (logo + salir),
//  - fondo con textura de puntos (halftone),
//  - el formulario en una tarjeta sólida (sin marcos, degradados, bordes de
//    color ni animación de mazo: decisiones de marca 2026-11-30),
//  - en lg, una columna con qué recibes y cuánto toma.
// Móvil primero: solo el título compacto arriba y el formulario enseguida.

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LuClock, LuMessageCircle, LuShieldCheck, LuX } from "react-icons/lu";
import ContactForm from "../components/ContactForm";
import { IconBadge, Pill } from "../components/ui";
import { SITIO } from "../content/sitio";

export const metadata: Metadata = {
  title: "Evalúa mi negocio",
  alternates: { canonical: "/contacto" },
  description: "Cuéntanos de tu marca en unos pasos y recibe una evaluación sin costo ni compromiso.",
};

const PROMESAS = [
  { icono: LuClock, titulo: "Menos de 3 minutos", texto: "Casi todo se responde con un toque." },
  { icono: LuShieldCheck, titulo: "Sin costo ni compromiso", texto: "Si no podemos ayudarte, te lo decimos directo." },
  { icono: LuMessageCircle, titulo: "Respuesta por WhatsApp", texto: "Te escribimos en menos de 48 horas hábiles." },
];

export default function Contacto() {
  return (
    <main className="relative isolate flex flex-1 flex-col overflow-hidden pt-[env(safe-area-inset-top)] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      {/* Fondo en capas (decorativo) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-halftone absolute inset-x-0 top-0 h-[70vh]" />
      </div>

      {/* Barra mínima */}
      <div className="container-brand flex h-14 items-center justify-between md:h-20">
        <Link href="/" aria-label={`${SITIO.nombre}, inicio`} className="rounded-md">
          <Image src="/logos/logotipo_blanco.svg" alt="" width={1080} height={303} priority className="h-7 w-auto md:h-8" />
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-ui px-2 text-sm font-bold uppercase tracking-[0.06em] text-lavender-web/70 transition-colors hover:text-teal"
        >
          <LuX aria-hidden className="size-5" />
          Salir
        </Link>
      </div>

      <div className="container-brand grid flex-1 items-center gap-4 py-2 sm:gap-6 sm:py-4 md:py-8 lg:grid-cols-12 lg:gap-12">
        {/* Encabezado: compacto en móvil, columna completa en lg */}
        <aside className="lg:col-span-4">
          <Pill variant="outline" className="hidden sm:inline-flex">
            Evaluación sin costo
          </Pill>
          <h1 className="font-display text-[1.6rem] font-bold uppercase leading-[0.92] sm:mt-4 sm:text-5xl lg:text-6xl">
            Evalúa mi <span className="text-teal">negocio</span>
          </h1>
          <p className="mt-4 hidden max-w-sm text-lg leading-relaxed text-muted lg:block">
            Unas preguntas rápidas sobre tu marca y lo que necesitas. Con eso preparamos un diagnóstico y una ruta clara
            para empezar.
          </p>
          <ul className="mt-10 hidden space-y-5 lg:block">
            {PROMESAS.map(({ icono: Icono, titulo, texto }) => (
              <li key={titulo} className="flex gap-4">
                <IconBadge variant="dark" size="sm">
                  <Icono />
                </IconBadge>
                <span>
                  <span className="block font-bold">{titulo}</span>
                  <span className="block text-sm leading-relaxed text-muted">{texto}</span>
                </span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Formulario en una tarjeta sólida, sin bordes de color ni animación de mazo */}
        <div className="rounded-card border border-line-strong bg-surface px-4 pt-6 pb-6 sm:px-10 sm:pt-12 sm:pb-10 lg:col-span-8 lg:px-14">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
