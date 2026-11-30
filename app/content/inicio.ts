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
