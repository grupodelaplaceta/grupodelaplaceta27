// Genera la web estática en /dist (es, ca, en). Sin dependencias: node build.mjs
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pages, ui } from './src/content.mjs';

const SITE = (process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://www.laplaceta.org')).replace(/\/$/, '');
const LANGS = ['es', 'ca', 'en'];
const path = (lang, slug) => (lang === 'es' ? '' : `/${lang}`) + (slug ? `/${slug}` : '') || '/';

rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
writeFileSync('dist/styles.css', readFileSync('src/styles.css'));

for (const lang of LANGS) {
  // t('es', 'ca', 'en') devuelve el texto del idioma actual
  const t = (...v) => v[LANGS.indexOf(lang)];
  const url = slug => path(lang, slug);
  const u = ui(t, url);
  for (const page of pages(t, url)) {
    const { slug, title, desc, body } = page;
    const nav = u.nav.map(([s, label]) => `<a href="${url(s)}"${s === slug ? ' aria-current="page"' : ''}>${label}</a>`).join('');
    const alternates = LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${path(l, slug)}">`).join('');
    const fullTitle = slug ? `${title} · Grupo de La Placeta` : title;
    const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${desc}">
${slug === '404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${url(slug)}">${alternates}<link rel="alternate" hreflang="x-default" href="${SITE}${path('es', slug)}">`}
<meta property="og:type" content="website"><meta property="og:title" content="${fullTitle}"><meta property="og:description" content="${desc}">
<meta property="og:url" content="${SITE}${url(slug)}"><meta property="og:image" content="${SITE}/img/og.png"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#250e62">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/sora-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<script src="/js.js"></script>
<script src="/app.js" defer></script>
${slug ? '' : `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'NGO', name: 'Grupo de La Placeta', url: SITE, taxID: 'G27566900', email: 'junta@laplaceta.org', address: { '@type': 'PostalAddress', addressLocality: 'Tarragona', addressCountry: 'ES' } })}</script>`}
</head>
<body>
<a class="skip" href="#main">${u.skip}</a>
<header><div class="wrap nav">
<a class="brand" href="${url('')}"><img src="/img/logo-main.webp" width="600" height="247" alt="Grupo de La Placeta"></a>
<nav class="menu" id="menu" aria-label="${u.main}">${nav}</nav>
<nav class="langs" aria-label="${u.language}">${LANGS.map(l => `<a href="${path(l, slug === '404' ? '' : slug)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`).join('')}</nav>
<button id="menuBtn" type="button" aria-expanded="false" aria-controls="menu">${u.menu}</button>
</div></header>
<main id="main">${body}</main>
${u.footer}
</body>
</html>`;
    const file = slug === '404' ? `dist${lang === 'es' ? '' : '/' + lang}/404.html`
      : `dist${lang === 'es' ? '' : '/' + lang}${slug ? '/' + slug : '/index'}.html`;
    // /ca y /en se sirven desde ca.html y en.html (cleanUrls)
    const out = !slug && lang !== 'es' ? `dist/${lang}.html` : file;
    mkdirSync(out.slice(0, out.lastIndexOf('/')), { recursive: true });
    writeFileSync(out, html);
  }
}

const slugs = pages(() => '', () => '').map(p => p.slug).filter(s => s !== '404');
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${LANGS.flatMap(l => slugs.map(s => `<url><loc>${SITE}${path(l, s)}</loc></url>`)).join('')}</urlset>`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`OK: ${slugs.length * LANGS.length} páginas en dist/ (${SITE})`);
