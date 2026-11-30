"use client";

// Header único del sitio (M2). Móvil primero:
//  - < md: logo + botón de menú (44 px) que abre un panel a pantalla completa
//    con los enlaces, la acción principal y el contacto rápido.
//  - ≥ md: logo + navegación por anclas + acción principal.
// Es transparente arriba del todo, se vuelve sólido al hacer scroll y se esconde
// al bajar (se muestra al subir) para dejar más pantalla al contenido en móvil.

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuMenu, LuX } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "../components/ui";
import { SITIO } from "../content/sitio";
import RedesSociales from "./RedesSociales";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  // Cada enlace del menú llama a close() al tocarse, así que el menú se cierra
  // tanto al navegar a otra página como al ir a un ancla de la misma.
  const close = useCallback(() => setOpen(false), []);

  // Estado según el scroll (con rAF para no saturar el hilo principal en móvil)
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        setHidden(y > 160 && y > lastY.current);
        lastY.current = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menú abierto: bloquear el scroll del fondo y cerrar con Esc
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[transform,background-color,border-color] duration-500 ease-brand",
          solid ? "border-b border-line bg-gunmetal/85 backdrop-blur-md" : "border-b border-transparent",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
        ].join(" ")}
      >
        <div className="container-brand flex h-16 items-center justify-between gap-4 md:h-20">
          <Link href="/" aria-label={`${SITIO.nombre}, inicio`} className="shrink-0 rounded-md">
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
            <ul className="flex items-center gap-8">
              {SITIO.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group relative py-2 text-sm font-bold uppercase tracking-[0.08em] text-lavender-web/80 transition-colors hover:text-teal"
                  >
                    {item.label}
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-teal transition-transform duration-300 ease-brand group-hover:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button href={SITIO.cta.href} size="sm" fullWidth={false} className="hidden md:inline-flex">
              {SITIO.cta.label}
            </Button>

            {/* Móvil */}
            <button
              type="button"
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setOpen((v) => !v)}
              className="-mr-2 inline-flex size-11 items-center justify-center rounded-ui text-lavender-web transition-colors hover:text-teal md:hidden"
            >
              {open ? <LuX className="size-7" /> : <LuMenu className="size-7" />}
            </button>
          </div>
        </div>
      </header>

      {/* Panel del menú móvil */}
      <div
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
                style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
              >
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex items-center justify-between border-b border-line py-4 font-display text-4xl font-bold uppercase leading-none transition-colors active:text-teal"
                >
                  {item.label}
                  <span aria-hidden className="text-2xl text-teal">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-brand relative space-y-5 pt-6">
          <Button href={SITIO.cta.href} size="lg" fullWidth arrow onClick={close}>
            {SITIO.cta.label}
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
