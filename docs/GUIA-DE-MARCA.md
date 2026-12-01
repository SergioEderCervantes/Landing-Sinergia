# Guía de marca y diseño — Landing Sinergia

Referencia del sistema visual de la landing. Recoge lo que mostraba la página interna `/guia-marca`, que se quitó del sitio antes de lanzar, más las decisiones tomadas durante el rediseño (M0–M9). La implementación vive en `app/globals.css`, `app/components/ui/` y `app/components/brand/`.

> Regla de oro: los componentes usan **tokens**, nunca colores hex sueltos ni la paleta de Tailwind (`gray-*`, `teal-500`…). Si hace falta un color nuevo, se agrega como token.

---

## 1. Personalidad

- **Fresca, segura, confiable y profesional.** Joven y cercana como el pitch, sin saturar.
- **Una sola apariencia oscura** sobre gunmetal, con **bandas claras** en diagonal para dar contraste.
- **Lema:** "De invisible a inolvidable".
- **Acentos sólidos, no degradados:** teal para destacar, rosa para la acción. Los degradados solo aparecen en fondos y brillos, nunca en texto.

---

## 2. Color

### Marca (brandboard)

| Token | Hex | Uso |
|---|---|---|
| `gunmetal` | `#022B3A` | Fondo dominante; texto sobre claro |
| `lavender-web` | `#E1E5F2` | Texto principal sobre oscuro (en vez de blanco puro) |
| `teal` | `#47BFD7` | Palabras destacadas, cifras, íconos, líneas |
| `shock-pink` | `#FC2BB6` | Botón principal, números de paso, acentos puntuales |

`--teal-marca` y `--pink-marca` guardan estos valores fijos, aunque una sección redefina `--teal` o `--shock-pink`.

### Interfaz (tema oscuro)

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `deep` | `#1F4250` | Esquinas del degradado del fondo | — |
| `surface` | `#063848` | Fondo de tarjeta | — |
| `surface-2` | `#0B4558` | Tarjeta en hover | — |
| `muted` | `#9EADBB` | Texto secundario | 6.5:1 sobre gunmetal |
| `subtle` | `#93A6B4` | Etiquetas y notas | 5.9:1 gunmetal · 5.0:1 surface |
| `pink-texto` | `#FF5EC8` | Texto rosa chico | 5.5:1 sobre gunmetal |
| `line` / `line-strong` | lavanda al 12 % / 22 % | Bordes y divisores | — |

### Tema claro (bandas)

La clase `.tema-claro` (y sus variantes `.tema-claro-movil` y `.tema-claro-escritorio`) **redefine los mismos tokens**. Así cualquier componente funciona dentro de una banda sin cambios.

| Token | Valor en claro | Contraste |
|---|---|---|
| `surface` | `#FFFFFF` | — |
| `lavender-web` (texto) | `#022B3A` | — |
| `muted` | `#3D5A68` | 7.3:1 sobre blanco |
| `subtle` | `#4A6170` | 6.5:1 blanco · 5.2:1 lavanda |
| `teal` | `#127C93` | 4.9:1 sobre blanco |
| `shock-pink` / `pink-texto` | `#D8129A` | 4.7:1 sobre blanco |
| Fondo de banda | `#E1E5F2` → `#E6EAF4` → `#D2E4ED` | — |

### Decisión de marca

El **botón principal usa el rosa de marca `#FC2BB6`** en todas las secciones. Con texto blanco el contraste es 3.4:1, por debajo de AA (4.5:1). Se comparó contra `#D4108F` (4.9:1) y se eligió conservar el de marca.

---

## 3. Tipografía

| Familia | Uso | Pesos cargados | Clase |
|---|---|---|---|
| **Apotek** (Kerns & Cairns) | Titulares, cifras, números de paso. Siempre en MAYÚSCULAS | Bold 700 | `font-display` |
| **Arboria** (Type-O-Tones) | Párrafos, botones, etiquetas, interfaz | Book 400 · Medium 500 · Bold 700 | `font-sans` (por defecto) |

- **Archivos:** `app/fonts/*.woff2`, cargados con `next/font/local`.
- ⚠️ **Licencia:** ambas fuentes son comerciales; hay que confirmar la **licencia web** antes de publicar.

**Escala:**

| Elemento | Tamaño |
|---|---|
| Hero H1 | `clamp(2.75rem, 12.5vw, 5.5rem)` → 6.5 rem en xl |
| Título de sección | 2.5 rem → 3 rem (sm) → 3.75 rem (lg), interlineado 0.95 |
| Título de tarjeta | 1.5–1.75 rem, Apotek |
| Párrafo | 16–18 px, Arboria Book, interlineado relajado |
| Etiqueta | 12 px, Arboria Bold, MAYÚSCULAS, tracking 0.18 em |
| Botón | 14–16 px, Arboria Bold, MAYÚSCULAS, tracking 0.04 em |

> ⚠️ Con `cn()` (tailwind-merge), las clases `leading-*` van **después** de `text-*`; si van antes, se descartan.

---

## 4. Forma, sombra y espacio

- **Radios:** `rounded-ui` 0.875 rem (botones, pills, íconos) · `rounded-card` 1.5 rem (tarjetas) · `rounded-block` 2 rem.
- **Sombras teñidas, nunca grises:**
  - `shadow-card` es oscura en el tema oscuro y gunmetal suave en el claro;
  - `shadow-pink` y `shadow-teal` son halos de color.
- **Contenedor:** `container-brand`. Ancho máximo de 75 rem, con 16 px de margen en móvil y 32 px desde md.
- **Secciones:** `py-20` en móvil y `py-28` desde md.

---

## 5. Recursos gráficos

| Pieza | Archivo | Uso |
|---|---|---|
| **Isotipo** | `components/brand/Isotipo.tsx` | Dos piezas que encajan. En el hero se "arman" al cargar (`animate-iso-*`). |
| **Fragmento** | `components/brand/Fragmento.tsx` | La pieza grande del isotipo, girada o reflejada. Acento decorativo. |
| **BandaClara** | `components/brand/BandaClara.tsx` | Banda diagonal en lavanda con cinta teal, brillos, halftone y fragmentos. Se inclina con el scroll. |
| **MarcoMuesca** | `components/brand/MarcoMuesca.tsx` | Borde con escalones del pitch. Hoy no se usa; reservar para piezas especiales. |
| **Logotipo** | `public/logos/logotipo_blanco.svg` / `logotipo_gunmetal.svg` | Header, footer e imagen para compartir. |
| **Favicon** | `app/icon.svg` | Isotipo blanco sin fondo. |

### BandaClara: tamaños

| `tamano` | Uso |
|---|---|
| `normal` | Envuelve una sección completa con aire alrededor |
| `compacta` | Bloque corto (una fila de tarjetas) |
| `parcial` | Solo la franja central de un bloque alto (casos de éxito) |
| `inferior` | Arranca a media altura y baja (la mitad de abajo de las tarjetas de Servicios) |
| `cinta` | Franja delgada decorativa |

Otras props:
- `rango`: `siempre` | `movil` | `escritorio`. Por ejemplo, Problema lleva banda grande en escritorio y chica en móvil.
- `tema={false}`: deja las tarjetas oscuras sobre la banda.
- `sentido`: hacia dónde baja la diagonal.

---

## 6. Componentes (`app/components/ui/`)

### Button

| Variante | Aspecto | Uso |
|---|---|---|
| `primary` | Rosa de marca, texto blanco | Acción principal: **"Evalúa mi negocio"** (un solo texto en todo el sitio) |
| `secondary` | Contorno lavanda | Acción alternativa ("Ver casos", WhatsApp) |
| `light` | Lavanda sólido, texto gunmetal | Sobre fondos oscuros especiales |
| `link` | Texto teal | Acciones terciarias |

- **Alturas:** 40 / 48 / 56 px (`sm` / `md` / `lg`).
- **Ancho:** en móvil ocupa todo el ancho por defecto.
- **Hover sin salto:** un destello cruza el botón, aparece un halo y la flecha (`arrow`) avanza.

### Card

| Variante | Uso |
|---|---|
| `surface` | Tarjeta estándar. Lleva **textura de marca**: brillo teal arriba a la derecha, puntos halftone en esa esquina y toque rosa abajo. |
| `highlight` | Cifras y resultados (tinte teal opaco) |
| `light` | Blanca con marco teal grueso (estilo pitch) |
| `outline` | Solo borde |

- **`interactive`:** el borde se **pinta en teal sólido** al pasar el cursor. En táctil se pinta al entrar en pantalla.
- **Revelado:** todas las tarjetas aparecen subiendo al hacer scroll.

### Otros

- **`SectionHeader`:** etiqueta (pill) + título Apotek + bajada. Un `<em>` dentro del título se pinta en teal (`accent="teal"`) o en rosa (`accent="pink"`).
- **`Pill`:** etiquetas `pink` / `teal` / `lavender` / `outline`. La forma "hueso" (`hueso`) es opcional.
- **`StepNumber`:** número rosa ligeramente girado (proceso).
- **`IconBadge`:** contenedor de ícono `light` / `dark` / `pink`, con íconos de `react-icons/lu` en trazo grueso.

---

## 7. Utilidades CSS

| Clase | Qué hace |
|---|---|
| `bg-halftone` / `bg-halftone-oscuro` | Textura de puntos que se desvanece |
| `bg-brand-line` | Línea teal → lavanda → rosa (borde superior del footer) |
| `text-brand-gradient` | Texto en degradado. **Ya no se usa**: los acentos van sólidos |
| `card-textura` | Textura de las tarjetas `surface` |
| `borde-pintado` | Borde que se dibuja en hover |
| `pill-hueso` | Muesca central de las pills |
| `container-brand` | Contenedor estándar |

---

## 8. Movimiento

- **Curva única:** `ease-brand`, `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Hero:** entrada en cascada (`animate-entrada`), isotipo que se arma y flota.
- **Scroll suave:** Lenis en escritorio; scroll nativo en táctil.
- **Revelado:** `data-revelar` en encabezados y tarjetas, en cascada de 70 ms.
- **Ligado al scroll:**
  - línea del proceso que enciende cada paso;
  - inclinación de las bandas;
  - parallax en imágenes de casos, isotipo y fragmentos.
- **Rendimiento:** solo se anima `transform` y `opacity`, sin blur animado ni `backdrop-filter`. Casos se mantiene a 60 fps.
- **Movimiento reducido:** con `prefers-reduced-motion` se apaga todo y el contenido se muestra completo.

---

## 9. Accesibilidad

- Contraste AA en todo el texto (salvo la excepción documentada del botón rosa).
- **Foco visible:** contorno teal de 2 px.
- **"Saltar al contenido"** como primer elemento al tabular.
- **Menú móvil:** el foco queda atrapado mientras está abierto y Esc lo cierra y devuelve el foco al botón; usa `inert` y `aria-*`.
- **Formulario:** errores en línea con `aria-live`; las opciones usan `role="radio"`.
- Imágenes con `alt` y decoración con `aria-hidden`.

---

## 10. Móvil primero

- Se escribe primero para **375 px** y se revisa a 360, 375, 768, 1024 y 1440 px.
- **Sin scroll horizontal:** `overflow-x: clip` en el body y en las secciones con decoración que sobresale.
- **Tamaños táctiles:**
  - objetivos de 44 px o más (40 px en enlaces del footer);
  - campos de 16 px o más, para que iOS no haga zoom.
- **Hover:** los efectos de hover tienen equivalente táctil o no son necesarios para entender.

---

## 11. Contenido

- **Textos editables:** todo está en `app/content/sitio.ts` (global) y `app/content/inicio.ts` (secciones). Casos de éxito en `app/model/EXITO.ts`.
- **Placeholders:** lo pendiente está marcado como `[PLACEHOLDER: …]`.
- **Cifras:** solo reales y verificables. Los testimonios se muestran solo con `aprobado: true`.

---

*Para ver la guía interactiva original:* `git show 54d73f5:app/guia-marca/page.tsx`.
