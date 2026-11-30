# Rediseño de la landing — Sinergia Studio

Plan por módulos. Se avanza uno a la vez, se revisa en el navegador y se ajusta antes de pasar al siguiente.

**Fuentes:** `SINERGIA BRANDBOARD.pdf`, `PITCH DECK SINERGIA.pdf`, el código actual (rama `main`) y las notas de diseño del portafolio, usadas como método y no como estilo.

**Objetivo:** que la web se sienta como el pitch deck: **fresca, segura, confiable y profesional**. Debe usar los colores, la tipografía y las formas de la marca, con un solo lenguaje visual en toda la página.

---

## 1. Lo que dice la marca

### Paleta (brandboard)
| Rol | Color | Hex | Uso |
|---|---|---|---|
| Base | Gunmetal | `#022B3A` | Fondo dominante y texto sobre claro |
| Texto claro | Lavender | `#E1E5F2` | Texto sobre gunmetal (en vez de blanco puro) |
| Acento 1 | Teal | `#47BFD7` | Titulares destacados, íconos, líneas, datos |
| Acento 2 | Shock pink | `#FC2BB6` | CTA, números de paso, énfasis puntual |
| Superficie | Blanco | `#FFFFFF` | Tarjetas claras sobre fondo oscuro (como en el pitch) |

En el pitch, el teal es el acento "frío" (titulares, datos) y el rosa es el "caliente" (acciones y números). El fondo nunca es negro: es gunmetal con un degradado suave hacia `#1F4250` en las esquinas y una textura de puntos (halftone).

### Tipografía
- **Display:** una grotesca cuadrada y pesada, en mayúsculas para titulares ("PITCH DECK", "SOMOS SINERGIA"). Es la misma familia del logotipo. ⚠️ **Falta confirmar el nombre y los archivos.**
- **Texto:** una sans geométrica redonda ("Combinamos creatividad…"). El código menciona **Arboria**, que también es la letra de "studio" en el logo. ⚠️ **Falta confirmar la licencia web.**
- Hoy la web usa Inter y Geist. No es ninguna de las dos de la marca.

### Formas y recursos gráficos
- **Isotipo** (dos piezas tipo rompecabezas) y sus **fragmentos sueltos** en teal, rosa y gunmetal, usados como acentos y como patrón de fondo.
- **Marcos con muescas:** el borde redondeado con escalones de las diapositivas, en línea rosa o en degradado teal→rosa.
- **Forma "hueso":** las muestras de color del brandboard tienen una muesca central. Sirve para pills y botones.
- **Íconos** de línea gruesa en gunmetal con contorno teal (corazón, comentario, enviar, guardar).
- **Números de paso** en recuadros rosa ligeramente girados (diapositiva "¿Cómo lo hacemos?").
- **Etiquetas** en pills alternando rosa y teal (diapositiva "No necesitas otra agencia").

### Voz (pitch)
- Lema: **"De invisible a inolvidable"**.
- Promesa: "Ayudamos a marcas a crecer con comunicación auténtica y efectiva".
- Cierre: "Hagamos que tu marca sea imposible de ignorar".
- Tono: joven, cercano y directo ("no hacemos likes vacíos, hacemos resultados").
- Servicios: Marketing digital · Branding y diseño · Estrategia y datos · Web y automatizaciones.
- Proceso: Escuchamos → Diseñamos la estrategia → Creamos y ejecutamos → Analizamos y optimizamos.

---

## 2. Diagnóstico: incoherencias actuales

### Color
1. **El hero usa negro `#0A0A0A` y el teal genérico de Tailwind** (`teal-400/500`, `#14B8A6`) en partículas, brillos y en la palabra "predecible". No es el teal de la marca y el negro no es gunmetal.
2. **El fondo de la página depende del tema del sistema operativo.** `main` va de blanco a teal en modo claro, pero los textos son blancos o lavanda. En modo claro casi todo queda ilegible. En modo oscuro va de negro a gunmetal.
3. **Grises neutros de Tailwind** (`gray-400/500/600`) en lugar de lavanda con opacidad. El subtítulo de Casos (`text-gray-600`) casi no se ve sobre el fondo oscuro.
4. El rosa aparece en muchos sitios a la vez (borde hover, línea de pasos, CTA, etiquetas, barras) y pierde fuerza como color de acción.

### Tipografía
5. No se usan las tipografías de la marca. Los titulares van en Inter bold, en minúsculas y en tamaño medio, sin la fuerza del display en mayúsculas del pitch.
6. Las escalas varían de sección a sección (`text-3xl/4xl` en casi todas, `text-5xl` en el hero) sin una jerarquía definida.

### Tarjetas (la queja principal)
Hay **cuatro lenguajes de tarjeta distintos**:

| Sección | Estilo |
|---|---|
| Problemática | Vidrio, luz que sigue al cursor, borde rosa en hover, `rounded-xl`; todo el párrafo se pinta de teal en hover |
| Casos | Bento `rounded-3xl` `white/5`, una caja `teal/10`, etiqueta "ESTADO: CRÍTICO" en monoespaciada |
| Para quién | Caja `rounded-3xl` con borde `teal/20` |
| Antes / Después | Tarjeta partida con resplandor radial |

Cambian los radios, los bordes, los fondos y los hovers. No se parecen a ninguna tarjeta del pitch: blancas con borde teal grueso, o pills de color sólido.

### Botones y CTA
7. Hay tres estilos de botón: blanco con hover teal, rosa forzado con `className` y blanco `rounded-full` en el header. Los radios son `xl`, `lg` y `full`.
8. Hay **cuatro textos de CTA para la misma acción:** "Evalúa mi negocio", "Iniciar Diagnóstico de Viabilidad", "Quiero el sistema →" y "Agendar evaluación gratuita".
9. Hay dos headers: `layout/Header.tsx`, usado en /contacto, y otro dentro de `Hero.tsx`. Uno dice "Evalua" y el otro "Evalúa".

### Mensaje y confianza
10. **La landing y el pitch cuentan historias distintas.** La landing vende un "sistema de ventas / citas calificadas" (performance y WhatsApp). El pitch vende una "agencia creativa: de invisible a inolvidable". Hay que decidir el posicionamiento (ver §4).
11. **Afirmaciones que restan confianza:**
    - "+127 negocios ya tienen su sistema activo" usa avatares falsos de colores.
    - "Solo toma 45 segundos" no cuadra con un formulario de 7 pasos.
12. Las cifras fuertes de los casos (+258 % de alcance, +118 % de actividad, costo por mensaje menor a 1 USD) están escondidas en texto chico. Además, "Impacto real" repite los mismos títulos que "Logros clave".
13. **No hay footer:** faltan correo, WhatsApp, redes, ubicación y **aviso de privacidad**. Este último es obligatorio en México porque el formulario recoge datos personales. La navegación está comentada.

### Técnico y accesibilidad
14. El título es "Create Next App", `lang="en"` y no hay descripción ni imagen para compartir (Open Graph).
15. No respeta `prefers-reduced-motion`. Las partículas y el *shimmer* corren siempre.
16. El formulario usa `alert()` para el éxito y el error, no muestra por qué no se puede avanzar y usa un `<select>` nativo.
17. Hay código muerto: `components/HeroLogo.tsx`, `ComparisonColumn.tsx` y `QualificationColumn.tsx`.

### Lo que sí funciona (se conserva)
- **Tarjetas de casos de éxito:** la estructura bento (situación → imagen → impacto → estrategia) es buena. Se rediseña la piel, no la idea.
- **Flujo "Evalúa mi negocio":** un paso a la vez, con barra de progreso y transiciones. Se pule, no se reemplaza.
- La línea de proceso que avanza con el scroll en "El Sistema Sinergia".
- La estructura general de la página: problema → sistema → prueba → para quién → CTA.

---

## 3. Módulos

### Principio transversal: móvil primero
La mayoría de las visitas serán desde el celular. Por eso, en cada módulo:
- Se diseña y se escribe primero para **375 px** (clases base sin prefijo) y después se amplía con `sm:`, `md:` y `lg:`.
- Ningún ancho fijo provoca scroll horizontal. Se revisa a 360, 375, 414, 768, 1024 y 1440 px.
- Los objetivos táctiles miden 44 px o más, los campos de texto usan 16 px o más (para que iOS no haga zoom) y se respetan las áreas seguras (`env(safe-area-inset-*)`).
- Los efectos de hover se complementan o reemplazan en móvil, porque ahí no hay cursor. Los *pins* y el scroll horizontal se apilan en vertical.
- Peso: imágenes con `next/image` y tamaños por breakpoint, y animaciones ligeras. En gama media, el canvas de partículas y los `blur` grandes se reducen o se quitan.

Cada módulo se cierra viéndolo en el navegador a 375 px y a 1440 px.

### M0 · Fundamentos de marca *(bloquea todo lo demás)* — ✅ hecho (2026-11-29)
> **Resultado:**
> - **Tokens** en `app/globals.css`:
>   - colores `gunmetal`, `lavender-web`, `teal`, `shock-pink`, `deep`, `surface`, `surface-2`, `muted`, `subtle`, `line` y `line-strong`;
>   - radios `--radius-ui/card/block`;
>   - sombras `--shadow-card/pink/teal`;
>   - utilidades `bg-halftone`, `bg-brand-line`, `text-brand-gradient` y `container-brand`.
> - Fondo gunmetal fijo, sin depender del tema del sistema. Base móvil: sin scroll horizontal, foco visible y `prefers-reduced-motion`.
> - **Piezas de marca** en `app/components/brand/`: `Isotipo`, `Fragmento` y `MarcoMuesca`.
> - Favicon `app/icon.svg`.
> - Página de revisión `/guia-marca`, que no se indexa y se borra antes de lanzar.
>
> Las secciones todavía usan clases viejas (`gray-*`, `bg-white/5`…). Se migran en cada módulo.

- Tokens en `globals.css`: paleta completa, lavanda con opacidades para textos secundarios, radios, sombras y degradados del pitch.
- **Una sola apariencia oscura (gunmetal), sin depender del tema del sistema.**
- Tipografías de marca con `next/font/local` (display + texto), con su escala de títulos y texto.
- Recursos SVG: isotipo, fragmentos, marco con muescas y textura halftone como componentes reutilizables.
- Corregir metadata, `lang="es-MX"` y favicon con el isotipo.

### M1 · Sistema de componentes — ✅ hecho (2026-11-29)
> **Resultado:** componentes en `app/components/ui/`, importables desde `ui/index.ts`. Se pueden ver en `/guia-marca`.
> - **`Button`** `primary` | `secondary` | `light` | `link` (+ `arrow`): mide 48 px de alto y en móvil ocupa todo el ancho por defecto. `components/Button.tsx` queda como reexportación.
> - **`Card`** `surface` | `highlight` | `light` | `outline` (+ `interactive`, `padding`).
> - **`SectionHeader`**: eyebrow + título display; un `<em>` dentro del título se pinta de teal o rosa.
> - **`Pill`**: con `hueso` opcional.
> - **`StepNumber`** e **`IconBadge`**: íconos de `react-icons/lu` con trazo grueso.
> - Se borraron `HeroLogo.tsx`, `ComparisonColumn.tsx` y `QualificationColumn.tsx`.
> - `components/Card.tsx`, la vieja con la luz que sigue al cursor, sigue en Problemática hasta M4.
>
> ⚠️ Con `cn()`, las clases `leading-*` van **después** de `text-*`, o tailwind-merge las descarta.

- `Button` con 3 variantes reales: **primario rosa** (acción), **secundario contorno lavanda** y **enlace**. Un solo radio y estados de hover, foco y deshabilitado.
- `Card`: **una familia** con variantes (`surface` oscura, `highlight` teal y `light` blanca con borde teal como en el pitch) que comparten radio, borde, padding y hover.
- `SectionHeader`: eyebrow + título display + bajada. Reemplaza los encabezados hechos a mano.
- `Pill` / `Badge` (forma hueso), `StepNumber` (recuadro rosa girado) e `Icon` (estilo del brandboard).
- Borrar componentes muertos.

### M2 · Header y footer — ✅ hecho (2026-11-29)
> **Resultado:**
> - **Contenido global** en `app/content/sitio.ts`: nav, CTA único "Evalúa mi negocio", contacto, redes y legal, con `[PLACEHOLDER]`.
> - **`layout/Header.tsx`** en `app/layout.tsx`, el mismo en todas las páginas:
>   - fijo y transparente arriba; se vuelve sólido al hacer scroll;
>   - se esconde al bajar y reaparece al subir;
>   - en móvil, menú a pantalla completa con bloqueo de scroll, cierre con Esc y `inert`.
> - **`layout/Footer.tsx`**: marca, lema, CTA, navegación, contacto, redes (`layout/RedesSociales.tsx`, 44 px) y aviso de privacidad.
> - **Página `/aviso-de-privacidad`** con la estructura LFPDPPP en placeholders. El texto final debe validarlo quien lleve lo legal.
> - Se quitaron el header interno del Hero y el de /contacto.
> - Las anclas temporales son `#servicios` (en "Qué incluye"), `#proceso` y `#casos`. Se reasignan cuando existan las secciones nuevas.
>
> 💡 **Dev:** Turbopack a veces no recarga `globals.css` en Windows. Si un cambio de CSS no aparece, hay que detener el servidor, borrar `.next` y volver a levantarlo.

- Un solo header sticky (logo + 3–4 anclas + CTA), con menú móvil.
- Footer nuevo: lema, contacto (correo/WhatsApp), redes, ubicación (Aguascalientes) y aviso de privacidad.

### M3 · Hero — ✅ hecho (2026-11-29)
> **Resultado:** `sections/Hero.tsx` reescrito como componente de servidor, sin JS. El contenido está en `app/content/inicio.ts`.
> - **Diseño limpio:**
>   - titular "De invisible a *inolvidable*" en Apotek, con degradado teal → rosa;
>   - bajada de agencia completa;
>   - CTA rosa + "Ver casos";
>   - franja de confianza con los clientes reales de los casos.
> - **Ajuste tras revisión (2026-11-29):** el hero se sentía saturado. Se quitaron el marco con muescas, los fragmentos de las esquinas y las pills de servicios. Los servicios se presentan en su propia sección (M6). `MarcoMuesca` sigue disponible, pero se usa con moderación.
> - **Isotipo que se arma:** las dos piezas llegan y encajan, y luego flota. Animaciones en CSS (`animate-entrada`, `animate-iso-*`, `animate-flotar`).
> - Se quitaron el canvas de partículas, los avatares falsos, "+127 negocios" y "45 segundos".
> - **Responsive:**
>   - 360/375: el CTA queda en la primera pantalla (446 px de 812) y el isotipo va de acento detrás del texto;
>   - 768: una columna;
>   - ≥1024: dos columnas.
>
> ⚠️ En 768 px, "Logros clave" de Casos se sale 10 px. No se ve gracias a `overflow-x: clip`, pero se corrige en M5.

- Fondo gunmetal con halftone y el isotipo animado (las piezas encajando = "sinergia").
- Titular display en mayúsculas con una palabra en teal. El texto depende de la decisión de posicionamiento.
- Un CTA rosa y una línea de confianza **real** (logos de clientes o una cifra verificable).

### M4 · Problema y proceso — ✅ hecho (2026-11-29)
> **Resultado:** el contenido está en `app/content/inicio.ts` (`PROBLEMA` y `PROCESO`). El copy de agencia es un borrador y se afina después.
> - **`sections/Problematica.tsx`**: "Muchas marcas no logran *conectar* con su audiencia" (pitch, diapositiva 2), con 3 tarjetas `Card` + `IconBadge` rosa. Va en una columna en móvil y en tres desde lg.
> - **`sections/Proceso.tsx`** (`#proceso`) reemplaza a `SistemaSinergia.tsx`. Son los 4 pasos del pitch con `StepNumber`:
>   - una línea rosa avanza con el scroll y enciende cada paso (GSAP `scrub`, **sin pin**);
>   - en móvil la línea es vertical; desde lg, horizontal;
>   - con movimiento reducido todo se ve encendido.
> - Se borró `components/Card.tsx`, la vieja con la luz que seguía al cursor. `SectionHeader` acepta `id` para `aria-labelledby`.

- Tarjetas de problema con la nueva `Card`. El hover se limita a un detalle (borde o ícono), no a todo el texto.
- Proceso en 4 pasos como en el pitch ("Escuchamos → … → Optimizamos") con `StepNumber`, conservando la línea que avanza con el scroll.

### M5 · Casos de éxito — ✅ hecho (2026-11-29)
> **Resultado:**
> - **Datos en `model/EXITO.ts`** con campos `categoria`, `metricas` (cifras grandes), `logros` (detalle, sin repetir lo de las métricas), `imagen` y `testimonio`. El testimonio solo se muestra si `aprobado: true`; por ahora todos están en `false`.
> - **`components/CaseStudyCard.tsx`**, bento con `Card`:
>   - orden: intro + situación inicial → imagen → 2 cifras → estrategia → logros;
>   - en lg la imagen alterna de lado entre casos;
>   - se quitó "ESTADO: CRÍTICO".
> - **Sección** "Marcas que ya son *imposibles de ignorar*", con CTA al final.
> - **Imágenes:** el sitio es `output: "export"`, así que va `images.unoptimized: true` en `next.config.ts` y las imágenes se preparan ya redimensionadas. Se crearon `vestiNovia_1600.webp` (de 398 KB a 66 KB) y `musacchio_1200.webp`. Los originales siguen en `public/` y se pueden borrar si no se necesitan.
> - Corregido el desborde de 768 px.

- Mismo bento, con la piel nueva.
- **Cifras grandes** en display (+258 %, +118 %, <1 USD).
- Sin la duplicación impacto/logros y sin "ESTADO: CRÍTICO".
- Imágenes con marco de marca y un testimonio si el cliente lo aprueba (ya hay textos comentados en `EXITO.ts`).

### Ajustes tras revisión (2026-11-29)
> - **Navbar siempre visible:** ya no se esconde al bajar.
> - **Hover del botón principal sin salto:** el botón no se mueve. Un destello cruza el botón, aparece un halo rosa y la flecha avanza. Aplica a `primary` y `light`.
> - **Banda clara diagonal:** `components/brand/BandaClara.tsx`.
>   - Es un tramo claro de borde a borde, **sin redondeo**, con los bordes superior e inferior en diagonal (`clip-path`, 6vw) y una cinta teal desfasada detrás.
>   - **Fondo:** el blanco contrastaba demasiado. Ahora la banda usa el **lavanda de marca** (`--banda-a/b/c`: `#E1E5F2` → tinte teal), con brillos teal y rosa difuminados, halftone y fragmentos del isotipo en teal y rosa. Las tarjetas siguen blancas y resaltan encima. `--teal-marca` y `--pink-marca` conservan los colores originales.
>   - **Se mueve con el scroll:** la inclinación se suaviza (GSAP en `--t`), pero nunca queda plana. Con movimiento reducido se queda fija.
>   - Usa `.tema-claro` (en `globals.css`), que redefine los tokens: superficies blancas, texto gunmetal, y teal y rosa un poco más oscuros para pasar AA. Los colores se registran con `@theme inline` para que cada sección pueda redefinirlos. `--teal-marca` conserva el teal original.
>   - Se aplica en **Problema**. En **Casos**, los casos alternan: claro (banda) → oscuro → claro.
>   - Para usarla en otra sección: `<BandaClara sentido="izquierda|derecha">`.
> - **Scroll suave:** Lenis (`components/SmoothScroll.tsx`), sincronizado con GSAP ScrollTrigger.
>   - En táctil el scroll es nativo y con movimiento reducido no se activa.
>   - Las anclas llevan un desfase de -88 px por el header.
>   - El menú móvil lo pausa con los eventos `lenis:stop` / `lenis:start`.

### M6 · Diferenciales, antes/después y para quién — ✅ hecho (2026-11-29)
> **Resultado:** contenido en `content/inicio.ts` (`SERVICIOS` y `DIFERENCIALES`). El copy es un borrador basado en el pitch.
> - **`sections/Servicios.tsx`** (`#servicios`, ahora el ancla real del menú): "Todo lo que tu marca necesita, *en un mismo equipo*".
>   - 4 tarjetas `Card light` (blancas con marco teal, como la diapositiva 5) con ícono, descripción y 3 entregables;
>   - 1 columna en móvil, 2 en sm y 4 en xl.
> - **`sections/Diferenciales.tsx`**: "No necesitas otra agencia, *necesitas resultados*".
>   - 4 pilares en franjas rosa / teal alternas, escalonadas en lg;
>   - el manifiesto en una tarjeta blanca con frases resaltadas.
> - Se eliminaron `LoQueCambia`, `ParaQuien`, `QueIncluye` e `InclusionItem`, porque eran mensajes del "sistema de citas" y se repetían.
> - **Ajustes tras revisión:**
>   - **Servicios:** vuelve a las tarjetas oscuras (`Card` surface + `IconBadge` teal); las blancas no gustaron.
>   - **Por qué Sinergia** dejó los colores planos:
>     - el manifiesto va en grande, con barra en degradado y frases clave en `text-brand-gradient`;
>     - los pilares son tarjetas oscuras con borde en degradado rosa / teal, ícono y brillo.
>   - **Bandas más chicas, sin agregar más:** `BandaClara` acepta `tamano` (`normal` | `compacta` | `parcial` | `cinta`), `rango` (`siempre` | `movil` | `escritorio`, con `.tema-claro-movil` / `.tema-claro-escritorio`), `tema` y `sinPadding`.
>     - **Problema:** en escritorio, banda grande con toda la sección; en móvil, el título va en oscuro y la banda queda chica, solo detrás de las tarjetas.
>     - **Casos:** los tres van sobre una banda **parcial** que cubre la franja central. Los casos 1 y 3 tienen tarjetas claras; el 2, tarjetas oscuras sobre la banda.
>   - `Card highlight` ahora es opaca (`color-mix`), y "Logros clave" usa `surface`, para leerse sobre cualquier fondo.
> - **Nuevo orden de la página:** Hero → Problema (claro) → Servicios → Proceso → Casos (alternan) → Diferenciales → Evaluación (M7).

- Consolidar "Lo que cambia", "Para quién" y "Qué incluye", que hoy repiten ideas, en dos secciones claras.
- Usar las pills del pitch ("Estrategia que convierte", "Creatividad fresca", "Equipo cercano", "Soluciones a medida").
- Servicios con íconos de marca.

### M7 · CTA final y flujo "Evalúa mi negocio" — ✅ hecho (2026-11-29)
> **Resultado:**
> - **`sections/CtaFinal.tsx`** reemplaza a `EvaluacionGratuita`. Es la última diapositiva del pitch, sobre una `BandaClara`, para separar "Por qué Sinergia" y el footer (ambos oscuros) sin saturar.
>   - Contenido: "Hagamos que tu marca sea *imposible de ignorar*", "¿Listo para el siguiente paso?" entre fragmentos rosa y "Creemos juntos tu próximo proyecto".
>   - Acciones: CTA principal + WhatsApp.
> - **Servicios:** banda `tamano="inferior"`. La mitad baja de las tarjetas se asienta sobre una banda clara, con las tarjetas oscuras (`tema={false}`).
> - **`components/ContactForm.tsx`** reescrito, sin GSAP (transiciones CSS):
>   - **Interacción:** una pregunta a la vez con barra de progreso tricolor y errores en línea con `aria-live` (adiós `alert()`).
>   - **Opciones tocables:** presupuesto en rangos y "¿cómo nos encontraste?". Al elegir, avanza solo.
>   - **Pasos opcionales:** el botón dice "Omitir".
>   - **Envío:** aviso de privacidad en el último paso, pantalla de éxito con WhatsApp y error de envío en línea.
>   - **Datos personales:** se quitaron los `console.table` y `console.log` que exponían la información en la consola.
> - **`/contacto`:** **solo el formulario**, sin header, footer ni decoraciones (`layout/SoloFueraDe.tsx` los oculta en esa ruta). Para salir, el primer paso tiene "Regresar". Lleva metadata propia.
> - El lint de todo el proyecto queda sin errores ni advertencias.
>
> ⚠️ **No se probó el envío real:** faltan las variables `NEXT_PUBLIC_EMAILJS_*` en local. Hay que probarlo con las credenciales reales antes de lanzar.

- CTA final "Hagamos que tu marca sea imposible de ignorar".
- Formulario:
  - Misma piel de marca y errores en línea en lugar de `alert()`.
  - Presupuesto en rangos, select propio y aviso de privacidad.
  - Pantalla de éxito con un siguiente paso (WhatsApp o agenda).
  - Que el tiempo prometido sea real.

### Ajustes de rendimiento y efectos (2026-11-29)
> - **Quitado** el CTA "¿Quieres que tu marca sea el próximo caso?" del final de Casos.
> - **Rendimiento:**
>   - Las bandas ya no animan su `clip-path`, que repintaba la banda y sus brillos con blur en cada cuadro. Ahora el recorte es fijo y el movimiento es un `skewY` por `transform` (GPU).
>   - Los brillos de las bandas pasan de `blur-3xl` a degradados radiales.
>   - El header perdió el `backdrop-blur` (ahora fondo 95 % opaco).
>   - Medido: scroll por Casos a 60 fps estables (mediana 16.7 ms, máx. 17.1 ms, 0 cuadros lentos).
> - **Hover de tarjetas sin salto:** la utilidad `borde-pintado` dibuja el borde con un trazo teal → rosa (`@property --borde` + `conic-gradient` con máscara).
>   - Aplica a toda `Card interactive`: Problema, Servicios y las tarjetas de texto de los Casos.
>   - En táctil el borde se pinta al entrar la tarjeta en pantalla (`data-en-vista`, en `SmoothScroll.tsx`).
> - **Parallax** (`components/Parallax.tsx`, solo `transform`, se apaga con movimiento reducido): imágenes de los casos, isotipo del hero y fragmentos de las bandas.

### M8 · Movimiento y accesibilidad — ✅ hecho (2026-11-30)
> **Resultado:**
> - **Contraste AA** (calculado por par de colores):
>   - `--subtle` dark pasa a `#93A6B4` (5.0:1 sobre surface; antes 3.85).
>   - Tema claro: `--teal` a `#127C93` (4.9:1) y `--subtle` a `#4A6170` (5.2:1 sobre lavanda).
>   - Nuevo `--pink-texto` (`#FF5EC8` en oscuro, 5.5:1) para texto rosa chico: etiquetas de casos, errores del formulario y resaltados del manifiesto. El `#FC2BB6` se queda para fondos.
> - **"Saltar al contenido":** es lo primero al tabular y lleva a `#contenido`.
> - **Menú móvil:** al abrir, el foco va al primer enlace; Tab y Shift+Tab ciclan dentro del menú; Esc cierra y devuelve el foco al botón.
> - **Revelado al hacer scroll:** encabezados de sección y tarjetas (`data-revelar`) aparecen subiendo, en cascada de 70 ms.
>   - Solo se ocultan si hay JS (`html.js`, puesto por un script en `<head>`).
>   - Con movimiento reducido se muestran sin animar.
>   - Verificado: 30 de 30 elementos revelados al recorrer la página.
> - Ya existían: foco visible teal, `prefers-reduced-motion` global, GSAP con `matchMedia`, Lenis desactivado con movimiento reducido, `aria-*` en menú y formulario, imágenes con `alt` y decoración con `aria-hidden`.
>
> **Decisión de marca (2026-11-30):** el botón principal conserva el rosa de marca `#FC2BB6`, aunque el texto blanco quede en 3.4:1 (AA pide 4.5:1). Se comparó contra `#D4108F` (4.9:1) y se eligió el de marca.

### M8 (plan original)
- Un criterio de animación común (duraciones y *easings*). Todo se apaga con `prefers-reduced-motion`.
- Foco visible en marca, contraste AA y orden de tabulación.

### M9 · SEO, rendimiento y QA — ✅ hecho (2026-11-30)
> **Resultado:**
> - **SEO** en `app/layout.tsx`:
>   - `metadataBase`, plantilla de título `%s · Sinergia Studio` y descripción de 152 caracteres (`SITIO.seoDescripcion`);
>   - canonical por página, Open Graph y Twitter (`summary_large_image`) y `themeColor`.
>   - **Datos estructurados** `ProfessionalService` (JSON-LD) en el inicio.
> - **Imagen para compartir** `app/opengraph-image.png` y `twitter-image.png`: 1200×630 con Apotek, Arboria, isotipo y halftone, más texto alternativo.
> - **`robots.txt`**, **`sitemap.xml`** (inicio, contacto y aviso) y **404 de marca** ("Esta página se volvió *invisible*").
> - **Rendimiento:**
>   - solo se carga Apotek Bold (se quitaron Regular y Medium);
>   - se quitaron los SVG de ejemplo de Next en `public/`;
>   - `prefetch={false}` en enlaces internos, porque con `export` Next 16 pedía archivos de precarga que no genera (404 en consola).
>   - Medido en el export local, sin compresión: LCP 0.53 s (el H1), carga total 1.1 MB, de los cuales unos 625 KB son JS que con gzip baja a unos 200 KB.
> - **QA del export** (`npm run build` → `out/`):
>   - las 10 rutas son estáticas;
>   - `/contacto` sin header ni footer también como `/contacto.html` o `/contacto/` (ruta normalizada en `SoloFueraDe`);
>   - sin errores de consola, salvo la falta de credenciales de EmailJS en local.
>
> **Pendientes de lanzamiento:**
> 1. Definir `NEXT_PUBLIC_SITE_URL` con el dominio real; hoy usa `https://www.example.com`.
> 2. Configurar `NEXT_PUBLIC_EMAILJS_*` y probar un envío real del formulario.
> 3. Reemplazar los `[PLACEHOLDER]` de `content/sitio.ts` (contacto, redes, descripción, razón social) y el texto legal del aviso de privacidad.
> 4. Confirmar la licencia web de Apotek y Arboria.
> 5. **Hosting:** si el servidor no resuelve `/contacto` → `contacto.html`, activar `trailingSlash: true` en `next.config.ts` o agregar una regla de reescritura.
> 6. ~~Borrar `/guia-marca`~~ (hecho). Borrar las imágenes originales sin uso (`vestiNovia_h/v.webp`, `musacchio_h.webp`, unos 850 KB del deploy).

- Open Graph con imagen de marca, imágenes optimizadas (`next/image`), Lighthouse y revisión responsive final.

---

## 4. Decisiones

### Tomadas (2026-11-29)
1. **Posicionamiento: la agencia completa.** Sinergia es una agencia de marketing que además crea sistemas de software para sus clientes. La landing presenta los cuatro servicios del pitch: marketing digital, branding y diseño, estrategia y datos, y aplicaciones web y automatizaciones. El "sistema de citas" deja de ser el eje y queda como un servicio o caso más.
2. **Tipografías: Apotek + Arboria (las originales).** Están en `app/fonts/` como woff2 y se cargan con `next/font/local` en `app/layout.tsx`.
   - **Apotek** (Kerns & Cairns), pesos 400/500/700, para titulares → `font-display`. Es la letra del pitch deck. Los archivos son de ancho normal; el logotipo usa una versión condensada, pero el logo siempre va como SVG.
   - **Arboria** (Type-O-Tones), pesos 400/500/700, para texto → `font-sans`, la fuente por defecto.
   - ⚠️ Ambas son comerciales. Antes de publicar hay que confirmar que Sinergia tiene licencia **web**. Los archivos de Arboria vienen de un sitio de fuentes gratis, que no es el distribuidor oficial.
3. **Textos y datos: con placeholders.** Copys, cifras, testimonios, logos de clientes, contacto y aviso de privacidad se dejan como marcadores visibles (`[PLACEHOLDER: …]`) centralizados en un archivo de contenido. Se reemplazan después con datos reales.

### Pendientes
- Confirmar la licencia web de Apotek y Arboria.
