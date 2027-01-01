/* Grupo de La Placeta · lógica compartida. Pinta cabecera, pie y el contenido de cada página. */
(function(){
const D=window.LP,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let lang="es";
try{lang=localStorage.getItem("lp-lang")||""}catch(e){}
if(!D.T[lang])lang="es";
const tr=(a,b,c)=>lang=="ca"?b:lang=="en"?c:a;
const t=k=>D.T[lang][k]??D.T.es[k]??k;
const L=o=>o?(o[lang]??o.es):"";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pad=n=>String(n+1).padStart(2,"0");
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const ico=(n,c="")=>`<span class="ico ${c}" aria-hidden="true"><svg viewBox="0 0 24 24">${D.ICONS[n]}</svg></span>`;
const aico=(k,c="")=>ico(D.AREAS[k].i,c);
const fmt=d=>new Date(d+"T12:00:00").toLocaleDateString(lang,{day:"numeric",month:"long",year:"numeric"});
const page=document.body.dataset.page;
const rail=(inner,label,cls="")=>`<div class="railw"><button class="rb prev" aria-label="←" data-d="-1">${ico("chevl")}</button><div class="rail ${cls}" tabindex="0" role="region" aria-label="${esc(label)}">${inner}</div><button class="rb next" aria-label="→" data-d="1">${ico("chev")}</button></div>`;
function wireRails(r=document){$$(".railw",r).forEach(w=>{const rl=$(".rail",w);w.querySelectorAll(".rb").forEach(b=>b.onclick=()=>rl.scrollBy({left:+b.dataset.d*rl.clientWidth*.85,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"}));
 const up=()=>{w.classList.toggle("at0",rl.scrollLeft<4);w.classList.toggle("atN",rl.scrollLeft+rl.clientWidth>=rl.scrollWidth-4)};rl.addEventListener("scroll",up,{passive:true});up()})}
const main=()=>$("#main");


/* ---------- contenido migrado de la web anterior ---------- */
const LX=(slug)=>{const X=window.LPX||{};return (X[lang]&&X[lang][slug])||(X.es&&X.es[slug])||null};
const ROUTE={junior:"proyecto-junior.html",nexe:"proyecto-nexe.html",banco:"proyecto-banco.html",placetaedu:"proyecto-placetaedu.html",placetaid:"placetaid.html",asociacion:"asociacion.html",colabora:"colabora.html",contenidos:"contenidos.html",proyectos:"proyecto.html",privacidad:"documentos.html#aceptar","aviso-legal":"documentos.html#aceptar"};
const href=h=>{if(!h)return"";if(h==="#alta")return"placetaid.html#alta";if(h[0]!=="@")return h;const [a,b]=h.slice(1).split("#");return(ROUTE[a]||a)+(b?"#"+b:"")};
function storyHtml(sec){const it=[];
 (sec.paras||[]).forEach(p=>it.push(`<p>${p}</p>`));
 (sec.prose||[]).forEach(x=>it.push(`<h3>${x.h}</h3><p>${x.p}</p>`));
 (sec.cards||[]).forEach(c=>it.push(`<h3>${esc(c.title)}</h3>${c.text?`<p>${esc(c.text)}${c.href?` <a href="${href(c.href)}" rel="noopener">${esc(c.more||"→")} →</a>`:""}</p>`:""}`));
 const f=(sec.facts||[]).length?`<ul class="sfacts">${sec.facts.map(x=>`<li><small>${esc(x[0])}</small><b>${esc(x[1])}</b></li>`).join("")}</ul>`:"";
 const nt=sec.note?`<p class="noticebox">${ico("shield","m")}<span>${esc(sec.note)}</span></p>`:"";
 return `<section class="sec tight story"><div class="wrap sw"><h2>${esc(sec.h)}</h2><div class="sb">${it.join("")}${f}${nt}</div></div></section>`}
function secHtml(sec,st){if(st&&sec.h&&!(sec.band))return storyHtml(sec);let o="";
 if(sec.prose&&sec.prose.length)o+=`<div class="prose legalp">${sec.prose.map(x=>`<h3${x.id?` id="${x.id}"`:""}>${x.h}</h3><p>${x.p}</p>`).join("")}</div>`;
 if(sec.paras)o+=`<div class="prose">${sec.paras.map(x=>`<p>${x}</p>`).join("")}</div>`;
 if(sec.cards&&sec.cards.length)o+=`<div class="grid${sec.cards.length==2?" g2":""}">${sec.cards.map(c=>{const e=c.href?"a":"article";return `<${e} class="card tile"${c.href?` href="${href(c.href)}" rel="noopener"`:""}>${c.tag?`<span class="pill">${esc(c.tag)}</span>`:""}<h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>${c.more?`<span class="go">${esc(c.more)} →</span>`:""}</${e}>`}).join("")}</div>`;
 if(sec.facts&&sec.facts.length)o+=`<div class="facts4">${sec.facts.map(f=>`<div class="fact"><small>${esc(f[0])}</small><b>${esc(f[1])}</b></div>`).join("")}</div>`;
 if(sec.note)o+=`<p class="noticebox">${ico("shield","m")}<span>${esc(sec.note)}</span></p>`;
 return o?`<section class="sec tight"><div class="wrap">${sec.h?`<div class="sechead"><div><h2>${esc(sec.h)}</h2></div></div>`:""}${o}</div></section>`:""}

/* ---------- cabecera y pie ---------- */
function header(){
 const nav=[["proy",page=="home"?"#proyectos":"index.html#proyectos","","home"],["plan","plan-2027.html","plan","plan"],["news","noticias.html","news","news"],["vod","contenidos.html","vod","play"]],
 more=[["gal","galeria.html","gal","photo"],["docN","documentos.html","docs","doc"],["trans","transparencia.html","trans","shield"],["aso","asociacion.html","aso","people"],["col","colabora.html","colabora","hands"]],
 mAct=more.some(n=>n[2]==page),lk=n=>`<a href="${n[1]}"${n[2]==page?' aria-current="page"':""}>${ico(n[3],"s")}<span class="lbl">${t(n[0])}</span></a>`;
 $("#hd").innerHTML=`<div class="wrap in"><a class="brand" href="index.html" aria-label="Grupo de La Placeta"><img src="img/logo-claro.png" alt="Grupo de La Placeta · Plan 2027" width="526" height="571"></a>
 <nav class="nav" id="nv" aria-label="${t("menu")}"><span class="nbar" aria-hidden="true"></span>${nav.map(lk).join("")}<div class="mm${mAct?" cur":""}"><button type="button" class="mmb" aria-expanded="false" aria-haspopup="true"><span>${t("more")}</span><i></i></button><div class="sub">${more.map(lk).join("")}</div></div><div class="dx"><a class="btn big" href="placetaid.html#alta">${ico("id","s")}${t("altaB")}</a><a class="dxm" href="mailto:junta@laplaceta.org">junta@laplaceta.org</a></div></nav>
 <div class="tools"><a class="alta" href="placetaid.html#alta">${ico("id","s")}<span>${t("altaS")}</span></a>
 <div class="lang" role="group" aria-label="${t("lang")}">${["es","ca","en"].map(l=>`<button data-lang="${l}" aria-pressed="${l==lang}" lang="${l}">${l.toUpperCase()}</button>`).join("")}</div>
 <button class="burger" id="bg" aria-expanded="false" aria-controls="nv" aria-label="${t("menu")}"><i></i><i></i><i></i></button></div></div>`;
 const mm=$(".mm"),mb=$(".mmb");mb.onclick=e=>{e.stopPropagation();const o=mm.classList.toggle("open");mb.setAttribute("aria-expanded",o)};document.addEventListener("click",e=>{if(!mm.contains(e.target)){mm.classList.remove("open");mb.setAttribute("aria-expanded",false)}});mm.addEventListener("keydown",e=>{if(e.key=="Escape"){mm.classList.remove("open");mb.focus()}});
 $("#bg").onclick=e=>{const o=$("#nv").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o);document.body.classList.toggle("navopen",o)};
 document.body.classList.remove("navopen");
 $$("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;try{localStorage.setItem("lp-lang",lang)}catch(e){}render()});
 const nv=$("#nv"),bar=$(".nbar",nv),mv=a=>{if(innerWidth<=1100||!a){bar.style.opacity=0;return}bar.style.opacity=1;bar.style.width=a.offsetWidth+"px";bar.style.transform="translateX("+a.offsetLeft+"px)"};
 const cur=()=>$("[aria-current]",nv);requestAnimationFrame(()=>mv(cur()));
 $$(".nav>a",nv).forEach(a=>{a.addEventListener("pointerenter",()=>mv(a));a.addEventListener("focus",()=>mv(a))});nv.addEventListener("pointerleave",()=>mv(cur()));
 if(!window._sc){window._sc=1;const f=()=>document.body.classList.toggle("scrolled",scrollY>24);addEventListener("scroll",f,{passive:true});f()}
}
function footer(){
 $("#ft").innerHTML=`<div class="wrap"><div class="fcta"><div><h3>${t("altaT")}</h3><p>${t("altaP")}</p></div><a class="btn big" href="placetaid.html#alta">${ico("id","s")}${t("altaB")}</a></div>
 <div class="cols"><div class="fb"><img src="img/logo-claro.png" alt="Grupo de La Placeta · Plan 2027" width="526" height="571"><p>${t("asoP")}</p><p class="fmail"><a href="mailto:junta@laplaceta.org">${ico("mail","xs")}junta@laplaceta.org</a></p></div>
 <div><h4>${t("fP")}</h4><ul class="fl">${D.PROJ.map(p=>`<li><a href="${p.s=="placetaid"?"placetaid.html":"proyecto-"+p.s+".html"}">${p.n}</a></li>`).join("")}</ul></div>
 <div><h4>${tr("Explora","Explora","Explore")}</h4><ul class="fl"><li><a href="plan-2027.html">${t("plan")}</a></li><li><a href="noticias.html">${t("news")}</a></li><li><a href="contenidos.html">${t("vod")}</a></li><li><a href="galeria.html">${t("gal")}</a></li><li><a href="asociacion.html">${t("aso")}</a></li></ul></div>
 <div><h4>${t("fG")}</h4><ul class="fl"><li><a href="placetaid.html#alta">${t("alta")}</a></li><li><a href="documentos.html">${t("docN")}</a></li><li><a href="transparencia.html">${t("trans")}</a></li><li><a href="colabora.html">${t("col")}</a></li></ul></div></div>
 <div class="fbar"><p class="legalline">${t("rights")}</p><ul class="flegal">${["aviso","priv","cook","cred"].map(k=>`<li><a class="lk" href="${LP_PAGE[k]}">${t(k)}</a></li>`).join("")}</ul><button class="totop" id="tt" aria-label="↑">${ico("chev","s")}</button></div></div>`;
 $("#tt").onclick=()=>scrollTo({top:0,behavior:"smooth"});
}
function dlg(cls=""){let d=$("#dlg");if(!d){d=document.createElement("dialog");d.id="dlg";document.body.appendChild(d)}d.className="dlg "+cls;d.onclose=null;d.onkeydown=null;d.onclick=e=>{if(e.target==d)d.close()};return d}
function legal(k){const d=dlg("legal");let title,body;
 const pv=LX("privacidad"),av=LX("aviso-legal"),P=(pv&&pv.sections.flatMap(x=>x.prose))||[];
 if(k=="priv"&&pv){title=pv.title;body=P.filter(x=>x.id!="cookies").map(x=>`<h3>${x.h}</h3><p>${x.p}</p>`).join("")}
 else if(k=="cook"&&pv){const c=P.find(x=>x.id=="cookies");title=c.h;body=`<p>${c.p}</p>`}
 else if(k=="aviso"&&av){title=av.title;body=av.sections.flatMap(x=>x.prose).map(x=>`<h3>${x.h}</h3><p>${x.p}</p>`).join("")}
 else{const l=D.LEGAL[k];title=l[0];body=l[1]}
 d.innerHTML=`<button class="x" aria-label="${t("close")}"  data-close="1">✕</button><div class="din"><h2>${title}</h2>${body}</div>`;d.showModal()}

/* ---------- portada ---------- */
function altaBand(){return `<section class="sec tight"><div class="wrap"><div class="altab"><div class="seal sm" aria-hidden="true"></div><div><span class="kick">PlacetaID</span><h2>${t("altaT")}</h2><p>${t("altaP")}</p><p class="acc2"><a href="documentos.html#aceptar">${t("aceptas")} →</a></p></div><a class="btn big" href="placetaid.html#alta">${ico("id","s")}${t("altaB")}</a></div></div></section>`}
function home(){
 const sorted=[...D.NEWS].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3);
 const cnt=D.AREAS.map((_,k)=>D.PLAN_AREA.filter(x=>x==k).length);
 main().innerHTML=`
 <section class="hero"><i class="dots d1"></i><i class="dots d2"></i><i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i><div class="wrap in"><div><h1 class="rise r1">${t("h1")}</h1><p class="lead rise r2">${t("lead")}</p>
  <div class="cta rise r3"><a class="btn acc" href="placetaid.html#alta">${ico("id","s")}${t("altaB")}</a><a class="btn ghost" href="plan-2027.html">${ico("plan","s")}${t("ctaPlan")}</a></div></div>
  <div class="seal rise r2" id="sl"><img src="img/logo-claro.png" alt="Grupo de La Placeta · Plan 2027" width="526" height="571"></div></div></section>
 <section class="sec tight"><div class="wrap"><div class="sechead"><div><span class="kick">${ico("news","xs")}${t("news")}</span><h2>${t("newsT")}</h2></div><a class="more" href="noticias.html">${t("all")} →</a></div>
  <div class="news homen">${sorted.slice(0,3).map(n=>newsCard(n)).join("")}</div></div></section>
 ${altaBand()}
 <section class="sec alt tight" id="proyectos"><div class="wrap"><div class="sechead"><div><span class="kick">${ico("home","xs")}${t("proy")}</span><h2>${t("projT")}</h2></div></div>
  <div class="grid projg">${D.PROJ.map(p=>`<a class="card pc" href="${p.s=="placetaid"?"placetaid.html":"proyecto-"+p.s+".html"}"><span class="row">${pmark(p)}<span class="pill">${L(p.c)}</span></span><h3>${p.n}</h3><p>${L(p.d)}</p><span class="go">${t("enter")}</span></a>`).join("")}</div></div></section>
 <section class="sec tight"><div class="wrap"><div class="sechead"><div><span class="kick">${ico("photo","xs")}${t("gal")}</span><h2>${t("galT")}</h2></div><a class="more" href="galeria.html">${t("allF")} →</a></div>
  ${rail(D.ALB.map(albumCard).join(""),t("galT"),"albr")}</div></section>
 <section class="sec dark tight"><div class="wrap"><div class="sechead"><div><span class="kick">${ico("play","xs")}${t("vod")}</span><h2>${t("vodT")}</h2></div><a class="more" href="contenidos.html">${t("vodAll")} →</a></div>
  ${rail(vodCards(),t("vodT"),"vodr")}</div></section>
 <section class="planhero"><i class="dots d1"></i><div class="wrap plan-t"><div class="pt1"><span class="kick">${ico("plan","xs")}${t("planK")}</span><h2>${t("planT")}</h2><p class="lead">${t("planP")}</p>
  <ul class="areas">${D.AREAS.map((a,k)=>`<li>${aico(k,"sm")}<span>${L(a)}<small>${cnt[k]} ${t("nAreas")}</small></span></li>`).join("")}</ul><a class="btn big" href="plan-2027.html">${ico("plan","s")}${t("planCta")}</a></div>
  <div class="orbit27" aria-hidden="true"><i class="ring r1"></i><i class="ring r2"></i><div class="core"><span class="n27" data-n="27">27</span></div><div class="orb-spin">${D.AREAS.map((a,k)=>`<span class="it" style="--a:${k*60}deg">${aico(k,"m")}</span>`).join("")}</div></div></div></section>
 <section class="sec tight"><div class="wrap colb"><div><span class="kick">${t("col")}</span><h2>${t("colT")}</h2><p>${t("colP")}</p></div><a class="btn" href="colabora.html">${ico("hands","s")}${t("colCta")}</a></div></section>`;
 document.title="Grupo de La Placeta";
 wireRails();hero();thumbs();count();reveal();
}
function reveal(){const q=$$(".card,.nitem,.album,.sechead,.vcard,.box,.altab,.areas li,.stile,.eplist li,.chain li,.fact,.accb,.orbit27");if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -4% 0px"});
 q.forEach((el,i)=>{el.classList.add("rv");el.style.setProperty("--d",(i%6)*70+"ms");io.observe(el)})}
function count(){$$("[data-n]").forEach(el=>{const n=+el.dataset.n;if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;let st=null;const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();const f=ts=>{st=st||ts;const p=Math.min(1,(ts-st)/1400);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)});io.observe(el)})}
function hero(){const sl=$("#sl");if(!sl||matchMedia("(prefers-reduced-motion:reduce)").matches||!matchMedia("(pointer:fine)").matches)return;const h=$(".hero");
 h.addEventListener("pointermove",e=>{const r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;h.style.setProperty("--px",(x*22).toFixed(1)+"px");h.style.setProperty("--py",(y*16).toFixed(1)+"px")},{passive:true})}
/* ---------- galería ---------- */
const PAL=["#6d28d9","#250e62","#8b5cf6","#4c1d95","#7c3aed"],RAT=[[800,600],[600,800],[800,800],[800,560],[640,800],[800,600]];
function ph(a,i){const [w,h]=RAT[(a*3+i)%RAT.length],c=PAL[(a+i)%5],c2=PAL[(a+i+2)%5],lobes=8;let p="";
 for(let k=0;k<=240;k++){const th=k/240*2*Math.PI,r=1+.07*Math.cos(lobes*th),R=Math.min(w,h)*.27*r;p+=(k?"L":"M")+(w/2+R*Math.cos(th)).toFixed(1)+" "+(h/2+R*Math.sin(th)).toFixed(1)}
 return "data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${c}"/><circle cx="${w*.9}" cy="${h*.1}" r="${Math.min(w,h)*.2}" fill="${c2}" opacity=".5"/><path d="${p}Z" fill="#fff" opacity=".9"/><text x="${w/2}" y="${h-28}" text-anchor="middle" font-family="Sora,sans-serif" font-weight="700" font-size="22" fill="#fff" opacity=".85">Foto de ejemplo ${i+1}</text></svg>`)}
const photo=(ai,i)=>{const a=D.ALB[ai],p=a.photos[i];return{src:p.src||ph(ai,i),video:p.video||"",alt:L(p.alt)||`${L(a.t)} · ${i+1}`,cap:L(p.cap)||""}};
const isEx=a=>a.photos.every(p=>!p.src);
function albumCard(a){const ai=D.ALB.indexOf(a);return `<a class="album" data-ai="${ai}" href="album-${a.id}.html"><div class="mos" role="button" tabindex="0" aria-label="${esc(L(a.t))}">${[0,1,2].map(i=>`<img src="${photo(ai,i%a.photos.length).src}" alt="" loading="lazy">`).join("")}</div><div class="tx"><h3>${L(a.t)}</h3><div class="meta"><span>${fmt(a.date)}</span><span>· ${a.photos.length} ${t("photos")}</span></div>${a.info?`<div class="meta"><span>${a.info}</span></div>`:""}</div></a>`}
function photoBtn(ai,i,lnk){const p=photo(ai,i),T=lnk?"a":"button";return `<${T} class="ph1" ${lnk?`href="album-${D.ALB[ai].id}.html"`:""} data-a="${ai}" data-i="${i}" aria-label="${esc(p.alt)}">${p.video?`<video src="${p.video}" poster="${p.src}" autoplay loop muted playsinline preload="metadata" disablepictureinpicture aria-label="${esc(p.alt)}"></video>`:`<img src="${p.src}" alt="${esc(p.alt)}" loading="lazy">`}</${T}>`}
function gallery(){
 const m=location.hash.match(/^#album-([a-z0-9-]+)$/),ai=m?D.ALB.findIndex(a=>a.id==m[1]):-1;
 document.title=t("galT")+" · Grupo de La Placeta";
 if(ai<0){main().innerHTML=`<section class="sec tight"><div class="wrap"><div class="sechead"><div><span class="kick">${ico("photo","xs")}${t("gal")}</span><h1 class="h1s">${t("galT")}</h1></div><p>${t("galP")}</p></div>
  ${D.ALB.map((a,k)=>`<div class="albrow"><div class="sechead mini"><h2><a href="album-${a.id}.html">${L(a.t)}</a></h2><span class="meta">${fmt(a.date)}${a.info?" · "+a.info:""} · ${a.photos.length} ${t("photos")}</span></div>${rail(a.photos.map((_,i)=>photoBtn(k,i)).join(""),L(a.t),"photor")}</div>`).join("")}</div></section>`}
 else{const a=D.ALB[ai];
 main().innerHTML=`<section class="sec tight"><div class="wrap"><a class="more" href="#albums" id="bk">${t("backG")}</a><div class="sechead" style="margin-top:14px"><div><span class="kick">${ico("photo","xs")}${t("albums")}</span><h1 class="h1s">${L(a.t)}</h1></div><p>${fmt(a.date)}${a.info?" · "+a.info:""} · ${a.photos.length} ${t("photos")}</p></div>
  ${isEx(a)?`<p class="tagex">${t("ex")}</p>`:""}${rail(a.photos.map((_,i)=>photoBtn(ai,i)).join(""),L(a.t),"photor big")}</div></section>`;
 $("#bk").href="galeria.html"}
 $$("button.ph1").forEach(b=>b.onclick=()=>lightbox(+b.dataset.a,+b.dataset.i));wireRails();
}
document.addEventListener("click",e=>{const cl=e.target.closest("[data-close]");if(cl){const dd=cl.closest("dialog");if(dd)dd.close()}});
document.addEventListener("error",e=>{const im=e.target;if(im&&im.tagName=="IMG"&&im.dataset.defimg&&!im.dataset.fb){im.dataset.fb=1;im.src=DEFIMG}},true);
document.addEventListener("click",e=>{const m=e.target.closest(".album .mos");if(m){e.preventDefault();lightbox(+m.closest(".album").dataset.ai,0)}});
function wireCar(){$$(".car").forEach(c=>{const r=$(".cr",c),sl=$$(".cs",c),n=sl.length,dots=$$(".cd i",c);let cur=0;
 const set=k=>{cur=k;dots.forEach((d,x)=>d.classList.toggle("on",x==k));$(".cc",c).textContent=(k+1)+" / "+n;sl.forEach((s,x)=>{const v=$("video",s);if(v){if(x==k)v.play().catch(()=>{});else v.pause()}})};
 const go=k=>{k=(k+n)%n;r.scrollTo({left:k*r.clientWidth,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});set(k)};
 r.addEventListener("scroll",()=>{const k=Math.round(r.scrollLeft/r.clientWidth);if(k!=cur&&k>=0&&k<n)set(k)},{passive:true});
 $(".cbp",c).onclick=()=>go(cur-1);$(".cbn",c).onclick=()=>go(cur+1);dots.forEach((d,x)=>d.onclick=()=>go(x));
 sl.forEach((s,x)=>s.onclick=()=>lightbox(+c.dataset.ai,x));const fb=c.closest(".actc").querySelector("[data-fl]");if(fb)fb.onclick=()=>lightbox(+c.dataset.ai,cur);
 c.tabIndex=0;c.onkeydown=e=>{if(e.key=="ArrowLeft")go(cur-1);if(e.key=="ArrowRight")go(cur+1)};set(0)})}
function lightbox(ai,i){
 const a=D.ALB[ai],n=a.photos.length;let d=$("#lb");if(d)d.remove();
 d=document.createElement("dialog");d.id="lb";d.className="lb";d.setAttribute("aria-label",L(a.t));
 d.innerHTML=`<div class="stage"><span class="ct" id="ct"></span><button class="ctl cx" aria-label="${t("close")}">✕</button><button class="ctl cp" aria-label="${t("prev")}">←</button><button class="ctl cn" aria-label="${t("next")}">→</button><figure><div id="lbm"></div><figcaption id="lbc"></figcaption></figure></div>`;
 document.body.appendChild(d);
 const go=k=>{i=(k+n)%n;const p=photo(ai,i);$("#lbm",d).innerHTML=p.video?`<video src="${p.video}" poster="${p.src}" autoplay loop muted playsinline disablepictureinpicture aria-label="${esc(p.alt)}"></video>`:`<img src="${p.src}" alt="${esc(p.alt)}">`;$("#lbc",d).textContent=p.cap||p.alt;$("#ct",d).textContent=`${i+1} / ${n}`};
 $(".cx",d).onclick=()=>d.close();$(".cp",d).onclick=()=>go(i-1);$(".cn",d).onclick=()=>go(i+1);
 d.onkeydown=e=>{if(e.key=="ArrowLeft")go(i-1);if(e.key=="ArrowRight")go(i+1)};
 let x0=null;d.onpointerdown=e=>{x0=e.clientX};d.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>50&&!e.target.closest(".ctl"))go(i+(e.clientX<x0?1:-1));x0=null};
 d.onclick=e=>{if(e.target==d||e.target.classList.contains("stage"))d.close()};
 d.onclose=()=>d.remove();go(i);d.showModal();
}

/* ---------- noticias ---------- */
let ncat="";
const mins=n=>Math.max(1,Math.round(L(n.b).join(" ").split(/\s+/).length/200));
const LP_PAGE={aviso:"aviso-legal.html",priv:"privacidad.html",cook:"cookies.html",cred:"creditos.html"};
const RO={banco:"banco",placetaedu:"edu",nexe:"nexe",placetaid:"pid"};
const pmark=p=>RO[p.s]?`<img class="plogo ros" src="img/proy/r-${RO[p.s]}.png" alt="${esc(p.n)}">`:`<img class="plogo" src="${p.img}" alt="${esc(p.n)}">`;
const DEFIMG="img/noticias/default.jpg";
const DEFCOV={src:"img/logo-claro.png",bg:"#250e62"};
function newsCard(n,i,f){return `<a class="nitem${f?" feat":""}" href="noticia-${n.id}.html"><div class="pic ph${n.img?" hasimg":""}"><span class="pcat">${esc(n.cat)}</span><img class="pimg" src="${n.img||DEFIMG}" alt="" loading="lazy" data-defimg="1"></div><div class="tx"><div class="meta"><span>${fmt(n.date)}</span><span>· ${mins(n)} ${t("min")}</span></div><h3>${L(n.t)}</h3><p>${L(n.s)}</p><span class="go">${t("read")}</span></div></a>`}
function shareBar(title){const u=encodeURIComponent(ORIGIN+"/"+staticUrl()),x=encodeURIComponent(title);
 const L2=[["WhatsApp","https://wa.me/?text="+x+"%20"+u,"M"],["Telegram","https://t.me/share/url?url="+u+"&text="+x],["X","https://twitter.com/intent/tweet?url="+u+"&text="+x],["Facebook","https://www.facebook.com/sharer/sharer.php?u="+u],["LinkedIn","https://www.linkedin.com/sharing/share-offsite/?url="+u],["Email","mailto:?subject="+x+"&body="+u]];
 return `<div class="share" role="group" aria-label="${t("share")}"><span class="sh">${ico("share","s")}${t("share")}</span>${navigator.share?`<button class="chip fill" id="nsh">${t("share")}</button>`:""}${L2.map(l=>`<a class="chip" href="${l[1]}" rel="noopener" target="_blank">${l[0]}</a>`).join("")}<button class="chip" id="cpl">${t("copyL")}</button></div>`}
function wireShare(title){const c=$("#cpl");if(c)c.onclick=async()=>{try{await navigator.clipboard.writeText(ORIGIN+"/"+staticUrl());c.textContent=t("copied")}catch(e){c.textContent=ORIGIN+"/"+staticUrl()}setTimeout(()=>c.textContent=t("copyL"),2200)};const s=$("#nsh");if(s)s.onclick=()=>navigator.share({title,url:ORIGIN+"/"+staticUrl()}).catch(()=>{})}
function news(){
 const m=location.hash.match(/^#noticia-([a-z0-9-]+)$/),all=[...D.NEWS].sort((a,b)=>b.date.localeCompare(a.date)),k=m?all.findIndex(n=>n.id==m[1]):-1;
 if(k<0){
  const cats=[...new Set(all.map(n=>n.cat))],list=all.filter(n=>!ncat||n.cat==ncat);
  document.title=t("newsT")+" · Grupo de La Placeta";
  main().innerHTML=`<section class="sec tight"><div class="wrap"><div class="sechead"><div><span class="kick">${ico("news","xs")}${t("news")}</span><h1 class="h1s">${t("newsT")}</h1></div><p>${t("newsP")}</p></div>
  <div class="chips" id="nc" role="group"><button class="chip" aria-pressed="${!ncat}" data-c="">${t("allAreas")} <small>${all.length}</small></button>${cats.map(c=>`<button class="chip" aria-pressed="${ncat==c}" data-c="${esc(c)}">${esc(c)} <small>${all.filter(n=>n.cat==c).length}</small></button>`).join("")}</div>
  <div class="news">${list.map((n,i)=>newsCard(n,i,i==0&&!ncat)).join("")}</div></div></section>`;
  $$("#nc .chip").forEach(b=>b.onclick=()=>{ncat=b.dataset.c;news()});return}
 const n=all[k],pr=all[k+1],nx=all[k-1],title=L(n.t),rel=all.filter(x=>x!==n).slice(0,3);document.title=title+" · Grupo de La Placeta";
 const cv=n.cover||DEFCOV,bn=`<img class="bimg" src="${n.img||DEFIMG}" alt="" data-defimg="1">`;const inl=x=>esc(x).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");const bp=[];L(n.b).forEach(p=>{const last=bp[bp.length-1];if(p.startsWith("## "))bp.push(`<h2>${inl(p.slice(3))}</h2>`);else if(p.startsWith("### "))bp.push(`<h3>${inl(p.slice(4))}</h3>`);else if(p.startsWith("- ")){const li=`<li>${inl(p.slice(2))}</li>`;if(last&&last.startsWith("<ul>"))bp[bp.length-1]=last.replace(/<\/ul>$/,li+"</ul>");else bp.push(`<ul>${li}</ul>`)}else if(/^\d+\. /.test(p)){const li=`<li>${inl(p.replace(/^\d+\. /,""))}</li>`;if(last&&last.startsWith("<ol>"))bp[bp.length-1]=last.replace(/<\/ol>$/,li+"</ol>");else bp.push(`<ol>${li}</ol>`)}else bp.push(`<p>${inl(p)}</p>`)});const fg=(n.imgs||[]).map(i=>`<figure class="inimg"><img src="${i.src}" alt="${esc(i.alt||"")}" loading="lazy">${i.cap?`<figcaption>${esc(L(i.cap))}</figcaption>`:""}</figure>`);bp.splice(Math.min(2,bp.length),0,...fg);
 main().innerHTML=`<article class="artpage"><div class="wrap artw"><a class="back" href="#noticias" id="bk">${t("back")}</a><div class="meta"><span class="pill">${esc(n.cat)}</span><span>${fmt(n.date)}</span><span>· ${mins(n)} ${t("min")}</span></div><h1>${title}</h1>${(()=>{const b0=norm(L(n.b)[0]||""),s0=norm(L(n.s)).slice(0,28);return b0.includes(s0)?"":`<p class="stand">${L(n.s)}</p>`})()}
  ${bn?`<figure class="banner">${bn}</figure>`:""}${shareBar(title)}<div class="body">${bp.join("")}</div>
  ${n.link?`<p class="artcta"><a class="btn acc" href="${n.link}">${n.cta?L(n.cta):n.link.startsWith("http")?t("enter"):t("planCta")}</a></p>`:""}</div>
  ${rel.length?`<div class="wrap relw"><h2 class="relh">${t("related")}</h2><div class="news">${rel.map(n=>newsCard(n)).join("")}</div></div>`:""}</article>`;
 wireShare(title);reveal();
 $("#bk").href="noticias.html";window.scrollTo(0,0);
}

/* ---------- Plan 2027 ---------- */
let area=-1,term="";
function plan(){
 const P=D.PLAN[lang],cnt=D.AREAS.map((_,k)=>D.PLAN_AREA.filter(x=>x==k).length);
 document.title=t("planH")+" · Grupo de La Placeta";
 main().innerHTML=`
 <section class="hero plan"><i class="dots d1"></i><i class="dots d2"></i><div class="wrap in"><div><h1>${t("planH")}</h1><p class="lead">${t("planLead")}</p><div class="cta"><a class="btn light" href="#ambitos">${t("planCta")}</a></div></div>
  <div class="seal"><img src="img/logo-claro.png" alt="Grupo de La Placeta · Plan 2027" width="526" height="571"></div></div></section>
 <section class="sec alt" id="ambitos"><div class="wrap"><div class="sechead"><div><span class="kick">${t("planK")}</span><h2>${t("planAmb")}</h2></div><p>${t("planAmbP")}</p></div>
  <div class="tools"><div class="search"><label for="q" style="position:absolute;left:-999px">${t("planAmb")}</label><input id="q" type="search" placeholder="${t("searchPh")}" autocomplete="off" value="${esc(term)}"></div></div>
  <div class="chips" id="chips" role="group" aria-label="${t("filterA")}"><button class="chip" aria-pressed="${area<0}" data-c="-1">${t("allAreas")} <small>27</small></button>${D.AREAS.map((a,k)=>`<button class="chip" aria-pressed="${area==k}" data-c="${k}">${aico(k,"xs")}${L(a)} <small>${cnt[k]}</small></button>`).join("")}</div>
  <p class="count" id="count" aria-live="polite"></p>
  <div class="plan-grid" id="grid">${P.map((a,i)=>`<button class="card" data-i="${i}" aria-label="${t("amb")} ${pad(i)}: ${esc(a[0])}"><span class="row"><span class="num">${pad(i)}</span>${aico(D.PLAN_AREA[i],"sm")}</span><h3>${a[0]}</h3><span class="pill" style="align-self:flex-start;margin-top:auto">${L(D.AREAS[D.PLAN_AREA[i]])}</span></button>`).join("")}</div>
  <div class="empty" id="empty" hidden>${t("none")}</div></div></section>
 <section class="sec tight" id="actividades"><div class="wrap"><div class="sechead"><div><span class="kick">${ico("star","xs")}${tr("En marcha","En marxa","Under way")}</span><h2>${tr("Actividades del Plan 2027","Activitats del Pla 2027","Plan 2027 activities")}</h2></div></div>
  ${D.PLAN_ACT.map(a=>{const ai=D.ALB.findIndex(x=>x.id==a.album),al=D.ALB[ai];return `<article class="actc"><div class="car" data-ai="${ai}" aria-roledescription="carousel" aria-label="${esc(L(a.t))}"><div class="cr">${al.photos.map((p,k)=>`<button class="cs" data-i="${k}" aria-label="${esc(L(p.alt))}"><img class="cbg" src="${p.src}" alt="" aria-hidden="true">${p.video?`<video src="${p.video}" poster="${p.src}" muted loop playsinline preload="metadata"></video>`:`<img class="cf" src="${p.src}" alt="${esc(L(p.alt))}" ${k?'loading="lazy"':""}>`}</button>`).join("")}</div><button class="cb cbp" aria-label="${t("prev")}">‹</button><button class="cb cbn" aria-label="${t("next")}">›</button><span class="cc"></span><div class="cd">${al.photos.map((p,k)=>`<i data-i="${k}"></i>`).join("")}</div></div><div class="actx"><div class="meta"><span>${fmt(a.date)}</span><span>· ${a.time}</span><span>· ${a.place}</span></div><h3>${L(a.t)}</h3><p>${L(a.d)}</p><p class="orgs">${a.orgs.map(o=>`<span class="pill">${o}</span>`).join("")}</p><div class="ambs"><h4>${tr("Ámbitos del Plan 2027 que trabaja","Àmbits del Pla 2027 que treballa","Plan 2027 areas it supports")}</h4><ul class="ambl">${a.areas.map(i=>`<li><a href="#ambito-${pad(i)}"><b>${pad(i)}</b><span>${P[i][0]}</span></a></li>`).join("")}</ul></div><button class="btn acc" data-fl="${ai}">${ico("photo","s")}${tr("Ver el álbum completo","Veure l’àlbum complet","See the full album")}</button></div></article>`}).join("")}</div></section>
 <section class="sec dark" id="como"><div class="wrap"><div class="sechead"><div><span class="kick">${t("how")}</span><h2>${t("how")}</h2></div><p>${t("howP")}</p></div>
  <div class="steps"><div><span class="num">01</span><h3>${t("s1")}</h3><p>${t("s1p")}</p></div><div><span class="num">02</span><h3>${t("s2")}</h3><p>${t("s2p")}</p></div><div><span class="num">03</span><h3>${t("s3")}</h3><p>${t("s3p")}</p></div></div></div></section>`;
 const filt=()=>{const q=norm(term.trim());let n=0;$$("#grid .card").forEach(c=>{const i=+c.dataset.i,a=P[i],ok=(area<0||D.PLAN_AREA[i]==area)&&(!q||norm(a[0]+" "+a[1]+" "+L(D.AREAS[D.PLAN_AREA[i]])).includes(q));c.hidden=!ok;if(ok)n++});
  $("#count").textContent=n==27?t("showAll"):t("showN").replace("{n}",n);$("#empty").hidden=n>0};
 $("#chips").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;area=+b.dataset.c;$$(".chip").forEach(x=>x.setAttribute("aria-pressed",x==b));filt()};
 $("#q").oninput=e=>{term=e.target.value;filt()};filt();
 $("#grid").onclick=e=>{const c=e.target.closest(".card");if(c)ficha(+c.dataset.i)};
 fromHash();
}
function ficha(i,noHash){
 i=(i+27)%27;const P=D.PLAN[lang],a=P[i],k=D.PLAN_AREA[i],d=dlg();d.dataset.i=i;
 d.innerHTML=`<button class="x" aria-label="${t("close")}"  data-close="1">✕</button><div class="dhd"><div class="num">${pad(i)}</div><span class="pill">${aico(k,"xs")}${L(D.AREAS[k])}</span></div>
 <div class="din"><h2 id="dt">${a[0]}</h2><p>${a[1]}</p>${(()=>{const ps=D.PROJ.filter(p=>(D.PLAN_PROJ[p.s]||[]).includes(i));const web=(D.PLAN_WEB||[]).includes(i);return ps.length||web?`<div class="pj"><span>${tr("Proyectos que lo hacen realidad","Projectes que ho fan realitat","Projects that deliver it")}</span>${ps.map(p=>`<a href="${p.u}">${pmark(p)}<b>${p.n}</b></a>`).join("")}${web?`<a href="index.html"><i class="ro"></i><b>${tr("Web de Grupo de La Placeta","Web del Grup de La Placeta","Grupo de La Placeta website")}</b></a>`:""}</div>`:""})()}${(()=>{const as=D.PLAN_ACT.filter(a=>a.areas.includes(i));return as.length?`<div class="pj pa"><span>${tr("Actividades","Activitats","Activities")}</span>${as.map(a=>`<a href="album-${a.album}.html"><b>${L(a.t)}</b></a>`).join("")}</div>`:""})()}<button class="btn ghost sm" id="cp">${t("copy")}</button><h3>${t("others")} ${L(D.AREAS[k]).toLowerCase()}</h3>
 <div class="rel">${P.map((b,j)=>D.PLAN_AREA[j]==k&&j!=i?`<button data-j="${j}">${pad(j)} · ${b[0].replace(/^(Fomento|Foment|Promoting) (de la |del |de les |de l'|dels |de |d'|the )?/i,"")}</button>`:"").join("")}</div>
 <div class="pn"><button class="btn sm" data-j="${i-1}">← ${pad((i+26)%27)}</button><button class="btn sm" data-j="${i+1}">${pad((i+1)%27)} →</button></div></div>`;
 d.setAttribute("aria-labelledby","dt");
 $$("[data-j]",d).forEach(b=>b.onclick=()=>ficha(+b.dataset.j));
 $("#cp",d).onclick=async e=>{const u=location.href.split("#")[0]+"#ambito-"+pad(i);try{await navigator.clipboard.writeText(u);e.target.textContent=t("copied")}catch(_){e.target.textContent=u}};
 d.onkeydown=e=>{if(e.key=="ArrowRight")ficha(i+1);if(e.key=="ArrowLeft")ficha(i-1)};
 d.onclose=()=>{if(/^#ambito-/.test(location.hash))try{history.replaceState(null,"","#ambitos")}catch(_){}};
 if(!d.open)d.showModal();d.scrollTop=0;
 if(!noHash)try{history.replaceState(null,"","#ambito-"+pad(i))}catch(_){}
}
function fromHash(){const m=location.hash.match(/^#ambito-(\d\d)$/);if(m){const n=+m[1]-1;if(n>=0&&n<27)ficha(n,true)}}


/* ---------- contenidos (VOD) ---------- */
const store={get(){try{return JSON.parse(localStorage.getItem("lp-vod"))||{}}catch(e){return{}}},set(o){try{localStorage.setItem("lp-vod",JSON.stringify(o))}catch(e){}}};
const epsOf=se=>se.seasons.flatMap(sn=>sn.eps.map(e=>({id:se.id+"-"+sn.id+"-"+e.n,se,sn,e,cat:se.cat,badge:t("ep")+" "+e.n,title:se.t,sub:L(sn.t)+" · "+t("ep")+" "+e.n,yt:e.yt,name:L(e.t)})));
const eps=()=>{const o=D.VOD.series.flatMap(epsOf);D.VOD.specials.forEach(x=>o.push({id:x.id,se:null,cat:x.cat,badge:t("specT"),title:L(x.t),sub:L(x.tag),yt:x.yt,name:L(x.t)}));return o};
const poster=(v,c="")=>`<span class="poster ${c}" aria-hidden="true"><i class="pr"></i><img class="pth" data-yt="${v.yt}" alt="" hidden><span class="pt"><small>${esc(v.sub)}</small><b>${esc(v.title)}</b></span><span class="pp">${ico("play","lg")}</span><span class="bdg">${esc(v.badge)}</span></span>`;
/* Portadas: primero img/vod/<id>.jpg, luego la miniatura de YouTube; si ninguna carga, queda la portada generada. */
function thumbs(r=document){$$(".pth[data-yt]",r).forEach(im=>{const id=im.dataset.yt,src=["img/vod/"+id+".jpg","https://i.ytimg.com/vi/"+id+"/maxresdefault.jpg","https://i.ytimg.com/vi/"+id+"/hqdefault.jpg"];let k=0;
 im.onload=()=>{if(im.naturalWidth>200){im.hidden=false;im.closest(".poster").classList.add("has")}else im.onerror()};
 im.onerror=()=>{if(++k<src.length)im.src=src[k];else im.remove()};im.referrerPolicy="no-referrer";im.src=src[0]})}
const vodCard=v=>`<a class="vcard" href="contenidos.html#ver-${v.id}">${poster(v)}<span class="vt">${esc(v.se?v.name:v.title)}</span><span class="vs">${esc(v.se?v.title+" · "+v.sub:v.sub)}</span></a>`;
/* Serie = una tarjeta tipo Netflix; dentro están temporadas y capítulos encadenados */
const serTile=se=>{const all=epsOf(se),first=all[0],ns=se.seasons.length;return `<a class="stile" href="contenidos.html#serie-${se.id}">${poster({...first,sub:L(se.tag),title:se.t,badge:ns+" "+(ns>1?t("seasons"):t("season")).toLowerCase()})}<span class="vt">${se.t}</span><span class="vs">${all.length} ${(all.length>1?t("chapters"):t("chapter")).toLowerCase()}</span></a>`};
const vodCards=()=>D.VOD.series.map(serTile).join("")+D.VOD.specials.map(x=>vodCard(eps().find(v=>v.id==x.id))).join("");
const nextOf=v=>{if(!v.se)return null;const l=epsOf(v.se),i=l.findIndex(x=>x.id==v.id);return{prev:l[i-1]||null,next:l[i+1]||null}};
function player(id){const v=eps().find(x=>x.id==id);if(!v)return;const d=dlg("player"),nn=nextOf(v)||{};
 if(v.se){const st=store.get();st.last=st.last||{};st.last[v.se.id]=v.id;st.seen=[...new Set([...(st.seen||[]),v.id])];st.recent=v.se.id;store.set(st)}
 d.innerHTML=`<button class="x" aria-label="${t("close")}">✕</button><div class="vbox"><button class="vload" id="vl">${poster(v,"big")}<span class="vgo">${ico("play","lg")}${t("loadV")}</span></button></div>
 <div class="din"><span class="kick">${esc(v.sub)}</span><h2>${v.se?`<a href="contenidos.html#serie-${v.se.id}" class="sl">${esc(v.title)}</a> · `:""}${esc(v.name)}</h2>
 <p class="vact">${nn.prev?`<a class="btn sm ghost" href="#ver-${nn.prev.id}">${ico("chevl","xs")}${t("prev")}</a>`:""}${nn.next?`<a class="btn sm acc" href="#ver-${nn.next.id}">${t("next")}${ico("chev","xs")}</a>`:""}<a class="btn sm ghost" href="https://www.youtube.com/watch?v=${v.yt}" rel="noopener">${ico("play","xs")}${t("onYt")}</a>${favBtn(v.se?v.se.id:v.id,"sm ghost")}<button class="btn sm ghost" id="vcp">${ico("share","xs")}${t("copyL")}</button></p></div>`;
 d.querySelector(".x").onclick=()=>d.close();wireFav(d);
 $("#vcp",d).onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(location.href);b.lastChild.textContent=t("copied")}catch(x){}};
 $("#vl").onclick=()=>{const f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+v.yt+"?autoplay=1&rel=0";f.title=v.title+" "+v.name;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";$(".vbox",d).replaceChildren(f)};
 d.onclose=()=>{$(".vbox",d)&&$(".vbox",d).replaceChildren();if(location.hash.startsWith("#ver-")){history.replaceState(null,"",location.pathname+(v.se?"#serie-"+v.se.id:""));if(page=="vod")vod()}};
 d.showModal();thumbs(d)}
let vsn=0,vcat="";
const inList=id=>(store.get().list||[]).includes(id);
const favBtn=(id,c="ghost inv")=>`<button class="btn ${c}" data-fav="${id}" aria-pressed="${inList(id)}">${ico(inList(id)?"check":"star","s")}<span>${inList(id)?tr("En mi lista","A la meva llista","In my list"):tr("Mi lista","La meva llista","My list")}</span></button>`;
function wireFav(r=document){$$("[data-fav]",r).forEach(b=>b.onclick=()=>{const st=store.get(),l=st.list||[],id=b.dataset.fav;st.list=l.includes(id)?l.filter(x=>x!=id):[...l,id];store.set(st);if(page=="vod"&&!$("#dlg[open]")){const h=location.hash;h.startsWith("#serie-")?serie(D.VOD.series.find(x=>"#serie-"+x.id==h)):vod()}else{const on=st.list.includes(id);b.setAttribute("aria-pressed",on);b.innerHTML=ico(on?"check":"star","s")+"<span>"+(on?tr("En mi lista","A la meva llista","In my list"):tr("Mi lista","La meva llista","My list"))+"</span>"}})}
function vfilter(){const q=($("#vq")||{}).value||"",n=q.trim().toLowerCase();let any=0;$$(".vsec").forEach(sec=>{let c=0;$$(".vcard,.stile",sec).forEach(x=>{const ok=!n||x.textContent.toLowerCase().includes(n);x.hidden=!ok;if(ok)c++});sec.hidden=!c;any+=c});const e=$("#vnone");if(e)e.hidden=!!any}
function resume(se){const st=store.get(),l=epsOf(se),last=st.last&&l.find(x=>x.id==st.last[se.id]),seen=st.seen||[];
 if(last){const nx=nextOf(last).next;return seen.includes(last.id)&&nx&&0?nx:last}return l[0]}
function vod(){
 const h=location.hash.match(/^#serie-([a-z0-9-]+)$/),se0=h&&D.VOD.series.find(x=>x.id==h[1]);
 document.title=(se0?se0.t+" · ":"")+t("vod")+" · Grupo de La Placeta";
 if(se0)return serie(se0);
 const all=eps(),st=store.get(),feat=D.VOD.series[0],r=resume(feat),started=st.last&&st.last[feat.id],seen=st.seen||[];
 const cont=D.VOD.series.filter(x=>st.last&&st.last[x.id]);
 const rows=[["podcast","video",L(D.VOD.cats[0].t),D.VOD.series.map(serTile).join("")],["navidad","star",L(D.VOD.cats[1].t),D.VOD.specials.map(x=>vodCard(all.find(v=>v.id==x.id))).join("")]].filter(r=>!vcat||vcat==r[0]);
 main().innerHTML=`<section class="vhero"><div class="wrap in"><div class="vinfo"><span class="pill inv">${L(feat.tag)}</span><h1 class="rise r1">${feat.t}</h1><p class="lead rise r2">${L(feat.d)}</p>
  <p class="meta rise r2">${epsOf(feat).length} ${(epsOf(feat).length>1?t("chapters"):t("chapter")).toLowerCase()} · ${feat.seasons.length} ${(feat.seasons.length>1?t("seasons"):t("season")).toLowerCase()}</p>
  <div class="cta rise r3"><a class="btn acc" href="#ver-${r.id}">${ico("play","s")}${started?t("cont")+" · "+r.badge:t("watchFirst")}</a><a class="btn ghost inv" href="#serie-${feat.id}">${ico("video","s")}${t("viewSeries")}</a>${favBtn(feat.id)}</div></div>
  <a class="vfeat rise r2" href="#serie-${feat.id}" aria-label="${feat.t}">${poster(epsOf(feat)[0],"big")}</a></div></section>
 <section class="sec dark tight"><div class="wrap"><div class="vcats" role="group"><button class="chip inv" aria-pressed="${!vcat}" data-c="">${t("vAll")}</button>${D.VOD.cats.map(c=>`<button class="chip inv" aria-pressed="${vcat==c.id}" data-c="${c.id}">${ico(c.i,"xs")}${L(c.t)}</button>`).join("")}<label class="vsearch">${ico("search","xs")}<input id="vq" type="search" placeholder="${tr("Buscar contenidos","Cerca continguts","Search content")}" aria-label="${tr("Buscar contenidos","Cerca continguts","Search content")}"></label></div>
  ${(st.list||[]).length&&!vcat?`<div class="vsec"><div class="sechead"><div><span class="kick">${ico("star","xs")}${tr("Mi lista","La meva llista","My list")}</span></div></div>${rail(st.list.map(id=>{const se=D.VOD.series.find(x=>x.id==id);return se?serTile(se):(all.find(v=>v.id==id)?vodCard(all.find(v=>v.id==id)):"")}).join(""),"","vodr")}</div>`:""}
  ${cont.length&&!vcat?`<div class="vsec"><div class="sechead"><div><span class="kick">${ico("play","xs")}${t("cont")}</span></div></div>${rail(cont.map(se=>{const r=resume(se);return `<a class="vcard" href="#ver-${r.id}">${poster(r)}<span class="vt">${esc(se.t)}</span><span class="vs">${esc(r.sub)}</span></a>`}).join(""),t("cont"),"vodr")}</div>`:""}
  ${rows.map(r=>`<div class="vsec"><div class="sechead"><div><span class="kick">${ico(r[1],"xs")}${r[2]}</span></div></div>${rail(r[3],r[2],"vodr")}</div>`).join("")}
  <p class="soon">${t("soon")}</p></div></section>`;
 $$(".vcats .chip").forEach(b=>b.onclick=()=>{vcat=b.dataset.c;vod()});
 $("#vq").oninput=vfilter;$(".wrap",$$("main section")[1]||document).insertAdjacentHTML("beforeend",`<p class="soon" id="vnone" hidden>${tr("No hay contenidos que coincidan.","No hi ha continguts que coincideixin.","No matching content.")}</p>`);
 wireFav();wireRails();thumbs();reveal();
}
function serie(se){
 const st=store.get(),seen=st.seen||[],r=resume(se),started=st.last&&st.last[se.id],sn=se.seasons[Math.min(vsn,se.seasons.length-1)],l=epsOf(se).filter(x=>x.sn===sn);
 main().innerHTML=`<section class="vhero serie"><div class="wrap in"><div class="vinfo"><a class="back inv" href="#catalogo" id="bk">${t("vod")} ←</a><span class="pill inv">${L(se.tag)}</span><h1 class="rise r1">${se.t}</h1><p class="lead rise r2">${L(se.d)}</p>
  <div class="cta rise r3"><a class="btn acc" href="#ver-${r.id}">${ico("play","s")}${started?t("cont")+" · "+r.badge:t("watchFirst")}</a>${favBtn(se.id)}</div></div>
  <a class="vfeat rise r2" href="#ver-${r.id}">${poster(epsOf(se)[0],"big")}</a></div></section>
 <section class="sec dark tight"><div class="wrap"><div class="sechead"><div><span class="kick">${ico("video","xs")}${t("chapters")}</span><h2>${t("linked")}</h2></div></div>
  <div class="vcats" role="tablist" aria-label="${t("seasons")}">${se.seasons.map((x,i)=>`<button class="chip inv" role="tab" aria-pressed="${x===sn}" data-s="${i}">${L(x.t)}</button>`).join("")}</div>
  <div class="railw chainw"><ol class="chain rail">${l.map((v,i)=>`<li class="${seen.includes(v.id)?"seen":""}${r.id==v.id?" cur":""}"><span class="node">${seen.includes(v.id)?ico("check","xs"):v.e.n}</span><a href="#ver-${v.id}">${poster(v)}<span class="et"><small>${t("ep")} ${v.e.n} / ${l.length}</small><b>${esc(v.name)}</b></span></a></li>`).join("")}${l.length<2?`<li class="soonc"><span class="node">…</span><div class="poster soonp"><span class="pt"><b>${t("soon")}</b></span></div></li>`:""}</ol></div></div></section>`;
 $("#bk").onclick=e=>{e.preventDefault();history.replaceState(null,"",location.pathname);vod();scrollTo(0,0)};
 $$("[data-s]").forEach(b=>b.onclick=()=>{vsn=+b.dataset.s;serie(se)});
 wireFav();wireRails();thumbs();reveal();scrollTo(0,0);
}
function vodHash(){const m=location.hash.match(/^#ver-([a-z0-9-]+)$/);if(m)player(m[1]);else if(page=="vod"){const d=$("#dlg");if(d&&d.open)d.close();vod()}}

/* ---------- PlacetaID: alta ---------- */
const PID="https://placetaid-web-plan2027.vercel.app",JUNIOR_APP="https://play.google.com/store/apps/details?id=org.laplaceta.junior";
function normDoc(v){const id=String(v||"").toUpperCase().replace(/[\s.-]/g,"");if(!/^(\d{8}|[XYZ]\d{7})[A-Z]$/.test(id)||["00000000T","00000001R","12345678Z","99999999R"].includes(id))return null;const n=Number(id.slice(0,-1).replace(/^[XYZ]/,c=>"XYZ".indexOf(c)));return"TRWAGMYFPDXBNJZSQVHLCKE"[n%23]===id.slice(-1)?id:null}
async function encDoc(id,pk){const b=Uint8Array.from(atob(pk),c=>c.charCodeAt(0)),k=await crypto.subtle.importKey("spki",b,{name:"RSA-OAEP",hash:"SHA-256"},false,["encrypt"]),e=await crypto.subtle.encrypt({name:"RSA-OAEP"},k,new TextEncoder().encode(id));return btoa(String.fromCharCode(...new Uint8Array(e)))}
const MSG={invalid_personal_name:["Revisa el nombre y los apellidos.","Revisa el nom i els cognoms.","Check your first and last names."],invalid_birth_date:["Revisa la fecha de nacimiento.","Revisa la data de naixement.","Check your date of birth."],parental_control_required:["Si tienes menos de 16 años, descarga Placeta Junior en Google Play.","Si tens menys de 16 anys, descarrega Placeta Junior a Google Play.","If you’re under 16, download Placeta Junior from Google Play."],invalid_password:["La contraseña necesita 8 caracteres o más, con letras y números, sin símbolos.","La contrasenya necessita 8 caràcters o més, amb lletres i números, sense símbols.","Use 8+ characters with letters and numbers, no symbols."],invalid_document:["El DNI o NIE no es válido. Revisa los números y la letra.","El DNI o NIE no és vàlid. Revisa els números i la lletra.","That DNI or NIE isn’t valid. Check the numbers and letter."],document_already_registered:["Ya existe una cuenta con ese DNI o NIE. Si es tuyo y no la creaste tú, escribe a la Junta.","Ja existeix un compte amb aquest DNI o NIE. Si és teu i no l’has creat tu, escriu a la Junta.","An account already exists for that DNI or NIE. If it’s yours and you didn’t create it, email the board."],mismatch:["Las contraseñas no coinciden.","Les contrasenyes no coincideixen.","Passwords don’t match."],registration_rate_limited:["Demasiados intentos. Prueba más tarde.","Massa intents. Prova-ho més tard.","Too many attempts. Try again later."],registration_disabled:["El alta está cerrada temporalmente.","L’alta està tancada temporalment.","Sign-up is temporarily closed."],failed:["No se pudo completar el alta. Inténtalo de nuevo en unos minutos.","No s’ha pogut completar l’alta. Torna-ho a provar d’aquí a uns minuts.","Sign-up failed. Please try again in a few minutes."],network:["No hay respuesta de PlacetaID. Antes de repetir el alta, comprueba tu conexión: puede que la cuenta se haya creado.","PlacetaID no respon. Abans de repetir l’alta, comprova la connexió: potser el compte s’ha creat.","No response from PlacetaID. Check your connection before retrying: the account may have been created."]};
function pid(){
 document.title="PlacetaID · "+t("altaB");
 const f=(n,a,b,c,attrs,h)=>`<label class="field"><span>${tr(a,b,c)}</span><input name="${n}" required ${attrs}>${h?`<small>${tr(...h)}</small>`:""}</label>`;
 main().innerHTML=`<section class="hero slim"><i class="dots d1"></i><i class="orb o1"></i><div class="wrap in"><div><span class="kick rise r1">${ico("id","xs")}PlacetaID</span><h1 class="rise r1 h1s">${tr("Una identidad digital para todo el ecosistema","Una identitat digital per a tot l’ecosistema","One digital identity for the whole ecosystem")}</h1><p class="lead rise r2">${tr("Acceso único a los servicios del Grupo de La Placeta con control sobre tus datos personales.","Accés únic als serveis del Grup de La Placeta amb control sobre les teves dades personals.","Single access to Grupo de La Placeta services with control over your personal data.")}</p>
  <div class="cta rise r3"><a class="btn acc" href="#alta">${ico("id","s")}${tr("Darme de alta","Donar-me d’alta","Sign up")}</a><a class="btn ghost" href="${PID}">${tr("Acceder","Accedir","Sign in")}</a></div></div><div class="seal rise r2 rosonly" aria-hidden="true"><img class="pidl" src="img/proy/r-pid.png" alt=""></div></div></section>
 <section class="sec tight" id="alta"><div class="wrap two alta2"><div class="box formbox"><ol class="steps4"><li><b>1</b>${tr("Tus datos","Les teves dades","Your details")}</li><li><b>2</b>${tr("Tu documento","El teu document","Your ID")}</li><li><b>3</b>${tr("Tu compromiso","El teu compromís","Your pledge")}</li><li><b>4</b>${tr("Tu DIP","El teu DIP","Your DIP")}</li></ol><h2>${tr("Solicita tu entrada a La Placeta","Sol·licita la teva entrada a La Placeta","Request your entry to La Placeta")}</h2><p class="age16">${ico("shield","xs")}${tr("Solo para mayores de 16 años. Si eres menor, tu registro se hace desde la app Placeta Junior.","Només per a majors de 16 anys. Si ets menor, el teu registre es fa des de l’app Placeta Junior.","Only for people aged 16 or over. If you’re younger, you sign up in the Placeta Junior app.")}</p><p class="note">${tr("Para mayores de 16 años. La cuenta se activa al momento y recibes tu DIP en pantalla.","Per a majors de 16 anys. El compte s’activa a l’instant i reps el DIP a la pantalla.","For ages 16 and over. Your account is active immediately and your DIP appears on screen.")}</p>
  <aside class="junior-box" id="jb"><div><h3>${tr("¿Tienes menos de 16 años?","Tens menys de 16 anys?","Under 16?")}</h3><p>${tr("Descarga Placeta Junior en Google Play.","Descarrega Placeta Junior a Google Play.","Download Placeta Junior from Google Play.")}</p></div><a class="btn sm acc" href="${JUNIOR_APP}">Google Play</a></aside>
  <form class="signup" id="su" novalidate>
   <section class="stp on" data-s="1"><h3 class="stt">${tr("Tus datos","Les teves dades","Your details")}</h3><div class="fields">
    ${f("name","Nombre","Nom","First name",'autocomplete="given-name" maxlength="80"')}${f("surname","Apellidos","Cognoms","Last name",'autocomplete="family-name" maxlength="120"')}
    ${f("birthDate","Fecha de nacimiento","Data de naixement","Date of birth",'type="date" autocomplete="bday" min="1900-01-01"')}</div></section>
   <section class="stp" data-s="2"><h3 class="stt">${tr("Tu documento y tu contraseña","El teu document i la teva contrasenya","Your ID and password")}</h3><div class="fields">
    ${f("document","DNI o NIE","DNI o NIE","Spanish ID (DNI or NIE)",'autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12"',["Se cifra en tu navegador. Solo guardamos una huella para evitar cuentas duplicadas.","Es xifra al navegador. Només en desem una empremta per evitar comptes duplicats.","Encrypted in your browser. We only keep a fingerprint to prevent duplicate accounts."])}
    ${f("password","Contraseña","Contrasenya","Password",'type="password" autocomplete="new-password" minlength="8" maxlength="256"',["8 caracteres o más, con letras y números, sin símbolos.","8 caràcters o més, amb lletres i números, sense símbols.","8+ characters with letters and numbers, no symbols."])}
    ${f("repeat","Repite la contraseña","Repeteix la contrasenya","Repeat password",'type="password" autocomplete="new-password" maxlength="256"')}</div></section>
   <section class="stp" data-s="3"><h3 class="stt">${tr("Tu compromiso con La Placeta","El teu compromís amb La Placeta","Your pledge to La Placeta")}</h3>
    <p class="stp-p">${tr("Para formar parte de la comunidad debes leer y aceptar estos documentos. Se abren en una pestaña nueva.","Per formar part de la comunitat has de llegir i acceptar aquests documents. S’obren en una pestanya nova.","To join the community you must read and accept these documents. They open in a new tab.")}</p>
    <ul class="accl">${D.DOCS.filter(x=>x.accept).map(x=>`<li><label class="check"><input type="checkbox" class="dchk" name="acc_${x.id}"><span>${x.legal||x.u?`<a class="lk" href="${x.legal?LP_PAGE[x.legal]:x.u}" target="_blank" rel="noopener"><b>${L(x.t)}</b></a>`:`<b>${L(x.t)}</b>`}<small>${L(x.d)}</small></span></label></li>`).join("")}</ul>
    <label class="check all"><input type="checkbox" id="accall"><span><b>${tr("Acepto todos los documentos","Accepto tots els documents","I accept all the documents")}</b></span></label></section>
   <label class="trap" aria-hidden="true">Web<input name="website" tabindex="-1" autocomplete="off"></label>
   <p class="error" role="alert" hidden></p>
   <div class="wnav"><button type="button" class="btn ghost sm" id="wb" hidden>← ${tr("Atrás","Enrere","Back")}</button><button type="button" class="btn acc" id="wn">${tr("Siguiente","Següent","Next")} →</button><button class="btn big sub" type="submit" hidden>${ico("id","s")}${tr("Unirme a La Placeta","Unir-me a La Placeta","Join La Placeta")}</button></div></form>
  <div class="done" id="dn" tabindex="-1" hidden><h3>${tr("¡Bienvenido/a a La Placeta!","Benvingut/da a La Placeta!","Welcome to La Placeta!")}</h3><p>${tr("Ya formas parte de la comunidad. Este es tu DIP, tu documento de identidad placetero. Apúntalo ahora: no se envía por correo y lo necesitas para entrar.","Aquest és el teu DIP. Apunta’l ara: no s’envia per correu i el necessites per entrar.","This is your DIP. Write it down now: it isn’t emailed and you need it to sign in.")}</p><output class="dip"></output><div class="vact"><a class="btn acc sm" href="${PID}">${tr("Entrar en PlacetaID","Entrar a PlacetaID","Sign in to PlacetaID")}</a><button type="button" class="btn ghost sm" id="cd">${tr("Copiar DIP","Copiar el DIP","Copy DIP")}</button></div></div>
  <p class="note">${tr("El DIP y PlacetaID son del ecosistema ficticio de La Placeta: no tienen validez jurídica ni sustituyen al DNI o NIE.","El DIP i PlacetaID són de l’ecosistema fictici de La Placeta: no tenen validesa jurídica ni substitueixen el DNI o NIE.","DIP and PlacetaID belong to La Placeta’s fictional ecosystem: they have no legal validity and do not replace official ID.")}</p></div>
  <div class="box sideb"><span class="kick">${ico("id","xs")}DIP</span><p>${tr("Tu DIP es tu documento de identidad en La Placeta. Lo recibes al terminar el proceso y lo necesitas para entrar en los servicios del grupo.","El teu DIP és el teu document d’identitat a La Placeta. El reps en acabar el procés i el necessites per entrar als serveis del grup.","Your DIP is your identity document in La Placeta. You get it when the process ends and you need it to sign in to the group’s services.")}</p><a class="btn sm ghost" href="documentos.html">${t("verDocs")}</a></div></div></section>`;
 
 const fm=$("#su"),err=$(".error",fm),jb=$("#jb"),btn=$(".sub",fm),birth=fm.elements.birthDate,wn=$("#wn"),wb=$("#wb"),steps=$$(".stp",fm),dots=$$(".steps4 li");let cur=1;
 const show=k=>{const m=MSG[k]||MSG.failed;err.textContent=tr(...m);err.hidden=false};
 const minor=()=>{if(!birth.value||birth.value<"1900-01-01")return false;const l=new Date();l.setFullYear(l.getFullYear()-16);const p=n=>String(n).padStart(2,"0");return birth.value>`${l.getFullYear()}-${p(l.getMonth()+1)}-${p(l.getDate())}`};
 const age=()=>{const m=minor();jb.classList.toggle("on",m);fm.classList.toggle("minor",m);wn.disabled=m;btn.disabled=m;if(m)err.hidden=true};birth.addEventListener("input",age);
 const go=n=>{cur=n;err.hidden=true;steps.forEach((x,i)=>x.classList.toggle("on",i+1==n));dots.forEach((x,i)=>{x.classList.toggle("cur",i+1==n);x.classList.toggle("dn2",i+1<n)});wb.hidden=n==1;wn.hidden=n==3;btn.hidden=n!=3;const f=$("input:not([type=checkbox])",steps[n-1]);if(f&&n<3)f.focus({preventScroll:true});fm.scrollIntoView({behavior:"smooth",block:"nearest"})};
 const valid=n=>{err.hidden=true;const inp=$$("input[required]",steps[n-1]);for(const i of inp)if(!i.checkValidity()){i.reportValidity();return false}
  if(n==1&&minor()){age();return false}
  if(n==2){const d=Object.fromEntries(new FormData(fm));if(!normDoc(d.document)){show("invalid_document");return false}if(!/^(?=.*[A-Za-z])(?=.*[0-9])[A-Za-z0-9]{8,}$/.test(d.password)){show("invalid_password");return false}if(d.password!==d.repeat){show("mismatch");return false}}
  if(n==3&&!$$(".dchk",fm).every(c=>c.checked)){err.textContent=tr("Debes aceptar todos los documentos para unirte.","Has d’acceptar tots els documents per unir-te.","You must accept all the documents to join.");err.hidden=false;return false}
  return true};
 wn.onclick=()=>{if(valid(cur))go(cur+1)};wb.onclick=()=>go(cur-1);
 $("#accall").onchange=e=>$$(".dchk",fm).forEach(c=>c.checked=e.target.checked);$$(".dchk",fm).forEach(c=>c.onchange=()=>{$("#accall").checked=$$(".dchk",fm).every(x=>x.checked)});
 fm.addEventListener("keydown",e=>{if(e.key=="Enter"&&cur<3&&e.target.tagName=="INPUT"){e.preventDefault();wn.click()}});go(1);
 fm.addEventListener("submit",async ev=>{ev.preventDefault();err.hidden=true;if(minor())return age();
  if(!valid(1)){go(1);return}if(!valid(2)){go(2);return}if(!valid(3))return;
  const data=Object.fromEntries(new FormData(fm));Object.keys(data).filter(k=>k.startsWith("acc_")).forEach(k=>delete data[k]);if(data.password!==data.repeat)return show("mismatch");delete data.repeat;
  if(!/^(?=.*[A-Za-z])(?=.*[0-9])[A-Za-z0-9]{8,}$/.test(data.password))return show("invalid_password");
  const id=normDoc(data.document);delete data.document;if(!id)return show("invalid_document");data.acceptPrivacy=true;btn.disabled=true;
  try{const kr=await fetch(PID+"/api/public/register/key",{signal:AbortSignal.timeout(20000)}),kd=await kr.json().catch(()=>({}));if(!kd.publicKey)return show(String(kd.error||"failed").toLowerCase());
   data.encryptedDocument=await encDoc(id,kd.publicKey);
   const r=await fetch(PID+"/api/public/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data),signal:AbortSignal.timeout(20000)}),res=await r.json().catch(()=>({}));
   if(res.error==="PARENTAL_CONTROL_REQUIRED")jb.classList.add("on");if(!r.ok||!res.dip)return show(String(res.error||"failed").toLowerCase());
   const nm=(data.name+" "+data.surname).trim();fm.reset();fm.hidden=true;dots.forEach(x=>x.classList.add('dn2'));$("#dn").dataset.nm=nm;$("#dn .dip").textContent=res.dip;$("#dn .pn")?.remove();$("#dn .dip").insertAdjacentHTML("beforebegin",`<small class="pn">${esc(nm)}</small>`);$("#dn").hidden=false;$("#dn").focus()}
  catch(e){show("network")}finally{btn.disabled=minor()}});
 $("#cd").onclick=async e=>{try{await navigator.clipboard.writeText($("#dn .dip").textContent);e.currentTarget.textContent=tr("Copiado","Copiat","Copied")}catch(x){}};
 reveal();if(location.hash=="#alta")setTimeout(()=>$("#alta").scrollIntoView({behavior:"smooth"}),300);
}

/* ---------- páginas de proyecto ---------- */
function proj(){
 const sl=location.hash.slice(1),p=D.PROJ.find(x=>x.s==sl),o=p&&LX(sl);
 if(!p||!o){main().innerHTML=`<section class="sec tight"><div class="wrap"><div class="sechead"><div><h1 class="h1s">${t("proy")}</h1></div></div><div class="grid projg">${D.PROJ.map(q=>`<a class="card pc" href="${q.u}"><span class="row">${pmark(q)}<span class="pill">${L(q.c)}</span></span><h3>${q.n}</h3><p>${L(q.d)}</p><span class="go">${t("enter")}</span></a>`).join("")}</div></div></section>`;document.title=t("proy")+" · Grupo de La Placeta";reveal();return}
 document.title=p.n+" · Grupo de La Placeta";
 const act=o.acts.map(a=>`<a class="btn${a[2]?" ghost":" acc"}" href="${href(a[1])}"${/^https?:/.test(a[1])?' rel="noopener"':""}>${a[0]}</a>`).join("");
 const others=D.PROJ.filter(x=>x!==p);
 main().innerHTML=`<section class="hero slim"><i class="dots d1"></i><i class="orb o1"></i><i class="orb o2"></i><div class="wrap in"><div><a class="back" href="proyecto.html" id="bk">← ${t("proy")}</a><span class="pill rise r1">${esc(o.eyebrow)}</span><h1 class="rise r1 h1s">${p.n}</h1><p class="lead rise r2">${esc(o.lead)}</p><div class="cta rise r3">${act}</div></div>
  <div class="plogo-big rise r2${RO[p.s]?" isros":" word"}">${RO[p.s]?`<img src="img/proy/r-${RO[p.s]}.png" alt="${esc(p.n)}">`:`<img src="${p.img}" alt="${esc(p.n)}">`}</div></div></section>
 ${o.sections.map(x=>secHtml(x,1)).join("")}${(D.PLAN_PROJ[p.s]||[]).length?`<section class="sec tight story"><div class="wrap sw"><h2>${tr("Ámbitos del Plan 2027","Àmbits del Pla 2027","Plan 2027 areas")}</h2><div class="sb"><p>${tr("Este proyecto da forma a los siguientes ámbitos del Plan 2027:","Aquest projecte dona forma als àmbits següents del Pla 2027:","This project delivers the following Plan 2027 areas:")}</p><ul class="ambl">${D.PLAN_PROJ[p.s].map(i=>`<li><a href="plan-2027.html#ambito-${pad(i)}"><b>${pad(i)}</b><span>${D.PLAN[lang][i][0]}</span></a></li>`).join("")}</ul></div></div></section>`:""}
 <section class="sec alt tight"><div class="wrap"><div class="sechead"><div><span class="kick">${ico("home","xs")}${t("proy")}</span><h2>${tr("Otros proyectos","Altres projectes","Other projects")}</h2></div></div><div class="omp">${others.map(q=>`<a class="om" href="${q.u}">${pmark(q)}<span><b>${q.n}</b><small>${L(q.c)}</small></span><i>→</i></a>`).join("")}</div></div></section>`;
 $("#bk").href="proyecto.html";window.scrollTo(0,0);reveal();
}

/* ---------- documentación ---------- */
let dq="";
function docs(){
 document.title=t("docN")+" · Grupo de La Placeta";
 const G=[["acc","shield",tr("Se aceptan al darse de alta","S’accepten en donar-se d’alta","Accepted when you sign up"),x=>x.accept],["leg","doc",tr("Legal y uso de la web","Legal i ús del web","Legal and site use"),x=>!x.accept&&x.legal],["pub","people",tr("Información pública","Informació pública","Public information"),x=>!x.accept&&!x.legal]];
 const ok=x=>norm(L(x.t)+" "+L(x.d)).includes(norm(dq));
 const card=(x,n)=>{const nolink=!x.legal&&!x.u&&x.id!="trans",h=nolink?`<div class="dc soon">`:x.legal?`<a class="dc" href="${LP_PAGE[x.legal]}">`:`<a class="dc" href="${x.id=="trans"?"transparencia.html":x.u}"${x.file?' target="_blank" rel="noopener"':""}>`,e=nolink?"</div>":"</a>";
  return `<li>${h}<span class="dn">${n}</span>${ico(x.i,"m")}<span class="dt"><b>${L(x.t)}</b><small>${L(x.d)}</small></span><span class="dgo">${nolink?tr("Próximamente","Pròximament","Coming soon"):t("open")+" →"}</span>${e}</li>`};
 let n=0;
 main().innerHTML=`<section class="hero slim"><i class="dots d1"></i><div class="wrap in"><div><h1 class="rise r1 h1s">${t("docT")}</h1><p class="lead rise r2">${t("docP")}</p></div><div class="seal rise r2" aria-hidden="true"></div></div></section>
 <section class="sec tight" id="aceptar"><div class="wrap"><div class="steps3">${[[ "doc",tr("Lee los documentos","Llegeix els documents","Read the documents"),tr("Estatutos, código normativo y privacidad.","Estatuts, codi normatiu i privadesa.","Statutes, code of rules and privacy.")],["shield",tr("Acéptalos en el alta","Accepta’ls a l’alta","Accept them when signing up"),tr("Se marcan en el formulario de PlacetaID.","Es marquen al formulari de PlacetaID.","Ticked in the PlacetaID form.")],["id",tr("Recibe tu DIP","Rep el teu DIP","Get your DIP"),tr("Tu cuenta se activa al momento.","El teu compte s’activa a l’instant.","Your account is active at once.")]].map((x,i)=>`<div class="st"><span class="sn2">${i+1}</span>${ico(x[0],"m")}<b>${x[1]}</b><small>${x[2]}</small></div>`).join("")}</div>
  <div class="dtools"><label class="search"><input id="dq" type="search" placeholder="${tr("Buscar documento…","Cercar document…","Search documents…")}" value="${esc(dq)}" aria-label="${tr("Buscar","Cercar","Search")}"></label><a class="btn acc" href="placetaid.html#alta">${ico("id","s")}${t("altaB")}</a></div>
  ${G.map(g=>{const l=D.DOCS.filter(g[3]).filter(ok);return l.length?`<div class="dgrp"><h2>${ico(g[1],"xs")}${g[2]}</h2><ul class="dlist">${l.map(x=>card(x,++n)).join("")}</ul></div>`:""}).join("")||`<p class="empty">${tr("Sin resultados.","Sense resultats.","No results.")}</p>`}</div></section>`;
 const q=$("#dq");q.oninput=()=>{dq=q.value;const p=q.selectionStart;docs();const q2=$("#dq");q2.focus();q2.setSelectionRange(p,p)};
 reveal();
}

/* ---------- transparencia ---------- */
const ONE="https://one.laplaceta.org";
const pz=n=>new Intl.NumberFormat(lang,{maximumFractionDigits:2,useGrouping:"always"}).format(+n||0)+" Pz";
async function trans(){
 document.title=t("trans")+" · Grupo de La Placeta";
 main().innerHTML=`<section class="hero slim"><i class="dots d1"></i><div class="wrap in"><div><span class="kick rise r1">${ico("shield","xs")}${t("trans")}</span><h1 class="rise r1 h1s">${tr("En qué se usa cada placeta","En què es fa servir cada placeta","Where every placeta goes")}</h1><p class="lead rise r2">${tr("El presupuesto, las dotaciones, las loterías, la RBU, los bonos y las becas, con datos que salen directamente de PlacetaONE.","El pressupost, les dotacions, les loteries, l’RBU, els bons i les beques, amb dades que surten directament de PlacetaONE.","Budget, funding, lotteries, basic income, bonuses and scholarships, with data straight from PlacetaONE.")}</p></div><div class="seal rise r2" aria-hidden="true"></div></div></section>
 <section class="sec tight"><div class="wrap" id="tr"><p class="empty">${tr("Cargando datos…","Carregant dades…","Loading data…")}</p></div></section>`;
 const api=["cuentas","postbecas","subvenciones"],R=await Promise.allSettled(api.map(k=>fetch(ONE+"/api/transparencia/"+k,{signal:AbortSignal.timeout(15000)}).then(r=>{if(!r.ok)throw 0;return r.json()}))),[c,b,a]=R.map(x=>x.status=="fulfilled"?x.value:null);
 const links=api.map(k=>`<a href="${ONE}/api/transparencia/${k}">${k}</a>`).join(" · ");
 if(!c&&!b&&!a){$("#tr").innerHTML=`<div class="noticebox">${ico("shield","m")}<span>${tr("Ahora mismo no se pueden cargar los datos. Inténtalo más tarde o consúltalos en la API pública:","Ara mateix no es poden carregar les dades. Torna-ho a provar més tard o consulta-les a l’API pública:","The data cannot be loaded right now. Try again later or use the public API:")} ${links}</span></div>`;return}
 const sum=(l,k)=>l.reduce((x,y)=>x+(+y[k]||0),0),day=d=>new Date(d+"T12:00:00").toLocaleDateString(lang,{day:"numeric",month:"short",...(c&&d.slice(0,4)!=c.ejercicio?{year:"numeric"}:{})}),pc=(v,m)=>m?Math.max(0,Math.min(100,v/m*100)):0;
 const fact=(l,v,n)=>`<div class="fact"><small>${l}</small><b>${v}</b>${n?`<em>${n}</em>`:""}</div>`;
 const bar=(v,m,cl)=>`<span class="tbar${cl?" "+cl:""}"><i style="width:${pc(v,m).toFixed(1)}%"></i></span>`;
 const st=x=>({programada:tr("Programada","Programada","Scheduled"),pagada:tr("Pagada","Pagada","Paid"),anulada:tr("Anulada","Anul·lada","Cancelled"),sorteada:tr("Sorteada","Sortejada","Drawn"),venta:tr("A la venta","A la venda","On sale"),cerrada:tr("Venta cerrada","Venda tancada","Sales closed"),abierto:tr("Abierta","Oberta","Open"),abierta:tr("Abierta","Oberta","Open"),cerrado:tr("Cerrada","Tancada","Closed")}[x]||x);
 const S=[];const sec=(id,ic,ti,tx,h)=>S.push([id,ti,`<section class="tsec" id="${id}"><div class="sechead"><div><h2>${ico(ic,"s")} ${ti}</h2><p>${tx}</p></div></div>${h}</section>`]);
 if(c){
  const E=c.entidades||[],A=E[0]||{unidades:[]},dep=A.unidades.filter(u=>!u.depende_de),Dd=[...(c.ejercicio==2027?[{concepto:"Dotación Placeta Junior · cuota 1 de 13",importe:3846,fecha:"2026-12-31",estado:"pagada"}]:[]),...(c.dotaciones||[])],L=c.loterias||[],y=c.ejercicio,fu=E.find(e=>/Fundaci/.test(e.nombre)),top=Math.max(1,...dep.map(d=>+d.anual)),rest=A.presupuesto-sum(dep,"anual");
  const line=(u,sub)=>`<li class="${sub?"hijo":""}"><span class="tl"><b>${esc(u.nombre)}</b><span>${pz(u.anual)}</span></span>${sub?"":bar(u.anual,top)}<small>${tr("Gastado","Gastat","Spent")}: ${pz(u.gastado)}${u.por_cuotas?` · ${tr("Va por cuotas: disponible hasta hoy","Va per quotes: disponible fins avui","In instalments: available so far")} ${pz(u.liberado)}`:""}</small></li>`;
  sec("presupuesto","coin",tr("Presupuesto","Pressupost","Budget")+" "+y,tr("Lo que puede gastar cada departamento este año y lo que lleva gastado.","El que pot gastar cada departament aquest any i el que ha gastat fins ara.","What each department may spend this year, and what it has spent so far."),
   `<div class="facts4 kpis">${fact(tr("Presupuesto total","Pressupost total","Total budget"),pz(A.presupuesto))}${fact(tr("Repartido en departamentos","Repartit en departaments","Shared among departments"),pz(sum(dep,"anual")))}${fact(tr("Gastado hasta hoy","Gastat fins avui","Spent so far"),pz(A.gastado??sum(dep,"gastado")))}</div>
   <ul class="tlist">${dep.map(d=>line(d)+A.unidades.filter(u=>u.depende_de==d.codigo).map(u=>line(u,1)).join("")).join("")}</ul>
   ${rest>0?`<p class="note">${tr("Los","Els","The remaining")} ${pz(rest)} ${tr("restantes son sobre todo premios de lotería y la RBU, que no gestiona un departamento.","restants són sobretot premis de loteria i l’RBU, que no gestiona cap departament.","is mostly lottery prizes and basic income, which no department manages.")}</p>`:""}
   ${fu?`<h3 class="th3">${esc(fu.nombre)} · ${pz(fu.presupuesto)}</h3><ul class="tlist">${fu.unidades.map(u=>line(u)).join("")}</ul>`:""}`);
  const gr=[["joven","Placeta Joven",/Placeta Joven/,tr("Departamento de Juventud","Departament de Joventut","Youth department")],["junior","Placeta Junior",/Placeta Junior/,tr("Departamento de Infancia","Departament d’Infància","Children’s department")],["tributos",tr("De Tributos a la Administración","De Tributs a l’Administració","From Taxes to the Administration"),/^Tributos/,tr("Impuestos recaudados que pasan a financiar los gastos","Impostos recaptats que passen a finançar les despeses","Collected taxes that go on to fund spending")]].map(g=>[g,Dd.filter(d=>g[2].test(d.concepto))]).filter(g=>g[1].length);
  if(gr.length)sec("dotaciones","grow",tr("Dotaciones","Dotacions","Funding"),tr("Una dotación es dinero que la Administración entrega en cuotas a un departamento. Estas son las fechas y los importes.","Una dotació són diners que l’Administració lliura en quotes a un departament. Aquestes són les dates i els imports.","Funding is money the Administration hands to a department in instalments. These are the dates and amounts."),
   `<div class="tdot">${gr.map(([g,l])=>{const pend=l.filter(d=>d.estado=="programada"),nx=pend[0];return `<div class="card tile"><h3>${g[1]}</h3><p>${g[3]}</p><p class="tbig">${pz(sum(l.filter(d=>d.estado!="anulada"),"importe"))}</p><small>${l.length} ${tr("cuotas","quotes","instalments")}${nx?` · ${tr("próxima","pròxima","next")}: ${day(nx.fecha)}, ${pz(nx.importe)}`:""}</small><details class="tdet"><summary>${tr("Ver todas las cuotas","Veure totes les quotes","See every instalment")}</summary><ul>${l.map(d=>`<li><span>${day(d.fecha)}</span><b>${pz(d.importe)}</b><em class="${d.estado}">${st(d.estado)}</em></li>`).join("")}</ul></details></div>`}).join("")}</div>`);
  if(L.length)sec("loterias","star",tr("Loterías","Loteries","Lotteries"),tr("Cuánto se vendió en cada sorteo y a dónde fue el dinero.","Quant es va vendre a cada sorteig i on van anar els diners.","How much each draw sold and where the money went."),
   `<div class="tdot two">${L.map(l=>{const tot=+l.ventas+ +l.aportado,rows=[[tr("Premios que cobró la gente","Premis que va cobrar la gent","Prizes paid to people"),l.premios_neto],[tr("Impuestos (boletos y premios)","Impostos (butlletes i premis)","Taxes (tickets and prizes)"),+l.iva+ +l.premios_impuesto],[tr("Comisión de venta","Comissió de venda","Sales commission"),l.comision],[tr("Sobrante para","Sobrant per a","Surplus for")+" "+(l.sobrante_para||""),l.sobrante]];return `<div class="card tile"><span class="pill">${st(l.estado)} · ${day(l.sorteo)}</span><h3>${esc(l.nombre)}</h3><p>${new Intl.NumberFormat(lang).format(l.boletos)} ${tr("boletos a","butlletes a","tickets at")} ${pz(l.precio)}</p><dl class="tdl"><div><dt>${tr("Ventas","Vendes","Sales")}</dt><dd>${pz(l.ventas)}</dd></div><div><dt>${tr("Aportado para premios","Aportat per a premis","Added for prizes")}</dt><dd>${pz(l.aportado)}</dd></div></dl>${l.estado=="sorteada"?`<dl class="tdl out">${rows.map(r=>`<div><dt>${esc(r[0])}</dt><dd>${pz(r[1])}</dd>${bar(r[1],tot,"b2")}</div>`).join("")}</dl>`:""}</div>`}).join("")}</div>`);
  const W=c.rbu&&c.rbu.semanas||[],mx=Math.max(1,...W.map(w=>+w.importe)),now=new Date().toISOString().slice(0,10),nw=W.find(w=>{const e=new Date(w.semana+"T12:00:00");e.setDate(e.getDate()+6);return e.toISOString().slice(0,10)>=now});
  if(W.length)sec("rbu","people",tr("Renta básica (RBU)","Renda bàsica (RBU)","Basic income (RBU)"),tr("La paga cada semana la Fundación Banco de La Placeta. El importe cambia según la época del año.","La paga cada setmana la Fundación Banco de La Placeta. L’import canvia segons l’època de l’any.","Paid weekly by Fundación Banco de La Placeta. The amount changes through the year."),
   `<div class="facts4 kpis">${fact(tr("Por persona en","Per persona el","Per person in")+" "+y,pz(c.rbu.total_persona))}${nw?fact(tr("Semana del","Setmana del","Week of")+" "+day(nw.semana),pz(nw.importe),esc(nw.motivo)):""}</div><div class="trbu" role="img" aria-label="${tr("Importe de la RBU semana a semana","Import de l’RBU setmana a setmana","Weekly basic income amount")}">${W.map(w=>`<i class="${w===nw?"now":""}" style="height:${pc(w.importe,mx)}%" title="${day(w.semana)}: ${pz(w.importe)} · ${esc(w.motivo)}"></i>`).join("")}</div><div class="trbx"><span>${tr("Enero","Gener","January")}</span><span>${tr("Junio","Juny","June")}</span><span>${tr("Diciembre","Desembre","December")}</span></div>
   <details class="tdet"><summary>${tr("Ver las semanas con más de 5 Pz","Veure les setmanes amb més de 5 Pz","See weeks above 5 Pz")}</summary><ul>${W.filter(w=>w.importe>5).map(w=>`<li><span>${day(w.semana)}</span><b>${pz(w.importe)}</b><em>${esc(w.motivo)}</em></li>`).join("")}</ul></details>`);
  const B=c.bonos||[],few=tr("Menos de 5 pagos","Menys de 5 pagaments","Fewer than 5 payments");
  if(B.length)sec("bonos","hands",tr("Bonos","Bons","Bonuses"),tr("Ayudas de pago único que se pueden pedir o que llegan solas.","Ajuts de pagament únic que es poden demanar o que arriben sols.","One-off payments you can request or that arrive on their own."),
   `<div class="tdot">${B.map(x=>`<div class="card tile"><h3>${esc(x.nombre)}</h3><p>${esc(x.descripcion)}</p><p class="tbig">${pz(x.importe)}</p><small>${tr("Presupuesto","Pressupost","Budget")}: ${pz(x.presupuesto)}<br>${tr("Pagado","Pagat","Paid")}: ${x.protegido?few:pz(x.pagado)}</small></div>`).join("")}</div>`);
  const tx=L.filter(l=>l.estado=="sorteada"),I=[...(tx.length?[{anio:y,nombre:tr("Loterías: IVA de los boletos","Loteries: IVA dels butlletes","Lotteries: ticket VAT"),recaudado:sum(tx,"iva"),d:"Tributos"},{anio:y,nombre:tr("Loterías: impuesto de los premios","Loteries: impost dels premis","Lotteries: prize tax"),recaudado:sum(tx,"premios_impuesto"),d:tr("50 % Administración, 30 % Tributos, 20 % Fundación","50 % Administració, 30 % Tributs, 20 % Fundació","50% Administration, 30% Taxes, 20% Foundation")}]:[]),...(c.impuestos||[])];
  if(I.length)sec("impuestos","doc",tr("Impuestos recaudados","Impostos recaptats","Taxes collected"),tr("Cuánto se ha recaudado y a qué cuenta va.","Quant s’ha recaptat i a quin compte va.","How much was collected and which account it goes to."),
   `<div class="tw"><table class="tt"><thead><tr><th>${tr("Año","Any","Year")}</th><th>${tr("Impuesto","Impost","Tax")}</th><th>${tr("Recaudado","Recaptat","Collected")}</th><th>${tr("Va a","Va a","Goes to")}</th></tr></thead><tbody>${I.map(x=>`<tr><td>${x.codigo||x.anio!=y?x.anio:"2026-27"}</td><td>${esc(x.nombre)}</td><td>${x.protegido?few:pz(x.recaudado)}</td><td>${esc(x.d||"Tributos")}</td></tr>`).join("")}</tbody></table></div>`);
 }
 const F=b&&b.fondos||[];
 if(F.length){const at=c?2:0;sec("postbecas","cap","PostBecas",tr("Becas por terminar formaciones. Cada convocatoria tiene su dotación.","Beques per acabar formacions. Cada convocatòria té la seva dotació.","Scholarships for completing courses. Each call has its own fund."),
  `<div class="facts4 kpis">${fact(tr("Dotación de las convocatorias","Dotació de les convocatòries","Funds in all calls"),pz(sum(F,"dotacion")))}${fact(tr("Pagado","Pagat","Paid"),pz(sum(F,"emitido")))}${fact(tr("Por repartir","Per repartir","Left to award"),pz(sum(F,"pendiente")))}</div><div class="tw"><table class="tt"><thead><tr><th>${tr("Convocatoria","Convocatòria","Call")}</th><th>${tr("La paga","La paga","Paid by")}</th><th>${tr("Curso","Curs","Year")}</th><th>${tr("Dotación","Dotació","Funds")}</th><th>${tr("Pagado","Pagat","Paid")}</th><th>${tr("Beca","Beca","Award")}</th><th>${tr("Estado","Estat","Status")}</th></tr></thead><tbody>${F.map(f=>`<tr><td>${esc(f.nombre)}</td><td>${esc(f.entidad)}</td><td>${esc(f.curso)}</td><td>${pz(f.dotacion)}</td><td>${pz(f.emitido)}</td><td>${f.minimo}–${pz(f.maximo)}</td><td>${esc(st(f.estado))}</td></tr>`).join("")}</tbody></table></div>`);S.splice(at,0,S.pop())}
 const P=a&&(a.programas||[]).filter(p=>+p.concedido||+p.pagado)||[],C=a&&a.convocatorias||[];
 if(P.length||C.length)sec("subvenciones","nodes",tr("Subvenciones","Subvencions","Grants"),tr("Programas y convocatorias para empresas y entidades.","Programes i convocatòries per a empreses i entitats.","Programmes and calls for companies and organisations."),
  (P.length?`<div class="tw"><table class="tt"><thead><tr><th>${tr("Entidad","Entitat","Entity")}</th><th>${tr("Programa","Programa","Programme")}</th><th>${tr("Presupuesto","Pressupost","Budget")}</th><th>${tr("Concedido","Concedit","Granted")}</th><th>${tr("Pagado","Pagat","Paid")}</th></tr></thead><tbody>${P.map(p=>`<tr><td>${esc(p.entidad)}</td><td>${esc(p.nombre)}</td><td>${pz(p.presupuesto)}</td><td>${pz(p.concedido)}</td><td>${pz(p.pagado)}</td></tr>`).join("")}</tbody></table></div>`:"")+(C.length?`<div class="grid">${C.map(x=>`<div class="card tile"><span class="pill">${esc(st(x.estado))}</span><h3>${esc(x.nombre)}</h3><p>${esc(x.entidad)} · ${pz(x.importe)}</p><small>${fmt(x.desde)} → ${fmt(x.hasta)}</small></div>`).join("")}</div>`:""));
 const miss=api.filter((k,i)=>R[i].status!="fulfilled");
 $("#tr").innerHTML=`<nav class="tnav" aria-label="${t("trans")}">${S.map(x=>`<a href="#${x[0]}">${x[1]}</a>`).join("")}</nav>${miss.length?`<div class="noticebox">${ico("shield","m")}<span>${tr("Una parte de los datos no se ha podido cargar. Vuelve a intentarlo en unos minutos.","Una part de les dades no s’ha pogut carregar. Torna-ho a provar d’aquí a uns minuts.","Some data could not be loaded. Try again in a few minutes.")}</span></div>`:""}${S.map(x=>x[2]).join("")}
 <section class="tsec"><div class="card tile"><h3>${ico("shield","s")} ${tr("Qué no publicamos","Què no publiquem","What we do not publish")}</h3><p>${tr("Nombres, DIP, cuentas ni quién recibió cada pago. Si hay menos de 5 pagos, tampoco damos el importe de bonos o impuestos, para que no se pueda saber de quién es.","Noms, DIP, comptes ni qui va rebre cada pagament. Si hi ha menys de 5 pagaments, tampoc donem l’import de bons o impostos, perquè no es pugui saber de qui és.","Names, DIPs, accounts or who received each payment. With fewer than 5 payments we also withhold bonus and tax amounts, so nobody can be identified.")}</p></div>
 <p class="note">${tr("Datos del","Dades del","Data from")} ${new Date((c||b||a).generado).toLocaleString(lang,{dateStyle:"long",timeStyle:"short"})}. ${tr("Datos abiertos (JSON)","Dades obertes (JSON)","Open data (JSON)")}: ${links}</p></section>`;
 reveal();const h=location.hash&&document.getElementById(location.hash.slice(1));if(h)h.scrollIntoView();
}

/* ---------- asociación ---------- */
function aso(){
 document.title=t("aso")+" · Grupo de La Placeta";const o=LX("asociacion");
 main().innerHTML=`<section class="hero slim"><i class="dots d1"></i><div class="wrap in"><div><span class="kick rise r1">${ico("people","xs")}Grupo de La Placeta</span><h1 class="rise r1 h1s">${esc(o.title)}</h1><p class="lead rise r2">${esc(o.lead)}</p><div class="cta rise r3"><a class="btn acc" href="colabora.html">${ico("hands","s")}${t("col")}</a><a class="btn ghost" href="documentos.html">${ico("doc","s")}${t("docN")}</a></div></div><div class="seal rise r2" aria-hidden="true"></div></div></section>
 ${o.sections.map(secHtml).join("")}
 ${altaBand()}`;reveal();
}

function legalp(){
 const k=document.body.dataset.k,pv=LX("privacidad"),av=LX("aviso-legal"),P=(pv&&pv.sections.flatMap(x=>x.prose))||[];
 let title,body;
 if(k=="priv"){title=pv.title;body=P.filter(x=>x.id!="cookies").map(x=>`<h2>${x.h}</h2><p>${x.p}</p>`).join("")}
 else if(k=="cook"){const c=P.find(x=>x.id=="cookies");title=c.h;body=`<p>${c.p}</p>`}
 else if(k=="aviso"){title=av.title;body=av.sections.flatMap(x=>x.prose).map(x=>`<h2>${x.h}</h2><p>${x.p}</p>`).join("")}
 else{const l=D.LEGAL.cred;title=l[0];body=l[1]}
 document.title=title+" · Grupo de La Placeta";seo({title:document.title,desc:title+" del Grupo de La Placeta."});
 main().innerHTML=`<section class="sec tight"><div class="wrap lgl"><a class="back" href="documentos.html">← ${t("docN")}</a><h1 class="h1s">${title}</h1><div class="legaltx">${body}</div><ul class="lnav">${["aviso","priv","cook","cred"].filter(x=>x!=k).map(x=>`<li><a href="${LP_PAGE[x]}">${t(x)}</a></li>`).join("")}</ul></div></section>`;reveal();
}
function colabora(){
 document.title=t("col")+" · Grupo de La Placeta";const o=LX("colabora");
 main().innerHTML=`<section class="hero slim"><i class="dots d1"></i><i class="orb o1"></i><div class="wrap in"><div><span class="kick rise r1">${ico("hands","xs")}${esc(o.eyebrow)}</span><h1 class="rise r1 h1s">${esc(o.title)}</h1><p class="lead rise r2">${esc(o.lead)}</p><div class="cta rise r3">${o.acts.map(a=>`<a class="btn acc" href="${href(a[1])}">${ico("mail","s")}${a[0]}</a>`).join("")}</div></div><div class="seal rise r2" aria-hidden="true"></div></div></section>
 ${o.sections.map(secHtml).join("")}
 <section class="sec tight"><div class="wrap"><div class="altab"><div class="seal sm" aria-hidden="true"></div><div><span class="kick">${t("col")}</span><h2>${esc(tr("Tu idea puede ser el próximo proyecto","La teva idea pot ser el pròxim projecte","Your idea could be our next project"))}</h2><p>${esc(tr("Empresas, comercios, centros educativos y entidades: construyamos algo juntos.","Empreses, comerços, centres educatius i entitats: construïm alguna cosa junts.","Companies, shops, schools and organisations: let’s build something together."))}</p></div><a class="btn big" href="mailto:junta@laplaceta.org">${ico("mail","s")}junta@laplaceta.org</a></div></div></section>`;reveal();
}
/* ---------- arranque ---------- */
const R={home,plan,news,gallery,vod,aso,docs,pid,proj,trans,colabora,legalp};

/* ---------- SEO dinámico ---------- */
const ORIGIN="https://www.laplaceta.org";
function staticUrl(){const h=location.hash;let m;
 if(page=="news"&&(m=h.match(/^#noticia-([a-z0-9-]+)$/)))return"noticia-"+m[1]+".html";
 if(page=="proj"&&/^#[a-z]+$/.test(h))return"proyecto-"+h.slice(1)+".html";
 if(page=="gallery"&&(m=h.match(/^#album-([a-z0-9-]+)$/)))return"album-"+m[1]+".html";
 if(page=="plan"&&(m=h.match(/^#ambito-(\d\d)$/)))return"ambito-"+m[1]+".html";
 return location.pathname.split("/").pop().replace(/^index\.html$/,"")}
function seo(o){o=o||{};const q=(s,a,v,mk)=>{let e=document.head.querySelector(s);if(!e&&mk){e=document.createElement(mk[0]);e.setAttribute(mk[1],mk[2]);document.head.appendChild(e)}if(e)e.setAttribute(a,v)};
 const ti=o.title||document.title,d=(o.desc||(document.head.querySelector('meta[name=description]')||{}).content||"").slice(0,200),u=ORIGIN+"/"+staticUrl(),lc={es:"es_ES",ca:"ca_ES",en:"en_GB"}[lang];
 if(o.title)document.title=ti;
 q('meta[name=description]',"content",d,["meta","name","description"]);
 q('meta[property="og:title"]',"content",ti,["meta","property","og:title"]);q('meta[property="og:description"]',"content",d,["meta","property","og:description"]);
 q('meta[property="og:locale"]',"content",lc,["meta","property","og:locale"]);q('meta[property="og:type"]',"content",o.type||"website",["meta","property","og:type"]);
 q('meta[property="og:image"]',"content",ORIGIN+"/"+(o.img||"img/og.png"),["meta","property","og:image"]);
 q('meta[name="twitter:title"]',"content",ti,["meta","name","twitter:title"]);const im=ORIGIN+"/"+(o.img||"img/og.png");q('meta[name="twitter:image"]',"content",im,["meta","name","twitter:image"]);q('meta[property="og:image:width"]',"content",o.img?"1200":"1200",["meta","property","og:image:width"]);q('meta[property="og:image:alt"]',"content",ti,["meta","property","og:image:alt"]);q('meta[name="twitter:description"]',"content",d,["meta","name","twitter:description"]);
 q('link[rel=canonical]',"href",u,["link","rel","canonical"]);q('meta[property="og:url"]',"content",u,["meta","property","og:url"]);
 let j=document.getElementById("ldp");if(j)j.remove();
 if(o.ld){j=document.createElement("script");j.type="application/ld+json";j.id="ldp";j.textContent=JSON.stringify(o.ld);document.head.appendChild(j)}}

/* ---------- aviso de moneda / ecosistema ficticio ---------- */
function fict(){
 let k=null;const sl=location.hash.slice(1);
 if(page=="trans")k="trans";else if(page=="pid")k="pid";else if(page=="docs")k="docs";
 else if(page=="proj")k={banco:"banco",nexe:"nexe",placetaid:"pid",placetaedu:"edu"}[sl]||null;
 const old=$("#fict");if(old)old.remove();if(!k)return;
 const M={
  banco:tr("Las placetas (Pz) son una moneda ficticia, sin valor real ni validez legal. El Banco forma parte del ecosistema simulado de La Placeta.","Les placetes (Pz) són una moneda fictícia, sense valor real ni validesa legal. El Banc forma part de l’ecosistema simulat de La Placeta.","Placetas (Pz) are a fictional currency with no real value or legal validity. The Bank is part of La Placeta’s simulated ecosystem."),
  trans:tr("Subvenciones, becas y PostBecas se expresan en placetas (Pz), una moneda ficticia sin valor real. No circula dinero real.","Subvencions, beques i PostBeques s’expressen en placetes (Pz), una moneda fictícia sense valor real. No circula diners reals.","Grants, scholarships and PostBecas are expressed in placetas (Pz), a fictional currency with no real value. No real money is involved."),
  pid:tr("PlacetaID y el DIP son del ecosistema ficticio de La Placeta: no tienen validez jurídica ni sustituyen al DNI o NIE.","PlacetaID i el DIP són de l’ecosistema fictici de La Placeta: no tenen validesa jurídica ni substitueixen el DNI o NIE.","PlacetaID and the DIP belong to La Placeta’s fictional ecosystem: no legal validity and they don’t replace official ID."),
  edu:tr("Las becas y PostBecas de PlacetaEDU se expresan en placetas (Pz), una moneda ficticia sin valor real. No circula dinero real.","Les beques i PostBeques de PlacetaEDU s’expressen en placetes (Pz), una moneda fictícia sense valor real. No circula diner real.","PlacetaEDU scholarships and PostBecas are expressed in placetas (Pz), a fictional currency with no real value. No real money is involved."),
  nexe:tr("Convocatorias, proyectos y cargos internos de Nexe pertenecen al juego de rol de La Placeta y no tienen carácter oficial.","Convocatòries, projectes i càrrecs interns de Nexe pertanyen al joc de rol de La Placeta i no tenen caràcter oficial.","Nexe calls, projects and internal roles belong to La Placeta’s role-play and are not official."),
  docs:tr("El código normativo interno es del ecosistema simulado de La Placeta y no tiene validez legal fuera de él.","El codi normatiu intern és de l’ecosistema simulat de La Placeta i no té validesa legal fora d’ell.","The internal code of rules belongs to La Placeta’s simulated ecosystem and has no legal validity outside it.")}[k];
 const key="lp-fict-"+k;try{if(sessionStorage.getItem(key))return}catch(e){}
 const d=document.createElement("div");d.id="fict";d.setAttribute("role","note");d.innerHTML=`<span>${ico("shield","xs")}</span><p>${M}</p><button aria-label="${t("close")}">✕</button>`;
 document.body.appendChild(d);$("button",d).onclick=()=>{d.classList.add("out");try{sessionStorage.setItem(key,1)}catch(e){}setTimeout(()=>d.remove(),300)};
}
function render(){document.documentElement.lang=lang;const o=$("#dlg");if(o&&o.open)o.close();header();footer();R[page]();wireCar();seoRoute();fict()}
window.addEventListener("hashchange",()=>{setTimeout(()=>{seoRoute();fict()},0);if(page=="plan"){fromHash()}else if(page=="vod"){vodHash()}else if(page=="proj"){proj()}else if(page=="news"||page=="gallery"){R[page]();window.scrollTo(0,0)}});
function seoRoute(){
 if(page=="news"){const m=location.hash.match(/^#noticia-([a-z0-9-]+)$/),n=m&&D.NEWS.find(x=>x.id==m[1]);if(n)return seo({title:L(n.t)+" · Grupo de La Placeta",desc:L(n.s),type:"article",img:n.og||"img/og.png",ld:{"@context":"https://schema.org","@type":"NewsArticle",headline:L(n.t),description:L(n.s),datePublished:n.date,inLanguage:lang,image:ORIGIN+"/"+(n.og||"img/og.png"),dateModified:n.date,mainEntityOfPage:ORIGIN+"/"+staticUrl(),articleBody:L(n.b).filter(x=>!x.startsWith("## ")).join(" ").slice(0,1500),author:{"@type":"Organization",name:"Grupo de La Placeta"},publisher:{"@type":"Organization",name:"Grupo de La Placeta",logo:{"@type":"ImageObject",url:ORIGIN+"/img/logo-claro.png"}}}})}
 if(page=="gallery"){const m=location.hash.match(/^#album-([a-z0-9-]+)$/),a=m&&D.ALB.find(x=>x.id==m[1]);if(a)return seo({title:L(a.t)+" · Galería · Grupo de La Placeta",desc:fmt(a.date)+(a.info?" · "+a.info:"")+" · "+a.photos.length+" "+t("photos")+". "+t("galP"),img:a.og,ld:{"@context":"https://schema.org","@type":"ImageGallery",name:L(a.t),datePublished:a.date,image:ORIGIN+"/"+(a.og||"img/og.png"),isPartOf:{"@type":"WebSite",name:"Grupo de La Placeta",url:ORIGIN+"/"}}})}
 if(page=="plan"){const m=location.hash.match(/^#ambito-(\d\d)$/),i=m?+m[1]-1:-1;if(i>=0&&i<27){const a=D.PLAN[lang][i];return seo({title:m[1]+" · "+a[0]+" · Plan 2027 · Grupo de La Placeta",desc:a[1],ld:{"@context":"https://schema.org","@type":"WebPage",name:a[0],description:a[1],isPartOf:{"@type":"WebSite",name:"Grupo de La Placeta",url:ORIGIN+"/"}}})}}
 if(page=="proj"){const p=D.PROJ.find(x=>x.s==location.hash.slice(1)),o=p&&LX(p.s);if(p&&o)return seo({title:p.n+" · Grupo de La Placeta",desc:(o.lead||L(p.d)),img:RO[p.s]?"img/proy/r-"+RO[p.s]+".png":p.img,ld:{"@context":"https://schema.org","@type":"WebPage",name:p.n,description:o.lead||L(p.d),isPartOf:{"@type":"WebSite",name:"Grupo de La Placeta",url:ORIGIN+"/"}}})}
 seo({})}
render();seoRoute();if(page=="vod")vodHash();
})();
