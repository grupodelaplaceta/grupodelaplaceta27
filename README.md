# Web del Grupo de La Placeta

Web estática en castellano, catalán e inglés. Sin dependencias.

## Publicar en Vercel
- **Con GitHub:** sube esta carpeta a un repositorio e impórtalo en Vercel. `vercel.json` ya lo configura todo.
- **Con la terminal:** `npx vercel --prod` dentro de la carpeta.

Opcional: define la variable `SITE_URL` con el dominio definitivo (canonical, sitemap y redes).

## Alta en PlacetaID
El formulario envía el alta a `POST /api/public/register` de PlacetaID. Necesita:
1. PlacetaID desplegado con la ruta de alta (parche `placetaid-alta.patch`, que se aplica en su repositorio).
2. En PlacetaID, `PLACETAID_V27_REGISTRATION_ORIGINS` con el dominio exacto de esta web.
3. Si PlacetaID usa otro dominio: variable `PLACETAID_URL` aquí y `connect-src` en `vercel.json`.

## Editar
- Textos y páginas: `src/content.mjs` (cada texto va como `t('es', 'ca', 'en')`).
- Estilos: `src/styles.css`.
- Compilar en local: `node build.mjs` (resultado en `dist/`).
