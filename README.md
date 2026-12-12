# Web del Grupo de La Placeta (laplaceta.org 2027)

Sitio estático (HTML/CSS/JS sin build ni dependencias) en `site/`. Vercel lo sirve tal cual (`outputDirectory: site`). Ver `LEEME-DESPLIEGUE.md`.

- Alta: `POST /api/public/register` de PlacetaID (`PID` en `site/js/site.js`; origen permitido en PlacetaID y `connect-src` en `vercel.json`).
- Dominio SEO: `https://www.laplaceta.org` (canonical, sitemap, robots).
