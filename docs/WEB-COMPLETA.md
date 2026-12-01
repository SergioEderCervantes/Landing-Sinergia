# De landing a web completa — Sinergia Studio

Plan por módulos (continúa a `REDISENO.md`). Mismo método: un módulo a la vez, revisión en navegador a 375 px y 1440 px, ajustes y después el siguiente.

**Objetivo:** la landing actual queda como **inicio** y se suman **tres páginas de servicio** (Marketing, Branding y Software) con la misma piel de marca. Cada una lleva a una evaluación con preguntas propias de ese servicio.

---

## 1. Mapa del sitio

```
/                    Inicio (landing actual, con ajustes)
/marketing           Marketing digital + estrategia y datos
/branding            Branding y diseño
/software            Web, apps y automatizaciones
/contacto            Evaluación general (primero pregunta el servicio)
/aviso-de-privacidad
```

- **Una sola plantilla** `sections/servicio/PaginaServicio.tsx`. Cada ruta (`app/marketing/page.tsx`, etc.) solo elige el servicio. El contenido sale de datos, no de tres páginas copiadas.
- **"Estrategia y datos" deja de ser un servicio aparte.** Analítica, métricas, reportes y optimización se integran en **Marketing**.

## 2. Modelo de datos

```ts
// app/content/servicios.ts
export const SERVICIOS_IDS = ["marketing", "branding", "software"] as const;
export type ServicioId = (typeof SERVICIOS_IDS)[number];

export type Servicio = {
  id: ServicioId;
  nombre: string;              // "Marketing digital"
  hero: { eyebrow; titulo: { antes; destacado }; bajada; cifras: Metrica[] };
  ayuda: { titulo; bajada; items: { icono; titulo; texto; entregables: string[] }[] };
  evaluacion: { titulo; bajada; preguntas: Paso[] };  // preguntas propias del servicio
  seo: { titulo; descripcion };
};
export const SERVICIOS: Record<ServicioId, Servicio>;
```

- `model/EXITO.ts`: cada caso suma `servicios: ServicioId[]` para filtrarlos por página. Así un caso puede aparecer en varias páginas.
  - Musacchio → branding y marketing · VestiNovia → marketing · DBS Legal → software.
  - Se agregan casos **`[PLACEHOLDER]`** (marcados con `placeholder: true` para encontrarlos y quitarlos rápido) hasta tener al menos 3 por servicio.
- **Formulario:** `Paso` pasa a `content/evaluacion.ts`, con un tipo nuevo `multi` (varias opciones). Las preguntas comunes (nombre, correo, marca, presupuesto, cómo nos encontraste) se combinan con las del servicio.

## 3. Estructura de cada página de servicio

1. **Hero del servicio:** eyebrow, titular display con palabra destacada, bajada, CTA "Evalúa mi negocio" (ancla a `#evalua`) y 2–3 cifras `[PLACEHOLDER]`. Un fragmento del isotipo con el color del servicio como acento.
2. **¿En qué te podemos ayudar?:** tarjetas `Card interactive` con ícono, texto y entregables (aquí sí va el listado que se quita del inicio). Sobre una `BandaClara`.
3. **Casos de éxito:** los casos del servicio en una **versión compacta** de la tarjeta (imagen, cifra grande, 2 líneas y etiqueta), en carrusel horizontal en móvil y en rejilla en escritorio. El bento completo se queda en el inicio.
4. **Evalúa mi negocio** (`#evalua`): el formulario **dentro de la página**, con las preguntas del servicio. No manda a `/contacto`.
5. Cierre: una línea a los otros dos servicios ("¿También necesitas branding?") para recorrer el sitio.

## 4. Preguntas especializadas (borrador)

Orden: **preguntas del servicio primero** (enganchan y son fáciles de tocar) → datos de contacto → presupuesto → cómo nos encontraste → aviso de privacidad.

| Marketing | Branding | Software |
|---|---|---|
| ¿Cuál es tu objetivo principal? (más ventas · más citas/mensajes · reconocimiento · lanzar algo nuevo) | ¿En qué punto está tu marca? (desde cero · tengo logo, sin sistema · renovarla · nueva línea o submarca) | ¿Qué necesitas? (sitio web · landing · tienda en línea · sistema a la medida · app · automatización) |
| ¿Dónde tienes presencia hoy? *(multi)* IG · FB · TikTok · Google · LinkedIn · ninguna | ¿Qué necesitas? *(multi)* logo · manual de marca · papelería · empaque · plantillas para redes · naming | ¿Qué debe conectarse? *(multi)* WhatsApp · CRM · pagos · facturación · ERP/inventario · nada aún |
| ¿Inviertes en anuncios? (no · < $5k · $5k–20k · > $20k al mes) | ¿Quién es tu cliente ideal? (texto, opcional) | ¿Ya tienes algo hecho? (nada · diseño · un sitio que hay que rehacer · un sistema que hay que ampliar) |
| ¿Cómo mides tus resultados? (no los mido · métricas de redes · Analytics/píxel · tablero propio) | ¿Para cuándo lo necesitas? (< 1 mes · 1–3 meses · sin prisa) | ¿Para cuándo lo necesitas? (< 1 mes · 1–3 meses · sin prisa) |

- En `/contacto`, la primera pregunta es **"¿Qué necesitas?"** (Marketing · Branding · Software · No estoy seguro). Según la respuesta, sigue con las preguntas de ese servicio. "No estoy seguro" sigue con el flujo general actual.
- **Contacto por WhatsApp, no por correo:** el formulario pide el número (10 dígitos) en lugar del correo.
- **Envío:** `vertical` lleva el servicio (`marketing | branding | software | general`). Las respuestas del servicio van en `detalles`, una por línea ("¿Cuál es tu objetivo principal? Vender más"). ⚠️ En la plantilla de EmailJS hay que cambiar `{{email}}` por `{{telefono}}` y agregar `{{detalles}}`.

---

## 5. Módulos — ✅ hechos (2026-11-30)

> **Resultado:**
> - **W0 · pnpm:** `pnpm-workspace.yaml` con `allowBuilds: { sharp: false }` (pnpm 11 se detenía con `ERR_PNPM_IGNORED_BUILDS`). Se borró `package-lock.json`: el proyecto usa solo pnpm.
> - **W1 · Datos:** `content/servicios.ts` (`ServicioId`, `SERVICIOS_PAGINAS`, `LISTA_SERVICIOS`) y `content/evaluacion.ts` (`Paso`, `armarPasos()`, `preguntasDe()`). `model/EXITO.ts`: `servicios` por caso, `imagen` opcional, `casosDe()` y 5 casos `[PLACEHOLDER]` (`placeholder: true`). Marketing 4 casos · Branding 3 · Software 3.
> - **W2 · Inicio:** 3 tarjetas (se quitó "Estrategia y datos"; analítica entra en Marketing). Sin listado: botón "Conoce Marketing →" estirado a toda la tarjeta (un solo enlace).
> - **Hero de servicio rediseñado (2026-11-30):** ya no repite el del inicio ni usa tarjetas. Cada servicio tiene una escena propia en `sections/servicio/escenas/` (HTML/CSS, `aria-hidden`, posiciones en %): Marketing = celular con reel + alcance + barras de pauta + mensaje de WhatsApp; Branding = isotipo sobre retícula con caja de selección, tipografía, paleta hueso y tarjeta de presentación; Software = navegador + editor de código + puntaje 94 + flujo Formulario → CRM → WhatsApp. Cifras en fila editorial con divisores. Animaciones nuevas en `globals.css`: `crecer`, `pulso`, `trazar`, `parpadeo`.
> - **Fragmentos completos:** ningún fragmento decorativo queda cortado por un borde (bandas, footer, tarjetas de casos, Evalúa, explorador).
> - **Inicio:** en móvil se oculta "La estrategia Sinergia" de cada caso (`hidden md:block`). Las cifras de `CasoCompacto` van centradas.
> - **Móvil angosto (320–350 px, 2026-11-30):** había scroll horizontal por palabras largas que no se partían ("AUTOMATIZACIONES" en Otros servicios, "POSICIONAMIENTO" en el explorador). Títulos con `min-w-0` + `[overflow-wrap:anywhere]` y letra menor bajo 400 px; el ícono de Otros servicios se oculta bajo 380 px. Medido: 0 px de desborde en todas las rutas a 320 y 350 px.
> - **Acordeón de Ayuda sin tirones:** cada renglón abre y cierra por su cuenta (antes, abrir uno cerraba el de arriba, todo saltaba y una corrección de scroll lo empeoraba). 300 ms, `ease-out`. Verificado: el renglón tocado no se mueve.
> - **`/contacto` menos plano (2026-11-30):** barra mínima propia (logo + Salir), halftone de fondo, columna lateral en lg (título, qué recibes y cuánto toma) y título compacto en móvil. **Decisión:** sin marco con muescas y **solo colores sólidos** (sin degradados): el formulario va en una tarjeta `bg-surface` sólida con un bloque teal sólido desplazado detrás y un fragmento rosa. Lo mismo en `#evalua` de las páginas de servicio.
> - **Cuestionario general (2026-11-30):** se probó como mazo de cartas y se descartó (animación y bordes de color). Queda una tarjeta sólida `bg-surface` sin bordes de color. Ningún formulario avanza solo: elegir marca la opción y se sigue con "Siguiente".
> - **Auditoría de logos cortados:** un script recorre cada fragmento/isotipo y mide qué parte de su forma queda tapada (por algo que pinta encima) o recortada. Se quitaron los fragmentos de las bandas claras (quedaban debajo de las tarjetas), el isotipo del hero del inicio ya no sale por la derecha en móvil y el formulario de servicios lleva un solo fragmento rosa (el teal se fundía con el bloque teal). Resultado: 0 formas cortadas a 1440 y 375 px (los restos de 7–9 % son puntos del borde de la forma, verificados a ojo).
> - **`Fragmento` se cortaba desde el propio SVG (corregido 2026-11-30):** su viewBox fijo (`12 12 254 266`) suponía que la pieza medía x 21–257, pero mide x 21–284 / y 36–269 (getBBox). Se recortaba en TODOS los giros. Ahora gira y refleja sobre el centro real de la pieza (152.5, 152.5) y el viewBox se calcula con su tamaño (263 × 233, o 233 × 263 girada) + 2 de margen. Verificado: las 8 variantes (4 giros × reflejo) quedan completas.
> - **W3 · Plantilla:** `sections/servicio/`:
>   - `HeroServicio`: migas, eyebrow con el acento del servicio, titular, 2 CTA (`#evalua`, `#casos-servicio`), composición de fragmentos con el ícono y 3 cifras.
>   - `Ayuda` + `ExploradorAyuda` (rediseño 2026-11-30, la rejilla de 6 tarjetas no gustó): lista numerada 01–06 con títulos grandes. En lg, un panel fijo con marco de muescas muestra lo elegido (hover o clic): ícono, texto, entregables en chips y "Quiero esto" → `#evalua`. En móvil es un acordeón (renglones independientes, `grid-rows` 0fr→1fr, `inert` en lo cerrado).
>   - Acentos en `acento.ts`: Marketing rosa, Branding teal, Software degradado.
> - **Contraste claro/oscuro (2026-11-30)**, como en el inicio: hero oscuro → **Ayuda en banda clara** (panel blanco: `MarcoMuesca` acepta `relleno`) → **Casos con tarjetas blancas** sobre banda parcial → Evalúa oscuro → **Otros servicios en banda clara** antes del footer. Lo que va sobre imágenes en `CasoCompacto` usa colores fijos para no invertirse con el tema claro.
> - **W4 · Casos:** `components/CasoCompacto.tsx` (imagen o composición de marca con iniciales, 3 acciones, 2 cifras). Carrusel con *snap* en móvil; rejilla en md+.
> - **W5 · Evaluación:** `ContactForm` con `servicio` e `incrustado`. Tipo `multi` (`role="checkbox"`), teléfono en vez de correo, presupuesto por servicio (mensual en marketing, por proyecto en branding y software). En `/contacto` la primera pregunta elige el servicio. La sección `#evalua` va en dos columnas con la tarjeta del formulario; sin banda clara (el texto no se leía).
> - **W6 · Navegación y SEO:** los 3 servicios van directo en la barra (sin submenú, decisión 2026-11-30): Marketing · Branding · Software · Contacto (Proceso y Casos pasaron a "Explora" en el footer, `SITIO.explora`). La página actual queda en teal con `aria-current`. En páginas de servicio el CTA del header baja a `#evalua`. Footer con columna "Servicios". Metadata y canonical por página, JSON-LD `Service` + `BreadcrumbList`, sitemap con las 3 rutas.
> - **EmailJS:** la falta de variables ya no se reporta al cargar (salía como "issue" en dev en cada página con formulario), solo al enviar.
> - **QA:** lint sin errores, build con 13 rutas estáticas, sin desborde horizontal a 375 y 1440 px, sin errores de consola. Flujo de `/contacto` probado: rama Branding, validación de multi y teléfono, rangos de presupuesto por proyecto.
>
> **Pendientes de lanzamiento (además de los de `REDISENO.md`):**
> 1. Plantilla de EmailJS: `{{telefono}}` y `{{detalles}}`.
> 2. Reemplazar las cifras del hero de cada servicio y los 5 casos `placeholder: true` por datos reales.

### Plan original

### W0 · Entorno con pnpm — ✅ hecho (2026-11-30)
- pnpm 11 se detenía con `ERR_PNPM_IGNORED_BUILDS` (sharp). En `pnpm-workspace.yaml` va `allowBuilds: { sharp: false }`: con `images.unoptimized` no se usa.
- Pendiente de decidir: borrar `package-lock.json` para quedarse solo con pnpm (`pnpm-lock.yaml`).

### W1 · Datos y ruta
- `content/servicios.ts` (tipos + contenido de los 3 servicios con placeholders), `content/evaluacion.ts` (pasos comunes + por servicio).
- `servicios: ServicioId[]` en `EXITO.ts` y casos placeholder.
- `app/servicios/[servicio]/page.tsx` con `generateStaticParams`, `generateMetadata` y `notFound()` para slugs desconocidos.

### W2 · Inicio
- **Servicios:** quitar la tarjeta "Estrategia y análisis de datos" y quedan 3 (Marketing, Branding, Software). El texto de Marketing menciona analítica y datos.
- Quitar el listado de entregables de cada tarjeta y poner un botón `link` con flecha ("Conoce Marketing →") a su página. Toda la tarjeta es clicable con un solo enlace accesible (patrón *stretched link*).
- Rejilla: 1 columna → 3 en lg.
- Ajustar `HERO.servicios`, `knowsAbout` del JSON-LD y la bajada de la sección.

### W3 · Plantilla de servicio: hero y "¿En qué te podemos ayudar?"
- `sections/servicio/HeroServicio.tsx` y `sections/servicio/Ayuda.tsx`.
- Cada servicio tiene un acento (Marketing rosa, Branding teal y Software degradado), solo en detalles: fragmento, eyebrow y borde. La paleta no cambia.

### W4 · Casos por servicio
- `components/CasoCompacto.tsx` y `sections/servicio/CasosServicio.tsx` (filtra por `servicios`).
- Móvil: scroll horizontal con *snap*; lg: 3 columnas. Los placeholders llevan imagen de marca (halftone + isotipo) en lugar de foto.

### W5 · Evaluación especializada
- `ContactForm` recibe `servicio?: ServicioId` y arma los pasos. Tipo `multi` con chips seleccionables (`aria-pressed`) y botón "Continuar".
- Variante `incrustado` para la página (sin pantalla completa; al enviar, éxito en el mismo bloque).
- `/contacto` con la pregunta inicial "¿Qué necesitas?" y la rama según la respuesta.
- `useContactForm` / `email-service`: `vertical` + `detalles`.

### W6 · Navegación, SEO y QA
- **Header:** `Servicios` con submenú (Marketing · Branding · Software) en escritorio y lista expandida en el menú móvil. Se conservan `Proceso` y `Casos` como anclas del inicio.
- **Footer:** columna "Servicios" con las 3 páginas.
- Metadata y canonical por página, JSON-LD `Service` por servicio, `sitemap.ts` con las 3 rutas y migas (`BreadcrumbList`).
- QA: `pnpm build`, las rutas del export (`/servicios/marketing.html`), revisión a 360–1440 px, lint sin errores y revelado o movimiento reducido en las páginas nuevas.

---

## 6. Decisiones (2026-11-30)
1. **URLs:** `/marketing`, `/branding` y `/software` (sin `/servicios/`).
2. **Formulario:** dentro de cada página de servicio.
3. **Contacto:** se pide número de WhatsApp en lugar de correo.
4. **Gestor de paquetes:** solo pnpm.
