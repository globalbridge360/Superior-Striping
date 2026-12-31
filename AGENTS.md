## Diseño y páginas nuevas

Antes de crear o modificar una página, lee `DESIGN.md` completo. Es la fuente de verdad del diseño:
tokens, catálogo de secciones, tratamientos, receta de página y reglas del cliente (sección 14, "Reglas del cliente").
No uses valores sueltos donde hay token, no inventes contenido y no añadas librerías de animación.
El texto visible del sitio va en inglés.
La home es la referencia visual de todo el sitio: un patrón nuevo se resuelve como lo resuelve la home y cada página se compara lado a lado con ella a 1440, 1920 y 2560 antes de darla por buena (§14, D1).

Antes de entregar una página nueva o una sección cambiada, pasa la lista "Antes de dar una página por terminada" del principio de `DESIGN.md` §14. Las reglas que más se rompen sin darse cuenta:

- **No inventes datos:** ni trabajos, cifras, fechas, reseñas ni licencias; un `[[PENDIENTE]]` nunca se publica y los hechos confirmados (misionero, BBB A+, McCall, #1) no se tocan (T1, T2).
- **Precios:** nunca un precio único como tarifa; siempre rango, la condición que lo mueve y "quoted on site" (T3).
- **No envíes el formulario de presupuesto real** en pruebas, ni en local ni en producción: le llega a Scott como presupuesto de verdad (R2).
- **Copy:** todo texto publicable, microcopy incluido, pasa por `marketing-skills:copywriting` y después por `humanizer:humanizer`; revisar a mano no cuenta (T5).
- **Revisión en pantalla ancha:** capturas a 1920×1080, 2560×1440, 1440×900 y 390×844, miradas a ojo; medir no basta (R1).
- **Lo aprobado no se cambia sin preguntar:** antes de rehacer una sección que William ya vio y aprobó, pregunta (P1).
- **Publicar solo con permiso:** commit a `main`, push, deploy o Search Console, solo con el visto bueno de William para ese cambio (P3). Única excepción, con fecha de fin: la línea siguiente.
- **P3-E · ACTIVE · repo 1474637692 · 2027-01-02T00:00:00Z · 2027-02-01T00:00:00Z**
  Única excepción a P3. El sistema de Heatmap360 puede publicar sin preguntar solo el título y la descripción de
  entradas del blog que ya existen (`src/content/posts/`): hasta 4 cambios en 30 días y uno al día en todo el sitio,
  con 24 horas para que William diga que no en el panel. Precios, cifras, fechas y promesas solo si la página ya los dice.
  Cada cambio pasa por PR, controles completos y revisión independiente. Todo lo demás sigue necesitando su visto bueno.
  Caduca sola en la segunda fecha. William la anula antes borrando la primera línea aquí o en el otro archivo de reglas.
- **Analítica:** no añadas scripts de GA ni de GTM a ninguna página; todo va por el contenedor de GTM (A1).

Cada indicación nueva del cliente o de William se anota como regla en `DESIGN.md` §14 en el mismo cambio que la corrige, en su grupo y con código propio (P2).

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
