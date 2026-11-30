// Contenido de la página de inicio. Basado en el pitch deck.
// Lo marcado como [PLACEHOLDER] se reemplaza con datos reales.

export const HERO = {
  eyebrow: "Agencia de marketing y software · Aguascalientes",
  /** El título se arma en el componente: "De invisible a <inolvidable>". */
  titulo: { antes: "De invisible a", destacado: "inolvidable" },
  bajada:
    "Combinamos creatividad, estrategia, datos y tecnología para que tu marca conecte, crezca y venda.",
  servicios: [
    "Marketing digital",
    "Branding y diseño",
    "Estrategia y datos",
    "Web y automatizaciones",
  ],
  ctaSecundario: { label: "Ver casos", href: "#casos" },
  confianza: {
    texto: "Marcas que ya crecen con Sinergia",
    /** Clientes reales de los casos de éxito. [PLACEHOLDER: sustituir por logos cuando estén aprobados] */
    marcas: ["Musacchio Estudio", "VestiNovia", "DBS Legal"],
  },
} as const;

/** Sección "El problema" (pitch, diapositiva 2). Copy en borrador: se afina después. */
export const PROBLEMA = {
  eyebrow: "El problema",
  /** El <em> del título se arma en el componente. */
  titulo: { antes: "Muchas marcas no logran", destacado: "conectar", despues: "con su audiencia" },
  bajada: "Publicar más no es la respuesta. Casi siempre falta lo mismo: estrategia, identidad y un sistema que lo una todo.",
  items: [
    {
      icono: "contenido",
      titulo: "Contenido sin rumbo",
      texto: "Publicas seguido, pero sin una estrategia detrás. Hay likes, pero no clientes.",
    },
    {
      icono: "marca",
      titulo: "Una marca que no se distingue",
      texto: "Tu imagen es dispareja y no transmite el nivel real de lo que ofreces.",
    },
    {
      icono: "sistema",
      titulo: "Herramientas que no se hablan",
      texto: "Web, redes y ventas van por separado. Los prospectos se pierden y todo es manual.",
    },
  ],
} as const;

/** Sección "¿Cómo lo hacemos?" (pitch, diapositiva 6). */
export const PROCESO = {
  eyebrow: "Nuestro proceso",
  titulo: { antes: "¿Cómo lo", destacado: "hacemos?" },
  bajada: "Un mismo equipo de principio a fin: menos intermediarios, más resultados.",
  pasos: [
    { titulo: "Escuchamos tu historia", texto: "Entendemos tu negocio, tu cliente y tus metas antes de proponer nada." },
    { titulo: "Diseñamos la estrategia", texto: "Definimos mensajes, canales y métricas. Un plan claro, no ocurrencias." },
    { titulo: "Creamos y ejecutamos", texto: "Contenido, diseño, campañas y software, hechos por el mismo equipo." },
    { titulo: "Analizamos y optimizamos", texto: "Medimos resultados reales y ajustamos cada mes para seguir creciendo." },
  ],
} as const;

/** "Lo hacemos por ti" (pitch, diapositiva 5). Copy en borrador. */
export const SERVICIOS = {
  eyebrow: "Lo hacemos por ti",
  titulo: { antes: "Todo lo que tu marca necesita,", destacado: "en un mismo equipo" },
  bajada: "Marketing, diseño, datos y tecnología trabajando juntos. Sin coordinar a cinco proveedores distintos.",
  items: [
    {
      icono: "marketing",
      titulo: "Marketing digital con propósito",
      texto: "Redes, contenido y campañas que conectan con tu audiencia y traen clientes.",
      incluye: ["Gestión de redes sociales", "Producción de reels y foto", "Campañas en Meta y Google Ads"],
    },
    {
      icono: "branding",
      titulo: "Branding y diseño gráfico",
      texto: "Una identidad clara y consistente que transmite el nivel real de tu marca.",
      incluye: ["Identidad y logotipo", "Sistema visual de marca", "Diseño editorial y digital"],
    },
    {
      icono: "datos",
      titulo: "Estrategia y análisis de datos",
      texto: "Decisiones con datos: sabemos qué funciona, por qué, y lo mejoramos cada mes.",
      incluye: ["Estrategia de marca y contenido", "Métricas y reportes claros", "Optimización continua"],
    },
    {
      icono: "web",
      titulo: "Aplicaciones web y automatizaciones",
      texto: "Sitios, apps y automatizaciones a la medida que ahorran tiempo y venden por ti.",
      incluye: ["Sitios web y landing pages", "Software a la medida", "Automatización de WhatsApp y CRM"],
    },
  ],
} as const;

/** "No necesitas otra agencia" (pitch, diapositiva 7). */
export const DIFERENCIALES = {
  eyebrow: "Por qué Sinergia",
  titulo: { antes: "No necesitas otra agencia,", destacado: "necesitas resultados" },
  pilares: [
    { titulo: "Estrategia que convierte", texto: "No hacemos likes vacíos, hacemos resultados." },
    { titulo: "Creatividad fresca", texto: "Ideas nuevas que conectan con audiencias reales." },
    { titulo: "Equipo cercano", texto: "Hablamos tu mismo idioma y crecemos contigo." },
    { titulo: "Soluciones a medida", texto: "Cada marca es distinta: nada de paquetes genéricos." },
  ],
  /** Párrafo de la tarjeta blanca. Las frases entre ** se resaltan. */
  manifiesto:
    "Creamos estrategias que combinan **creatividad fresca** con datos reales para que tu marca no solo se vea bien, sino que conecte, crezca y venda. **Somos un equipo cercano**, apasionado y joven que entiende cómo piensan las audiencias de hoy. Contigo no queremos likes vacíos: **queremos resultados que hagan que tu marca sea imposible de ignorar.**",
} as const;

/** Cierre de la página (pitch, diapositiva 8). */
export const CTA_FINAL = {
  titulo: { antes: "Hagamos que tu marca sea", destacado: "imposible de ignorar" },
  pregunta: "¿Listo para el siguiente paso?",
  subtitulo: "Creemos juntos tu próximo proyecto",
  nota: "Evaluación sin costo ni compromiso. Si no podemos ayudarte, te lo decimos directo.",
} as const;
