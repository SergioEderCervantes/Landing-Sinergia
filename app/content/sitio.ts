// Contenido global del sitio (header, footer, contacto, redes).
// ⚠️ Todo lo marcado como [PLACEHOLDER] se reemplaza con datos reales antes de
// lanzar. Mientras tanto, los enlaces sin dato apuntan a "#".

import { LISTA_SERVICIOS } from "./servicios";

/** `servicio`: enlace a una página de servicio. */
export type ItemNav = { label: string; href: string; servicio?: boolean };

export type Red = {
  nombre: "Instagram" | "TikTok" | "Facebook" | "LinkedIn";
  url: string;
};

export const SITIO = {
  nombre: "Sinergia Studio",
  /** Dominio público. [PLACEHOLDER] Definir NEXT_PUBLIC_SITE_URL al publicar. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  /** Descripción para buscadores y redes (≈150 caracteres). Borrador editable. */
  seoDescripcion:
    "Agencia de marketing y software en Aguascalientes. Estrategia, branding, contenido, campañas y desarrollo web para que tu marca conecte, crezca y venda.",
  lema: "De invisible a inolvidable",
  descripcion:
    "[PLACEHOLDER: 1–2 líneas sobre Sinergia. Ej.: Agencia de marketing y software en Aguascalientes. Estrategia, creatividad y tecnología para que tu marca conecte, crezca y venda.]",

  /** Acción principal del sitio: un solo texto y un solo destino en todos lados. */
  cta: { label: "Evalúa mi negocio", href: "/contacto" },

  /** Navegación principal: solo los 3 servicios y contacto. */
  nav: [
    ...LISTA_SERVICIOS.map((s) => ({ label: s.corto, href: s.href, servicio: true })),
    { label: "Contacto", href: "/contacto" },
  ] satisfies ItemNav[] as ItemNav[],

  /** Enlaces del footer ("Explora"): las anclas del inicio que ya no van en la barra. */
  explora: [
    { label: "Proceso", href: "/#proceso" },
    { label: "Casos", href: "/#casos" },
    { label: "Contacto", href: "/contacto" },
  ] satisfies ItemNav[] as ItemNav[],

  contacto: {
    email: "[PLACEHOLDER: hola@sinergiastudio.mx]",
    emailHref: "#",
    whatsapp: "[PLACEHOLDER: +52 449 000 0000]",
    /** Formato real: https://wa.me/52449XXXXXXX?text=... */
    whatsappHref: "#",
    ubicacion: "Aguascalientes, México",
    horario: "[PLACEHOLDER: Lun a Vie · 9:00 – 18:00]",
  },

  redes: [
    { nombre: "Instagram", url: "#" },
    { nombre: "TikTok", url: "#" },
    { nombre: "Facebook", url: "#" },
    { nombre: "LinkedIn", url: "#" },
  ] satisfies Red[],

  legal: {
    avisoPrivacidad: "/aviso-de-privacidad",
    razonSocial: "[PLACEHOLDER: razón social]",
  },
} as const;
