# AROCENA A LA MESA

Landing page editorial interactiva de alta fidelidad para **AROCENA A LA MESA** (*"El arte también se saborea"*), diseñada a partir de `PRD_Arocena_a_la_Mesa.md`.

## Estructura del proyecto

- `index.html` — Estructura semántica de las 11 secciones editoriales y modales.
- `css/`
  - `tokens.css` — Paleta curatorial oficial (`#171717`, `#54242C`, `#D7C5A5`, `#E9E5DC`, `#A6A078`) y escalas tipográficas.
  - `base.css` — Tipografía, temas alternados, botones, badges y animaciones de entrada.
  - `sections.css` — Diseño editorial por sección y responsive.
  - `modals.css` — Vista inmersiva de detalle de experiencia, menú de degustación y submodal «Descubrir platillo».
- `js/`
  - `app.js` — Orquestación principal, navegación, filtros y revelación editorial.
  - `data/` — Catálogo de ediciones y menús únicos por cena (`editions.js`), perfiles demostrativos de chefs (`chefs.js`), opciones del configurador de postres (`dessertBuilder.js`) y datos de temporadas/espacio/operación (`seasonsAndSpace.js`).
  - `components/` — Configurador visual «Crea tu propia obra» (`dessertCanvas.js`), modal de edición y menús (`editionModal.js`) y simulador de boletos/registro de interés (`bookingSimulator.js`).
  - `repositories/arocenaRepo.js` — Capa de datos desacoplada preparada para conectarse a Supabase.
- `assets/images/` — Fotografía editorial curatorial generada para cada sección y edición.
- `supabase/schema.sql` — Esquema PostgreSQL con tablas (`chefs`, `editions`, `menu_items`, `interest_registrations`), índices y políticas RLS listas para Supabase.

## Cómo visualizar localmente

Desde esta carpeta, ejecuta en tu terminal:

```bash
ruby server.rb
```

Luego abre `http://localhost:8090` en tu navegador.

## Conexión futura con Supabase

1. Ejecuta el archivo `supabase/schema.sql` en el SQL Editor de tu proyecto en Supabase.
2. En `js/repositories/arocenaRepo.js`, activa `SUPABASE_CONFIG.enabled = true` y agrega tu `url` y `anonKey`.
3. La aplicación puede desplegarse directamente como sitio estático en Vercel sin paso de compilación.
