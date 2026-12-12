# laplaceta.org 2027 · paquete listo para publicar

Sitio estático (HTML/CSS/JS, sin build ni dependencias). Subir el contenido de esta carpeta a la raíz del hosting.

## Antes de publicar (decisión humana)
1. **Dominio**: `sitemap.xml`, `robots.txt` y las etiquetas canonical/OG asumen `https://www.laplaceta.org`. Cambiar si el dominio final es otro.
2. **HTTPS** obligatorio (el alta cifra el DNI en el navegador y llama a PlacetaID).
3. **PlacetaID**: el alta usa `https://placetaid-web-plan2027.vercel.app`. Sustituir por la URL de producción en `js/site.js` (constante `PID`) y permitir el origen del nuevo dominio (CORS) en PlacetaID.
4. **APIs públicas** (rama `feat/api-publica-cursos` de PlacetaEDU y `feat/api-publica-transparencia` de PlacetaONE): pendientes de fusionar; la migración 0123 de PlacetaONE no está aplicada.
5. **Contenido pendiente**: Código normativo interno (aparece como "Próximamente"), miniaturas de vídeos (`img/vod/<id>.jpg`), fotos de otras noticias, apellido de Salma (Estatutos: "El Harrak"; web: "El Jarrak").
6. Si hay CSP en el hosting, permitir imágenes/iframes de YouTube, `one.laplaceta.org` y PlacetaID.
7. Enrutado: las páginas de proyecto, noticia y álbum usan `#hash`; no se indexan individualmente.
