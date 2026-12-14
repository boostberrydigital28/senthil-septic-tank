import fs from 'node:fs';import C from './config.mjs';import {services as S,t as T} from './content.mjs';
const out='dist';fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);
fs.cpSync('src/assets',out+'/assets',{recursive:true});for(const f of ['styles.css','main.js'])fs.copyFileSync('src/'+f,out+'/'+f);
const wa=s=>`${C.wa}?text=${encodeURIComponent(`Hello, I am looking for ${s} services. Please share the details.`)}`;
const cta=(L,s='septic tank cleaning')=>`<p class="cta"><a class="btn" href="tel:${C.phone}">${L.call}</a><a class="btn alt" href="${wa(s)}" target="_blank" rel="noopener">${L.wa}</a></p>`;
const img=(n,a,x='loading="lazy"')=>`<img src="/assets/${n}.webp" alt="${a}" ${x}>`;
const biz={'@type':'LocalBusiness','@id':C.site+'/#business',name:C.name,url:C.site+'/',telephone:C.phone,logo:C.site+'/assets/logo.webp',image:C.site+'/assets/pump.webp',address:{'@type':'PostalAddress',addressLocality:'Puthiyangadi, Kannur',addressRegion:'Kerala',addressCountry:'IN'},areaServed:T.en.areas};
const urls=[];
function page(path,lang,title,desc,body,graph){const L=T[lang],h=lang=='ml'?'/ml/':'/',u=C.site+path;if(path!='/404.html')urls.push(u);
const ids=['home','about','services','areas','gallery','reviews','contact'];
const file=out+(path.endsWith('/')?path+'index.html':path);fs.mkdirSync(file.replace(/[^/]*$/,''),{recursive:true});
fs.writeFileSync(file,`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${u}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${u}"><meta property="og:type" content="website"><meta property="og:image" content="${C.site}/assets/hero.webp"><link rel="icon" href="/assets/logo.webp">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&family=Noto+Sans+Malayalam:wght@400;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[biz,...graph]})}</script></head><body>
<header><a class="brand" href="${h}">${img('logo',C.name+' logo','')}<span>Senthil<small>Septic Tank Cleaning</small></span></a><button id="menu" aria-expanded="false" aria-label="Menu">☰</button>
<nav>${L.nav.map((n,i)=>`<a href="${h}#${ids[i]}">${n}</a>`).join('')}<a href="${lang=='ml'?'/':'/ml/'}">${lang=='ml'?'English':'മലയാളം'}</a></nav><a class="btn call" href="tel:${C.phone}">${L.call}</a></header>
<main>${body}</main><footer><div>${img('logo',C.name)}<p><b>${C.name}</b><br>Puthiyangadi, Kannur, Kerala<br><a href="tel:${C.phone}">${C.phoneText}</a><br><a href="${C.wa}">WhatsApp</a><br><a href="${C.review}" target="_blank" rel="noopener">Google Review</a></p></div>
<div>${S.map(s=>`<a href="/services/${s[0]}/">${s[2]}</a>`).join('')}</div><div><p>${L.about}</p><p>${L.areas.join(', ')}</p><p>${L.nav.map((n,i)=>`<a href="${h}#${ids[i]}">${n}</a>`).join(' ')}</p><p>© ${new Date().getFullYear()} ${C.name}</p></div></footer>
<a class="float" href="${wa('septic tank cleaning')}" target="_blank" rel="noopener">WhatsApp</a><script src="/main.js" defer></script></body></html>`)}
const gal={pits:'Opened septic pits with covers removed',waste:'Septic pit containing plastic waste, with pipe',slab:'Cement-sealed tank cover slab',water:'Excavated pit holding water',hose:'Suction hose and ladder in an open tank',dug:'Excavated pit beside a garden',chambers:'Three open drainage chambers',pump:'Pump and hose at an open tank'};
for(const l of ['en','ml']){const L=T[l],m=l=='ml';
page(m?'/ml/':'/',l,m?'സെപ്റ്റിക് ടാങ്ക് ക്ലീനിംഗ് കണ്ണൂർ | Senthil':'Septic Tank Cleaning in Kannur & Kasaragod | Senthil',L.lead,`
<section id="home" class="hero"><div><h1>${L.h1}</h1><p>${L.lead}</p>${cta(L)}</div>${img('hero','Illustration of a septic tank cleaning tanker and worker outside a house','fetchpriority="high"')}</section>
<section id="about"><h2>${L.nav[1]}</h2><p>${L.about}</p></section>
<section id="services"><h2>${L.nav[2]}</h2><div class="grid">${S.map(s=>{const n=s[m?5:2];return `<article>${img(s[1],n)}<h3>${m?n:`<a href="/services/${s[0]}/">${n} in Kannur</a>`}</h3><p>${s[m?6:3]}</p>${m?'':`<ul>${s[4].map(b=>`<li>${b}</li>`).join('')}</ul>`}${cta(L,s[2])}</article>`}).join('')}</div></section>
<section class="ink"><h2>${L.whyT}</h2><ul class="why">${L.why.map(w=>`<li>${w}</li>`).join('')}</ul></section>
<section id="areas"><h2>${L.areasT}</h2><ul class="chips">${L.areas.map(a=>`<li>${a}</li>`).join('')}</ul><p>${L.areaNote}</p></section>
<section id="gallery"><h2>${L.galT}</h2><div class="gal">${Object.entries(gal).map(([k,a])=>`<button>${img(k,a)}</button>`).join('')}</div><dialog><img alt=""><button aria-label="Close">✕</button></dialog></section>
<section id="reviews" class="rev"><h2>${L.revT}</h2><p>${L.rev}</p><a class="btn" href="${C.review}" target="_blank" rel="noopener">${L.revB}</a></section>
<section><h2>${L.faqT}</h2>${L.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>
<section id="contact"><h2>${L.conT}</h2><div class="two"><div><p><b>${C.name}</b><br>Puthiyangadi, Kannur, Kerala<br>Phone / WhatsApp: ${C.phoneText}<br>${L.areas.join(', ')}</p>${cta(L)}
<iframe title="Map of Puthiyangadi, Kannur" loading="lazy" src="https://maps.google.com/maps?q=Puthiyangadi,Kannur,Kerala&output=embed"></iframe>${C.mapsUrl?`<a href="${C.mapsUrl}">Google Maps</a>`:''}</div>
<form name="enquiry" method="POST" data-netlify="true" netlify-honeypot="company" data-ok="${L.ok}" data-err="${L.err}"><input type="hidden" name="form-name" value="enquiry"><p hidden><input name="company"></p>
<label>${L.f[0]}<input name="name" required minlength="2" maxlength="60"></label><label>${L.f[1]}<input name="phone" type="tel" required pattern="[+0-9 ]{10,15}"></label>
<label>${L.f[2]}<select name="service" required><option value="">—</option>${S.map(s=>`<option value="${s[2]}">${s[m?5:2]}</option>`).join('')}</select></label>
<label>${L.f[3]}<input name="location" required maxlength="100"></label><label>${L.f[4]}<textarea name="message" required minlength="5" maxlength="1000"></textarea></label><button class="btn">${L.f[5]}</button><p role="status"></p></form></div></section>`,
[{'@type':'FAQPage',mainEntity:L.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}])}
for(const s of S){const p=`/services/${s[0]}/`,L=T.en;page(p,'en',`${s[2]} in Kannur | Senthil`,`${s[3]} Call ${C.phoneText}.`,`
<section><p><a href="/">Home</a> / <a href="/#services">Services</a> / ${s[2]}</p><div class="two"><div><h1>${s[2]} in Kannur</h1><p>${s[3]}</p><h2>How it helps</h2><ul>${s[4].map(b=>`<li>${b}</li>`).join('')}</ul><h2>How to enquire</h2><p>Call or WhatsApp us with your location and a short description of the problem. We take enquiries from ${L.areas.join(', ')}.</p>${cta(L,s[2])}</div>${img(s[1],s[2]+' work photo','')}</div></section>`,
[{'@type':'Service',name:s[2],description:s[3],provider:{'@id':C.site+'/#business'},areaServed:L.areas},{'@type':'BreadcrumbList',itemListElement:[['Home','/'],['Services','/#services'],[s[2],p]].map(([name,x],i)=>({'@type':'ListItem',position:i+1,name,item:C.site+x}))}])}
page('/404.html','en','Page not found','Page not found','<section><h1>Page not found</h1><a class="btn" href="/">Go home</a></section>',[]);
fs.writeFileSync(out+'/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${u}</loc></url>`).join('')}</urlset>`);
fs.writeFileSync(out+'/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${C.site}/sitemap.xml\n`);
