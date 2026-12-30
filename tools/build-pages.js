// Builds /work/ pages, sitemap.xml, and the no-script project list. Run: node tools/build-pages.js
const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..'));
global.window={};require('../cases.js');const C=window.CASES,V=require('../videos.json'),G=require('../graphics.json');
const B='https://tolulopejohnson.github.io/',esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wp=(d,f)=>`../../i/${d}/${f.replace(/\.\w+$/,'.webp')}`,wa=t=>'https://wa.me/2349034741263?text='+encodeURIComponent(t);
const TT=['ocof-keyvisual.jpg','jersey-away-campaign.jpg','rollup.jpg','tt-seven-accounts.jpg','ocof-main-flyer.jpg','jersey-lineup.jpg','tt-black-friday-final.jpg','ocof-bifold-in.jpg'];
const head=(t,d,u,img,ld,up)=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t)}</title><meta name="description" content="${esc(d)}"><link rel="canonical" href="${u}"><meta name="robots" content="index,follow,max-image-preview:large"><meta name="author" content="Tolulope Johnson"><meta name="theme-color" content="#121214">
<link rel="icon" href="${up}favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="32x32" href="${up}favicon-32.png"><link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<meta property="og:type" content="article"><meta property="og:site_name" content="Tolulope Johnson"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${u}"><meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t)}"><meta name="twitter:description" content="${esc(d)}"><meta name="twitter:image" content="${img}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>
<link rel="preload" href="${up}f/bricolage.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${up}work/work.css?v=1"></head><body>
<a class="skip" href="#main">Skip to the project</a>
<header><div class="wrap"><a class="logo" href="${up}"><b>TJ</b>Tolulope Johnson</a><nav aria-label="Main"><a href="${up}work/">All projects</a><a href="${up}#services">Services</a><a href="${up}#about">About</a></nav><a class="btn ink sm" href="${up}#contact">Work with me</a></div></header>
<main id="main">`;
const foot=up=>`</main><footer><div class="wrap"><span>© 2026 Tolulope Johnson · Lagos, Nigeria</span><span><a href="https://www.linkedin.com/in/tolulopejohnson/">LinkedIn</a> · <a href="https://instagram.com/dejolasgraphics">Instagram</a> · <a href="${up}">Drive the street</a></span></div></footer>`;
const person={'@type':'Person','@id':B+'#person',name:'Tolulope Johnson',url:B};
const share=`<script>document.getElementById('share').onclick=async e=>{const b=e.currentTarget,u=document.querySelector('link[rel=canonical]').href;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({title:document.title,url:u});else{await navigator.clipboard.writeText(u);b.textContent='Link copied';setTimeout(()=>b.textContent='Share this project',2200)}}catch(x){}};
document.querySelectorAll('video').forEach(v=>v.addEventListener('play',()=>document.querySelectorAll('video').forEach(o=>o!==v&&o.pause())))</script>`;
C.forEach((c,i)=>{const u=B+'work/'+c.id+'/',up='../../';
 const vs=(c.id==='tentrade'?V.filter(v=>/tentrade/i.test(v.client||'')&&v.wall):V.filter(v=>v.case===c.id)).slice(0,6);
 let gs=c.id==='tentrade'?TT.map(f=>G.find(g=>g.file===f)).filter(Boolean):G.filter(g=>g.case===c.id);
 if(c.id==='ocof')gs=[...gs.filter(g=>g.cat==='Event slides').slice(0,4),...gs.filter(g=>g.cat!=='Event slides')];gs=gs.slice(0,16);
 const hero=vs.find(v=>v.slug===c.heroVideo)||V.find(v=>v.slug===c.heroVideo)||(c.cover.startsWith('p-')?vs[0]:null),n=C[(i+1)%C.length];
 const ld=[{'@context':'https://schema.org','@type':'CreativeWork',name:c.title,description:c.teaser,url:u,image:B+'work/og/'+c.id+'.jpg',creator:person},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Home',B],['Projects',B+'work/'],[c.title,u]].map((x,k)=>({'@type':'ListItem',position:k+1,name:x[0],item:x[1]}))}];
 const vid=(v,f)=>`<figure${v.w<v.h?' class="tall"':''}><video controls playsinline preload="none" poster="${wp('m','p-'+v.slug+'.jpg')}" style="aspect-ratio:${v.w}/${v.h}" src="../../v/${v.slug}.mp4" aria-label="${esc(v.title)}"></video><figcaption>${esc(v.title)}<span>${esc(v.dur)}</span></figcaption></figure>`;
 const html=head(`${c.title} — ${c.kicker.split(' · ')[0]} by Tolulope Johnson`,c.teaser,u,B+'work/og/'+c.id+'.jpg',ld,up)+`
<section class="top"><div class="wrap"><p class="crumb"><a href="../">All projects</a> / ${esc(c.kicker)}</p><h1>${esc(c.title)}</h1><p class="lead">${esc(c.lead)}</p></div></section>
<div class="wrap hero">${hero?vid(hero):`<img src="${wp('m',c.cover)}" alt="${esc(c.title)}">`}</div>
<div class="wrap body"><div class="story">${(c.body||[]).map(p=>`<p>${esc(p)}</p>`).join('')}${c.subs?`<ul class="subs">${c.subs.map(k=>C.find(x=>x.id===k)).filter(Boolean).map(x=>`<li><a href="../${x.id}/">${esc(x.title)} →</a></li>`).join('')}</ul>`:''}</div>
<aside><dl><dt>Client</dt><dd>${esc(c.client)}</dd><dt>My role</dt><dd>${esc(c.role)}</dd><dt>What I made</dt><dd><ul>${(c.deliverables||[]).map(d=>`<li>${esc(d)}</li>`).join('')}</ul></dd></dl><button class="btn" id="share" type="button">Share this project</button></aside></div>
${vs.filter(v=>v!==hero).length?`<section class="wrap sec"><h2>On screen</h2><div class="films">${vs.filter(v=>v!==hero).map(v=>vid(v)).join('')}</div></section>`:''}
${c.life?`<section class="wrap sec"><h2>${esc(c.life.title)}</h2><p class="cr">${esc(c.life.credit)}</p><div class="pics">${c.life.files.map(f=>`<img src="${wp('m',f)}" alt="${esc(c.title)}, ${esc(c.life.title.toLowerCase())}" loading="lazy">`).join('')}</div></section>`:''}
${gs.length?`<section class="wrap sec"><h2>In print &amp; pixels</h2><div class="pics">${gs.map(g=>`<a href="../../i/${g.file}"><img src="${wp('m',g.file)}" width="${g.w}" height="${g.h}" alt="${esc(g.title)}" loading="lazy"></a>`).join('')}</div></section>`:''}
<section class="cta"><div class="wrap"><h2>Want something like this?</h2><a class="btn ink" href="${wa(`Hi Tolulope, I saw your ${c.title} work and I'd like something like it.`)}">Let’s talk on WhatsApp →</a></div></section>
<a class="next" href="../${n.id}/"><div class="wrap"><span>Next project</span><b>${esc(n.title)} →</b></div></a>`+foot(up)+share+'</body></html>';
 fs.mkdirSync('work/'+c.id,{recursive:true});fs.writeFileSync('work/'+c.id+'/index.html',html)});
const t='Projects by Tolulope Johnson — brand, motion, film and event design',d='Eight case studies from Lagos designer, motion artist and filmmaker Tolulope Johnson: TenTrade, Novacrust, Youfanly, Omibus, ACED Group and more.';
fs.writeFileSync('work/index.html',head(t,d,B+'work/',B+'og.jpg',{'@context':'https://schema.org','@type':'CollectionPage',name:t,url:B+'work/',author:person,hasPart:C.map(c=>({'@type':'CreativeWork',name:c.title,url:B+'work/'+c.id+'/'}))},'../')+`<section class="top"><div class="wrap"><h1>Projects</h1><p class="lead">${C.length} bodies of work, each with the story behind it.</p></div></section><div class="wrap list">${C.map(c=>`<a href="${c.id}/"><img src="../i/m/${c.cover.replace(/\.\w+$/,'.webp')}" alt="" loading="lazy"${c.id==='figo'?' style="object-position:50% 88%"':''}><span>${esc(c.kicker)}</span><b>${esc(c.title)}</b><p>${esc(c.teaser)}</p></a>`).join('')}</div>`+foot('../')+'</body></html>');
const day=new Date().toISOString().slice(0,10);
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${[['',B+'og.jpg'],['work/',B+'og.jpg'],...C.map(c=>['work/'+c.id+'/',B+'work/og/'+c.id+'.jpg'])].map(x=>`<url><loc>${B+x[0]}</loc><lastmod>${day}</lastmod><image:image><image:loc>${x[1]}</image:loc></image:image></url>`).join('\n')}\n</urlset>\n`);
let h=fs.readFileSync('index.html','utf8');const ns=`<noscript><section style="max-width:900px;margin:40px auto;padding:0 20px"><h2>Selected work by Tolulope Johnson</h2><ul>${C.map(c=>`<li><a href="work/${c.id}/"><b>${esc(c.title)}</b></a>: ${esc(c.teaser)}</li>`).join('')}</ul></section></noscript>`;
h=h.replace(/<!--NOSCRIPT-->|<noscript><section[\s\S]*?<\/noscript>/,()=>ns);fs.writeFileSync('index.html',h);console.log('built',C.length);
