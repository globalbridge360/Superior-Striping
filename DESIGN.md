# DESIGN.md — Superior Striping

> Referencia: la home, `src/pages/index.astro`. Extraído el 2026-11-25 del código y de la página renderizada (1440 y 390 px, temas claro y oscuro). El código manda: si algo aquí no coincide con los archivos, corrige este documento.

## Permiso de publicación vigente

- **P3-E · ACTIVE · repo 1474637692 · 2027-01-02T00:00:00Z · 2027-02-01T00:00:00Z**
  Única excepción a P3. El sistema de Heatmap360 puede publicar sin preguntar solo el título y la descripción de
  entradas del blog que ya existen (`src/content/posts/`): hasta 4 cambios en 30 días y uno al día en todo el sitio,
  con 24 horas para que William diga que no en el panel. Precios, cifras, fechas y promesas solo si la página ya los dice.
  Cada cambio pasa por PR, controles completos y revisión independiente. Todo lo demás sigue necesitando su visto bueno.
  Caduca sola en la segunda fecha. William la anula antes borrando la primera línea aquí o en el otro archivo de reglas.

## 1. Identidad en corto

Lectura (interpretación, no medida): un contratista de asfalto serio y cercano, con oficio a la vista.

- Títulos grandes en Bricolage Grotesque, apretados (interlineado 1, tracking negativo); texto en Inter Tight.
- Grises de concreto y papel como superficie; asfalto casi negro para las zonas oscuras; naranja de seguridad solo para la acción y el acento (botón, punto de flecha, cono de la etiqueta, raya del hero).
- Fotos reales de obra, grandes, con esquinas redondeadas de 1rem y una tarjeta de texto clara montada encima.
- Ilustraciones 3D pequeñas del oficio (conos, máquina de striping) como guiño, nunca como imagen principal.
- Texturas de fondo muy tenues (curvas de nivel, grano de asfalto) que asoman desde una esquina.
- Movimiento suave y largo (`expo.out`, ~1 s): los títulos suben línea a línea, los bloques aparecen desde abajo.

Qué no es: no hay degradados de color, ni sombras marcadas, ni iconos de colores, ni naranja como fondo de sección, ni fotos de stock presentadas como trabajos.

## 2. Stack y dónde vive cada cosa

Astro 7 (estático) + Tailwind CSS 4 + GSAP 3 (ScrollTrigger, SplitText) + Lenis + Barba. Iconos con `astro-icon` (familia Phosphor, prefijo `ph:`).

| Ruta | Qué hay |
|---|---|
| `src/styles/global.css` | Tokens (`@theme`), modo oscuro, clases base (`.site-container`, `.section-y`, `.badge`, `.btn-pill`, `.h-*`, `.lead`, `.notch`, `.link-arrow`) y estados iniciales de animación |
| `src/layouts/BaseLayout.astro` | Único layout: head, tema antes de pintar, Header, `<main data-barba="container">`, Footer, barra móvil, cortina de transición |
| `src/components/` | Piezas base (Button, Badge, Media, Pattern, Logo, Seo, EstimateForm) y el marco fijo (Header, Footer, MobileBar) |
| `src/components/sections/` | Las secciones: las 16 de la home y las añadidas después (§5) |
| `src/data/site.ts` | NAP, horario, ciudades, servicios, navegación, plataformas y la etiqueta única del CTA |
| `src/data/images.ts` | Catálogo de fotos con `alt`, `description` y `location` |
| `src/data/illustrations.ts` | Catálogo de ilustraciones 3D |
| `src/data/pages.ts` | Registro de páginas publicadas: alimenta `src/pages/sitemap.xml.ts` y `src/pages/sitemap/index.astro`. Los posts del blog entran solos desde `src/content/posts/` |
| `src/data/schema.ts` | Nodos JSON-LD compartidos (`businessNode`, `websiteNode`, `faqNode`, `BUSINESS_ID`) |
| `src/scripts/app.ts` | Todo el movimiento y la interacción |
| `src/assets/img/`, `src/assets/illustrations/` | Originales de imagen (pasan por `astro:assets`) |
| `public/patterns/` | SVG de las texturas de fondo |
| `tools/contrast-audit.js` | Auditoría de contraste en ambos temas |

Comandos: `npm run dev` (http://localhost:4321), `npm run build`, `npm run preview` (como en Cloudflare), `npm run deploy`. Se publica en Cloudflare Workers (`wrangler.jsonc`, cabeceras en `public/_headers`; las redirecciones 301 están pendientes e irán en un archivo _redirects dentro de public); el formulario lo recibe el Worker `worker/index.ts` (`POST /api/estimate`) y lo manda por correo con Resend; detalle en `README.md`. Reglas del proyecto: `README.md` (modo oscuro, movimiento), `AGENTS.md` (servidor de desarrollo) y `../rediseno/reglas-seo-geo.md` (SEO/GEO).

## 3. Tokens

### Color

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--color-concrete` | #eef0f1 | #0e1519 | Fondo de página (`html`) y de secciones `bg-concrete` |
| `--color-paper` | #f8f9f9 | #162027 | Secciones `bg-paper` y tarjetas sobre concreto |
| `--color-white` | #ffffff | #1c272e | Detalles dentro de tarjetas (`bg-white`); en oscuro es gris, no blanco |
| `--color-asphalt` | #11181d | #070b0e | Secciones oscuras, hero, footer, botón oscuro |
| `--color-ink` | #192730 | #eef2f3 | Texto principal |
| `--color-ink-soft` | #46535b | #b8c3c8 | Párrafos secundarios |
| `--color-ink-muted` | #5f6b72 | #94a1a7 | Metadatos, numeración, notas |
| `--color-line` | #d5dadd | #2b3840 | Bordes y divisores (`border-line`, `divide-line`) |
| `--color-orange` | #ee6a1f | igual | Acción y acento: botón, punto de flecha, iconos de acento, foco, selección |
| `--color-orange-deep` | #d4560f | igual | Naranja como texto sobre fondos claros |
| `--color-stripe` | #ffffff | igual | Blanco de pintura (sin uso en la home) |
| `--color-line-yellow` | #e8b631 | igual | Amarillo de pintura vial: solo la raya central de la carretera de Services (ServicesRoad). Aprobado por William el 2026-12-09. Contraste 7,5:1 sobre la carretera (`--road-surface`, #262c31) |

Parejas permitidas: `bg-concrete` / `bg-paper` / `bg-white` con `text-ink`, `text-ink-soft`, `text-ink-muted`; `bg-asphalt` con `text-paper` y sus opacidades al 80 % o 60 % (modificador de opacidad de Tailwind sobre `text-paper`). Cada clase de superficie fija su color de texto y `bg-asphalt` restaura los valores claros para su subárbol, así que una tarjeta `bg-paper` dentro de una zona oscura sigue siendo clara en ambos temas.

**Estructura de la paleta** (medida en OKLCH con `color.py` de la skill `site-page-builder`):
- Neutros en siete escalones de claridad: 20 (asfalto), 26 (tinta), 43 y 52 (texto secundario), 89 (línea), 95 (concreto), 98 (papel). No hay grises medios entre 52 y 89.
- Todos los neutros llevan un tinte azul acero: tono ~236°, croma 0.026 como máximo. Un gris nuevo lleva ese tinte; un gris puro o cálido se nota.
- Un solo color: el naranja (tono 43–45°, croma 0.17–0.18), en dos claridades (68 y 61). No hay colores de apoyo.
- Regla para añadir un color: si no es el naranja, es un neutro con tono ~236° dentro de los escalones existentes. Un segundo color con croma por encima de 0.03 cambia la identidad y se consulta antes.
- El modo oscuro es una paleta propia (superficies 15–25 de claridad, texto 70–95) con el mismo tinte; el naranja no cambia.

Excepción aprobada a la regla del color único (2026-12-09): `--color-line-yellow`, solo como pintura de la raya central en ServicesRoad; no se usa en texto, fondos ni iconos.

Naranja: sí en botones, el círculo de la flecha, iconos de acento y la raya bajo el H1. No como fondo de sección ni de tarjeta, ni como texto normal (usa `text-orange-deep`).

### Tipografía

`--font-display` Bricolage Grotesque Variable para `h1`–`h4` y cifras grandes (peso 500; `h1` 600; interlineado 1; tracking -0.02em, `h1` -0.03em; `text-wrap: balance`). `--font-sans` Inter Tight Variable para todo lo demás (1rem / 1.5).

| Clase | Móvil → escritorio | Cuándo |
|---|---|---|
| `.h-display` | 48 → 96 px (`clamp(3rem, 6.6vw, 6rem)`) | H1 de página |
| `.h-page` | 42 → 80 px (`clamp(2.6rem, 5.4vw, 5rem)`) | H1 de página interior (lo usa PageHero) |
| `.h-section` | 38 → 64 px (`clamp(2.4rem, 4.4vw, 4rem)`) | H2 de sección. Siempre con `max-w-[11ch]`…`[18ch]` para forzar 2 o 3 líneas |
| `.h-sub` | 28 → 40 px (`clamp(1.75rem, 2.6vw, 2.5rem)`), interlineado 1.08 | H2 de más de ~8 palabras en una columna estrecha (Faq con `titleSize="sub"`) |
| `.h-card` | 22 → 28 px, interlineado 1.12 | Título de tarjeta (H3) |
| `.lead` | 20 px / 1.5 | Párrafo de entrada bajo un H2, con `text-ink-soft` y `max-w-[34rem]`–`[36rem]` |
| `text-lg text-ink-soft` | 18 px | Párrafo de apoyo en columnas estrechas (`max-w-sm`) |
| cuerpo | 16 px | Texto de tarjeta, con `text-ink-soft` |
| `text-sm text-ink-muted` | 14 px | Metadatos, numeración, notas |
| `.badge` | 16 px, peso 500 | Etiqueta sobre el H2 |

Sin token (ver §15): títulos intermedios de 22 px (`text-[1.375rem]`) y 24 px, cita de reseña (26 → 38 px), párrafo que se escribe (28 → 44 px), cifra grande (64 px).

### Espaciado y layout

- **Contenedor:** `.site-container`, máximo `--container-site` 1424px, márgenes laterales 20 px (móvil) y 32 px (desde 768).
- **Sección:** `.section-y`, 52 px arriba y abajo en móvil y 56 px desde 1024. Entre dos secciones quedan ~104–112 px. Los comentarios del CSS que hablan de 132 px están desfasados.
- **Dentro de una sección:** etiqueta → H2 con `mt-5`/`mt-6`; cabecera → contenido `mt-12` a `mt-16`; rejillas con `gap-5` o `gap-6`; cierre con enlace `mt-10`/`mt-12`.
- **Rejillas habituales:** cabecera a la izquierda + contenido a la derecha (`lg:grid-cols-[1fr_1.7fr]`), 3 columnas (`md:grid-cols-3`), 4 columnas (`sm:grid-cols-2 lg:grid-cols-4`), dos mitades dentro de una tarjeta grande (`lg:grid-cols-[0.9fr_1.1fr]`).
- **Escalonado:** las tarjetas de una fila bajan en escalera en escritorio (`md:mt-24`, `md:mt-48` en Process; `lg:mt-14` en las pares de Segments). Es un rasgo del sitio.
- **Breakpoints:** los de Tailwind; los que cuentan son 768 (`md`) y 1024 (`lg`).
- **Radios:** `--radius-card` 1rem para fotos y tarjetas; `--radius-pill` para botones, etiquetas y chips. Las tarjetas contenedoras grandes usan 1.5rem, 1.75rem o 2rem sueltos (§15).
- **Bordes y sombras:** borde de 1 px `border-line` en tarjetas contenedoras y divisores; borde punteado en la etiqueta. Prácticamente sin sombras: la profundidad sale del cambio de superficie (papel sobre concreto).

### Movimiento

Curvas CSS: `--ease-out-quart`, `--ease-out-expo`. En GSAP: `expo.out` para entradas (1–1.2 s, escalonado 0.08), `none` para lo ligado al scroll. Lenis suaviza el scroll (1.2 s). Detalle en §7.

## 4. Piezas base

- **Button** — `src/components/Button.astro`. Props: `href`, `label`, `variant` (`orange` por defecto, `dark`, `light`), `icon`, `class`. Píldora con texto que rueda y círculo con flecha que gira. Con etiqueta larga parte línea dentro del ancho disponible (texto equilibrado, nunca desborda; §14). Naranja para la acción principal; `dark` sobre tarjetas claras; `light` sobre fotos u oscuro. Uno principal por sección.
- **CTA único** — `cta` en `src/data/site.ts`: "Get a free estimate" → `/contact-us/`. Nunca se escribe otro texto para la intención de presupuesto. El teléfono va al lado como enlace con icono `ph:phone-fill`, desde `site.phone` / `site.phoneHref`.
- **Badge** — `src/components/Badge.astro`. Props: `tone` (`light` | `dark`), `class`. Etiqueta punteada con cono naranja, una o dos palabras ("Services", "Our work"). Va encima del H2; `tone="dark"` en secciones asfalto.
- **Media** — `src/components/Media.astro`. Toda imagen de contenido. Props: `image` (entrada de `src/data/images.ts`), `widths`, `sizes`, `class` (tamaño, proporción y radio van aquí), `imgClass` (encuadre), `caption` (`hidden` por defecto, `visible`, `none`), `priority` (solo la primera imagen de la pantalla), `parallax`, `fallbackFormat` (`webp` por defecto: el `<img src>` es el WebP más ancho de `widths`; `jpg` para fotos que deban verse en navegadores sin WebP; `png` para recortes transparentes), `quality` (64 por defecto; 50 en fotos de fondo grandes y oscurecidas, como la del pie). Para ilustraciones: `imgClass="!object-contain"` y `fallbackFormat="png"`.
- **Pattern** — `src/components/Pattern.astro`. Props: `kind` (`topo` | `asphalt`), `fade` (esquina o `center`), `class` (`pattern--strong` para más presencia). El padre necesita `relative isolate`. Una o dos por sección, en esquinas opuestas.
- **Enlace de texto** — clase `.link-arrow`: subrayado fino que pasa a naranja. Para el enlace de cierre de sección ("See every case study").
- **Muesca** — clase `.notch`: recorte cóncavo en la esquina inferior derecha de una foto para alojar un botón. Hay que pasarle `--notch-bg` con el color de la superficie de la sección.
- **Círculo de flecha** — patrón repetido en tarjetas enlazadas: `rounded-full bg-orange text-asphalt` de 40 px con `ph:arrow-right-bold` o `ph:arrow-up-right-bold`, que gira 45° al pasar el cursor. La tarjeta entera es clicable con `after:absolute after:inset-0` en el enlace del título.
- **EstimateForm** — `src/components/EstimateForm.astro`. Formulario de una pregunta por paso; envía a `/api/estimate` (Worker + Resend, con Turnstile). Props: `compact` (ilustraciones y textos más pequeños, para el hero) y `preset` (`service`, `city` marcados al cargar). Va en la sección Contact o, compacto, en PageHero con `estimate`. Un solo formulario por página.
- **Seo** — `src/components/Seo.astro`. Lo usa el layout; no se llama desde las páginas.
- **Logo** — `src/components/Logo.astro`. Props: `class`, `priority`.
- **Marco fijo** — `src/components/Header.astro` (patrón de filtersforyou.com.au, 2026-12-01: barra superior clara con reseñas, enlaces secundarios, redes y tema, solo ≥1080 px; fila transparente sobre el hero que pasa a fondo sólido y más baja a los 64 px y se esconde al bajar pasado el hero; mega menús de fotos Services, Areas y Projects con raya naranja que viaja entre pestañas; menú móvil claro a pantalla completa con segundo nivel. Contenido en `src/data/menu.ts`, que solo enlaza páginas que existen; lógica en `app.ts` → initHeader, initMegaMenu, initMenu), `src/components/Footer.astro` (incluye la tarjeta CTA final con foto, máquina y conos, y las columnas de enlaces) y `src/components/MobileBar.astro` (barra inferior con CTA y llamada en móvil). Los pone el layout en todas las páginas.

## 5. Catálogo de secciones

Todas viven en `src/components/sections/`. "Contenido fijo" significa que antes de reutilizarla hay que pasarla a props con los valores actuales por defecto.

### Hero — `src/components/sections/Hero.astro`
- **Para qué contenido:** frase corta de apoyo, nota de Google, H1 con segunda línea pequeña, CTA + teléfono, tarjeta de garantía.
- **Aspecto:** oscuro, video a pantalla casi completa (`100dvh` menos la franja de logos) con degradado; texto arriba y abajo; raya naranja de 7 px bajo el H1; tarjeta de cristal a la derecha en escritorio.
- **Movimiento:** `data-hero`, `data-hero-title`, `data-hero-stripe`, `data-hero-fade`, `data-hero-card`, `data-hero-media`.
- **Estado:** `firma` + `contenido fijo`. Solo en la home. Para interiores, ver "Hero interior" en §6.

### PageHero — `src/components/sections/PageHero.astro`
- **Para qué contenido:** el arranque de toda página interior. Props: `title` (H1), `lead` (1–2 frases), `crumbs` (migas; la última sin enlace), `facts` (2–4 datos cortos), `image` (foto de fondo), `position` (encuadre).
- **Aspecto:** foto a sangre detrás del texto con velo asfalto (más denso a la izquierda y abajo), ~780 px a 1440; migas, H1 con `.h-page`, raya naranja, lead, CTA único + teléfono, fila de datos con check.
- **Movimiento:** los ganchos del hero (`data-hero`, `data-hero-media`, `data-hero-title`, `data-hero-stripe`, `data-hero-fade`); la barra móvil se esconde mientras se ve.
- **Estado:** `reutilizable`. **Notas:** uno por página y siempre el primer bloque. La foto debe medir 1920 px de ancho o más (si no, la compilación falla) y verse nítida a tamaño real.
- **Variantes:** `rating` (nota de Google enlazada, primer dato bajo el CTA), `aside` (segundo párrafo en tarjeta de cristal: a la derecha en escritorio, bajo los datos en móvil) y `estimate` (`{ service?, city? }`): el configurador compacto en tarjeta `bg-paper` de 28rem a la derecha en escritorio y bajo el lead en móvil; sustituye al botón, el teléfono queda como "Or call…" y `aside` pasa a párrafo bajo el lead. Lo llevan las páginas de servicio (§14). `scenic` (páginas de ciudad): hero a pantalla completa con velo suave para fotos de paisaje; las fotos de cada ciudad están en `src/data/city-photos.ts` (reales, con licencia libre y acabado de atardecer) y `credit` pinta el pie de atribución que piden las licencias CC BY / CC BY-SA. `ratingFirst` (páginas de ciudad) sube la nota de Google encima del H1 y la saca de la fila de datos; un dato de `facts` puede ser `{ label, href }` para enlazarlo (la acreditación BBB a su perfil).

### Story — `src/components/sections/Story.astro`
- **Para qué contenido:** prosa con título (2 a 5 párrafos): quién es la empresa, el dueño, la historia, la garantía, un caso. Props: `id`, `badge`, `title`, `paragraphs`, `surface` (`paper` | `concrete`), `stat` (`value`, `label`), `image`, `layout` (`side` | `wide`), `reverse`, `position`, `cutout`, `card` (`title`, `text`); slot para párrafos con enlaces o listas.
- **Aspecto:** sin foto, cabecera sticky a la izquierda (con cifra opcional en tarjeta) y párrafos a la derecha; `side`, texto y foto 4:5 en dos mitades, con tarjeta clara montada; `cutout`, recorte transparente sobre panel con Pattern; `wide`, foto 16:9 debajo. El primer párrafo va como `.lead`.
- **Movimiento:** `data-split`, `data-reveal`, parallax en la foto (no en `cutout`).
- **Estado:** `reutilizable`. **Notas:** no usar dos variantes iguales seguidas; alternar con otra sección o cambiar de variante y superficie.
- **Variantes:** sin foto con cifra, `side`, `side` + `reverse`, `cutout` + `card`, `wide`.

### SplitList — `src/components/sections/SplitList.astro`
- **Para qué contenido:** un párrafo de entrada y una lista de 3 a 8 ítems de una línea, con foto. "Qué incluye", requisitos, "cuándo no conviene". Props: `id`, `badge`, `title`, `intro`, `items` (`text`, `href`, `linkLabel`), `image`, `reverse`, `mark` (`check` | `x`), `surface` (`paper` | `concrete`), `link`.
- **Aspecto:** dos mitades; texto con lista separada por líneas e icono en círculo; foto 4:5 redondeada. Pattern topo en una esquina.
- **Movimiento:** `data-split`, `data-reveal`, parallax en la foto.
- **Estado:** `reutilizable`. **Notas:** se puede usar dos veces en una página alternando `reverse` y con otra sección en medio.

### Steps — `src/components/sections/Steps.astro`
- **Para qué contenido:** proceso de 4 a 8 pasos con título y 1–2 frases. Props: `id`, `badge`, `title`, `intro`, `quote` (frase destacada), `steps`.
- **Aspecto:** fondo de página con Pattern; cabecera sticky a la izquierda; filas `bg-paper` con número grande en `text-orange-deep`.
- **Movimiento:** `data-split`, `data-reveal`.
- **Estado:** `reutilizable`. **Notas:** Process queda para 3 pasos con ilustración (home).
- **Variantes:** `title` opcional por paso (pasos sin título).

### Features — `src/components/sections/Features.astro`
- **Para qué contenido:** 3 o 4 rasgos con ilustración 3D, título corto y una frase. Props: `id`, `badge`, `title`, `intro`, `features` (`art`, `title`, `text`), `tone` (`light` | `dark`).
- **Aspecto:** cabecera en dos columnas (H2 e intro); tarjetas en fila con las pares bajadas e ilustración arriba; en móvil, ilustración a la izquierda y texto a la derecha. En `dark` la sección va sobre `bg-asphalt` y las tarjetas siguen siendo claras (`bg-paper`), porque la losa de las ilustraciones es oscura.
- **Movimiento:** `data-split`, `data-reveal`.
- **Estado:** `reutilizable`. **Notas:** `tone="dark"` es la sección asfalto de la página: una como mucho.
- **Variantes:** `dark`; cada ítem acepta `html` en lugar de `text` (enlaces con `.text-link`; la tarjeta se apila en móvil); slot opcional para un párrafo de cierre con enlaces bajo las tarjetas.

### Compare — `src/components/sections/Compare.astro`
- **Para qué contenido:** tabla de 2 a 5 filas y 3 columnas (opción, cifra, cuándo conviene) y una lista opcional de factores. Props: `id`, `badge`, `title`, `intro`, `columns`, `rows`, `highlight`, `note`, `factorsTitle`, `factors`.
- **Aspecto:** `bg-paper`; cabecera a la izquierda; tabla en tarjeta con borde `border-line`; en móvil cada fila pasa a tarjeta con la etiqueta de la columna.
- **Movimiento:** `data-split`, `data-reveal`.
- **Estado:** `reutilizable`.
- **Variantes:** `tone="dark"` (sección asfalto con la tabla en tarjeta clara; una por página), `after`, `outro`, `cycle` (`intro`, `unit`, `items`: tarjetas numeradas a todo el ancho). Admite tablas de 2 columnas y hasta 6 filas.

### LogoStrip — `src/components/sections/LogoStrip.astro`
- **Para qué contenido:** 8 a 12 logos de clientes desde `src/data/clients.ts`.
- **Aspecto:** franja `bg-paper` con borde inferior, logos en gris, cinta continua.
- **Movimiento:** `data-marquee`, `data-marquee-speed`, `data-marquee-track`.
- **Estado:** `reutilizable` tal cual (datos en archivo; el H2 oculto es genérico). **Notas:** pensada para ir pegada bajo un hero.

### About — `src/components/sections/About.astro`
- **Para qué contenido:** un párrafo manifiesto de 40–60 palabras; una cifra con su leyenda; una foto 4:3 con botón en la muesca; 3 rasgos con ilustración 3D, título y una frase.
- **Aspecto:** `bg-concrete`, etiqueta y párrafo centrados en cuerpo muy grande; debajo tres columnas (tarjeta de cifra, foto, nota de reseñas); fila de 3 rasgos con ilustración 3D a la izquierda, separada por línea.
- **Movimiento:** `data-scroll-write` en el párrafo, `data-reveal`, parallax en la foto.
- **Estado:** `contenido fijo` + `firma` (el párrafo que se escribe). **Notas:** para rasgos en otra página, usar Features.

### Services — `src/components/sections/Services.astro`
- **Para qué contenido:** 3 a 6 ítems con foto horizontal grande, título, una frase y enlace.
- **Aspecto:** `bg-paper`; etiqueta + H2 a la izquierda; tarjetas-foto de 70vh que se apilan (sticky), cada una con una tarjeta de texto clara abajo a la izquierda y círculo de flecha; párrafo de cierre con `.link-arrow`.
- **Movimiento:** `data-stack`, `data-stack-card`, `data-stack-inner`, parallax, `data-split`.
- **Estado:** `contenido fijo` + `firma`. **Notas:** ocupa mucho scroll (~3800 px con 5 tarjetas); en interiores, 3 tarjetas como máximo o usar otra sección. Desde 2026-12-09 la home usa ServicesRoad en su lugar; este componente se conserva en el repo (no borrar) como respaldo y referencia de contenido.

### ServicesRoad — `src/components/sections/ServicesRoad.astro` (en la home desde 2026-12-09)
- **Para qué contenido:** la lista de servicios de la home: 6 paradas con foto, título, una frase y enlace, un párrafo de presentación y 1–3 servicios menores como tarjetas compactas (foto + título + flecha). El texto es exactamente el de Services (`contenido/01-nucleo/home.md`): la sección no añade ni quita palabras; solo los números de parada (01–06) y el contador.
- **Aspecto:** `bg-asphalt` a todo el ancho (la única banda oscura de la home entre el hero y el footer). Etiqueta oscura + H2 `.h-section` en una columna izquierda con el contador grande (`04 / 06`, nombre del servicio activo, barra naranja); a la derecha, una carretera en curva en S (superficie, arcén claro, raya central `--color-line-yellow`) con la máquina 3D en la punta y la tarjeta de cada parada (foto + texto, tarjeta clara de la home) colgada de un poste sobre su punto. Cierre en la misma rejilla del contenedor: párrafo a la izquierda y, a la derecha, la frase de los servicios menores y sus compactas de igual alto (foto 2:1 arriba, título de 2 líneas como mucho arriba, flecha abajo a la derecha en la misma línea de base), donde aparca la máquina.
- **Movimiento:** `src/scripts/services-road.ts` (initServicesRoad, desde `initPage()`), tres modos por `gsap.matchMedia()`:
  - `road` (≥1080 px, sin movimiento reducido): sección fijada (`+=` 4,2 alturas de pantalla), un solo scrub de 0,3 y sin snap; la carretera se dibuja (solo cambia `stroke-dashoffset`) y la cámara la sigue; la máquina avanza siempre con el scroll (curva continua y creciente) y solo afloja un poco al pasar por cada parada (×0,8, nunca se detiene); la parada la marcan la tarjeta que entra y el punto que se enciende; las pasadas quedan a 0,62. Al soltar el pin, la carretera baja hacia el cierre y la máquina aparca sobre las compactas.
  - `track` (<1080 px, sin movimiento reducido): carretera vertical por el borde izquierdo como línea de tiempo. La máquina cabe entera en el carril y nunca toca las tarjetas (corrección de William, 2026-12-09): carril de 80–96 px (22 % del ancho), máquina de ~87–103 px con el apoyo sobre el eje de la carretera, que puede asomar hasta 14 px al margen del contenedor. La carretera nace con un fundido bajo el título (sin muñón) y la máquina arranca ya entera por debajo de él; al final aparca junto a la última tarjeta sin tapar el párrafo.
  - movimiento reducido: la carretera se pinta completa y quieta, sin máquina en marcha; todo el contenido visible.
  - Sin JS: las 8 tarjetas y sus enlaces en una lista normal (el estado oculto lo pone el JS).
- **Reglas del movimiento (correcciones de William, 2026-12-09):**
  - Máquinas: renders 3D transparentes, erguidos (inclinación ≤ ±8°), que miran hacia donde avanzan; ruedas y tambores giran según la distancia recorrida y se paran con la máquina; cabeceo por aceleración muy sutil (±0,6° como mucho), sombra pegada al suelo, vibración ≤ 0,4 px solo en marcha. El rig corre en `gsap.ticker` solo mientras la sección está activa.
  - Rodillo hasta la parada 1 y desde la 3; pintadora en la parada 2 (striping), con la raya saliendo de su pistola. **Relevo = fundido cruzado ligado al scroll** (reversible, corto: 0,45 del ancho de la máquina de carretera), las dos en el mismo punto de apoyo y con la misma inclinación; la que entra pasa de 0,96 a 1 de escala. Sin tiempo propio ni desplazamiento lateral.
  - **Punta de la carretera = asfalto recién extendido:** punta redondeada con el mismo arcén alrededor (nunca un bloque con esquina recta), sin "plataforma" de otro tono debajo de la máquina; el asfalto fresco es un degradado continuo (12 tramos superpuestos de opacidad 0,065, más oscuro en la punta), nunca un rectángulo.
  - **Puntos de parada:** visibles junto a la máquina o del todo ocultos mientras pasa por encima (se funden), nunca medio tapados por un tambor.
  - Compactas del cierre: mismo alto, título arriba ≤ 2 líneas a 1440, 1920 y 2560, flecha abajo alineada; como las tarjetas de la home.
- **Rendimiento:** los estilos van en `src/styles/services-road.css`, enlazado dentro de la sección (no en el `<head>`), para no bloquear el primer pintado; todas las imágenes y capas de máquina son `loading="lazy"`; nada de la sección en la ruta crítica. Medido 60 fps en móvil (CPU 4×) y escritorio sin tareas largas.
- **Estado:** `contenido fijo` + `firma`. **Notas:** una instancia por página. El prototipo `/proto-services/` se retiró el 2026-12-09 (confirmado por William), junto con su excepción en `scripts/checks/check-pages.mjs`.

### Process — `src/components/sections/Process.astro`
- **Para qué contenido:** 3 pasos numerados con ilustración, título y 1–2 frases; a la izquierda H2, una frase y un dato en chip.
- **Aspecto:** fondo de página (concreto) con dos Pattern; cabecera sticky a la izquierda; 3 tarjetas `bg-paper` altas en escalera con número arriba e ilustración 3D.
- **Movimiento:** `data-split`, `data-reveal`.
- **Estado:** `contenido fijo`. **Notas:** con 4 pasos hay que rehacer la escalera; cada paso necesita una ilustración de `src/data/illustrations.ts`.

### Work — `src/components/sections/Work.astro`
- **Para qué contenido:** 5 a 8 trabajos con foto, título, ciudad, tipo de trabajo y enlace.
- **Aspecto:** `bg-asphalt`; etiqueta oscura + H2; carrusel en perspectiva con la tarjeta activa al frente y flechas redondas; enlace de cierre centrado.
- **Movimiento:** `data-work` y sus `data-work-*`. Sin JS es una fila con scroll.
- **Variantes:** `tone` = `asphalt` (por defecto) o `light` (fondo papel, tarjetas blancas, flechas oscuras). La clara es la de la home desde que ServicesRoad (asfalto) entró en ella: aprobada por William el 2026-12-09.
- **Estado:** `contenido fijo` + `firma`. **Notas:** en la home va en `tone="light"` (2026-12-09); la única sección asfalto a todo el ancho es ServicesRoad.

### Season — `src/components/sections/Season.astro`
- **Para qué contenido:** un mensaje con título corto, un párrafo y el CTA; una foto ancha.
- **Aspecto:** foto enorme en tarjeta redondeada dentro del contenedor (640–820 px de alto), tarjeta clara arriba a la izquierda con `h-card`, texto y botón `dark`; logotipo gigante en blanco al pie.
- **Movimiento:** `data-reveal`, parallax.
- **Estado:** `reutilizable`. Props: `id`, `title`, `text`, `image`, `showLogo` (los valores por defecto son los de la home). **Notas:** es el CTA intermedio sobre foto; en interiores, `showLogo={false}` (queda más baja, sin el logotipo gigante).
- **Variantes:** `showLogo`, `headingLevel` (`h2` | `h3`), `phone`; `text` o slot si lleva enlaces. En móvil el marco crece si la tarjeta es alta.

### Segments — `src/components/sections/Segments.astro`
- **Para qué contenido:** 4 ítems con foto vertical 3:4, título y una frase; enlace de cierre.
- **Aspecto:** `bg-paper` con Pattern; H2 solo, sin etiqueta; 4 columnas con la tarjeta de texto `bg-concrete` montada sobre el pie de la foto; las pares bajan.
- **Movimiento:** `data-split`, `data-reveal`.
- **Estado:** `reutilizable` (valores de la home por defecto). **Notas:** es el patrón de "rejilla de tarjetas con foto". Los ítems no enlazan.
- **Variantes:** sin props es la sección de la home. Props `id`, `title`, `intro`, `items`, `compact` (más baja en móvil) y slot para un párrafo de cierre con enlaces.

### Testimonials — `src/components/sections/Testimonials.astro`
- **Para qué contenido:** 4 a 6 reseñas literales (nombre, iniciales, cita de hasta ~170 caracteres); nota de Google; fila de plataformas.
- **Aspecto:** `bg-concrete` con Pattern al centro; todo centrado; cita grande en fuente display; pestañas con iniciales; tarjeta ancha "Find us across the web" con botón `dark`.
- **Movimiento:** `data-reviews` (cambio de pestaña con temporizador), `data-reveal`.
- **Estado:** `reutilizable` (valores de la home por defecto) (las reseñas están en el archivo; nota y plataformas salen de `src/data/site.ts`).
- **Variantes:** `id`, `badge`, `title`, `titleVisible`, `headingLevel`, `reviews`, `source` (`label`, `icon`), `showRating`, `showPlatforms`, slot. Una instancia por página (`data-reviews`).

### Recognition — `src/components/sections/Recognition.astro`
- **Para qué contenido:** un reconocimiento principal con imagen, H2, párrafo, CTA y 2 sellos.
- **Aspecto:** `bg-paper` con Pattern; dos columnas: texto a la izquierda, medalla a la derecha con un brillo que pasa.
- **Movimiento:** `data-split`, `data-reveal`, `@keyframes medal-shine`.
- **Estado:** `reutilizable` (valores de la home por defecto). **Notas:** el sello BBB se carga de su servidor y va sobre `bg-[#fff]` fijo. La estructura texto + imagen en dos columnas sirve de modelo.
- **Variantes:** `id`, `badge`, `title`, `text` (o `null`), `items` (lista con check, `href` opcional), `showCta`, slot. La medalla, el sello Veteran Owned y BBB siguen fijos.

### Instagram — `src/components/sections/Instagram.astro`
- **Para qué contenido:** 8 publicaciones desde `src/data/instagram.ts`.
- **Aspecto:** `bg-paper`; etiqueta + H2 a la izquierda y chip del perfil a la derecha; rejilla de fotos cuadradas con `rounded-[var(--radius-card)]`.
- **Movimiento:** `data-split`, `data-reveal`.
- **Estado:** `reutilizable` tal cual, pero propia de la home y de About.

### ServiceAreas — `src/components/sections/ServiceAreas.astro`
- **Para qué contenido:** lista de ciudades con enlace (de `cities` en `src/data/site.ts`) y el mapa propio.
- **Aspecto:** `bg-paper`; texto y rejilla de ciudades a la izquierda; mapa dibujado en tarjeta `bg-concrete` a la derecha, con rutas punteadas desde Nampa.
- **Movimiento:** `data-areas` y sus `data-area-*`.
- **Estado:** `firma`; título y párrafo fijos. **Notas:** geografía en `src/data/areas.ts` y `src/data/areas-geo.ts`. Útil en páginas de ciudad si se parametriza el título.
- **Variantes:** `title`, `text` y slot para un párrafo extra (valores de la home por defecto).

### Faq — `src/components/sections/Faq.astro`
- **Para qué contenido:** 4 a 8 preguntas con respuesta de 40–60 palabras; H2, una frase y enlace a todas las preguntas.
- **Aspecto:** fondo de página con Pattern; cabecera a la izquierda, acordeón a la derecha con líneas divisorias.
- **Movimiento:** `data-faq`, `data-faq-body`, `data-split`, `data-reveal`.
- **Estado:** `reutilizable`. Props: `items` (`q`, `a`), `title`, `intro`, `link` (o `null`); por defecto usa `src/data/faq-home.ts`. **Notas:** la página debe añadir `faqNode` a su JSON-LD con los mismos ítems.

### Contact — `src/components/sections/Contact.astro`
- **Para qué contenido:** el formulario de presupuesto. Prop `headingLevel` (`h1` | `h2`).
- **Aspecto:** `bg-concrete`; etiqueta, título y lead centrados; tarjeta grande `bg-paper` con borde: foto con reseña y datos de contacto a la izquierda, formulario a la derecha, cono asomando por la esquina.
- **Movimiento:** `data-split`, `data-reveal`.
- **Estado:** `reutilizable` (título y reseña fijos). Ya se usa en `src/pages/contact-us/index.astro`. **Notas:** tiene `id="estimate"`.

### Location — `src/components/sections/Location.astro`
- **Para qué contenido:** datos del negocio y mapa de Google.
- **Aspecto:** `bg-concrete` sin espacio superior (`!pt-0`, va pegada a Contact); tarjeta `bg-paper` de 2rem con datos a la izquierda y mapa a la derecha.
- **Movimiento:** `data-reveal`.
- **Estado:** `reutilizable` tal cual (datos de `src/data/site.ts`). **Notas:** si no va después de otra sección `bg-concrete`, hay que quitarle el `!pt-0`.

### Blog — `src/components/sections/Blog.astro`
- **Para qué contenido:** 4 posts (uno destacado y tres) desde `src/data/posts.ts`: título, fecha, autor, extracto, imagen.
- **Aspecto:** `bg-concrete`; post destacado en tarjeta horizontal `bg-paper` y tres tarjetas verticales; enlace de cierre centrado.
- **Movimiento:** `data-split`, `data-reveal`.
- **Estado:** `reutilizable` tal cual (título fijo). **Notas:** las tarjetas de post son el patrón para el índice del blog.

### Secciones añadidas en el lote del 2026-11-30

Todas `reutilizable`, con `data-split` y `data-reveal`; las props completas están en la cabecera de cada archivo. Una sola sección asfalto a todo el ancho por página.

| Sección | Archivo | Para qué contenido | Aspecto y notas |
|---|---|---|---|
| Threshold | `src/components/sections/Threshold.astro` | Un límite que decide entre opciones: cifra, regla de 3 tramos y tabla de 2 columnas | Asfalto; cifra en display a la izquierda, tarjeta clara con regla y tabla. Momento propio de `/crack-filling/` |
| Chapters | `src/components/sections/Chapters.astro` | 2 o 3 bloques de prosa seguidos, cada uno con H2, ilustración 3D y cifra | Una banda (`paper` o `concrete`), H2 sticky a la izquierda y `.rich-text` a la derecha. Más de 3 capítulos: partir en dos |
| Mosaic | `src/components/sections/Mosaic.astro` | Texto con 2 o 3 fotos de obra con pie visible | Texto a un lado y mosaico sticky al otro; `tone="dark"`, `reverse`. Momento propio de `/line-striping/` |
| Duo | `src/components/sections/Duo.astro` | Dos preguntas cortas que se leen juntas, cada una con H2 y cifra opcional | Dos columnas con línea divisoria alineadas por subgrid. Funde dos secciones de prosa |
| CityGrid | `src/components/sections/CityGrid.astro` | Directorio de 5 a 8 ciudades con foto o ilustración 3D | Asfalto con tarjetas `bg-paper` en mosaico (`feature`, `tall`, `wide`, simple); toda la tarjeta enlaza |
| FaqGroups | `src/components/sections/FaqGroups.astro` | 15 a 40 preguntas en 4 a 8 temas | Índice de temas sticky y grupos con el acordeón de Faq; respuestas en `.rich-text`; cada pregunta tiene ancla |
| GalleryGrid | `src/components/sections/GalleryGrid.astro` | Fotos de obra en grupos con pie visible | Chips de ancla con recuento; mosaico de 2 columnas (móvil) y 4 (desde 768) con tamaños `std`, `tall`, `wide`, `big`; cada foto enlaza a su versión grande sin JS |
| CaseHero | `src/components/sections/CaseHero.astro` | Arranque de un caso o de su índice: ficha del trabajo y cifra documentada | Asfalto sin foto (solo pinta `image` si mide 1920 px o más); ficha en tarjeta de cristal. Excepción a la regla del hero con foto, pendiente de validar |
| CaseIndex, CasePhotos, CaseRelated, CaseNext | `src/components/sections/` | Índice de trabajos con peso, fotos de un trabajo, cierre con enlaces y siguiente caso | La primera tarjeta del índice va a todo el ancho; cada tarjeta abre con la foto de ese trabajo o con su medida |
| CaseCities | `src/components/sections/CaseCities.astro` | Todos los casos agrupados por ciudad: una fila por ciudad (nombre, número de trabajos, enlace a su página) y tarjetas compactas con la foto, servicios y medida | Papel; tarjetas como las de CityJobs en claro; para cuando hay más casos de los que caben en CaseIndex (2026-12-14) |
| LegalDoc | `src/components/LegalDoc.astro` | Página legal completa desde un `.md` de `src/data/legal/` | Hero asfalto sin foto, índice de cláusulas sticky (plegable en móvil) y `.rich-text` de 44rem. Incluye layout y JSON-LD |
| PostHero, PostBody, PostAuthor, PostRelated | `src/components/` | Plantilla de post | Hero con foto a sangre (1920 px o más) o tipográfico; respuesta directa (`.post-answer`), ficha de datos (`.post-facts`), `.rich-text`, lateral con índice y servicio |
| PostFeature, PostTopics | `src/components/` | Índice del blog | Post destacado con la tarjeta de Blog y temas con ancla en filas, sin miniaturas |

Variantes añadidas a secciones existentes (el valor por defecto no cambia): Compare `html` y `emphasis={false}`; Steps `tone="dark"`, `image`, `more`, `lead`, `html` por paso y slot de cierre; Story `paragraphs` vacío y slot `below`; Features `figure` + `unit` (cifra grande en lugar de ilustración) y dos columnas con 2 ítems; SplitList slot `before` y slot de cierre; ServiceAreas `featured` y slot `aside`; PageHero slots `lead` y `cta`; Compare `surface` (paper \| concrete) y `after`/`outro` con HTML; CaseIndex `tone` (dark \| light); Season `buttonLabel`; Faq `intro=""` omite el párrafo; Compare con `html` también en la primera columna; componente `Blocks` (párrafos, listas, tablas, cita desde `src/data/page-content`); la home añade a Services la tarjeta de paving y, tras Work, un Story con foto lateral (`#asphalt-paving`). Además: `headingLevel` en LogoStrip (`h2` \| `p`), Instagram, Blog y Location; Location `flush` y slot; Contact `title`; Faq `titleSize` (`section` \| `sub`); Work muestra los 5 casos publicados. Texto largo: clase `.rich-text` de `src/styles/global.css`.

### Secciones de las páginas de ciudad (2026-12-09)

En `src/components/city/`, solo para la plantilla de ciudad (§12). Reciben bloques del JSON importado, no props de texto.

| Sección | Archivo | Para qué contenido | Aspecto y notas |
|---|---|---|---|
| CityBand | `src/components/city/CityBand.astro` | 1 a 4 secciones de prosa seguidas, cada una con su H2 (y su `{#id}`) | Dos columnas iguales (`lg:grid-cols-2`, gap 4rem) en el `site-container`, en todas las entradas: el texto arranca siempre en el borde del contenedor o en la mitad exacta. Con foto: H2 + prosa en una columna y la foto 3:2 con pie en la otra, centradas en vertical; la foto alterna de lado. Con ilustración: igual que con foto (H2 + prosa en una columna, la ilustración transparente sin caja en la otra, centrada en vertical y alternando de lado), a 352–416 px (320 px si el PNG mide ~640 px). Sin `max-w` en la prosa (la columna ya da el ancho de lectura). Una sección con dos H2 da dos entradas |
| CityJobs | `src/components/city/CityJobs.astro` | Trabajos facturados de la ciudad, casos y reseñas | La sección asfalto de la página: lista en tarjetas claras, tarjetas de caso al estilo Work (con su ciudad real), fotos con pie y las reseñas citadas en tarjeta |
| CityNearby | `src/components/city/CityNearby.astro` | Ciudades vecinas con enlace (en lista o dentro del párrafo) | Tarjetas con la foto de paisaje de cada ciudad (`city-photos.ts`); el hub lleva los conos. Si los enlaces van en el párrafo, el párrafo se queda y además salen las tarjetas |
| CityClose | `src/components/city/CityClose.astro` | Cierre: H2, párrafo, 3 pasos, botón del contenido | Tarjeta clara sobre concreto; pasos numerados como Steps; sello BBB (`BbbSeal.astro`, mismo sello y enlace que Recognition) |
| Blocks | `src/components/city/Blocks.astro` | Bloques sueltos (p, h3, listas, tabla, cita, botón) | Renderizador genérico en `.rich-text` |

## 6. Ritmo de página

Secuencia de la home (claro, desde 2026-12-09): hero oscuro con video → franja de logos → About (concreto) → Recognition (papel) → ServicesRoad (**asfalto**, fijada) → Process (concreto con textura) → Work (`tone="light"`, papel) → Story de paving (`surface="concrete"`) → Season (panel oscuro sobre concreto) → Segments (papel) → Testimonials (concreto) → Instagram y ServiceAreas (papel) → Faq (concreto con textura) → Contact, Location y Blog (concreto) → tarjeta CTA oscura y footer asfalto. El Story de paving pasó a concreto para no quedar papel contra papel con Work clara; contra Season lo separa el panel oscuro de Season.

- La alternancia es sutil: papel y concreto se distinguen poco. El contraste fuerte se reserva: una sola sección asfalto a todo el ancho en medio de la página, más el hero y el footer.
- Cuando dos secciones seguidas comparten superficie, cambia la estructura (centrado → dos columnas → rejilla) o aparece una textura.
- La densidad alterna: bloque de foto grande (Services, Season) seguido de bloque de texto o tarjetas pequeñas.
- El CTA aparece en: hero, header, Season, Recognition, Contact, la tarjeta final del footer y la barra móvil. Como el footer ya trae un CTA, una página no necesita cerrar con otro.
- La home es larga (~18 300 px a 1440; ~25 200 px a 390) y usa 5 secciones firma. Una página interior debería quedarse en 5–8 secciones y una firma como mucho.

**Hero interior.** Es PageHero (§5): foto a sangre con velo asfalto, migas, H1 `.h-page`, raya, lead y CTA + teléfono. Toda página interior con contenido abre con él. Las utilidades (`src/pages/404.astro`, `src/pages/thank-you/index.astro`) usan un hero oscuro simple escrito en la página, y `src/pages/contact-us/index.astro` abre con un espaciador y Contact como H1.

El header es fijo y transparente arriba (mide ~110 px en escritorio con la barra superior), así que el primer bloque de toda página debe ser oscuro y dejar ~144–160 px libres arriba en escritorio.

### Qué varía entre páginas

| Fijo (identidad) | Variable (composición) |
|---|---|
| Tokens, Bricolage + Inter Tight y su escala | Orden de las secciones |
| Botón píldora, badge con cono, radios, bordes | Secuencia de papel, concreto y asfalto (una sola sección asfalto a todo el ancho) |
| Movimiento (`expo.out`, ganchos de §7) | Foto y frase del PageHero: un trabajo de esa ciudad o de ese servicio |
| Header, footer con tarjeta CTA, barra móvil | Qué sección firma aparece (una como mucho) |
| Tratamientos de la tabla de abajo | Variante de cada sección (`reverse`, `dark`, con o sin logo) y textura de Pattern |

Cada página interior tiene una idea propia (un hecho de su contenido) que decide la apertura y un solo momento propio; se anota en §13. Antes de construir una página de un tipo que ya existe, comparar con `siblings.py` de la skill site-page-builder.

### Tratamientos

| Papel | Cómo lo resuelve el sitio |
|---|---|
| Hero | Foto o video **a sangre detrás del texto**, con velo asfalto; nunca una foto en recuadro al lado. Home: video a pantalla casi completa. Interiores: PageHero, ~780 px a 1440 |
| Concepto en una tarjeta (servicio, beneficio, paso, opción) | **Ilustración 3D** de `src/data/illustrations.ts` (viñeta isométrica sobre losa de asfalto). Si no existe la que hace falta, se genera con la receta de §8 |
| Iconos de interfaz (flecha, check, más, teléfono, estrella) | Phosphor: `-bold` para UI y `-fill` para acentos. Solo para la interfaz, nunca para representar un concepto |
| Fondo de sección | Plano (papel, concreto o asfalto), con Pattern tenue en una o dos esquinas |
| Foto de contenido | Redondeada con `--radius-card`, grande, a menudo con una tarjeta de texto clara montada encima |
| Calidad mínima de foto | A sangre: original de 1920 px de ancho o más (PageHero lo exige al compilar). Media columna: 1400 px. Los cuadros de video se miran a tamaño real antes de usarlos |

## 7. Sistema de movimiento

Todo se define en `src/scripts/app.ts` y se inicializa por página en `initPage()`, dentro de un `gsap.context` que se revierte al navegar. Los estados iniciales (ocultos) están al final de `src/styles/global.css` y solo aplican con JS y sin movimiento reducido.

| Gancho | Efecto | Uso en una página nueva |
|---|---|---|
| `data-split` | El título sube línea a línea con máscara al entrar (1.1 s) | En cada H2 de sección y en el H1 |
| `data-reveal` | Aparece desde 28 px abajo, en tanda escalonada (1 s) | En párrafos, tarjetas, ítems de lista y enlaces de cierre. No en el contenedor de la sección |
| `parallax` (prop de Media) | La foto se desplaza y escala con el scroll | En fotos grandes dentro de un marco con `overflow-hidden` |
| `data-pattern` | La textura aparece al entrar | Lo pone Pattern |
| `data-faq` / `data-faq-body` | Acordeón con altura animada | Sobre `<details>` |
| `data-marquee` | Cinta continua | LogoStrip |
| `data-scroll-write` | El párrafo se "escribe" con el scroll | Firma (About) |
| `data-hero*` | Entrada del hero (ver la regla de abajo) | En el primer bloque de la página: Hero, PageHero, PostHero, CaseHero |
| `data-stack*`, `data-work*`, `data-areas*`, `data-reviews` | Coreografías de una sección concreta | Solo dentro de esa sección; hay una instancia por página |
| `data-road*` | La carretera de ServicesRoad (pin, trazo, máquina, paradas; `src/scripts/services-road.ts`, se limpia con Barba en el `gsap.context` de la página) | Solo ServicesRoad, una por página |

Reglas:
- Una página nueva no añade JS de animación: usa `data-split` y `data-reveal`. Si hace falta un efecto nuevo, se escribe como función en `src/scripts/app.ts`, se llama desde `initPage()` y se anota en esta tabla.
- Todo el contenido va dentro del `<slot />` del layout: Barba solo cambia `<main data-barba="container">`. Un `<script>` en la página no se vuelve a ejecutar al navegar con Barba.
- Cada página pasa un `namespace` propio al layout.
- Movimiento reducido: sin Lenis, sin Barba, sin animaciones; el contenido se ve completo. No dejes nada que dependa de una animación para ser visible.
- Entrada del hero (2026-12-09, por LCP): el texto del hero (H1, nota, lead, CTA, datos y formulario) nunca empieza oculto. En la primera carga la entrada es solo CSS (`global.css`, keyframes `hero-rise`, `hero-stripe`, `hero-media`): el texto sube 1,75 rem escalonado, la raya se dibuja y la foto pasa de 1,12 a 1, con las propiedades `translate` y `scale` (no `transform`, que es de GSAP) y sin opacidad, así se pinta en el primer frame sin esperar al JS. Al navegar con Barba, `html` lleva `.is-nav` y `heroIntro()` hace la entrada completa (H1 por líneas con máscara, raya, fundidos) mientras la cortina tapa la página. No añadas `opacity:0`, `visibility:hidden` ni `data-reveal`/`data-split` a texto del hero. El formulario del hero nace con el mismo marco que el paso a paso armado (barra de progreso, "Continue"), para no cambiar de alto al llegar el script (CLS).
- Transición entre páginas: cortina asfalto con línea naranja. No se toca.

## 8. Imagen e iconografía

- **Flujo:** el original va a `src/assets/img/` con nombre descriptivo; se registra en `src/data/images.ts` con `alt` (qué se ve, hasta ~125 caracteres), `description` (trabajo y ciudad) y `location`; se pinta con Media. Nunca un `<img>` suelto para contenido.
- **Fotografía:** trabajos reales del equipo, luz de día, sin filtros. Encuadres con asfalto y líneas recién pintadas. Formatos habituales: 4:3 y 573:400 horizontales, 3:4 vertical en rejillas, cuadrado en Instagram.
- **Ilustraciones 3D (recurso de firma):**
  - **Qué es:** objetos del oficio en 3D sobre fondo transparente. Dos familias: recortes fotorrealistas tipo producto (máquina de striping, conos) y viñetas isométricas mate tipo arcilla sobre una losa de asfalto flotante (servicios, tipos de propiedad, plazos).
  - **Constantes:** paleta de marca (asfalto #192730, naranja #ee6a1f, blanco, gris concreto #eef0f1); luz suave desde arriba a la izquierda; sombra de contacto muy leve; PNG con transparencia real; 1024×1024 o 1536×1024; margen generoso.
  - **Varía:** el objeto o la escena sobre la losa.
  - **Nunca:** texto, letras, logos ni marcas dentro de la imagen; fondos o suelos; otros colores saturados.
  - **Cómo se produce una nueva:** con Codex (`codex exec --skip-git-repo-check --sandbox workspace-write "<prompt>" < /dev/null`) partiendo de los prompts de `../sitio-assets/ilustraciones/PROMPT.md` (y sus variantes en esa carpeta), cambiando solo la escena. Se compara con las existentes antes de usarla.
  - **Cómo se integra:** el PNG va a `src/assets/illustrations/`, se registra en `src/data/illustrations.ts` y se pinta con Media (`imgClass="!object-contain"`, `fallbackFormat="png"`), sin caja ni fondo propio y a los tamaños de la regla I4 de §14 (192 px en Features, 208 px en Process, 352–416 px junto a prosa).
- **Procedencia de imágenes:** las fotos son de trabajos del equipo (fotos del cliente y cuadros de sus videos); las ilustraciones y la medalla se generaron con Codex; el sello BBB se carga del servidor de BBB; el mapa usa datos de OpenStreetMap con su crédito.
- **Iconos:** Phosphor por `astro-icon`, solo para la interfaz: `-bold` para UI, `-fill` para acentos (estrella, teléfono, cono). Los conceptos llevan ilustración 3D (§6, Tratamientos). Logos de marcas con `logos:` y `simple-icons:`.
- **Texturas:** `public/patterns/topo.svg` y `public/patterns/asphalt.svg`, siempre a través de Pattern.

## 9. Voz y texto

Inglés de Estados Unidos. Primera persona del plural, directo, de oficio; frases cortas con datos concretos (dos capas, goma caliente, 2 horas / 24 horas, 15 de mayo a 15 de octubre). Sin superlativos vacíos ni jerga de marketing.

- Títulos en formato oración (solo la primera mayúscula), de 4 a 9 palabras, descriptivos: "How we seal a parking lot", "Recent jobs around the valley".
- Etiquetas de una o dos palabras: "Services", "Our work", "Free estimate".
- Texto de tarjeta: una frase, dos como mucho. Ejemplo: "Every crack gets hot rubber before any sealer goes down."
- CTA: siempre "Get a free estimate". Enlaces de cierre en imperativo descriptivo: "See every case study".
- Solo datos confirmados; lo pendiente no se publica como hecho (ver `../rediseno/reglas-seo-geo.md` §2 y las reglas T1–T8 de §14).
- Precios siempre en rango, con su condición y "quoted on site" (§14, T3).
- Todo texto publicable pasa por `marketing-skills:copywriting` y después por `humanizer:humanizer` (§14, T5).

## 10. Reglas que toda página cumple

- **Modo oscuro** (detalle en `README.md`): solo tokens de color; cada superficie con su clase `bg-*`; secciones oscuras con `bg-asphalt`; naranja como texto con `text-orange-deep`; logos que necesiten blanco real sobre `bg-[#fff]`. Transparencias con `color-mix(in srgb, var(--color-ink) 35%, transparent)`.
- **Accesibilidad:** un solo H1; cada `<section>` con `aria-labelledby` apuntando a su título; iconos decorativos con `aria-hidden`; enlaces que abren pestaña lo anuncian en texto oculto; el foco visible global (contorno naranja) no se anula.
- **Rendimiento:** `priority` solo en la primera imagen visible; `sizes` real en cada Media; nada de librerías nuevas.
- **SEO/GEO** (detalle en `../rediseno/reglas-seo-geo.md`): indexable por defecto, canonical autorreferente (lo hace Seo), URL en minúsculas con barra final, un bloque `@graph` por página, imágenes con alt y descripción, texto en el HTML servido.

## 11. Receta de página

1. Crea `src/pages/{slug}/index.astro` (carpeta + `index.astro`; `trailingSlash: 'always'` en `astro.config.mjs`).
2. Envuelve todo en `BaseLayout` con `title` ("… | Superior Striping"), `description`, `namespace` propio y `jsonLd`. `noindex` solo para páginas de gracias o utilidades.
3. JSON-LD: un `@graph` con `businessNode(...)` y un nodo de página (`WebPage`, `Service`, etc.) con `@id` `${pageUrl}#webpage`, `isPartOf` el sitio y `about: { '@id': BUSINESS_ID }`. Si hay preguntas, `faqNode(items, pageUrl)`. Copia el arranque de `src/pages/contact-us/index.astro`.
4. Primer bloque: hero interior (§6) con el único H1 de la página.
5. Compón con secciones de §5. Cada sección nueva: `<section class="section-y bg-…" aria-labelledby="…">` → `.site-container` → Badge + `h-section` con `data-split` → contenido con `data-reveal`.
6. Imágenes nuevas: regístralas en `src/data/images.ts` y usa Media.
7. Registra la página en `src/data/pages.ts` (`path`, `title`, `section`, `lastmod`). Sin esto no entra en el sitemap. Un post del blog no se registra: entra solo, con la fecha `updated` de su archivo.
8. Enlaces: comprueba que su URL coincide con la que ya enlazan `nav`, `services`, `cities` o `company` en `src/data/site.ts` (header y footer ya apuntan a páginas que aún no existen) y enlaza desde las secciones relacionadas.
9. Verifica: `npm run check` y `npm run test:browser` sin errores (§14, R3); en `npm run dev`, mira la página a 1920×1080, 2560×1440, 1440×900 y 390×844, en claro y oscuro, con scroll completo y al lado de la home (§14, R1 y D1); no envíes el formulario de presupuesto (§14, R2); corre `tools/contrast-audit.js` como indica `README.md` (dos listas vacías; si `__contrastAuditBoth()` marca texto con razón ~1 en una sección sin fondo propio, es la transición de color del `html`: repite con `__contrastAudit()` en ese tema ya asentado); vuelve a abrir la home si tocaste una sección compartida.
10. Añade la página al registro de §13 y las secciones nuevas o parametrizadas a §5.
11. Pasa la lista "Antes de dar una página por terminada" del principio de §14.

## 12. Tipos de página

**Servicio** (primera: `src/pages/parking-lot-sealcoating/index.astro`). Contenido en un archivo propio de `src/data/` (`src/data/parking-lot-sealcoating.ts`), que la página importa y pasa por props. Secuencia: PageHero (asfalto) → SplitList "qué incluye" (papel) → Steps (concreto) → Features `dark` (asfalto) → Compare de costos (papel) → Season sin logo (concreto) → SplitList `reverse` "cuándo no" (papel) → Faq (concreto) → CTA del footer. JSON-LD: `WebPage` + `Service` + `BreadcrumbList` + `faqNode`. Para la siguiente página de servicio, copiar esta página y su archivo de datos; cuando haya tres, pasar a ruta dinámica con una colección.

La segunda página de servicio (`src/pages/parking-lot-maintenance/index.astro`) no copia la secuencia de la primera: abre con PageHero con nota de Google y tarjeta, y su momento propio es Compare `dark` con el ciclo de 4 años.

**About** (`src/pages/about-us/index.astro`, datos en `src/data/about-us.ts`). PageHero → Story ×3 alternando variante y superficie → Features `dark` → Story (garantía) → Recognition → Testimonials (Angi) → ServiceAreas → Season sin logo. JSON-LD: `AboutPage` + nodo `#business` parcial + `Person` + `BreadcrumbList`.

**Página de servicio, a partir de la tercera.** Cada una fija su momento propio en una sección distinta: `/sealcoating/` Features `dark` con cifras de curado, `/line-striping/` Mosaic `dark`, `/asphalt-patching/` Steps `dark` con las fotos de un trabajo, `/crack-filling/` Threshold. `/parking-lot-sealcoating/` se rehízo contra su contenido final (13 secciones; ver §13).

**Hub de áreas** (`src/pages/areas-we-serve/index.astro`): PageHero → ServiceAreas `featured` → CityGrid → Story → Season. **FAQ** (`src/pages/faq/index.astro`): PageHero con cifras → FaqGroups → Season. **Galería** (`src/pages/gallery/index.astro`): PageHero → GalleryGrid → Duo → cierre.

**Caso de estudio** (`src/pages/case-studies/[slug]/index.astro`, datos en `src/data/case-studies.ts`). Esqueleto: CaseHero → Story → hueco "qué se hizo" → Story → CasePhotos → CaseRelated → CaseNext. Huecos por datos: `measure` pone la cifra; `work.scope` → Compare `dark`; `work.steps` → Steps; `work.parts` → SplitList; sin fotos no hay sección de fotos. Desde 2026-12-14 cada caso nuevo es un archivo en `src/data/cases/<slug>.ts` (plantilla aprobada: `src/data/cases/hillview-church-sealcoating-boise.ts`) que se carga solo; su orden va en `newCaseOrder` de `src/data/case-studies.ts`. Hueco nuevo: `problem.image` + `problem.note` + `problem.position` pone la ilustración del lote desgastado junto a "The job" con la tarjeta "Illustration" (I5). Las tarjetas de ciudad (`caseCards` de `src/data/city-pages.ts`) se generan de los datos del caso. El hub es CaseHero (cifra sumada de las medidas de sellado) → Story → CaseIndex (5 destacados) → CaseCities (todos, por ciudad) → Compare (resumen por ciudad, calculado) → Season.

**Post** (`src/pages/[slug]/index.astro`, colección `posts` en `src/content.config.ts`). Los posts viven en la raíz. El markdown se genera con `node scripts/import-posts.mjs` desde `../contenido/05-blog/` y no se edita a mano; un pendiente dentro del copy deja el post fuera. Esqueleto: PostHero → PostBody → Faq → PostAuthor → PostRelated. Hub: PageHero → PostFeature → PostTopics → Season.

**Legal**: un `.md` en `src/data/legal/` y un `index.astro` de cinco líneas que lo pasa a LegalDoc.

**Ciudad y ciudad × servicio** (`/boise-idaho/`, `/meridian-idaho/`, `/caldwell-idaho/`, `/eagle-idaho/`, `/kuna-idaho/`, `/star-idaho/`, `/boise-idaho/sealcoating/`, `/boise-idaho/line-striping/`). Una plantilla, `src/components/city/CityPage.astro`; cada `index.astro` es una línea que le pasa su entrada.
- **Texto:** `node scripts/import-cities.mjs` convierte `../contenido/03-ciudades/*.md` en `src/data/city-pages/*.json` (literal, con FAQ y JSON-LD del archivo). No se editan a mano; un `[[PENDIENTE]]` se omite y queda anotado en `omitted`. Tras cambiar el contenido, volver a importar.
- **Composición:** `src/data/city-pages.ts`, una entrada por página con `pieces` (band, jobs, steps, faq, nearby, close) que nombran secciones del contenido. Las piezas siguen el orden de los marcadores `<!-- seccion: … -->`; si el contenido se reordena, el build falla con el orden esperado. `ciudades-cercanas-y-cta` se parte en vecinas + `cta`.
- **Hero:** PageHero `scenic` con la foto de la ciudad (o foto de obra en ciudad × servicio), `estimate` con ciudad (y servicio) marcados, `rating` + `ratingFirst` (una sola línea de Google, encima del H1), las comprobaciones del contenido como `facts` (BBB enlazado a su perfil) y lo que sigue al teléfono como `aside`.
- **Cuerpo:** CityBand para la prosa, CityJobs como única sección asfalto, Faq, CityNearby (si hay lista de vecinas) y CityClose con los 3 pasos y el sello BBB. En line-striping, "cómo se pinta" va en Steps.
- **Casos:** `cases` es un array de slugs por servicio; sin caso local se usa el de otra ciudad, con su ciudad real en la tarjeta. Cambiar el slug basta.
- **Variación:** cada ciudad decide en sus datos la superficie y la agrupación de bandas, qué secciones llevan foto o ilustración y sus fotos; la idea propia está en `idea`.
- **JSON-LD:** el `@graph` del archivo, tal cual. Alta en `src/data/pages.ts` (`locations`).

Aún sin construir: fase 2.

## 13. Registro de páginas

| URL | Tipo | Secciones (en orden) | Idea propia | Fecha |
|---|---|---|---|---|
| `/` | home | Hero, LogoStrip, About, Recognition, ServicesRoad, Process, Work (light), Story (paving, concrete), Season, Segments, Testimonials, Instagram, ServiceAreas, Faq, Contact, Location, Blog | - | 2026-11-30 (ServicesRoad y Work light: 2026-12-09) |
| `/parking-lot-sealcoating/` | servicio | PageHero (nota de Google, tarjeta), SplitList (concrete, segunda lista por slot), Story (reverse, pasos por slot), Steps (cita), Story (foto lateral, tarjeta), Features (dark, tabla por slot), Compare (after, outro), Par de tarjetas en página (cuándo toca / cuándo no, ilustración 3D), Segments (intro, compact), Story (reverse, tarjeta con cifra), ServiceAreas (título propio), Faq, Season (sin logo, phone) | Costos de sellar frente a repavimentar, y cuándo toca resellar y cuándo no conviene sellar, lado a lado | 2026-11-30 |
| `/about-us/` | about | PageHero, Story (wide), Story (cutout + card), Story (cifra), Features (dark, con cierre), Story (cifra), Recognition (lista, sin CTA), Testimonials (Angi), ServiceAreas (título propio), Season (sin logo, h3, teléfono) | Empezó en 2017 pintando solo líneas y sumó servicios porque los clientes los pedían; el dueño, Scott Mitchell, atiende él mismo | 2026-11-30 |
| `/parking-lot-maintenance/` | servicio | PageHero (nota de Google, tarjeta), Story (foto lateral), Features (light, html), Compare (dark, cycle), Compare (2 columnas), Season (sin logo, phone), Compare, Steps (sin títulos), Story (reverse), Story (foto lateral), LogoStrip, Story (sin foto, lista por slot), Segments (intro, compact), Faq | El calendario del lote: cada cuánto toca cada trabajo en un ciclo de 4 años y qué se hace en cada época del año | 2026-11-30 |
| `/contact-us/` | core | espaciador con migas, Contact (`h1`, título por prop), Story (sin foto), Steps (sin títulos, cierre y tarjeta de pago por slot), Story (sin foto, lista por slot), Location (sin pegar, slot) | - | 2026-11-30 |
| `/sitemap/` | core | hero oscuro simple con migas e intro, un panel por grupo (árbol de enlaces desde `src/data/pages.ts`; Blog por temas) | - | 2026-11-30 |
| `/thank-you/` | utilidad (noindex) | hero oscuro simple | - | 2026-11-24 |
| 404 | utilidad (noindex) | hero oscuro simple + listas de enlaces | - | 2026-11-24 |
| `/privacy-policy/`, `/terms-of-service/`, `/sms-terms-and-conditions/`, `/data-deletion/` | legal | hero oscuro simple (migas, nombre del documento, fechas), LegalDoc (índice de cláusulas + rich-text) | - (texto legal literal del cliente) | 2026-11-30 |
| `/asphalt-patching/` | servicio | PageHero (nota de Google, tarjeta), Story (sin foto), Compare (2 columnas, html), Steps (sin títulos), Compare (fila destacada, sin énfasis), Steps (dark, 3 fotos del trabajo, cierre), Story (cifra, dos listas por slot), Story (foto lateral, reverse), Story (sin foto, dos tarjetas debajo), Features (light, html, 2 tarjetas), ServiceAreas (título propio), Faq, Season (sin logo, phone) | El parche de profundidad completa en la gasolinera Maverik de Boise, paso a paso: corte con sierra, base rehecha y compactada, mezcla en caliente y rodillo; un parche sobre una base que cedió se vuelve a hundir | 2026-11-30 |
| `/faq/` | core | PageHero (datos con cifras), FaqGroups (índice por tema, 6 grupos, 2 con foto), Season (sin logo, slot) | 28 preguntas en 6 temas, respondidas con las cifras propias de la empresa: temporada del 15 de mayo al 15 de octubre, 2 y 24 horas de curado, dos capas y unos 0.25 dólares por pie cuadrado | 2026-11-30 |
| `/sealcoating/` | servicio | PageHero (nota de Google), Story (foto lateral), SplitList (dos listas por slot), Steps (sin títulos), Story (reverse, lista x por slot), Steps (cita, html, cierre por slot), Story (sin foto), Features (dark, cifras), Story (cifra), SplitList (reverse, slot previo), Compare (fila destacada), Season (sin logo, slot, phone), Story (foto lateral, tarjeta, cita por slot), ServiceAreas (título propio), Faq | Los tiempos de una capa de sellador: se pisa a las 2 horas, se maneja a las 24, se ve negra dos años y se vuelve a sellar cada 3 a 4 | 2026-11-30 |
| `/crack-filling/` | servicio | PageHero (nota de Google, tarjeta), Story (sin foto), Threshold (dark, cifra + regla de ancho + tabla), Steps (con títulos, foto, cierre por slot), Chapters (2 capítulos, ilustración + cifra), Story (cifra, lista x por slot), Compare (4 columnas, fila destacada), Chapters (concrete, 3 capítulos), Story (cifra, cita por slot), Steps (sin títulos), ServiceAreas (título propio), Faq, cierre CTA en tarjeta con ilustración | El límite de media pulgada: una grieta de hasta 1/2 pulgada se rellena con caucho caliente; más ancha o en piel de cocodrilo ya es parche | 2026-11-30 |
| `/areas-we-serve/` | hub | PageHero (con formulario compacto),  ServiceAreas (featured: mapa grande, condados), CityGrid (dark, mosaico de 7), Story (foto lateral, slot), Season (sin logo, slot) | Siete ciudades en dos condados (2 en Canyon, 5 en Ada), todas atendidas desde un solo taller en Nampa: el mapa propio con las rutas desde la base | 2026-11-30 |
| `/case-studies/` | hub | CaseHero (cifra sumada, ficha), Story (sin foto), CaseIndex (asfalto, 5 destacados), CaseCities (papel, por ciudad), Compare (concrete, por ciudad, sin énfasis), Season (sin logo, slot) | 21 trabajos documentados; se busca el trabajo más cercano por ciudad | 2026-11-30 (21 casos: 2026-12-14) |
| `/case-studies/hillview-church-sealcoating-boise/` | caso | CaseHero (cifra + grietas), Story (ilustración, tarjeta Illustration), Compare (dark, 2 columnas), Story (cifra), CasePhotos (2 fotos), CaseRelated, CaseNext | Una iglesia de Boise con dos lotes alrededor del edificio: 6,200 ft de grietas y 104,455 sq ft sellados. Plantilla de los 15 casos de 2026-12-14 (`src/data/cases/`) | 2026-12-14 |
| `/case-studies/vision-bioenergy-asphalt-maintenance-nampa/` | caso | CaseHero (cifra), Story, Compare (dark, 2 columnas), Story (cifra), CaseRelated, CaseNext | Cuatro servicios en un solo lote industrial de 66,413 sq ft en Nampa, en el orden que hace durar cada paso | 2026-11-30 |
| `/case-studies/maverik-gas-station-asphalt-patching-boise/` | caso | CaseHero (ficha sin cifra), Story, Steps (4 pasos, cierre por slot), Story, CasePhotos (1 foto), CaseRelated, CaseNext | Una zona hundida junto al bordillo de una gasolinera de Boise, cortada y reconstruida desde la base | 2026-11-30 |
| `/case-studies/eagle-forest-products-sealcoating-striping/` | caso | CaseHero (cifra), Story, Steps (3 pasos, outro), Story (cifra), CasePhotos (1 foto vertical), CaseRelated, CaseNext | Grietas, dos capas de sellador y líneas en 11,022 sq ft, tres etapas cuyo orden no se puede cambiar | 2026-11-30 |
| `/case-studies/church-parking-lot-striping-boise/` | caso | CaseHero (ficha sin cifra), Story, SplitList (foto del paso de peatones, outro), Story, CasePhotos (1 foto), CaseRelated, CaseNext | Repintado completo del lote de una iglesia de Boise sin mover una sola línea: plazas, plazas accesibles y un paso de peatones amarillo | 2026-11-30 |
| `/case-studies/asphalt-driveway-paving-caldwell/` | caso | CaseHero (cifra y espesor), Story, Steps (3 pasos, outro), Story (cifra), CaseRelated, CaseNext | Un driveway de 2,500 sq ft en Caldwell pavimentado con equipo propio, con capa de 2.5 a 3 pulgadas y bordes compactados a mano junto a la valla | 2026-11-30 |
| `/line-striping/` | servicio | PageHero (nota de Google, tarjeta), Story (wide), Story (sin foto, dos listas por slot), Steps (sin títulos, cierre por slot), Mosaic (dark, 3 fotos con pie), Story (reverse), Compare (2 opciones, sin énfasis), Duo (dos H2 con cifra), Features (light, html), Mosaic (reverse, 2 fotos), ServiceAreas (título propio), Faq, Season (sin logo, phone) | Lo que se pinta en un lote, a la vista: líneas de plaza a máquina y símbolos con plantilla (flechas, pasos de peatones, ADA, fire lane, EV, logo), en un mosaico de fotos de obra sobre asfalto | 2026-11-30 |
| `/blog/` | hub | PageHero (lead con enlace), PostFeature (respuesta directa, saltos a temas, post destacado), PostTopics (4 grupos con ancla, filas), Season (sin logo, slot, phone) | Un post por pregunta: los cuatro temas del blog sustituyen a las seis categorías de WordPress y cada uno es un ancla de la página | 2026-11-30 |
| `/{slug}/` (posts del blog, 20) | post | PostHero (foto a sangre o tipográfico, autor y fecha), PostBody (respuesta directa, Quick facts, rich-text, aside con servicio e índice), Faq (sin intro), PostAuthor (ficha + CTA del post), PostRelated | La respuesta va en el primer párrafo y los datos clave en una ficha propia; cada post lleva a su página de servicio | 2026-11-30 |
| `/gallery/` | core | PageHero, GalleryGrid (índice de grupos + 7 grupos en mosaico), Duo (sin cifras), cierre CTA | 79 fotos de trabajos propios en siete grupos por servicio, sin stock; las de Twin Falls, fuera de la zona, van etiquetadas con su ciudad | 2026-11-30 |
| `/rock-hauling/` | servicio | PageHero (nota, tarjeta), Story, Compare (concrete), Compare (dark, materiales), Steps, Duo, Story, Compare (ciudades), Mosaic, CaseIndex (light, `caseItems` de `service-cases.ts`), Faq, Season (sin logo, phone) | Camión y entrega: qué roca va a cada uso y cuándo no es roca sino reparación | 2026-12-09 |
| `/bollards-parking-blocks-signage/` | servicio | PageHero (nota, tarjeta), Story, SplitList, Compare (dark, bloques de concreto o goma), Story, SplitList, Steps, Story (lista), Duo, Story (H3 por ciudad), Mosaic, CaseIndex (light), Faq, Season (`buttonLabel`) | Concreto o goma: la tabla de bloques sobre asfalto | 2026-12-09 |
| `/gravel-driveway-repair/` | servicio | PageHero (nota, tarjeta), Story, SplitList, Duo, Steps (dark, incluye y no incluye por slot), Compare, Compare (concrete, `html`), Story, Steps, Duo, Story (ciudades), CaseIndex (light), Faq, Season | Arreglar la pendiente antes de echar roca | 2026-12-09 |
| `/reviews/` | núcleo | PageHero (slot `cta` con botón de Google), Story, ReviewGrid (nueva: tarjetas con las reseñas reales, todas en el HTML), Story, Season (h3, phone) | Siete reseñas reales citadas palabra por palabra | 2026-12-09 |
| `/driveway-sealcoating/` | servicio (fase 2) | PageHero (estimate Sealcoating), SplitList, Story, Story, Steps, Steps (dark), SplitList, Duo, Story, Story (ciudades), Faq, Season. Texto de `src/data/page-content/*.json` vía `Blocks` | Sin foto propia del driveway de Eagle (pendiente en el md): hero con foto real de sellado | 2026-12-09 |
| `/sealcoating-cost/` | servicio (fase 2) | PageHero (estimate Sealcoating), Compare (precio por pie²), Compare (dark), Story, Story, Compare, Duo, Faq, Season. Precios tal como en el md | Tres tablas Compare con enlaces en la primera columna (`html`) | 2026-12-09 |
| `/asphalt-paving/` | servicio (fase 2) | PageHero (estimate Asphalt paving), Story, Compare, Story, Compare, Story, Story, Steps (dark, fotos de Caldwell), Steps, Story, Story, CaseIndex (light, Caldwell), Faq, Season | El hero del md (rodillo, 654 px) no llega a 1920: hero con `heroPoster`; el rodillo va en la home | 2026-12-09 |
| `/unsubscribe/` | funcional (noindex) | Hero sobrio sin foto y tres bloques de texto | Baja de correo y SMS | 2026-12-09 |
| `/boise-idaho/` | ciudad | PageHero (scenic, estimate, ratingFirst, facts), CityBand, CityJobs (casos + foto Heritage), CityBand (local + barrios), CityBand ×2 (servicios), Faq, CityNearby, CityClose | Unos 186,900 sq ft sellados en Boise desde 2024, el parche de Maverik y el repintado de la iglesia; cobertura barrio por barrio | 2026-12-09 |
| `/meridian-idaho/` | ciudad | PageHero (scenic…), CityBand, CityJobs, CityBand (local + cobertura), CityBand ×3 (servicios), Faq, CityNearby, CityClose | Asfalto nuevo que nunca se ha sellado y centros con varios locales que necesitan bolardos iguales | 2026-12-09 |
| `/caldwell-idaho/` | ciudad | PageHero (scenic…), CityBand, CityJobs (fotos del driveway pavimentado), CityBand (local), CityBand ×2 (servicios), Faq, CityNearby, CityClose | La mezcla de superficies, del lote industrial de Monte Way a los driveways de grava, y el driveway asfaltado con equipo propio | 2026-12-09 |
| `/eagle-idaho/` | ciudad | PageHero (scenic…), CityBand, CityJobs, CityBand (lo local), CityBand ×2 (servicios), Faq, CityBand (vecinas), CityClose | Eagle Forest Products (11,022 sq ft) y un driveway de 6,000 sq ft con grietas de raíces | 2026-12-09 |
| `/kuna-idaho/` | ciudad | PageHero (scenic…), CityBand, CityJobs, CityBand (lo local), CityBand ×3 (servicios; grava antes que striping), Faq, CityBand (vecinas), CityClose | Parcelas y caminos privados largos: un driveway rural de unos 17,500 sq ft | 2026-12-09 |
| `/star-idaho/` | ciudad | PageHero (scenic…), CityBand, CityJobs, CityBand (local), CityBand (striping + frecuencia), CityBand ×2 (servicios), Faq, CityBand (vecinas), CityClose | Lotes de negocios: el striping va primero, tres lotes sellados y pintados desde 2023 | 2026-12-09 |
| `/boise-idaho/sealcoating/` | ciudad | PageHero (foto de obra, estimate Sealcoating), CityBand, CityJobs, CityBand ×2, CityBand (precio, tabla), CityBand ×3, Faq, CityClose | Lotes de Boise sellados por fases para que sigan abiertos, de 28,500 a 107,750 sq ft | 2026-12-09 |
| `/boise-idaho/line-striping/` | ciudad | PageHero (foto de obra, estimate Striping), CityBand, CityJobs (3 fotos de la iglesia y Heritage), Steps, CityBand ×2, CityBand (precio + logística), Faq, CityClose | El repintado de la iglesia de Boise paso a paso y el orden de los trabajos en un lote comercial | 2026-12-09 |

## 14. Reglas del cliente

Mandan sobre el resto del documento. Cada regla lleva un código (D1, I2, T3…) para citarla desde la lista de comprobación, desde `AGENTS.md` y desde comentarios del código. Una regla nueva se añade al grupo que le toca con el código siguiente; los códigos no se reutilizan.

### Antes de dar una página por terminada

Pasa esta lista entera antes de entregar una página nueva o una sección cambiada. Cada casilla remite a su regla.

- [ ] **Referencia:** comparada lado a lado con la home a 1440, 1920 y 2560; ningún patrón resuelto "a su manera" (D1).
- [ ] **Rejilla:** mismos bordes izquierdo y derecho que una página de servicio a 1440, 1920, 2000 y 2560; sin columnas cortas con medio bloque vacío (D2).
- [ ] **Móvil:** sin desbordamiento horizontal a 320, 360 y 390; botones largos parten línea (D3).
- [ ] **Hero:** foto a sangre de 1920 px o más; formulario compacto si es servicio, área × servicio o `/areas-we-serve/`; texto visible en el primer fotograma (D5, D7, I2, M3).
- [ ] **Reseñas de Google:** cada mención lleva la "G" en color (D8).
- [ ] **Ilustraciones:** 3D, transparentes, sin caja, al tamaño de la home y nítidas; ningún icono plano para un concepto (I1, I4).
- [ ] **Fotos mejoradas:** solo con Codex, sin cambiar lo que muestran y sin personas que miren a cámara (I3).
- [ ] **Datos:** nada inventado, ningún `[[PENDIENTE]]` en `dist/`, hechos confirmados intactos, casos prestados con su ciudad real (T1, T2, T4).
- [ ] **Precios:** ningún precio único como tarifa; rango, condición y "quoted on site" (T3).
- [ ] **Copy:** pasado por `marketing-skills:copywriting` y después por `humanizer:humanizer`, microcopy incluido; titles de 65 caracteres o menos (T5, T7).
- [ ] **Movimiento:** lo ligado al scroll avanza siempre, sin mesetas ni tirones; con movimiento reducido todo se ve (M1, §7).
- [ ] **Revisión visual:** capturas a 1920×1080, 2560×1440, 1440×900 y 390×844 miradas a ojo, en claro y oscuro (R1).
- [ ] **Pruebas:** `npm run check` y `npm run test:browser` en verde; el formulario de presupuesto real no se ha enviado (R2, R3).
- [ ] **Medición:** ningún script de analítica nuevo en la página; GTM sigue fuera del contenedor de Barba (A1).
- [ ] **Proceso:** nada aprobado se ha cambiado sin preguntar; cada indicación nueva de William está anotada aquí en el mismo cambio (P1, P2).

### Diseño visual

- **D1 · 2026-12-09 — La home es la referencia general de todo el sitio.** Cualquier patrón nuevo se resuelve como lo resuelve la home (`src/pages/index.astro` y sus secciones): tipografía (los H2 de sección usan `.h-section`), rejilla, tarjetas, radios, insignias, botones, espaciado, contenedor, ilustraciones 3D y tratamiento de fotos. Antes de dar por buena una página o una sección nueva se compara lado a lado con la home a 1440, 1920 y 2560. Una divergencia solo se acepta si la pide el contenido, y se anota aquí. Por qué: cada patrón resuelto "a su manera" en una página nueva hacía que pareciera de otra mano. (Fusiona las dos entradas del 2026-12-09 sobre la home como referencia.)
- **D2 · 2026-12-09 — Rejilla única.** Todas las secciones de una página comparten el `site-container` y los mismos bordes izquierdo y derecho. En texto + imagen las columnas van en mitades (`lg:grid-cols-2`, gap 4rem) o en la rejilla documentada de la sección, sin `max-w` que deje el borde derecho a destiempo y sin columnas de texto cortas que dejen medio bloque vacío en escritorio. Comprobable: medir con `getBoundingClientRect()` los bordes del contenido de cada banda a 1440, 1920, 2000 y 2560 y compararlos con los de una página de servicio. Por qué: en las páginas de ciudad el texto empezaba en 320, 924 o 1140 px según la banda.
- **D3 · 2026-12-09 — Ningún desbordamiento horizontal entre 320 y 430 px: la página nunca es más ancha que la ventana, y los botones con etiqueta larga parten línea en vez de ensanchar la columna.** Comprobable: a 320, 360 y 390, `document.documentElement.scrollWidth === innerWidth` e `innerWidth` igual al ancho pedido (en un móvil real la ventana se ensancha si algo asoma); lo vigila `tests/e2e/smoke.spec.ts` ("sin desborde horizontal a 320–390") en home, ciudad, servicio, `/sealcoating-cost/` y un post. Cómo se cumple: `.btn-pill` tiene `max-width: 100%`, sin `nowrap`, texto equilibrado y el círculo sin encoger (el rodillo del texto superpone las dos copias en una celda de grid, así funciona con dos líneas); las rejillas de una columna en móvil usan `grid-cols-1` (`minmax(0,1fr)`) y sus columnas `min-w-0`, nunca la columna implícita `auto` que crece con el contenido. Por qué: en la home a 360 el botón "See asphalt paving and overlay options" del Story de paving (345 px en 320 de contenido) ensanchaba la página a 390 y todo se desplazaba de lado.
- **D4 · 2026-12-09 — Tarjeta de foto + texto (casos, "Next case study"): la foto sigue el alto del texto y nunca estira la tarjeta.** En escritorio el `<picture>` va absoluto dentro de un `Media` `relative` con un `min-h` (CaseIndex, CaseNext); una foto vertical se recorta en vez de dejar 600–1000 px de texto vacío. Si tras el destacado de CaseIndex queda un solo caso, va a todo el ancho y en horizontal. Comprobable: a 1440–2560 la tarjeta no supera ~1,3 veces el alto de su texto. Por qué: en la revisión final de 2026-12-09 las tarjetas con foto vertical medían 600–970 px con el texto en una columna casi vacía.
- **D5 · 2026-12-01 — Las páginas de servicio, de área × servicio y `/areas-we-serve/` llevan en el hero el formulario configurador en versión compacta**: tarjeta clara a la derecha en escritorio (no a todo el ancho), primera pregunta a la vista con las ilustraciones de EstimateForm, servicio o ciudad de la página preseleccionados. Es una variante de EstimateForm, no otro formulario: una pregunta por paso que avanza sola al elegir, como el de la home, y el mismo envío (`/api/estimate`, Worker + Resend, con Turnstile; William, 2026-12-09: "haz que los demás tengan esa misma configuración"). Hecho en las páginas de servicio (`PageHero estimate`) y, desde 2026-12-09, en `/areas-we-serve/` (sin preselección: la página es de todas las ciudades); `scripts/checks/check-form.mjs` falla si alguna página de los sitemaps de servicios o ubicaciones no lo lleva.
- **D6 · 2026-11-25 — Los logos de clientes se ven al cargar** en escritorio y móvil (por eso el hero de la home mide `100dvh` menos `--strip-h`).
- **D7 · 2026-11-25 — La barra inferior móvil no duplica el CTA del hero:** se esconde mientras el hero está en pantalla.
- **D8 · 2026-12-09 — Toda mención de las reseñas de Google lleva el logo "G" de Google en color**, pequeño y proporcionado al texto (más o menos la altura de la línea): nota del hero, barra superior, botones "Leave a Google review", pies de reseña y tarjetas. Componente `src/components/GoogleLogo.astro` (`logos:google-icon`, `aria-hidden`, sin recolorear ni deformar); se mantiene la estrella donde ya estaba. No se inserta en títulos H1/H2 ni dentro del texto literal importado de `contenido/` (posts, ciudades). Comprobado en todo el sitio el 2026-12-09: barra superior, PageHero, Hero, About, Testimonials, ReviewGrid, `/reviews/`, Contact, Location, `/contact-us/`, pies de reseña de `/sealcoating/` y `/crack-filling/`, reseñas de ciudad, footer y menú. Por qué: la valoración sin el logo pierde credibilidad visual.
- **D9 · 2026-12-09 — Las tarjetas de ciudades recomendadas al final de las páginas de ciudad y de servicio se mantienen como tarjetas (aprobadas por William); no se sustituyen por una banda de texto con ilustración.** Se cumple con `CityNearby` (tarjeta con foto de la ciudad y tarjeta de conos para el hub de áreas) en las seis páginas de ciudad, también cuando el contenido trae los enlaces dentro del párrafo (Eagle, Kuna, Star), y con la rejilla de ciudades de `ServiceAreas` en las de servicio. Ver P1.
- **D10 · 2026-12-14 — Crédito de diseño en el pie.** El distintivo de GlobalBridge 360 va debajo de Contact en la columna Company y abre https://globalbridge360.com/ en una pestaña nueva. Así aprovecha el espacio libre de la derecha y mantiene en su sitio el teléfono y los enlaces existentes.

### Imágenes e ilustraciones

- **I1 · 2026-11-25 — Los iconos que representan un concepto son siempre 3D.** Nada de iconos planos dentro de un círculo en tarjetas de servicio, beneficio, paso u opción. Se cumple pasando `art` (una ilustración) a Features y a los componentes equivalentes; `icon` queda solo como respaldo.
- **I2 · 2026-11-25 — La foto del hero es siempre de buena calidad y cubre el fondo**, no va como un cuadro al lado. Se cumple con PageHero (foto a sangre, mínimo 1920 px de ancho; por debajo, la compilación falla).
- **I3 · 2026-11-25 — Una foto buena pero de baja calidad se puede mejorar con Codex (imagegen)**, de forma natural y sin cambiar nada de lo que muestra ("en calidad nomás", 2026-12-09), **solo si no tiene personas o la persona está de espaldas o no mira a la cámara**. Si mira a la cámara, no se usa imagegen: se busca otra foto. Prompt base y originales en `../sitio-assets/fotos-mejoradas/`; el resultado se compara con el original antes de usarlo. Las imágenes se generan o mejoran con Codex, nunca con Gemini (William, 2026-11-17: la cuota de Gemini está agotada); lo mismo vale para las ilustraciones nuevas (receta en §8).
- **I4 · 2026-12-09 — Ilustraciones 3D: transparentes sobre el fondo de la sección, sin caja, borde ni fondo propio, al tamaño de la home y nítidas.** Comprobable:
  - ningún contenedor inmediato de la ilustración pinta un fondo distinto del de la sección (salvo que la ilustración represente una tarjeta completa, como los pasos de Process o las opciones de EstimateForm);
  - el respaldo de `Media`/`<Picture>` es `png` (o `webp`), nunca `jpg`: `scripts/checks/check-images.mjs` falla si hay en `dist/` un derivado JPG de `src/assets/illustrations/`;
  - con presencia, como la pintadora de 320 px de Season en la home: la ilustración que acompaña a un bloque de prosa ocupa su propia columna, centrada en vertical frente al texto (composición de banda con foto), a 352–416 px si el PNG mide ~1024 px y a 320 px si mide ~640 px (`prop-*`, `time-*`, `map-base`); en Chapters, junto al H2, 288 px una sola o 224 px cada una si van dos. En tarjetas, como la home: 192 px (Features) y 208 px (Process). `widths` hasta 2× el tamaño pintado y nunca por encima del tamaño natural del PNG; si hace falta más grande que el original, se regenera la ilustración, no se amplía. Nunca una ilustración de 100–200 px sola bajo un H2 en una columna de media página;
  - el nivel de acabado es el de `cta-striper.png`: render grande, nítido y con presencia ("que se vean bien pro"). Por debajo de ese nivel, se regenera.
  Por qué: dentro de una caja de otro tono el render parecía un icono con recuadro y quedaba diminuto (páginas de ciudad y Chapters de `/crack-filling/`, corregido el 2026-12-09).

- **I5 · 2026-12-14 — Ilustraciones del desgaste en los casos de estudio: se publican (decisión de William por escrito, 2026-12-14: "las publicas, no menciones nada, solo indicas que es una demostración o una ilustración").** Solo en el hueco `problem.image` del caso, con la tarjeta "Illustration" visible, y alt y descripción que empiezan por "Illustration of". Nunca se llaman "before", nunca se dice cómo se hicieron ni que muestran el estado anterior de esa propiedad, y nunca van en `photos`, `cover`, tarjetas, galería ni schema. Comprobable: `grep -rn "illustration" src/data/cases/` solo aparece en `problem`. Por qué: resuelve el pendiente de §15 sobre antes/después con IA para este uso.
- **I6 · 2026-12-14 — En los casos de estudio, solo fotos de esa propiedad:** las fotos del equipo tomadas en otros trabajos no se usan en un caso, aunque lleven leyenda (William, 2026-12-14).
### Texto y datos

- **T1 · 2026-12-10 — No se inventa ningún dato.** Ni trabajo, cliente, cifra, fecha, reseña, calle, número de licencia ni precio: solo lo marcado ✅ en `../kb/`, lo de `../contenido/_guia/01-hechos-verificados.md` o lo que confirme William o Scott por escrito. Las cifras del sector solo con fuente pública o confirmación del dueño, y nada de métricas de vanidad (William, 2026-12-07). Un `[[PENDIENTE]]` nunca se publica: se omite el dato (los importadores de ciudades y posts ya lo hacen) y queda anotado. Comprobable: `grep -rn "PENDIENTE" dist/` vacío tras `npm run build`. Detalle en `../contenido/_guia/00-reglas-de-redaccion.md` y `../rediseno/reglas-seo-geo.md` §2. Por qué: un dato inventado en una página de un negocio local es una promesa que el dueño tiene que cumplir.
- **T2 · 2026-11-26 — Hechos confirmados que no se cambian ni se vuelven a marcar como dudosos:** Scott Mitchell es misionero cristiano y el negocio financia esa misión; sello "BBB Accredited Business, A+"; viajan a McCall para trabajos grandes; "The #1 rated asphalt contractor in Nampa" (premio de Business Rate). Constan en `../contenido/_guia/01-hechos-verificados.md`. Por qué: se marcaron como sin verificar y se cambiaron; William pidió revertirlo: "así está confirmado".
- **T3 · 2026-12-09 — Precios: nunca un precio único como tarifa.** Siempre rango + la condición que lo mueve + "every job is quoted on site", y protagonismo a la limpieza y preparación previas, que es lo que más cuesta. Rangos aprobados por William para publicar: sealcoating $0.25–$1.50 por sq ft (driveways $0.50–$1.50); 4,000 sq ft ≈ $1,000–$6,000. Mínimo de $500 en todos los servicios; las manchas de aceite fuertes se cobran aparte; el crack filling normalmente va incluido o se avisa al cliente, y puede ir como partida aparte. Excepción decidida por William el 2026-12-09: overlay "about $3" y repave "about $4" por sq ft se quedan como cifra única. Vale en páginas, tablas, FAQ, schema y meta. Comprobable: ninguna cifra por sq ft aparece sola como tarifa base fuera de esa excepción. Por qué: "no pongas esos precios tan fijos a la ligera, depende de cómo esté el lugar"; un precio suelo publicado hace que el cliente espere esa cifra.
- **T4 · 2026-12-09 — Casos de estudio prestados:** si una ciudad no tiene caso propio de un servicio, se muestra el de otra ciudad, siempre con su ciudad real en la tarjeta, y se sustituye en cuanto llegue el caso local (en `src/data/city-pages.ts`, `cases`: basta cambiar el slug). Por qué: no se inventa un caso local, pero la página no se queda sin prueba de trabajo.
- **T5 · 2026-12-09 — Todo texto publicable pasa por copywriting y después por humanizer** (skills `marketing-skills:copywriting` y `humanizer:humanizer`), microcopy de interfaz incluido; revisarlo a mano no cuenta. El texto suena natural: ningún párrafo (el del hero menos que ninguno) es un resumen de todo lo que viene después (William, 2026-12-04). Por qué: el texto tiene que sonar escrito por el negocio.
- **T6 · 2026-11-29 — Reseñas:** se citan completas y palabra por palabra, con su nombre. No se muestran las de trabajos ajenos al asfalto o fuera de la zona (Dori Shaner, Kenneth Coleman, Robert Dickerson); las dos de Tyler Stapleton y "Empty Hand Warrior" sí. La nota de Google se publica sin fecha de medición, y el número de reseñas del texto y del schema se actualiza con el perfil (34 desde el 2026-11-30). Mientras no haya reseñas por ciudad, las páginas de ciudad usan reseñas generales (2026-11-30).
- **T7 · 2026-12-09 — Titles de 65 caracteres o menos; si uno se pasa, se reescribe, no se relaja la comprobación.** `scripts/checks/check-pages.mjs` falla por encima de 65 (y la meta description por encima de 160). Por qué: William prefirió reescribir los títulos largos a pasar la regla de error a aviso.
- **T8 · 2026-12-09 — El H1 de la home no se cambia.** Paving entra en la home como tarjeta de servicio, H2 con la keyword y caso de Caldwell, enlazando a `/asphalt-paving/`, sin tocar el H1. Se revisa a los 60–90 días con datos de Search Console. Por qué: el H1 actual ya funciona; paving tiene su propia página para rankear.
- **T9 · 2026-12-14 — Datos de casos confirmados por William:** en Arctic Circle (Payette) el Gator-AID se aplicó antes del sellador; la segunda foto de Meridian Library es un lote más pequeño de la misma biblioteca. No se vuelven a marcar como dudosos.
- **T10 · 2026-12-14 — FAQ de los casos de estudio:** cada caso lleva 3 o 4 preguntas propias (`faq` en su archivo de `src/data/cases/`, Faq + `FAQPage`), solo con hechos del caso, sin direcciones, fechas ni precios. Las FAQ del paquete no se copian: traían direcciones y frases internas. Por qué: William pidió "añade las correctas".

### Movimiento

- **M1 · 2026-12-09 — Animaciones ligadas al scroll: el movimiento responde siempre al scroll, sin mesetas ni tramos donde el usuario gira y nada avanza; los cambios de elemento son fundidos cruzados en el mismo punto, sin saltos.** (Corrección de William al probar ServicesRoad: "hay como un tirón" en el relevo y "se queda ahí un tris pegado" en cada parada.) Comprobable: registrar por fotograma la posición frente al scroll con rueda a pasos de 100 px, trackpad con inercia y arrastre táctil, bajando y subiendo; la curva no tiene escalones, tramos planos ni retrocesos, y en un fundido el punto de apoyo no cambia de paso más de 1–2 px entre fotogramas. Un solo `scrub` corto (0,3–0,6) y nada de `snap`.
- **M2 · 2026-12-09 — Las máquinas en movimiento ruedan de verdad** (prototipo ServicesRoad): renders 3D erguidos (inclinación ≤ ±8°), ruedas que giran según la distancia recorrida y se paran con la máquina, cabeceo ligado a la aceleración, raya que sale de la pistola de la pintadora. Capas de rueda y tambor sacadas de los mismos renders (`src/assets/illustrations/machine-layers/`, scripts en `../sitio-assets/ilustraciones/extract.mjs` y `drums.mjs`), nunca ruedas dibujadas aparte.
- **M3 · 2026-12-09 — El texto del hero se ve en el primer fotograma, también en móvil.** Nada de `opacity:0`, `visibility:hidden`, `data-reveal` ni `data-split` en el texto del hero; la entrada de la primera carga es solo CSS. Detalle en §7, "Entrada del hero". Por qué: en las páginas de servicio y de ciudad el texto tardaba 6 s en aparecer en móvil; William aprobó arreglarlo.

### Revisión

- **R1 · 2026-12-09 — Revisión visual obligatoria a 1920×1080 y 2560×1440, además de 1440×900 y 390×844** (y, si se puede, 1728×1117, el portátil de William), con el alto real de la ventana, mirando las capturas a ojo (medir no basta) y desplazándose antes de la captura de página completa para que carguen las imágenes lazy. Se mira en claro y en oscuro, y al lado de la misma zona de la home (D1). Una página no se da por terminada sin esto. Por qué: los fallos de alineación y los huecos solo se ven en pantallas anchas (William, 2026-12-04: "que siempre revise en pantallas como de Mac, o sea 16:9").
- **R2 · 2026-12-10 — Nunca se envía el formulario de presupuesto real en pruebas**, ni en local apuntando al Worker de producción ni en el sitio publicado: cada envío le llega a Scott como presupuesto de verdad. Se prueba hasta el último paso sin pulsar enviar, o con la respuesta de `/api/estimate` simulada en el test. Un envío real de prueba solo lo hace William. Por qué: el dueño recibiría peticiones falsas.
- **R3 · 2026-12-10 — Pruebas automáticas en verde antes de entregar:** `npm run check` (compilación más `scripts/checks/`: páginas, formulario, imágenes, enlaces, schema, sitemaps, redirecciones) y `npm run test:browser` (Playwright). Un fallo se arregla en la página; no se relaja la comprobación (ver T7).

### Proceso

- **P1 · 2026-12-09 — Antes de cambiar la composición de una sección ya vista y aprobada por William, se pregunta.** Vale aunque el cambio parezca una mejora o venga de aplicar otra regla. Ejemplo: D9. Por qué: las tarjetas de ciudades ya aprobadas se iban a sustituir por una banda con ilustración al aplicar la regla I4, y William pidió dejarlas.
- **P2 · 2026-12-09 — Cada indicación nueva del cliente o de William se anota aquí como regla en el mismo cambio que la corrige**, con fecha, la regla comprobable y el porqué, en el grupo que le toca y con código propio.
- **P3 · 2026-12-08 — Publicar (commit a `main`, push, deploy, cambios de DNS, Search Console) solo con el visto bueno de William para ese cambio.** Un permiso dado para un lanzamiento no vale para el siguiente. Única excepción, con fecha de fin (William, 2026-12-30): el permiso que abre este documento.
- **P4 · sin fecha — Zips de entrega:** solo cuando el cliente lo pide.
- **P5 · 2026-12-22 — Proteger `main` en GitHub.** Toda integración requiere una PR actualizada, aprobación independiente del último cambio, conversaciones resueltas, validación estática, pruebas en navegador y compilación de Cloudflare. Se aplica también a administradores. Esta protección evita cambios directos y conserva el requisito P3.

### Medición

- **A1 · 2026-12-10 — Analítica por Google Tag Manager, sin etiquetas sueltas en el código.**
- **A2 · 2026-12-14 — Schema de reseñas: un `Review` anidado en `review` no lleva `itemReviewed`** (el objeto padre ya es lo reseñado). Search Console lo marcó en `/reviews/` el 2026-12-10. Comprobable: `scripts/checks/check-schema.mjs` da error si vuelve a aparecer.
  - GTM `GTM-KT2VM76R` (`site.gtmId` en `src/data/site.ts`) se carga solo en producción (`import.meta.env.PROD` en `src/layouts/BaseLayout.astro`): ni el dev server ni los tests mandan visitas. El snippet va en el `<head>` y el `<noscript>` al principio del `<body>`, fuera de `<main data-barba="container">`, así que no se vuelve a ejecutar al navegar.
  - GA4 `G-MG30V128HX` vive en el contenedor de GTM (etiqueta "GA4 - Google tag"), no en el código. No se añade `gtag.js` ni otro ID a ninguna página.
  - Eventos, también en el contenedor: `click_call_superior` (clic en un enlace `tel:`; lo detecta un activador de clic de GTM) y `generate_lead` (lo empuja `src/scripts/app.ts` al dataLayer solo tras un envío correcto del formulario, con `form_name`, `page_path` y `service`; nunca datos personales y nunca si el campo trampa `company-website` viene relleno).
  - Las páginas vistas al navegar con Barba las cuenta la medición mejorada de GA4 (cambio de historial). `app.ts` empuja además `virtual_pageview` al dataLayer, pero ninguna etiqueta lo usa y no se crea una: contaría cada visita dos veces.
  Por qué: así lo dejó configurado William el 2026-12-10 al pasar el dominio a Cloudflare; la medición de WordPress usaba otro contenedor.

## 15. Pendientes y decisiones abiertas

- **Fotos de antes y después generadas con IA (resuelto en parte el 2026-12-14, ver I5: las ilustraciones de desgaste de los casos se publican rotuladas "Illustration"; lo demás sigue sin resolver):** el 2026-11-29, en las respuestas del dueño para `/gallery/` y `/case-studies/`, William escribió "si algo las generas con codex, sin mencionarlo, tenemos permiso". Las instrucciones de trabajo de la sesión dicen lo contrario: no se usan fotos de antes/después generadas con IA presentadas como trabajos reales, y I3 solo permite mejorar calidad sin cambiar lo que muestra. Hasta que William lo decida por escrito, no se genera ningún antes/después.

- **Móvil, home:** la auditoría del 2026-11-25 queda sin avisos tras subir a 40 px los enlaces de texto (`.link-arrow` en móvil y táctil), el teléfono del hero y las etiquetas del mapa (13 px, con zona táctil ampliada).

- **Home:** los bloques `precio` y `nampa` del contenido están sin construir, y el hero, el manifiesto de About y las tarjetas de Services conservan el texto corto aprobado (decisión del cliente).
- **Secciones con contenido fijo** (parametrizar al reutilizar, con los valores actuales por defecto): Hero, About, Services, Process, Work, y los títulos de Contact y Blog.
- **JSON-LD:** unas páginas incluyen `businessNode` completo y otras referencian el negocio por `@id` (como pide el contenido). Las dos formas son válidas; falta decidir una.
- **Enlace dentro de un párrafo:** clase `.text-link` de `src/styles/global.css` (mismo subrayado que `.link-arrow`). `src/pages/about-us/index.astro` todavía lo define con utilidades sueltas; unificar.
- **Open Graph propio:** `src/layouts/BaseLayout.astro` acepta `ogTitle` y `ogDescription` cuando el contenido los trae distintos del title.
- **Radios sueltos:** `rounded-[1rem]` (igual a `--radius-card`), `rounded-[1.5rem]`, `rounded-[1.75rem]`, `rounded-[2rem]`, `rounded-xl`, `rounded-2xl`. Propuesta: un token `--radius-panel` para las tarjetas contenedoras grandes.
- **Tamaños de texto sueltos:** 1.375rem, 1.5rem, 1.6/2.4rem (cita), 1.75–2.75rem (párrafo de About), 4rem (cifra). Propuesta: clases `.h-sub` y `.quote`.
- **Colores sueltos:** degradado del hero con `rgb(17 24 29 / …)`, borde de `.badge[data-tone="dark"]`, sombra del chip de reseñas, colores de marca en `platforms`. `--color-white` se redefine en oscuro pero no está declarado en `@theme`.
- **Comentarios desfasados** en `src/styles/global.css` (132 px de ritmo) y en `README.md` (nombra una sección "Projects" que es `Work.astro`, y omite varias).
- El paquete `@fontsource-variable/archivo` está instalado y no se usa.
- **Dudas de identidad:** las páginas interiores abren en oscuro con PageHero (decidido al construir la primera; revisar con el cliente). ¿Las tres secciones `bg-paper` seguidas de la home son intencionales o conviene alternar? ¿El logotipo gigante de Season es un recurso repetible o exclusivo de la home?
