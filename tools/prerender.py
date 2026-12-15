#!/usr/bin/env python3
"""Genera las páginas estáticas compartibles (noticia-*, proyecto-*, album-*, ambito-*) y el sitemap.
Uso: python3 tools/prerender.py <carpeta_site>   (requiere: pip install playwright && playwright install chromium)
Cada página es la página base con su <head> SEO propio (title, description, Open Graph, Twitter, canonical, JSON-LD)
y el contenido ya renderizado para buscadores; la app lo vuelve a pintar al cargar."""
import asyncio,re,sys,json,os,glob
from playwright.async_api import async_playwright
SITE=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else "site"); ORIGIN="https://www.laplaceta.org"
def data():
    import subprocess
    js="const w={};require('vm').runInNewContext(require('fs').readFileSync(process.argv[1],'utf8'),{window:w,localStorage:{}});console.log(JSON.stringify({news:w.LP.NEWS.map(n=>({id:n.id,date:n.date,og:n.og||''})),alb:w.LP.ALB.map(a=>({id:a.id,date:a.date,og:a.og||''})),proj:w.LP.PROJ.map(p=>p.s)}))"
    return json.loads(subprocess.check_output(["node","-e",js,SITE+"/js/data.js"]))
D=data()
routes=[("noticias.html","noticia-"+n["id"],"noticia-"+n["id"],n["date"]) for n in D["news"]]
routes+=[("proyecto.html","proyecto-"+s,s,None) for s in D["proj"] if s!="placetaid"]
routes+=[("galeria.html","album-"+a["id"],"album-"+a["id"],a["date"]) for a in D["alb"]]
routes+=[("plan-2027.html","ambito-%02d"%i,"ambito-%02d"%i,None) for i in range(1,28)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={"width":1280,"height":900},locale="es-ES")
        for base,name,hash_,_ in routes:
            pg=await ctx.new_page()
            await pg.goto(f"file://{SITE}/{base}#{hash_}"); await pg.wait_for_timeout(700)
            head=await pg.evaluate("document.head.innerHTML"); hd=await pg.evaluate("document.getElementById('hd').innerHTML"); mn=await pg.evaluate("document.getElementById('main').innerHTML"); ft=await pg.evaluate("document.getElementById('ft').innerHTML")
            page=await pg.evaluate("document.body.dataset.page"); await pg.close()
            url=f"{ORIGIN}/{name}.html"
            head=re.sub(r'<link rel="canonical" href="[^"]*">',f'<link rel="canonical" href="{url}">',head)
            head=re.sub(r'<link rel="alternate" hreflang="([^"]*)" href="[^"]*">',lambda m:f'<link rel="alternate" hreflang="{m.group(1)}" href="{url}">',head)
            head=re.sub(r'<meta property="og:url" content="[^"]*">',f'<meta property="og:url" content="{url}">',head)
            head=head.replace('<script src="js/route.js"></script>','')
            html=f'<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="lp-route" content="#{hash_}">{head.replace("<meta charset=\"utf-8\">","")}</head><body data-page="{page}">\n<a class="skip" href="#main">Ir al contenido</a>\n<header class="top" id="hd">{hd}</header>\n<main id="main">{mn}</main>\n<footer class="foot" id="ft">{ft}</footer>\n<script src="js/route.js"></script><script src="js/data.js"></script><script src="js/oldsite.js"></script><script src="js/site.js"></script>\n</body></html>'
            open(f"{SITE}/{name}.html","w").write(html)
        await b.close()
asyncio.run(main())
# sitemap
base=[("",1.0,"weekly"),("plan-2027.html",.9,"weekly"),("noticias.html",.9,"daily"),("galeria.html",.7,"weekly"),("contenidos.html",.7,"weekly"),("asociacion.html",.7,"monthly"),("documentos.html",.6,"monthly"),("placetaid.html",.8,"monthly"),("proyecto.html",.7,"monthly"),("transparencia.html",.6,"weekly"),("colabora.html",.6,"monthly"),("aviso-legal.html",.3,"yearly"),("privacidad.html",.3,"yearly"),("cookies.html",.3,"yearly"),("creditos.html",.2,"yearly")]
import datetime
today=datetime.date.today().isoformat(); out=['<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">']
def u(path,pri,fr,lm,img=None):
    s=f"<url><loc>{ORIGIN}/{path}</loc><lastmod>{lm}</lastmod><changefreq>{fr}</changefreq><priority>{pri}</priority>"
    if img:s+=f"<image:image><image:loc>{ORIGIN}/{img}</image:loc></image:image>"
    out.append(s+"</url>")
for p,pri,fr in base:u(p,pri,fr,today)
ogs={("noticia-"+n["id"]):n["og"] for n in D["news"]};ogs.update({("album-"+a["id"]):a["og"] for a in D["alb"]})
for base_,name,_,dt in routes:u(name+".html",.8 if name.startswith("noticia") else .5,"monthly",dt or today,ogs.get(name) or None)
out.append("</urlset>");open(SITE+"/sitemap.xml","w").write("\n".join(out))
print(len(routes),"páginas generadas")
