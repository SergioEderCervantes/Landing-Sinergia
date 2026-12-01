// Contenido de las páginas de servicio (/marketing, /branding, /software).
// Una sola plantilla (components/PaginaServicio.tsx) se alimenta de aquí.
// ⚠️ Las cifras del hero son datos de ejemplo [PLACEHOLDER]: se reemplazan
// por datos reales y verificables antes de lanzar.

import type { IconType } from "react-icons";
import {
  LuBot,
  LuBookOpen,
  LuChartNoAxesColumnIncreasing,
  LuClapperboard,
  LuCodeXml,
  LuCompass,
  LuLayoutTemplate,
  LuLightbulb,
  LuMegaphone,
  LuMonitorSmartphone,
  LuPackage,
  LuPalette,
  LuPenTool,
  LuPlug,
  LuRefreshCw,
  LuShoppingCart,
  LuSmartphone,
  LuTarget,
} from "react-icons/lu";

export const SERVICIOS_IDS = ["marketing", "branding", "software"] as const;
export type ServicioId = (typeof SERVICIOS_IDS)[number];

export type Metrica = { valor: string; etiqueta: string };

export type AyudaItem = {
  icono: IconType;
  titulo: string;
  texto: string;
  entregables: string[];
};

export type Servicio = {
  id: ServicioId;
  /** Ruta pública. */
  href: `/${ServicioId}`;
  /** Nombre completo (títulos, SEO). */
  nombre: string;
  /** Nombre corto (menú, botones). */
  corto: string;
  /** Una línea para el menú y las tarjetas del inicio. */
  resumen: string;
  icono: IconType;
  /** Acento del servicio: solo en detalles (eyebrow, fragmentos, bordes). */
  acento: "pink" | "teal" | "mixto";
  hero: {
    eyebrow: string;
    titulo: { antes: string; destacado: string };
    bajada: string;
    /** [PLACEHOLDER] cifras de ejemplo. */
    cifras: Metrica[];
  };
  ayuda: {
    titulo: { antes: string; destacado: string };
    bajada: string;
    items: AyudaItem[];
  };
  casos: { titulo: { antes: string; destacado: string }; bajada: string };
  evaluacion: {
    titulo: { antes: string; destacado: string };
    bajada: string;
    /** Lo que recibe quien llena la evaluación. */
    promesas: string[];
  };
  seo: { titulo: string; descripcion: string };
};

const marketing: Servicio = {
  id: "marketing",
  href: "/marketing",
  nombre: "Marketing digital",
  corto: "Marketing",
  resumen: "Redes, contenido, campañas y analítica trabajando como un solo sistema.",
  icono: LuMegaphone,
  acento: "pink",
  hero: {
    eyebrow: "Marketing digital · estrategia y datos",
    titulo: { antes: "Marketing que se convierte en", destacado: "ventas" },
    bajada:
      "Redes, contenido, campañas y analítica trabajando como un solo sistema. Sabemos qué funciona, por qué funciona y lo mejoramos cada mes.",
    cifras: [
      { valor: "+180%", etiqueta: "alcance promedio en los primeros 90 días" },
      { valor: "3.2x", etiqueta: "retorno promedio de la inversión en pauta" },
      { valor: "<1 USD", etiqueta: "por conversación en WhatsApp" },
    ],
  },
  ayuda: {
    titulo: { antes: "¿En qué te podemos", destacado: "ayudar?" },
    bajada: "Desde la idea hasta el reporte: un mismo equipo planea, crea, publica, mide y ajusta.",
    items: [
      {
        icono: LuMegaphone,
        titulo: "Redes sociales",
        texto: "Calendario, copy y comunidad con una línea clara. Publicamos con intención, no por cumplir.",
        entregables: ["Calendario mensual", "Copy y diseño de publicaciones", "Gestión de comunidad"],
      },
      {
        icono: LuClapperboard,
        titulo: "Producción de contenido",
        texto: "Reels, foto y video pensados para detener el scroll y contar lo que te hace distinto.",
        entregables: ["Guiones para reels", "Sesiones de foto y video", "Edición mensual"],
      },
      {
        icono: LuTarget,
        titulo: "Publicidad digital",
        texto: "Campañas en Meta, Google y TikTok que llevan prospectos reales a tu WhatsApp o tu web.",
        entregables: ["Meta Ads y Google Ads", "Segmentación y audiencias", "Creativos para anuncios"],
      },
      {
        icono: LuCompass,
        titulo: "Estrategia y posicionamiento",
        texto: "Definimos a quién le hablas, qué le dices y en qué canal. Un plan, no ocurrencias.",
        entregables: ["Buyer persona", "Pilares de contenido", "Plan de medios"],
      },
      {
        icono: LuChartNoAxesColumnIncreasing,
        titulo: "Analítica y datos",
        texto: "Medimos lo que importa: de dónde llegan tus clientes, cuánto cuestan y qué los convence.",
        entregables: ["GA4 y píxel de Meta", "Eventos de conversión", "Tablero de resultados"],
      },
      {
        icono: LuRefreshCw,
        titulo: "Optimización continua",
        texto: "Cada mes revisamos números contigo y ajustamos lo que no rinde. Crecer es un proceso.",
        entregables: ["Reporte mensual claro", "Pruebas A/B", "Juntas de seguimiento"],
      },
    ],
  },
  casos: {
    titulo: { antes: "Campañas que ya", destacado: "dan resultados" },
    bajada: "Marcas que pasaron de publicar por publicar a tener un sistema que trae clientes.",
  },
  evaluacion: {
    titulo: { antes: "Evalúa tu", destacado: "marketing" },
    bajada: "Contesta unas preguntas rápidas y te decimos qué está funcionando, qué no y por dónde empezar.",
    promesas: ["Diagnóstico de tus redes y campañas", "Sin costo ni compromiso", "Te contactamos por WhatsApp en menos de 48 h"],
  },
  seo: {
    titulo: "Marketing digital en Aguascalientes",
    descripcion:
      "Redes sociales, contenido, publicidad en Meta y Google, y analítica de datos. Marketing medible que se convierte en clientes.",
  },
};

const branding: Servicio = {
  id: "branding",
  href: "/branding",
  nombre: "Branding y diseño",
  corto: "Branding",
  resumen: "Identidad, sistema visual y piezas que transmiten el nivel real de tu marca.",
  icono: LuPenTool,
  acento: "teal",
  hero: {
    eyebrow: "Branding y diseño gráfico",
    titulo: { antes: "Una marca que", destacado: "se recuerda" },
    bajada:
      "Identidad, sistema visual y piezas que transmiten el nivel real de tu negocio, en cada punto de contacto: de tu logo a tu empaque.",
    cifras: [
      { valor: "+40", etiqueta: "marcas creadas o renovadas" },
      { valor: "6 sem", etiqueta: "en promedio, de la idea al manual de marca" },
      { valor: "100%", etiqueta: "de los archivos editables son tuyos" },
    ],
  },
  ayuda: {
    titulo: { antes: "¿En qué te podemos", destacado: "ayudar?" },
    bajada: "Construimos tu marca desde la estrategia y la llevamos a cada pieza, impresa y digital.",
    items: [
      {
        icono: LuLightbulb,
        titulo: "Estrategia y naming",
        texto: "Antes del logo, el porqué: personalidad, propuesta de valor y un nombre que funcione.",
        entregables: ["Plataforma de marca", "Naming y verificación", "Tono de voz"],
      },
      {
        icono: LuPenTool,
        titulo: "Identidad y logotipo",
        texto: "Un logotipo con concepto, versátil y legible en una tarjeta o en un espectacular.",
        entregables: ["Logotipo y variantes", "Isotipo e íconos", "Paleta y tipografías"],
      },
      {
        icono: LuPalette,
        titulo: "Sistema visual",
        texto: "Reglas claras para que tu marca se vea igual de bien la hagas tú o tu equipo.",
        entregables: ["Manual de marca", "Recursos gráficos", "Fotografía y estilo"],
      },
      {
        icono: LuBookOpen,
        titulo: "Diseño editorial",
        texto: "Papelería, catálogos, menús y presentaciones con el mismo nivel que tu servicio.",
        entregables: ["Papelería corporativa", "Catálogos y menús", "Presentaciones"],
      },
      {
        icono: LuPackage,
        titulo: "Empaque y punto de venta",
        texto: "Empaques, etiquetas y señalética que destacan en el anaquel y en la calle.",
        entregables: ["Empaque y etiquetas", "Señalética", "Material POP"],
      },
      {
        icono: LuLayoutTemplate,
        titulo: "Kit digital",
        texto: "Plantillas listas para tus redes y tu web, para publicar rápido sin perder consistencia.",
        entregables: ["Plantillas para redes", "Portadas y highlights", "Firmas de correo"],
      },
    ],
  },
  casos: {
    titulo: { antes: "Marcas que ya son", destacado: "inconfundibles" },
    bajada: "Identidades que dejaron de verse disparejas y hoy transmiten el nivel real del negocio.",
  },
  evaluacion: {
    titulo: { antes: "Evalúa tu", destacado: "marca" },
    bajada: "Cuéntanos en qué punto está tu marca y te proponemos el camino más directo para llevarla al siguiente nivel.",
    promesas: ["Revisión de tu identidad actual", "Sin costo ni compromiso", "Te contactamos por WhatsApp en menos de 48 h"],
  },
  seo: {
    titulo: "Branding y diseño gráfico en Aguascalientes",
    descripcion:
      "Identidad de marca, logotipo, manual, diseño editorial y empaque. Una marca consistente que transmite el nivel de tu negocio.",
  },
};

const software: Servicio = {
  id: "software",
  href: "/software",
  nombre: "Web, apps y automatizaciones",
  corto: "Software",
  resumen: "Sitios, apps y automatizaciones a la medida que ahorran tiempo y venden por ti.",
  icono: LuCodeXml,
  acento: "mixto",
  hero: {
    eyebrow: "Software a la medida",
    titulo: { antes: "Tecnología que", destacado: "trabaja por ti" },
    bajada:
      "Sitios rápidos, apps y automatizaciones que capturan prospectos, ahorran horas de trabajo manual y venden mientras tú atiendes tu negocio.",
    cifras: [
      { valor: "94+", etiqueta: "puntuación de rendimiento en nuestros sitios" },
      { valor: "−15 h", etiqueta: "de trabajo manual a la semana, en promedio" },
      { valor: "24/7", etiqueta: "atención automática en WhatsApp" },
    ],
  },
  ayuda: {
    titulo: { antes: "¿En qué te podemos", destacado: "ayudar?" },
    bajada: "Diseñamos, programamos y conectamos tus herramientas para que todo trabaje junto.",
    items: [
      {
        icono: LuMonitorSmartphone,
        titulo: "Sitios web y landing pages",
        texto: "Rápidos, claros y pensados para convertir visitas en mensajes, citas o ventas.",
        entregables: ["Diseño UX/UI", "SEO técnico", "Formularios y WhatsApp"],
      },
      {
        icono: LuShoppingCart,
        titulo: "Tiendas en línea",
        texto: "Vende 24/7 con un catálogo fácil de administrar, pagos seguros y envíos integrados.",
        entregables: ["Catálogo administrable", "Pagos y envíos", "Inventario conectado"],
      },
      {
        icono: LuCodeXml,
        titulo: "Software a la medida",
        texto: "Sistemas internos, portales de clientes y paneles que se adaptan a tu operación.",
        entregables: ["Análisis de procesos", "Desarrollo a la medida", "Soporte y mejoras"],
      },
      {
        icono: LuSmartphone,
        titulo: "Apps web y móviles",
        texto: "Aplicaciones instalables que tus clientes o tu equipo usan desde cualquier dispositivo.",
        entregables: ["App web progresiva (PWA)", "Notificaciones", "Acceso con usuarios"],
      },
      {
        icono: LuBot,
        titulo: "Automatización de WhatsApp y CRM",
        texto: "Respuestas, seguimiento y recordatorios automáticos para que ningún prospecto se enfríe.",
        entregables: ["Bot de WhatsApp", "Embudos en CRM", "Recordatorios automáticos"],
      },
      {
        icono: LuPlug,
        titulo: "Integraciones",
        texto: "Conectamos tu web, pagos, facturación e inventario para que los datos fluyan solos.",
        entregables: ["Pasarelas de pago", "Facturación electrónica", "ERP y APIs"],
      },
    ],
  },
  casos: {
    titulo: { antes: "Proyectos que ya", destacado: "trabajan solos" },
    bajada: "Sitios y sistemas que ahorran horas de trabajo y convierten visitas en clientes.",
  },
  evaluacion: {
    titulo: { antes: "Evalúa tu", destacado: "proyecto" },
    bajada: "Cuéntanos qué quieres construir y te damos una ruta clara: alcance, tiempos y por dónde empezar.",
    promesas: ["Propuesta de alcance y tecnología", "Sin costo ni compromiso", "Te contactamos por WhatsApp en menos de 48 h"],
  },
  seo: {
    titulo: "Desarrollo web, apps y automatizaciones en Aguascalientes",
    descripcion:
      "Sitios web, tiendas en línea, software a la medida y automatización de WhatsApp y CRM. Tecnología que ahorra tiempo y vende por ti.",
  },
};

export const SERVICIOS_PAGINAS: Record<ServicioId, Servicio> = { marketing, branding, software };

/** En orden de aparición (menú, inicio, footer). */
export const LISTA_SERVICIOS: Servicio[] = SERVICIOS_IDS.map((id) => SERVICIOS_PAGINAS[id]);
