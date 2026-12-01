"use client";

// Header único del sitio (M2). Móvil primero:
//  - < md: logo + botón de menú (44 px) que abre un panel a pantalla completa
//    con los enlaces, la acción principal y el contacto rápido.
//  - ≥ md: logo + los 3 servicios y Contacto + acción principal.
//    La página de servicio actual queda marcada (aria-current).
// Es transparente arriba del todo y se vuelve sólido al hacer scroll.
// En móvil siempre visible. En ≥ md se esconde al bajar y reaparece al subir
// (o al enfocar algo dentro con el teclado).
// En una página de servicio la acción principal baja a su evaluación (#evalua-form, directo a la tarjeta del formulario)
// en vez de llevar a /contacto.

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "../components/ui";
import { LISTA_SERVICIOS } from "../content/servicios";
import { SITIO } from "../content/sitio";
import RedesSociales from "./RedesSociales";

const enlaceNav =
  "group relative py-2 text-sm font-bold uppercase tracking-[0.08em] text-lavender-web/80 transition-colors hover:text-teal aria-[current=page]:text-teal";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [oculto, setOculto] = useState(false);
  // En páginas de servicio la acción principal baja a la evaluación de la página.
  // (El export estático puede servir /marketing.html o /marketing/.)
  const ruta = usePathname().replace(/\.html$/, "").replace(/(.)\/$/, "$1");
  const enServicio = LISTA_SERVICIOS.some((s) => s.href === ruta);
  const cta = { label: SITIO.cta.label, href: enServicio ? "#evalua-form" : SITIO.cta.href };
  // Cada enlace del menú llama a close() al tocarse, así que el menú se cierra
  // tanto al navegar a otra página como al ir a un ancla de la misma.
  const close = useCallback(() => setOpen(false), []);

  // Estado según el scroll (con rAF para no saturar el hilo principal en móvil)
  useEffect(() => {
    let ticking = false;
    let ultimoY = window.scrollY;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        // Umbral de unos px para que no tiemble con scrolls mínimos
        const delta = y - ultimoY;
        if (Math.abs(delta) > 6) {
          setOculto(delta > 0 && y > 120);
          ultimoY = y;
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menú abierto: bloquear el scroll del fondo, cerrar con Esc y mantener el
  // foco dentro (menú + botón). Al cerrar, el foco vuelve al botón.
  const botonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    window.dispatchEvent(new Event("lenis:stop"));

    const enfocables = () => [
      botonRef.current,
      ...(menuRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []),
    ].filter(Boolean) as HTMLElement[];

    const enfocar = window.setTimeout(() => enfocables()[1]?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const lista = enfocables();
      const i = lista.indexOf(document.activeElement as HTMLElement);
      const siguiente = e.shiftKey ? (i <= 0 ? lista.length - 1 : i - 1) : i === lista.length - 1 ? 0 : i + 1;
      e.preventDefault();
      lista[siguiente]?.focus();
    };
    window.addEventListener("keydown", onKey);
    const boton = botonRef.current;
    const menu = menuRef.current;
    return () => {
      window.clearTimeout(enfocar);
      root.style.overflow = prev;
      window.dispatchEvent(new Event("lenis:start"));
      window.removeEventListener("keydown", onKey);
      if (menu?.contains(document.activeElement)) boton?.focus();
    };
  }, [open, close]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,translate] duration-500 ease-brand md:focus-within:translate-y-0",
          oculto && !open ? "md:-translate-y-full" : "",
          // Fondo casi opaco sin backdrop-blur: el desenfoque se recalcula en cada
          // cuadro del scroll y era de lo más caro de la página.
          solid ? "border-b border-white/10 bg-gunmetal/95" : "border-b border-transparent",
        ].join(" ")}
      >
        <div className="container-brand flex h-16 items-center justify-between gap-4 md:h-20">
          <Link href="/" aria-label={`${SITIO.nombre}, inicio`} onClick={close} className="shrink-0 rounded-md">
            <Image
              src="/logos/logotipo_blanco.svg"
              alt=""
              width={1080}
              height={303}
              priority
              className="h-8 w-auto md:h-9"
            />
          </Link>

          {/* Escritorio */}
          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-6 lg:gap-8">
              {SITIO.nav.map((item) => {
                const actual = item.href === ruta;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      aria-current={actual ? "page" : undefined}
                      className={enlaceNav}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-teal transition-transform duration-300 ease-brand group-hover:scale-x-100 ${actual ? "scale-x-100" : "scale-x-0"}`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button href={cta.href} size="sm" fullWidth={false} className="hidden md:inline-flex">
              {cta.label}
            </Button>

            {/* Móvil */}
            <button
              type="button"
              ref={botonRef}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setOpen((v) => !v)}
              className="group/burger -mr-2 inline-flex size-11 items-center justify-center rounded-ui text-lavender-web transition-colors hover:text-teal md:hidden"
            >
              {/* Hamburguesa → X: las líneas de arriba y abajo se juntan al centro
                  y giran; la del medio se encoge. La de abajo es más corta y en
                  rosa, como acento de marca, y se estira al abrir. */}
              <span aria-hidden className="relative block h-4 w-6">
                <span
                  className={[
                    "absolute left-0 h-0.5 w-6 rounded-full bg-current transition-[top,transform] duration-300 ease-brand",
                    open ? "top-[7px] rotate-45 [transition-delay:0ms,150ms]" : "top-0 [transition-delay:150ms,0ms]",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 top-[7px] h-0.5 w-6 origin-right rounded-full bg-current transition-[transform,opacity] duration-200 ease-brand",
                    open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100 delay-150",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute right-0 h-0.5 rounded-full transition-[top,transform,width,background-color] duration-300 ease-brand",
                    open
                      ? "top-[7px] w-6 -rotate-45 bg-current [transition-delay:0ms,150ms,0ms,0ms]"
                      : "top-[14px] w-4 bg-[var(--pink-marca)] [transition-delay:150ms,0ms,0ms,0ms]",
                  ].join(" ")}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Panel del menú móvil */}
      <div
        ref={menuRef}
        id="menu-movil"
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        inert={!open}
        className={[
          "fixed inset-0 z-40 flex flex-col bg-gunmetal pt-[calc(4rem+env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] transition-[opacity,visibility] duration-300 md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        ].join(" ")}
      >
        <div aria-hidden className="bg-halftone pointer-events-none absolute inset-0" />

        <nav aria-label="Menú móvil" className="container-brand relative flex-1 overflow-y-auto pt-8">
          <ul className="space-y-1">
            {SITIO.nav.map((item, i) => (
              <li
                key={item.href}
                className={[
                  "transition-[opacity,transform] duration-500 ease-brand",
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                ].join(" ")}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
              >
                <Link
                  href={item.href}
                  prefetch={false}
                  aria-current={item.href === ruta ? "page" : undefined}
                  onClick={close}
                  className="flex items-center justify-between border-b border-line py-4 font-display text-4xl font-bold uppercase leading-none transition-colors active:text-teal aria-[current=page]:text-teal"
                >
                  {item.label}
                  <span aria-hidden className="text-2xl text-teal">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-brand relative space-y-5 pt-6">
          <Button href={cta.href} size="lg" fullWidth arrow onClick={close}>
            {cta.label}
          </Button>
          <a
            href={SITIO.contacto.whatsappHref}
            className="flex min-h-11 items-center justify-center gap-2 text-sm font-medium text-muted"
          >
            <FaWhatsapp className="size-5 text-teal" aria-hidden />
            Escríbenos por WhatsApp
          </a>
          <RedesSociales className="justify-center" />
        </div>
      </div>
    </>
  );
}
