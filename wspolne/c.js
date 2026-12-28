(function(){
const {G,$,$$,by,foto,pal,swatches,doba,kolor,dzienny,mala}=S,W=innerWidth>760,ILE=W?(innerWidth>1100?8:6):6,stan={};
const START=['tactical-ops','bloom','analog','flightdeck','herbarium','phosphor'],GR=S.grupy,FI=[['all','All'],['new','New'],...GR.map(([k,,n])=>[k,n]),['free','Free']];
const zAdresu=()=>{const k=location.hash.slice(1);return FI.some(x=>x[0]===k)?k:'all'};let fi=zAdresu(),sz='',nowe=[];
foto($('#otw'),'analog-sand',W?'wide':'tall',null,'Analog on a watch at the centre of rings raked in pale sand',true);doba($('#otw'),'analog-sand');
/* duża karta ze zdjęciem zrobionym dla tej tarczy */
function karta(f){const t=S.fit(f),e=document.createElement('article');e.className='karta';const p=f.pal.find(x=>x.id===(stan[f.slug]||dzienny(f))),q=S.zdj(f);
 e.innerHTML=`<div class="foto"></div><div class="kt"><div class="n"><h3><a href="/${f.slug}/">${f.name}</a></h3><span>${S.price(t.app||{price:0})}</span></div><p>${q?'Redrawn in black and white for your Instinct.':f.line}</p><div class="probki"></div><span class="zob" aria-hidden="true">${q?'See':'Try'} ${f.name}</span></div>`;
 const o=$('.foto',e);if(q){o.style.setProperty('--z',q.z);$('.probki',e).hidden=true;foto(o,q.s,'tile',q.e,q.alt);return e}foto(o,f.near,'tile',pal(f,p.id),`${f.name} on a watch`);
 o._stoi=p.id!==dzienny(f);nowe.push([o,f.near]);swatches($('.probki',e),f,p.id,n=>{stan[f.slug]=n.id;kolor(o,f,n.id)},6);return e}
/* pełny ekran ze zdjęciem i zdaniem klienta, między grupami */
function plan(f,cyt,klasa,alt){if(!S.fit(f).ok)return null;const e=document.createElement('section');e.className='plan '+klasa;e.innerHTML=`<div class="foto"></div><blockquote><p>“${cyt}”</p><cite>Five-star review of <a class="lk" href="/${f.slug}/">${f.name}</a>, Connect IQ Store</cite></blockquote>`;
 foto($('.foto',e),f.wide,W?'wide':'tall',null,alt);nowe.push([$('.foto',e),f.wide]);return e}
const siatka=(X,rob,k)=>{const g=document.createElement('div');g.className='gabl '+k;g.append(...X.map(rob));return g};
const pas=f=>fi==='all'||(fi==='free'?!f.app.price:fi==='new'?!!f.new:f.g===fi),slowa=f=>[f.name,f.kind,f.line,(GR.find(g=>g[0]===f.g)||[])[1],f.app.price?'':'free'].join(' ').toLowerCase();
/* szukanie od początku słowa: „rain” to deszcz, nie „training”; dopiero gdy nic nie ma, zagląda do opisu */
const zn=(t,w)=>(' '+t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ')).includes(' '+w),szukaj=(Z,q)=>{if(!q.length)return Z;const a=Z.filter(f=>q.every(w=>zn(slowa(f),w)));return a.length?a:Z.filter(f=>q.every(w=>zn([slowa(f),f.text,...f.points].join(' '),w)))};
function rys(){nowe=[];const Z=G.faces.filter(f=>S.fit(f).ok),q=sz.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean),L=szukaj(Z.filter(pas),q),grupami=fi==='all'&&!q.length&&L.length>24,moj=S.dev&&S.dev.id!=='-';
 $('#ile').textContent=moj?`${Z.length} of ${G.faces.length} faces run on your ${S.dev.label}.${S.inst()?' Your screen is black and white, so there they are drawn without colour.':''}`:S.dev?S.ile(0):`${G.faces.length} faces. Open any of them to try it.`;
 $('#filtr').innerHTML=FI.map(([k,n])=>{const j=k==='all'?Z.length:Z.filter(f=>k==='free'?!f.app.price:k==='new'?f.new:f.g===k).length;return j?`<button type="button" data-g="${k}" aria-pressed="${k===fi&&!q.length}">${n} <span>${j}</span></button>`:''}).join('');
 const r=$('#reszta');r.replaceChildren();const nag=(t,x)=>{const h=document.createElement('div');h.className='ng';h.innerHTML=`<h2>${t}</h2>${x||''}`;r.append(h)};
 if(!grupami){if(L.length)r.append(siatka(L,mala,'gesta'));else{const p=document.createElement('p');p.className='pusto';p.append(`No face here matches “${sz.trim()}”. `);const b=document.createElement('button');b.type='button';b.className='lk';b.textContent='Show every face';b.onclick=()=>{$('#szukaj').value=sz='';rys()};p.append(b);r.append(p)}}
 else{const K=START.map(s=>by[s]).filter(f=>f&&L.includes(f));if(K.length>2){nag('Good ones to start with');r.append(siatka(K,karta,''))}
  const P={1:plan(by.flightdeck,'Fantastic watch face! Super clean layout with great attention to detail.','','Flightdeck on a watch high above the clouds'),3:plan(by.grand,'The design is classic and classy.','niski','Grand on a watch above a still lake at moonrise')};let n=0;
  GR.forEach(([k,t])=>{const X=L.filter(f=>f.g===k);if(!X.length)return;if(P[n])r.append(P[n]);n++;const wi=X.length>ILE?`<button type="button" class="lk" data-g="${k}">Show all ${X.length}</button>`:'',M=X.filter(f=>!K.includes(f)).concat(X.filter(f=>K.includes(f)));nag(t,wi);r.append(siatka(M.slice(0,ILE),mala,'gesta'))})}
 nowe.forEach(x=>doba(...x))}
/* po zmianie grupy lista zaczyna się tuż pod paskiem, a adres ją pamięta: „wstecz” ze strony tarczy wraca do tej samej grupy */
const naGore=()=>{const d=$('#reszta').getBoundingClientRect().top-$('.pasek').getBoundingClientRect().bottom;if(d<0)scrollBy(0,d)};
function grupa(k){fi=k;$('#szukaj').value=sz='';history.replaceState(null,'',k==='all'?location.pathname+location.search:'#'+k);rys();naGore();const b=$(`#filtr [data-g=${k}]`);b.focus({preventScroll:true});const p=$('#filtr');p.scrollLeft=b.offsetLeft-p.clientWidth/2+b.offsetWidth/2}
$('#catalogue').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b)grupa(b.dataset.g)});
let zw;$('#szukaj').oninput=e=>{clearTimeout(zw);zw=setTimeout(()=>{sz=e.target.value;if(sz.trim()&&fi!=='all'){fi='all';history.replaceState(null,'',location.pathname+location.search)}rys();naGore()},140)};$('#szukaj').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
document.addEventListener('zegarek',()=>{if(!G.faces.some(f=>S.fit(f).ok&&pas(f)))fi='all';rys()});
$('.otw .wybor').addEventListener('change',()=>{if(S.dev)$('#catalogue').scrollIntoView({behavior:S.still?'auto':'smooth'})});
addEventListener('hashchange',()=>{const k=zAdresu();if(k!=='all'&&k!==fi){fi=k;rys()}});
rys();if(fi!=='all'&&!performance.getEntriesByType('navigation').some(n=>n.type==='back_forward'||n.type==='reload'))$('#catalogue').scrollIntoView();
})();
