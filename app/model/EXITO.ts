// Casos de éxito (M5). Las cifras deben ser reales y verificables.
// `metricas` son los números grandes; `logros` el detalle. Sin duplicar.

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
  categoria: string;
  shortDesc: string;
  before: string;
  services: string[];
  metricas: Metrica[];
  logros: Logro[];
  imagen: { src: string; ancho: number; alto: number; posicion?: string };
  /** Solo se muestra si el cliente lo aprobó por escrito. */
  testimonio?: { texto: string; autor: string; aprobado: boolean };
}

const musacchio: Exito = {
  slug: "musacchio",
  name: "Musacchio Estudio",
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

export const CASOS: Exito[] = [musacchio, vestinovia, dbsLegal];
