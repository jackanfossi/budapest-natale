const $=(s,r=document)=>r.querySelector(s), app=$('#app');
const COL={19:'#17463a',20:'#b81f26',21:'#17375c',22:'#84451c'};
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('bud-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('bud-'+k,JSON.stringify(v))}catch{}}};
const fiocco='<svg class="fi" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4v40M6.700 14l34.600 20M41.300 14 6.700 34M18 7l6 6 6-6M18 41l6-6 6 6M7 22l8-2-2-8M41 26l-8 2 2 8M41 22l-8-2 2-8M7 26l8 2-2 8"/></svg>';
const foto=(n,alt='')=>`<img class="f" src="assets/${n.startsWith('neve-')?'gif':'foto'}/${n}.webp" alt="${alt}" loading="lazy">`;
const ico=n=>`<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const ext='target="_blank" rel="noopener"';
const luogo=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const strada=(a,b,t)=>'https://www.google.com/maps/dir/?api=1'+(a?'&origin='+encodeURIComponent(a):'')+'&destination='+encodeURIComponent(b)+'&travelmode='+(t==='piedi'?'walking':'transit');

/* ora di Budapest (stessa dell'Italia) */
const quando=(g,o)=>new Date(`2026-12-${g}T${o}:00+01:00`);
function momento(){
  const ora=new Date(), tutte=GIORNI.flatMap(g=>g.tappe.map(t=>({...t,g:g.g,ts:quando(g.g,t.ora)})));
  if(ora<tutte[0].ts) return {prima:true,t:tutte[0]};
  if(ora-tutte.at(-1).ts>4*36e5) return {dopo:true,t:tutte.at(-1)};
  let i=tutte.findLastIndex(t=>t.ts<=ora); return {t:tutte[i],poi:tutte[i+1]};
}
function conto(){
  const oggi=new Date().toLocaleDateString('en-CA',{timeZone:'Europe/Rome'});
  const n=Math.round((Date.parse('2026-12-19')-Date.parse(oggi))/864e5);
  return n>1?`Mancano ${n} giorni`:n===1?'Si parte domani!':n===0?'Si parte oggi!':n>=-3?'Ci siamo!':'Che bello è stato';
}

const CUORE=`<svg class="cuore" viewBox="0 0 320 300" role="img" aria-label="Cuore di pan di zenzero con scritto Giulia e Giacomo">
<path d="M160 22c-6-14 6-22 0-22" fill="none" stroke="#fffdf8" stroke-width="4"/>
<path d="M160 284C64 222 14 168 14 104 14 54 50 20 92 20c30 0 54 16 68 40 14-24 38-40 68-40 42 0 78 34 78 84 0 64-50 118-146 180z" fill="#b81f26"/>
<path d="M160 284C64 222 14 168 14 104c0-6 .5-12 1.600-17C20 148 72 200 160 258c88-58 140-110 144.400-171 1.100 5 1.600 11 1.600 17 0 64-50 118-146 180z" fill="#8f141b"/>
<path id="bordo" d="M160 256C76 200 33 154 33 104c0-38 27-65 59-65 30 0 52 18 68 50 16-32 38-50 68-50 32 0 59 27 59 65 0 50-43 96-127 152z" fill="none" stroke="#fffdf8" stroke-width="9" stroke-linecap="round" stroke-dasharray=".1 13.200"/>
<g font-family="'Oleo Script',cursive" font-size="51" fill="#fffdf8" text-anchor="middle"><text x="160" y="118">Giulia</text><text x="160" y="176" font-size="39">Giacomo</text><text x="160" y="143" font-size="25" fill="#ffcb57">e</text></g>
<g fill="#ffcb57"><path id="fg" transform="translate(0 -12)" d="M160 222c5-8 15-3 11 5-2 4-7 7-11 10-4-3-9-6-11-10-4-8 6-13 11-5z"/></g>
<g fill="none" stroke="#fffdf8" stroke-width="3.500" stroke-linecap="round"><path d="M66 72c8-10 20-10 24-2M72 84c10-3 18 0 20 7M254 72c-8-10-20-10-24-2M248 84c-10-3-18 0-20 7"/></g>
</svg>`;

function vAvvento(){
  const m=momento(), t=m.t, aperte=mem.get('porte',[]);
  const ad=m.prima?{a:'Si comincia sabato alle 18:45',b:t.t,c:'Poi dritti ai mercatini'}
    :m.dopo?{a:'Il viaggio è finito',b:'Riguardiamolo insieme',c:'Tutte le tappe sono ancora qui'}
    :{a:`Adesso, dalle ${t.ora}`,b:t.t,c:m.poi?`Poi alle ${m.poi.ora}: ${m.poi.t}`:'Buon rientro'};
  return `<header class="hero glassa">${`<img class="f" src="assets/foto/basilica.webp" alt="Il mercatino di Natale davanti alla Basilica di Santo Stefano" fetchpriority="high">`}<canvas aria-hidden="true"></canvas>
  <div class="w">${CUORE}<h1>Budapest a Natale</h1><p>Dal 19 al 22 dicembre, tra mercatini, luci e vin brulé.</p><div class="conto">${conto()}</div></div></header>
  <div class="w"><a class="adesso" href="#giorno-${t.g}${m.prima||m.dopo?'':'-t'+GIORNI.find(g=>g.g===t.g).tappe.findIndex(x=>x.ora===t.ora)}"><div><span>${ad.a}</span><strong>${ad.b}</strong><span>${ad.c}</span></div></a>
  <section class="s"><h2>Quattro finestrelle da aprire</h2><p>Come un calendario dell’avvento, ma dentro c’è il nostro viaggio. Tocca una casella.</p>
  <div class="porte">${GIORNI.map(g=>`<div class="porta ${aperte.includes(g.g)?'aperta':''}" data-g="${g.g}" style="--c:${COL[g.g]}"><a class="in" href="#giorno-${g.g}" ${aperte.includes(g.g)?'':'tabindex="-1"'}>${foto(g.cover)}<b>${g.titolo}</b><span>Apri il ${g.g}</span></a><button class="anta" aria-label="Apri la finestrella del ${g.g} dicembre" ${aperte.includes(g.g)?'tabindex="-1"':''}>${fiocco}<b>${g.g}</b><span>${g.nome}</span></button></div>`).join('')}</div></section>
  </div>
  <div class="w">${piede()}</div>`;
}
const piede=()=>`<footer><details><summary>Crediti di foto e mappa</summary><p>Foto da Wikimedia Commons, ridimensionate e in parte ritagliate o animate con la neve: ${CREDITI.map(c=>`<a href="${c.page}" ${ext}>${c.n}</a> (${c.by}, ${c.licurl?`<a href="${c.licurl}" ${ext}>${c.lic}</a>`:c.lic})`).join('; ')}. Le foto di noi due sono nostre. Mappa e distanze: © <a href="https://www.openstreetmap.org/copyright" ${ext}>OpenStreetMap</a>.</p></details></footer>`;

const selettore=(g,base)=>`<nav class="sel" aria-label="Scegli il giorno" style="--c:${COL[g]}"><div>${GIORNI.map(x=>`<a href="#${base}-${x.g}" ${x.g===g?'aria-current="page"':''}>${x.nome.slice(0,3)}<b>${x.g}</b></a>`).join('')}</div></nav>`;

function vGiorno(n){
  const g=GIORNI.find(x=>x.g===n), i=GIORNI.indexOf(g), dopo=GIORNI[i+1];
  return `<div style="--c:${COL[n]}">${selettore(n,'giorno')}
  <header class="cop glassa">${foto(g.cover)}<div class="w"><h1>${g.titolo}</h1><p>${g.intro}</p></div></header>
  <div class="w linea"><ol>${g.tappe.map((t,k)=>{
    const L=t.l&&LUOGHI[t.l], da=t.leg&&t.leg.da&&LUOGHI[t.leg.da], leg=t.leg?(L&&da?`<a class="leg" href="${strada(da.q,L.q,t.leg.tipo)}" ${ext}>${ico(t.leg.tipo)}<span>${t.leg.m}. <u>Vedi strada</u></span></a>`:`<div class="leg">${ico(t.leg.tipo)}<span>${t.leg.m}</span></div>`):'';
    return `<li class="tappa" id="t${k}">${leg}<article class="tc ${t.star?'star':''}">${t.foto?foto(t.foto,t.t):''}<div class="b"><div class="ora">${t.ora}</div><h3>${t.t}</h3><p>${t.d}</p>${t.link||L?`<div class="az">${t.link?`<a class="btn" href="${t.link[1]}" ${ext}>${t.link[0]}${ico('freccia')}</a>`:''}${L?`<a class="btn l" href="${luogo(L.q)}" ${ext}>Apri in Maps</a>`:''}</div>`:''}</div></article></li>`}).join('')}</ol>${dopo?'':`<figure class="noi">${foto('noi-bacio','Noi due sotto l’albero di Natale')}<figcaption lang="hu">Boldog karácsonyt!</figcaption></figure>`}
  <div class="dopo">${dopo?`<a class="btn" href="#giorno-${dopo.g}">Vai a ${dopo.nome.toLowerCase()} ${dopo.g}</a>`:`<a class="btn" href="#avvento">Torna all’inizio</a>`}</div></div></div>`;
}

function vMappa(n){
  const g=GIORNI.find(x=>x.g===n), seq=[], vis=[];
  g.tappe.forEach(t=>{if(!t.l)return;const L=LUOGHI[t.l];if(seq.at(-1)!==t.l)seq.push(t.l);if(t.l!=='bb'&&!vis.some(v=>v.l===t.l))vis.push({l:t.l,t,...L})});
  const P=[LUOGHI.bb,...vis], xs=P.map(p=>p.x), ys=P.map(p=>p.y);
  let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const r=Math.min(innerWidth,1400)/Math.min(innerHeight*.58,520); let w=(x1-x0)*1.28+40,h=(y1-y0)*1.28+40; if(w/h<r)w=h*r;else h=w/r;
  const cx=(x0+x1)/2,cy=(y0+y1)/2,px=w/Math.min(innerWidth,1400);
  /* etichette numeriche: allontana i pallini sovrapposti */
  const N=vis.map(v=>({...v,px:v.x,py:v.y})), R=15*px;
  const casa={px:LUOGHI.bb.x,py:LUOGHI.bb.y,fisso:1}; const all=[casa,...N];
  for(let k=0;k<80;k++)for(let a=0;a<all.length;a++)for(let b=a+1;b<all.length;b++){const A=all[a],B=all[b];let dx=B.px-A.px,dy=B.py-A.py,d=Math.hypot(dx,dy)||.01;const m=(A.fisso?2.5:2.15)*R;if(d<m){if(d<.1){dx=1;dy=.3;d=1}const s=(m-d)/2;if(!A.fisso){A.px-=dx/d*s;A.py-=dy/d*s}B.px+=dx/d*s*(A.fisso?2:1);B.py+=dy/d*s*(A.fisso?2:1)}}
  return `<div style="--c:${COL[n]}">${selettore(n,'mappa')}
  <div class="tela"><svg viewBox="${cx-w/2} ${cy-h/2} ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mappa delle tappe di ${g.nome}">
  ${MAPPA.pk.map(d=>`<path class="pk" d="${d}"/>`).join('')}<path class="rd" d="${MAPPA.rd}"/>${MAPPA.riv.map(d=>`<path class="riv" d="${d}"/>`).join('')}
  <path d="M205 416 287 411M372 548 280 545" stroke="#fff" stroke-width="5"/>
  <path class="via" stroke-width="${3.2*px}" stroke-dasharray="${.1*px} ${7*px}" d="M${seq.map(k=>LUOGHI[k].x+' '+LUOGHI[k].y).join('L')}"/>
  ${N.map((v,k)=>`<line x1="${v.x}" y1="${v.y}" x2="${v.px}" y2="${v.py}" stroke="${COL[n]}" stroke-width="${1.5*px}"/><circle cx="${v.px}" cy="${v.py}" r="${R}" fill="${COL[n]}" stroke="#fff" stroke-width="${2*px}"/><text x="${v.px}" y="${v.py+5*px}" font-size="${15*px}" fill="#fff" text-anchor="middle">${k+1}</text>`).join('')}
  <g transform="translate(${LUOGHI.bb.x} ${LUOGHI.bb.y}) scale(${px})"><path d="M0 18C-13 9-19 2-19-6c0-7 5-11 10-11 4 0 7 2 9 6 2-4 5-6 9-6 5 0 10 4 10 11C19 2 13 9 0 18z" fill="#ffcb57" stroke="#14231f" stroke-width="2.500"/></g>
  </svg></div>
  <div class="w"><div class="casa"><div><h3>Rock Rose, il nostro cuore giallo</h3><p>Petőfi tér 3-5, sul Danubio</p><div class="az"><a class="btn l" href="${strada('',LUOGHI.bb.q,'transit')}" ${ext}>Portami a casa</a></div></div><svg class="cg" viewBox="-21 -19 42 39" aria-hidden="true"><path d="M0 18C-13 9-19 2-19-6c0-7 5-11 10-11 4 0 7 2 9 6 2-4 5-6 9-6 5 0 10 4 10 11C19 2 13 9 0 18z" fill="#ffcb57"/></svg></div>
  <div class="elm">${vis.map((v,k)=>`<a href="${luogo(v.q)}" ${ext}><i>${k+1}</i>${v.n}<span>${v.t.ora}</span></a>`).join('')}</div>${piede()}</div></div>`;
}

function vPrenota(){
  const ok=mem.get('fatti',[]), tot=PRENOTA.reduce((s,p)=>s+(p.pn||0),0);
  return `<div style="--c:${COL[20]}"><header class="testa glassa"><div class="w"><h1>Da prenotare</h1><p>In ordine di urgenza. Spunta quello che è fatto: la spunta resta su questo telefono.</p></div></header>
  <div class="w"><ul>${PRENOTA.map(p=>`<li class="ck ${ok.includes(p.id)?'ok':''}" data-id="${p.id}"><button role="checkbox" aria-checked="${ok.includes(p.id)}" aria-label="${p.t}: fatto">${ico('spunta')}</button><div><h3>${p.t}</h3><div class="r"><span>${p.q}</span><b>${p.p}</b></div>${p.n?`<p class="n">${p.n}</p>`:''}<div class="az"><a class="btn" href="${p.u}" ${ext}>Apri il sito${ico('freccia')}</a>${p.tel?`<a class="btn l" href="tel:${p.tel}">Chiama la pista</a>`:''}</div></div></li>`).join('')}</ul>
  <div class="tot"><span>Totale a testa, interi</span><b>${tot.toFixed(2).replace('.',',')} €</b></div><p class="fine">Senza noleggio pattini, ristoranti e Parlamento. Prezzi in fiorini convertiti al cambio del 15 dicembre 2026.</p>
  <section class="s"><h2>Qui si entra e basta</h2><p>Mama Goulash, Karaván, Szimpla, Smashy, Mercato Centrale e New York Café a colazione non hanno bisogno di prenotazione.</p></section>${piede()}</div></div>`;
}
function vGolosi(){
  return `<div style="--c:${COL[22]}"><header class="testa conf glassa"><div class="w"><div><h1>Cose buone</h1><p>La lista di quello che dobbiamo assaggiare.</p></div>${foto('noi-grinch','Giulia con la scatola del Grinch in testa')}</div></header>
  <div class="w"><ul class="gol">${GOLOSI.map(x=>`<li>${foto(x.foto,x.t)}<div><h3>${x.t}</h3><p>${x.s}</p><p>${x.o}</p><strong>${x.w}</strong><div class="az"><a class="btn l" href="${luogo(LUOGHI[x.l].q)}" ${ext}>Maps</a></div></div></li>`).join('')}</ul>
  <section class="s"><h2>Se avanza posto</h2><div class="ris">${RISERVE.map(r=>`<a href="${luogo(r[2])}" ${ext}><b>${r[0]}</b><span>${r[1]}</span></a>`).join('')}</div></section>
  ${piede()}</div></div>`;
}

let stopNeve=null;
function neve(c){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return null;
  const x=c.getContext('2d'); let W,H,id,F,vivo=true; const dpr=Math.min(devicePixelRatio,2);
  const mis=()=>{W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);F=Array.from({length:Math.min(110,W/4)},()=>({x:Math.random()*W,y:Math.random()*H,r:.8+Math.random()*2.6,f:Math.random()*6.3}))};
  const passo=()=>{x.clearRect(0,0,W,H);x.fillStyle='#fff';for(const s of F){s.y+=.35+s.r*.34;s.f+=.012;s.x+=Math.sin(s.f)*.4;if(s.y>H+4){s.y=-4;s.x=Math.random()*W}x.globalAlpha=.35+s.r*.18;x.beginPath();x.arc(s.x,s.y,s.r,0,6.3);x.fill()}if(vivo)id=requestAnimationFrame(passo)};
  const io=new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!vivo){vivo=true;passo()}else if(!v){vivo=false;cancelAnimationFrame(id)}});
  mis();passo();io.observe(c);return()=>{vivo=false;cancelAnimationFrame(id);io.disconnect()};
}

function rotta(){
  const h=location.hash.slice(1)||'avvento', [v,n,t]=h.split('-'), oggi=momento(); if(stopNeve){stopNeve();stopNeve=null}
  const g=[19,20,21,22].includes(+n)?+n:oggi.t.g;
  app.innerHTML=v==='giorno'?vGiorno(g):v==='mappa'?vMappa(g):v==='prenota'?vPrenota():v==='golosi'?vGolosi():vAvvento();
  document.querySelectorAll('.barra a').forEach(a=>{const k=a.getAttribute('href').slice(1).split('-')[0];k===(['giorno','mappa','prenota','golosi'].includes(v)?v:'avvento')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  $('.barra [data-tab=giorno]').href='#giorno-'+(v==='mappa'?g:oggi.t.g);
  const c=$('.hero canvas'); if(c)stopNeve=neve(c);
  const el=t&&document.getElementById(t); document.documentElement.style.scrollBehavior='auto'; scrollTo(0,el?el.offsetTop-80:0); document.documentElement.style.scrollBehavior='';
}
app.addEventListener('click',e=>{
  const a=e.target.closest('.anta'); if(a){const p=a.parentNode;p.classList.add('aperta');a.tabIndex=-1;$('.in',p).removeAttribute('tabindex');mem.set('porte',[...new Set([...mem.get('porte',[]),+p.dataset.g])])}
  const b=e.target.closest('.ck>button'); if(b){const r=b.parentNode,s=new Set(mem.get('fatti',[])),id=r.dataset.id;s.has(id)?s.delete(id):s.add(id);mem.set('fatti',[...s]);r.classList.toggle('ok',s.has(id));b.setAttribute('aria-checked',s.has(id))}
});
addEventListener('hashchange',rotta); rotta();
if('serviceWorker' in navigator && location.protocol==='https:') navigator.serviceWorker.register('sw.js').catch(()=>{});
