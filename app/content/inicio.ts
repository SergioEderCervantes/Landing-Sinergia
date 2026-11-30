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
