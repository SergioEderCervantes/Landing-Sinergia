// Casos de éxito. Las cifras deben ser reales y verificables.
// `metricas` son los números grandes; `logros` el detalle. Sin duplicar.
// `servicios` decide en qué páginas de servicio aparece cada caso.

import type { ServicioId } from "../content/servicios";

export interface Metrica {
  valor: string;
  etiqueta: string;
}

export interface Logro {
  titulo: string;
  texto: string;
}

export interface Exito {
  slug: string;
  name: string;
  servicios: ServicioId[];
  /** [PLACEHOLDER] Caso de ejemplo: se reemplaza por uno real antes de lanzar. */
  placeholder?: boolean;
  categoria: string;
  shortDesc: string;
  before: string;
  services: string[];
  metricas: Metrica[];
  logros: Logro[];
  /** Sin imagen se muestra una composición de marca. */
  imagen?: { src: string; ancho: number; alto: number; posicion?: string };
  /** Solo se muestra si el cliente lo aprobó por escrito. */
  testimonio?: { texto: string; autor: string; aprobado: boolean };
}

const musacchio: Exito = {
  slug: "musacchio",
  name: "Musacchio Estudio",
  servicios: ["branding", "marketing"],
  categoria: "Branding y redes",
  shortDesc:
    "Arquitectura premium en Aguascalientes con una presencia digital que comunica valor, proceso y nivel desde el primer vistazo.",
  before:
    "El trabajo del estudio era fuerte, pero en redes no se entendía rápido el ‘por qué’ y la marca se percibía dispareja: publicaciones sin sistema visual constante y sin una narrativa clara del valor.",
  services: [
    "Sistema visual aplicado a todo el contenido",
    "Producción y edición mensual de reels",
    "Carruseles y posts de posicionamiento",
    "Estrategia de publicaciones para filtrar mejor al cliente",
  ],
  metricas: [
    { valor: "+258%", etiqueta: "cuentas alcanzadas desde el plan Sinergia" },
    { valor: "+118%", etiqueta: "actividad del perfil en solo 3 meses" },
  ],
  logros: [
    { titulo: "Percepción", texto: "Más premium, más consistente, más ‘marca’." },
    { titulo: "Mensaje en 3 segundos", texto: "La gente entiende rápido el nivel y el enfoque del estudio." },
  ],
  imagen: { src: "/images/casos-exito/musacchio_1200.webp", ancho: 1200, alto: 2133, posicion: "50% 40%" },
  testimonio: {
    texto:
      "Ahora nuestra presencia digital se siente al nivel de nuestros proyectos. La gente entiende mejor lo que hacemos y por qué lo hacemos así.",
    autor: "[PLACEHOLDER: nombre y cargo]",
    aprobado: false,
  },
};

const vestinovia: Exito = {
  slug: "vestinovia",
  name: "VestiNovia",
  servicios: ["marketing"],
  categoria: "Meta Ads y video",
  shortDesc:
    "Boutique de vestidos de novia en Aguascalientes que buscaba más citas y mayor conexión emocional con sus clientas.",
  before:
    "VestiNovia ya hacía publicidad, pero sin una estrategia clara. Las campañas no eran constantes y el contenido se enfocaba más en los modelos que en lo que realmente siente una novia cuando busca el suyo.",
  services: [
    "Estrategia completa de publicidad en Meta Ads",
    "Videos tipo reel enfocados en generar citas",
    "Guiones emocionales para conectar con novias reales",
  ],
  metricas: [
    { valor: "<1 USD", etiqueta: "costo por conversación en WhatsApp" },
    { valor: "Más citas", etiqueta: "conversaciones constantes cada mes" },
  ],
  logros: [
    { titulo: "Mejor calidad de prospectos", texto: "Las novias llegan con intención real de agendar y comprar." },
    { titulo: "Estabilidad en resultados", texto: "Las campañas dejaron de ser inestables y hoy son predecibles." },
  ],
  imagen: { src: "/images/casos-exito/vestiNovia_1600.webp", ancho: 1600, alto: 800, posicion: "50% 30%" },
  testimonio: {
    texto:
      "Sinergia nos ayudó a entender que no solo vendemos vestidos, vendemos una experiencia. Ahora nuestras campañas realmente conectan con las novias, recibimos más citas y sentimos que nuestra marca transmite seguridad y confianza.",
    autor: "[PLACEHOLDER: nombre y cargo]",
    aprobado: false,
  },
};

const dbsLegal: Exito = {
  slug: "dbs-legal",
  name: "DBS Legal",
  servicios: ["software"],
  categoria: "Sitio web y SEO",
  shortDesc:
    "Despacho especializado en propiedad intelectual y derecho corporativo que transformó su presencia digital para captar clientes estratégicos.",
  before:
    "DBS Legal tenía una presencia digital limitada que no reflejaba su experiencia ni facilitaba la captación de clientes. Necesitaba una web moderna, optimizada para convertir y que explicara con claridad sus servicios.",
  services: [
    "Diseño y desarrollo web centrado en la experiencia",
    "Optimización para conversiones",
    "SEO técnico y posicionamiento",
    "Formularios y WhatsApp integrados",
    "Rendimiento y velocidad web",
  ],
  metricas: [
    { valor: "Mes 1", etiqueta: "leads que se volvieron clientes: ROI inmediato" },
    { valor: "94%", etiqueta: "puntuación de rendimiento en LiteSpeed" },
  ],
  logros: [
    { titulo: "Presencia digital fortalecida", texto: "Referente digital en el sector legal especializado." },
    { titulo: "Claridad de servicios", texto: "Los visitantes entienden las áreas de práctica antes de contactar." },
  ],
  imagen: { src: "/images/casos-exito/DBS_h.webp", ancho: 998, alto: 598 },
};

/** Casos reales: los que se muestran en el inicio. */
export const CASOS: Exito[] = [musacchio, vestinovia, dbsLegal];

// ── [PLACEHOLDER] Casos de ejemplo ─────────────────────────────────────────
// Completan las páginas de servicio mientras llegan más casos reales.
// Nombres y cifras son ficticios: reemplazar o borrar antes de lanzar.

const ejemplo = (c: Omit<Exito, "placeholder" | "before" | "logros">): Exito => ({
  ...c,
  before: "",
  logros: [],
  placeholder: true,
});

const CASOS_EJEMPLO: Exito[] = [
  ejemplo({
    slug: "cafe-origen",
    name: "Café Origen",
    servicios: ["marketing"],
    categoria: "Redes y contenido",
    shortDesc: "Cafetería de especialidad que convirtió su Instagram en la principal fuente de visitas nuevas.",
    services: ["Contenido mensual", "Reels con baristas", "Campañas locales en Meta"],
    metricas: [
      { valor: "+312%", etiqueta: "seguidores en 6 meses" },
      { valor: "2.4x", etiqueta: "ventas en sucursal nueva" },
    ],
  }),
  ejemplo({
    slug: "clinica-sonrie",
    name: "Clínica Sonríe",
    servicios: ["branding"],
    categoria: "Rebranding",
    shortDesc: "Clínica dental que renovó su identidad para atraer pacientes de tratamientos estéticos.",
    services: ["Nueva identidad", "Manual de marca", "Señalética de la clínica"],
    metricas: [
      { valor: "+65%", etiqueta: "consultas de estética dental" },
      { valor: "6 sem", etiqueta: "de la idea al manual" },
    ],
  }),
  ejemplo({
    slug: "taller-norte",
    name: "Taller Norte",
    servicios: ["branding"],
    categoria: "Empaque y punto de venta",
    shortDesc: "Mueblería artesanal que llevó su marca del taller a tiendas departamentales.",
    services: ["Sistema de empaque", "Etiquetas y catálogo", "Material para punto de venta"],
    metricas: [
      { valor: "3", etiqueta: "cadenas nuevas como distribuidoras" },
      { valor: "+40%", etiqueta: "ticket promedio" },
    ],
  }),
  ejemplo({
    slug: "altos-inmobiliaria",
    name: "Altos Inmobiliaria",
    servicios: ["software", "marketing"],
    categoria: "WhatsApp y CRM",
    shortDesc: "Inmobiliaria que automatizó la atención de prospectos y dejó de perder contactos fuera de horario.",
    services: ["Bot de WhatsApp", "Embudo en CRM", "Campañas conectadas al CRM"],
    metricas: [
      { valor: "<2 min", etiqueta: "tiempo de primera respuesta" },
      { valor: "+48%", etiqueta: "citas agendadas" },
    ],
  }),
  ejemplo({
    slug: "ruta-logistica",
    name: "Ruta Logística",
    servicios: ["software"],
    categoria: "Sistema a la medida",
    shortDesc: "Empresa de transporte que cambió hojas de cálculo por un panel de rutas y entregas en tiempo real.",
    services: ["Panel administrativo", "App para choferes", "Reportes automáticos"],
    metricas: [
      { valor: "−18 h", etiqueta: "de captura manual por semana" },
      { valor: "99%", etiqueta: "entregas con evidencia digital" },
    ],
  }),
];

/** Casos de un servicio: primero los reales, después los de ejemplo. */
export function casosDe(servicio: ServicioId): Exito[] {
  return [...CASOS, ...CASOS_EJEMPLO].filter((c) => c.servicios.includes(servicio));
}
