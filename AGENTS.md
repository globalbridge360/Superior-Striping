## Diseño y páginas nuevas

Antes de crear o modificar una página, lee `DESIGN.md` completo. Es la fuente de verdad del diseño:
tokens, catálogo de secciones, tratamientos, receta de página y reglas del cliente (sección 14, "Reglas del cliente").
No uses valores sueltos donde hay token, no inventes contenido y no añadas librerías de animación.
El texto visible del sitio va en inglés.
La home es la referencia visual de todo el sitio: un patrón nuevo se resuelve como lo resuelve la home y cada página se compara lado a lado con ella a 1440, 1920 y 2560 antes de darla por buena.
Cada indicación nueva del cliente o de William se anota como regla en `DESIGN.md` §14 en el mismo cambio que la corrige.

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
