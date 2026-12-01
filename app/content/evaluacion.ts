// Preguntas del flujo "Evalúa mi negocio".
// Orden: primero las preguntas del servicio (son fáciles de tocar y enganchan),
// después los datos de contacto, el presupuesto y cómo nos encontraste.
// En /contacto la primera pregunta elige el servicio y el resto se arma solo.

import type { ServicioId } from "./servicios";

type Base = { id: string; label: string; ayuda?: string; opcional?: boolean };

export type Paso =
  | (Base & { tipo: "text" | "tel" | "textarea"; placeholder: string; autoComplete?: string })
  /** Una sola opción: al elegirla avanza solo. */
  | (Base & { tipo: "opciones"; opciones: readonly string[] })
  /** Varias opciones: se marcan y luego "Continuar". */
  | (Base & { tipo: "multi"; opciones: readonly string[] });

/** Separador de las respuestas "multi" (ninguna opción lo contiene). */
export const SEPARADOR_MULTI = " · ";

// ── Elegir servicio (solo en /contacto) ────────────────────────────────────
export const OPCIONES_SERVICIO: Record<string, ServicioId | null> = {
  "Marketing digital": "marketing",
  "Branding y diseño": "branding",
  "Web, apps o automatizaciones": "software",
  "Aún no lo sé": null,
};

export const PASO_SERVICIO: Paso = {
  id: "servicio",
  label: "¿En qué te podemos ayudar?",
  ayuda: "Elige lo que más se acerque. Después afinamos.",
  tipo: "opciones",
  opciones: Object.keys(OPCIONES_SERVICIO),
};

// ── Preguntas por servicio ─────────────────────────────────────────────────
const PREGUNTAS: Record<ServicioId, Paso[]> = {
  marketing: [
    {
      id: "objetivo",
      label: "¿Cuál es tu objetivo principal?",
      tipo: "opciones",
      opciones: ["Vender más", "Recibir más citas o mensajes", "Que más gente me conozca", "Lanzar algo nuevo"],
    },
    {
      id: "presencia",
      label: "¿Dónde tienes presencia hoy?",
      ayuda: "Marca todas las que apliquen.",
      tipo: "multi",
      opciones: ["Instagram", "Facebook", "TikTok", "Google / Maps", "LinkedIn", "Ninguna todavía"],
    },
    {
      id: "anuncios",
      label: "¿Cuánto inviertes en anuncios al mes?",
      ayuda: "Solo pauta, sin contar agencia.",
      tipo: "opciones",
      opciones: ["No invierto", "Menos de $5,000", "$5,000 – $20,000", "Más de $20,000"],
    },
    {
      id: "medicion",
      label: "¿Cómo mides tus resultados?",
      tipo: "opciones",
      opciones: ["No los mido", "Veo las métricas de redes", "Uso Analytics o el píxel", "Tengo un tablero propio"],
    },
  ],
  branding: [
    {
      id: "etapa",
      label: "¿En qué punto está tu marca?",
      tipo: "opciones",
      opciones: ["Empiezo desde cero", "Tengo logo, pero sin sistema", "Quiero renovarla", "Es una nueva línea o submarca"],
    },
    {
      id: "necesidades",
      label: "¿Qué necesitas?",
      ayuda: "Marca todas las que apliquen.",
      tipo: "multi",
      opciones: ["Logotipo", "Manual de marca", "Papelería", "Empaque o etiquetas", "Plantillas para redes", "Nombre (naming)"],
    },
    {
      id: "cliente_ideal",
      label: "¿Quién es tu cliente ideal?",
      ayuda: "Edad, estilo de vida, qué valora. Opcional.",
      tipo: "textarea",
      placeholder: "Ej.: mujeres de 28 a 40 que buscan…",
      opcional: true,
    },
    {
      id: "plazo",
      label: "¿Para cuándo lo necesitas?",
      tipo: "opciones",
      opciones: ["En menos de 1 mes", "En 1 a 3 meses", "Sin prisa, quiero hacerlo bien"],
    },
  ],
  software: [
    {
      id: "proyecto",
      label: "¿Qué quieres construir?",
      tipo: "opciones",
      opciones: ["Sitio web", "Landing page", "Tienda en línea", "Sistema a la medida", "App", "Automatización"],
    },
    {
      id: "integraciones",
      label: "¿Con qué debe conectarse?",
      ayuda: "Marca todas las que apliquen.",
      tipo: "multi",
      opciones: ["WhatsApp", "CRM", "Pagos en línea", "Facturación", "Inventario / ERP", "Nada por ahora"],
    },
    {
      id: "punto_partida",
      label: "¿Ya tienes algo hecho?",
      tipo: "opciones",
      opciones: ["Nada, empiezo de cero", "Tengo el diseño", "Un sitio que hay que rehacer", "Un sistema que hay que ampliar"],
    },
    {
      id: "plazo",
      label: "¿Para cuándo lo necesitas?",
      tipo: "opciones",
      opciones: ["En menos de 1 mes", "En 1 a 3 meses", "Sin prisa, quiero hacerlo bien"],
    },
  ],
};

// Mensual para marketing; por proyecto para branding y software.
const PRESUPUESTO: Record<ServicioId | "general", Paso> = {
  marketing: {
    id: "budget",
    label: "¿Con qué presupuesto mensual cuentas?",
    ayuda: "Para la agencia, aproximado, en pesos mexicanos.",
    tipo: "opciones",
    opciones: ["Menos de $10,000", "$10,000 – $25,000", "$25,000 – $50,000", "Más de $50,000", "Aún no lo sé"],
  },
  branding: {
    id: "budget",
    label: "¿Con qué presupuesto cuentas?",
    ayuda: "Para todo el proyecto, aproximado, en pesos mexicanos.",
    tipo: "opciones",
    opciones: ["Menos de $15,000", "$15,000 – $40,000", "$40,000 – $80,000", "Más de $80,000", "Aún no lo sé"],
  },
  software: {
    id: "budget",
    label: "¿Con qué presupuesto cuentas?",
    ayuda: "Para todo el proyecto, aproximado, en pesos mexicanos.",
    tipo: "opciones",
    opciones: ["Menos de $20,000", "$20,000 – $60,000", "$60,000 – $150,000", "Más de $150,000", "Aún no lo sé"],
  },
  general: {
    id: "budget",
    label: "¿Con qué presupuesto mensual cuentas?",
    ayuda: "Aproximado, en pesos mexicanos.",
    tipo: "opciones",
    opciones: ["Menos de $10,000", "$10,000 – $25,000", "$25,000 – $50,000", "Más de $50,000", "Aún no lo sé"],
  },
};

// ── Preguntas comunes ──────────────────────────────────────────────────────
const CONTACTO: Paso[] = [
  { id: "name", label: "¿Cómo te llamas?", tipo: "text", placeholder: "Tu nombre completo", autoComplete: "name" },
  {
    id: "telefono",
    label: "¿A qué WhatsApp te escribimos?",
    ayuda: "A 10 dígitos. Solo lo usamos para tu evaluación.",
    tipo: "tel",
    placeholder: "449 123 4567",
    autoComplete: "tel",
  },
  { id: "brand", label: "¿Cómo se llama tu marca o negocio?", tipo: "text", placeholder: "Nombre de tu negocio", autoComplete: "organization" },
  {
    id: "website",
    label: "¿Tienes sitio web o redes?",
    ayuda: "Opcional.",
    tipo: "text",
    placeholder: "sitio.com o @usuario",
    opcional: true,
  },
];

const HISTORIA: Paso = {
  id: "brand_story",
  label: "Cuéntanos un poco de tu marca",
  ayuda: "Qué haces y qué te gustaría lograr. Opcional.",
  tipo: "textarea",
  placeholder: "Ej.: vendemos… y queremos más clientes en…",
  opcional: true,
};

const FUENTE: Paso = {
  id: "source",
  label: "¿Cómo nos encontraste?",
  tipo: "opciones",
  opciones: ["Anuncios", "Redes sociales", "Google", "Recomendación", "Otro"],
};

/**
 * Arma los pasos del flujo.
 * - `servicio`: el servicio ya está definido (página de servicio o elegido en /contacto).
 * - `elegir`: agrega al inicio la pregunta "¿En qué te podemos ayudar?" (/contacto).
 */
export function armarPasos(servicio: ServicioId | null, elegir = false): Paso[] {
  const inicio = elegir ? [PASO_SERVICIO] : [];
  const especificas = servicio ? PREGUNTAS[servicio] : [HISTORIA];
  return [...inicio, ...especificas, ...CONTACTO, PRESUPUESTO[servicio ?? "general"], FUENTE];
}

/** Ids de las preguntas propias del servicio (para armar el resumen "detalles"). */
export function preguntasDe(servicio: ServicioId): Paso[] {
  return PREGUNTAS[servicio];
}
