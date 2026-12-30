(function(){
const {G,$,$$,foto,links,doba,zywo,face:f}=S,ops=f.slug==='tactical-ops',W=innerWidth>760,q=null;
const gr=S.grupy.find(x=>x[0]===f.g),L=G.faces.filter(x=>x.g===f.g&&(S.fit(x).ok||x===f)),li=L.indexOf(f),pod=[...L.slice(li+1),...L.slice(0,li)].slice(0,4);
const rz=[...f.facts.map(([a,b])=>[b[0].toUpperCase()+b.slice(1),a]),['Price',S.price(f.app)+(f.app.price?', one purchase':'')],['Trial',f.trial?(f.trial.lite?'A free Lite version with fewer features':'Every feature free for 7 days, then a basic version'):f.app.price?'None':'Not needed, the face is free']];
$('#tresc').innerHTML=`<section class="czolo"><div class="lewa"><div class="foto" id="sc"></div></div><div class="t"><div class="wst"><p class="rodz"><a href="/#catalogue">All faces</a><span aria-hidden="true"> / </span><a href="/#${gr[0]}">${gr[1]}</a></p><h1>${f.name}</h1><p>${f.line}</p><div class="akcje" id="akcje"></div></div><div id="panel" hidden></div></div></section>
<section class="sek dwie"><div><h2>What it shows</h2><p>${f.text}</p><ul class="cechy">${f.points.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h2>At a glance</h2><table>${rz.map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table></div></section>
${ops?`<section class="sek"><h2>The same watch, four times in a day</h2><div class="godz">${[['d0700','07:00','Just after sunrise. The golden sun starts along the bright arc.'],['d1200','12:00','Noon at the top of the ring, half the daylight ahead.'],['d1820','18:20','One minute to sunset. Dull orange and violet are the twilight ahead.'],['d2100','21:00','Red after dark, so your eyes stay used to the night.']].map(([k,h,o])=>`<figure><div class="tar" data-k="${k}"></div><h3>${h}</h3><p>${o}</p></figure>`).join('')}</div></section>
<div class="pas"><div class="foto" id="pas"></div></div>
<section class="sek film"></section>`:q||!f.wide?'':`<div class="pas"><div class="foto" id="pas"></div></div>`}
<section class="sek"><h2 id="czy"></h2><div class="modele">${S.modele(f)}</div></section>
<section class="sek podobne"><div class="ng"><h2>${pod.length?'More like this':'Keep looking'}</h2><a class="lk" href="/#${pod.length?gr[0]:'catalogue'}">${pod.length?`Show all ${L.length} in ${gr[1]}`:'Show all faces'}</a></div><div class="gabl gesta" id="pod"></div></section>
<aside class="kasa" id="kasa" aria-label="Get this face" inert></aside>`;$('#pod').append(...pod.map(S.mala));
$$('[data-k]').forEach(e=>{const h=e.dataset.k;e.innerHTML='<img loading="lazy" src="'+S.I+'ops_'+h+'.webp" alt="Tactical Ops at '+h.slice(1,3)+':'+h.slice(3)+'">'});
if($('#pas'))foto($('#pas'),f.wide,W?'wide':'tall',null,`${f.name} in its setting`),doba($('#pas'),f.wide);
if(ops)S.film($('.film'),'tactical-ops.mp4','film_tactical-ops.webp','Tactical Ops film, 47 seconds');
/* pasek z ceną wchodzi, gdy główny przycisk zniknie u góry */
const kasa=()=>{const t=S.fit(f),e='target="_blank" rel="noopener"',k=$('#kasa'),a=t.app||t.trial;k.hidden=!t.ok;if(!t.ok)return;k.innerHTML=`<b>${f.name}</b>${t.app&&t.trial?`<a class="proba" ${e} href="${t.trial.url}">${t.trial.lite?'Free Lite version':'Try it free'}</a>`:''}<a class="kup" ${e} href="${a.url}"><span>${a.price?'Buy in the store':'Get it free'}</span>${a.price?`<b>${S.price(a)}</b>`:''}</a>`};
new IntersectionObserver(([x])=>{const j=!x.isIntersecting&&(!W||x.boundingClientRect.top<innerHeight/2);$('#kasa').classList.toggle('jest',j);$('#kasa').inert=!j},{rootMargin:`-${W?0:innerWidth*.88|0}px 0px 0px`}).observe($('#akcje'));
/* na komputerze: kod do zeskanowania, bo tarczę instaluje się telefonem */
const kod=()=>{const t=S.fit(f),a=t.app||t.trial;if(!W||!t.ok||!a)return;const d=document.createElement('div');d.className='qr';d.innerHTML=`<img src="/wspolne/qr/${a.url.split('/').pop().slice(0,8)}.svg" width="104" height="104" alt="QR code for ${f.name} in the Connect IQ Store"><span>Open it on your phone</span>`;$('#akcje').append(d)};
const napisy=()=>{$('#akcje').innerHTML=links(f);kod();kasa();$('#czy').textContent=S.dev&&S.dev.id!=='-'&&S.fit(f).ok?`Yes, it runs on your ${S.dev.label}`:'Which watches it runs on'};napisy();document.addEventListener('zegarek',()=>{napisy();foto1=false;if(P)zmien()});
const sc=$('#sc');let foto1=false,zakl='w';
if(q){foto(sc,q.s,'tall',q.e,q.alt,true);return}
/* ---------- żywy zegarek i panel ustawień ---------- */
foto(sc,f.near,W?'ctall':'ctile',null,`${f.name} on a watch`,true);if(W)sc.style.setProperty('--z',Math.min(2,Math.max(1.05,44/G.img[f.near].tall.d)).toFixed(2));const oF=zywo.szklo(sc,f,W?'ctall':'ctile');let o=oF;
const START={herbarium:1230,'tactical-ops':1095,grand:1150,phosphor:1260,squall:900,flightdeck:1010,waypost:690,'tactical-mono':1100};
let min=START[f.slug]||608,teraz=false,ust={},wsp={},Q,P,M=null,nr=0;
const czas=()=>{const d=new Date();if(!teraz)d.setHours(min/60|0,min%60);return d};
const hm=m=>String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
try{for(const x of decodeURIComponent((location.hash.match(/look=(.+)/)||[])[1]||'').split('~')){const i=x.indexOf('.');if(i>0)ust[x.slice(0,i)]=JSON.parse(x.slice(i+1))}}catch(e){ust={}}
const naj=()=>{const d=S.dev;return !foto1&&d&&d.id!=='-'&&S.fit(f).app&&G.zeg[d.id]&&P&&P.mod&&d.id in P.mod?d:null};
/* Tactical Ops: przykładowe miejsce z południem słonecznym o 12:00, świt i zmierzch na pierścieniu na tej samej wysokości */
const poludnie=()=>{const d=new Date(),B=(Math.floor((d-new Date(d.getFullYear(),0,1))/864e5)-80)*2*Math.PI/364;return -d.getTimezoneOffset()/4-(9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B))/4};
/* zmiana zegarka: stary obraz zostaje, aż nowy jest gotowy; wybrany wygląd i godzina przechodzą dalej */
async function zmien(){const n=++nr,d=naj(),st=Q;if(st){ust={};for(const k in st.E.ust)if(st.E.ust[k]!==st.dom[k])ust[k]=st.E.ust[k]}
 let x=null;const op=Object.assign({czas,ust},ops?{lon:poludnie()}:{},wsp);
 if(d)x=await zywo.naZegarku(sc,f,d,op).catch(()=>null);
 else{const q=await zywo.start(oF,f,op).catch(()=>null);if(q)x={q,o:oF,w:null,P:window.ZYWE[f.slug]}}
 if(!x)return;if(n!==nr){x.q.koniec();if(x.w)x.w.remove();return}
 if(st&&st!==x.q)st.koniec();if(M)M.remove();M=x.w;sc.classList.toggle('wlasny',!!M);if(M)requestAnimationFrame(()=>x.w.classList.add('jest'));
 Q=x.q;P=x.P;o=x.o;window.zegar=Q;buduj();wybor()}
function wybor(){let e=$('#nz');if(!e){e=document.createElement('label');e.id='nz';W?sc.before(e):$('.lewa').after(e);
  e.innerHTML=`<span>See it on</span><select aria-label="See it on your watch"><option value="">Choose your watch</option><option value="f">In the photograph</option>${G.models.map(([g,l])=>{const m=l.filter(([n,i])=>G.zeg[i]&&i in P.mod&&S.fit(f,{id:i}).app);return m.length?`<optgroup label="${g}">${m.map(([n,i,s])=>`<option value="${esc(n)}" data-id="${i}" data-s="${s}">${esc(n)}</option>`).join('')}</optgroup>`:''}).join('')}</select>`;
  $('select',e).onchange=x=>{const s=x.target,q=s.selectedOptions[0];if(!s.value||s.value==='f'){foto1=true;zmien()}else S.set({label:s.value,id:q.dataset.id,ekran:q.dataset.s})}}
 const s=$('select',e);s.options[1].hidden=!M;s.value=M?S.dev.label:''}
zywo.wez(f.slug).then(x=>{P=x;return zmien()}).then(()=>setInterval(()=>{if(document.hidden||S.still||!Q)return;const r=sc.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)Q.rysuj()},1000)).catch(()=>{});
const bez=t=>{const x=t.replace(/\s*[–:-]?\s*\bcolou?r\b\s*(?=\(|$)/i,' ').replace(/^colou?r:\s*/i,'').trim();return ang(x?x[0].toUpperCase()+x.slice(1):t)},ang=t=>t.replace(/\b([Cc])olor/g,'$1olour');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function buduj(){
 const m=P.pom,set=P.set.filter(u=>m.typ[u.k]),typ=t=>set.filter(u=>m.typ[u.k]===t),ile=Object.values(m.mini).reduce((a,b)=>a+b[1],0),kol=typ('kol'),NAJ=10;
 const ZA=[['w',typ('mini').length>1?'Look':'Theme',typ('mini').length],['k','Colours',kol.length],['d','Data',typ('dane').length],['s','Details',typ('lista').length+typ('bool').length]].filter(x=>x[2]);
 const pr=(u,i)=>{const c=m.kol[u.k][i];return c==='A'?/each data|multi|colou?rful|original|by data|zone/i.test(u.o[i][1])?'class="pr tecz"':'class="pr auto"':`class="pr" style="--c:${c}"`};
 const wyb=u=>`<label class="wrs" data-u="${u.k}"><span>${esc(u.t)}</span><select data-s="${u.k}">${u.o.map(([v,l],i)=>`<option value="${i}">${esc(l)}</option>`).join('')}</select></label>`;
 const st0=$('#panel'),el=st0.cloneNode(false);st0.replaceWith(el);el.hidden=false;const zg=M&&G.zeg[S.dev.id];
 el.innerHTML=`<div class="ng"><h2>${set.length?'Make it yours':'See it through the day'}</h2><div class="ster"><button type="button" id="los"${set.length?'':' hidden'}>Surprise me</button><button type="button" id="od"${set.length?'':' hidden'}>Reset</button></div></div><p class="uw">${set.length?'Change anything here and the watch shows it at once.':'Move the time and look at the watch.'}${typ('dane').length?` You can also ${W?'click':'tap'} a number on the watch itself.`:''}</p>
<div class="czas"><label><span>Time</span><output id="hm"></output><input type="range" id="suw" min="0" max="1439" step="1" aria-label="Time on the watch"></label><div class="ster"><button type="button" id="now" aria-pressed="false">Now</button><button type="button" id="h12" aria-pressed="false" aria-label="12-hour clock" title="12-hour clock">12 h</button><button type="button" id="mi" aria-pressed="false" aria-label="Miles and degrees Fahrenheit" title="Miles and °F">mi °F</button></div></div>
${ZA.length>1?`<div class="zakl" role="tablist" aria-label="What to change">${ZA.map(([k,n])=>`<button type="button" role="tab" id="z-${k}" aria-controls="p-${k}" data-z="${k}">${n}</button>`).join('')}</div>`:''}
<div data-p="w">${typ('mini').map(u=>`<div class="gr" data-u="${u.k}"><div class="gn"><h3>${esc(ang(u.t))}</h3><span data-n="${u.k}"></span></div><div class="motywy">${u.o.map(([v,l],i)=>`<button type="button" class="mini${P.W!==P.H||P.W<200?' pro':''}" data-k="${u.k}" data-i="${i}" title="${esc(l)}" aria-label="${esc(l)}">${zywo.mini(f,m.mini[u.k][0]+i,ile)}</button>`).join('')}</div></div>`).join('')}</div>
<div data-p="k">${kol.length?`<div class="gr">${kol.map((u,j)=>`<details name="kolory" data-u="${u.k}"${j>=NAJ?' class="wiecej" hidden':''}><summary><b>${esc(bez(u.t))}</b><i data-n="${u.k}"></i></summary><div class="barwy">${u.o.map(([v,l],i)=>`<button type="button" ${pr(u,i)} data-k="${u.k}" data-i="${i}" title="${esc(l)}" aria-label="${esc(l)}"></button>`).join('')}</div></details>`).join('')}${kol.length>NAJ?`<button type="button" class="lk" id="wk">Show all ${kol.length} colours</button>`:''}</div>`:''}</div>
<div data-p="d">${typ('dane').length?`<div class="gr">${typ('dane').map(wyb).join('')}</div>`:''}</div>
<div data-p="s">${typ('lista').length+typ('bool').length?`<div class="gr">${typ('lista').map(wyb).join('')}${typ('bool').map(u=>`<label class="wrs" data-u="${u.k}"><span>${esc(u.t)}</span><input type="checkbox" data-b="${u.k}"></label>`).join('')}</div>`:''}</div>
<div class="gr look" id="look" hidden><h3>Your look</h3><p class="uw">After installing, open the face settings in the Connect IQ app and pick the same names.</p><dl id="ld"></dl><button type="button" class="lk" id="kop">Copy a link to this look</button></div>
<p class="uw nota">This is the real watch face, running here with sample data.${zg?` ${esc(S.dev.label)}: ${zg[6]} mm case, ${zg[2]} × ${zg[3]} pixels, ${zg[5]===1?'black and white':zg[5]===8?'64 colours':'full colour'}. The watch is our own drawing, so your strap and finish may differ.`:''}</p>`;
 /* zakładki: jedna rzecz naraz, zegarek cały czas obok */
 const otworz=(k,skok)=>{zakl=k;$$('[data-z]',el).forEach(b=>{const j=b.dataset.z===k;b.setAttribute('aria-selected',j);b.tabIndex=j?0:-1});$$('[data-p]',el).forEach(x=>{x.hidden=ZA.length>1?x.dataset.p!==k:!x.childElementCount;if(ZA.length>1){x.id='p-'+x.dataset.p;x.setAttribute('role','tabpanel');x.setAttribute('aria-labelledby','z-'+x.dataset.p)}});
  if(skok){const z=$('.zakl',el);if(z){const p=$(`[data-p="${k}"]`,el).getBoundingClientRect().top-z.getBoundingClientRect().bottom;if(p<0)scrollBy(0,p)}}};
 if(!ZA.some(z=>z[0]===zakl))zakl=ZA.length?ZA[0][0]:'w';otworz(zakl);
 $$('[data-z]',el).forEach(b=>{b.onclick=()=>otworz(b.dataset.z,1);b.onkeydown=e=>{const i=ZA.findIndex(z=>z[0]===zakl),j={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:ZA.length-1}[e.key];if(j===undefined)return;e.preventDefault();const k=ZA[(j+ZA.length)%ZA.length][0];otworz(k,1);$('#z-'+k).focus({preventScroll:true})}});
 const by=Object.fromEntries(set.map(u=>[u.k,u])),dom=Object.assign({},Q.dom),st=()=>Q.E.ust;
 const ix=u=>Math.max(0,u.o.findIndex(x=>x[0]===st()[u.k])),nazwa=u=>u.typ==='boolean'?(st()[u.k]?'On':'Off'):u.o[ix(u)][1];
 function pokaz(){
  $$('button[data-k]',el).forEach(b=>b.setAttribute('aria-pressed',ix(by[b.dataset.k])===+b.dataset.i));
  $$('[data-n]',el).forEach(x=>{const u=by[x.dataset.n];x.innerHTML=(m.typ[u.k]==='kol'?`<span ${pr(u,ix(u))}></span>`:'')+esc(nazwa(u))});
  $$('[data-s]',el).forEach(x=>{x.selectedIndex=ix(by[x.dataset.s])});$$('[data-b]',el).forEach(x=>{x.checked=!!st()[x.dataset.b]});
  const zm=set.filter(u=>st()[u.k]!==dom[u.k]);$('#look').hidden=!zm.length;$('#ld').innerHTML=zm.map(u=>`<div><dt>${esc(u.t)}</dt><dd>${esc(nazwa(u))}</dd></div>`).join('');
  history.replaceState(null,'',zm.length?'#look='+encodeURIComponent(zm.map(u=>u.k+'.'+JSON.stringify(st()[u.k])).join('~')):location.pathname+location.search);
  $('#hm').textContent=teraz?hm(new Date().getHours()*60+new Date().getMinutes()):hm(min);$('#suw').value=teraz?new Date().getHours()*60+new Date().getMinutes():min;$('#now').setAttribute('aria-pressed',teraz)}
 const daj=(k,v)=>{Q.ustaw(k,v);pokaz()};
 el.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)daj(b.dataset.k,by[b.dataset.k].o[+b.dataset.i][0])});
 el.addEventListener('change',e=>{const s=e.target.dataset;if(s.s)daj(s.s,by[s.s].o[e.target.selectedIndex][0]);if(s.b)daj(s.b,e.target.checked)});
 $('#suw').oninput=e=>{teraz=false;min=+e.target.value;Q.dane({});pokaz()};$('#now').onclick=()=>{teraz=!teraz;Q.dane({});pokaz()};
 const prz=(id,fn)=>{$(id).onclick=e=>{const v=e.target.getAttribute('aria-pressed')!=='true';e.target.setAttribute('aria-pressed',v);Object.assign(wsp,fn(v));Q.dane(fn(v))}};prz('#h12',v=>({h24:!v}));prz('#mi',v=>({imp:v}));if(wsp.h24===false)$('#h12').setAttribute('aria-pressed',true);if(wsp.imp)$('#mi').setAttribute('aria-pressed',true);
 $('#od').onclick=()=>{Q.ustaw(Object.assign({},dom));pokaz()};
 const jas=c=>c!=='A'&&[1,3,5].reduce((a,i)=>a+parseInt(c.slice(i,i+2),16),0)>330;
 const los=n=>{const z={},mk=typ('mini').length+kol.length;if(!mk)typ('dane').concat(typ('lista')).forEach(u=>{if(u.o.length)z[u.k]=u.o[Math.random()*u.o.length|0][0]});typ('mini').slice(0,1).forEach(u=>{const J=u.o.filter(x=>x[0]!==st()[u.k]),X=J.length?J:u.o;z[u.k]=X[Math.random()*X.length|0][0]});
  kol.slice(0,5).forEach(u=>{const J=u.o.map((x,i)=>i).filter(i=>jas(m.kol[u.k][i]));z[u.k]=J.length&&Math.random()<(typ('mini').length?.35:.8)?u.o[J[Math.random()*J.length|0]][0]:dom[u.k]});if(n&&set.every(u=>!(u.k in z)||z[u.k]===st()[u.k]))return los(n-1);Q.ustaw(z);pokaz()};$('#los').onclick=()=>los(12);
 if($('#wk'))$('#wk').onclick=e=>{$$('.wiecej',el).forEach(x=>{x.hidden=false});e.target.remove()};
 $('#kop').onclick=e=>{const b=e.target;navigator.clipboard.writeText(location.href).then(()=>{b.textContent='Link copied'},()=>{b.textContent='Copy it from the address bar'})};
 /* pole na zegarku <-> wiersz w panelu */
 $$('.obrys',o).forEach(x=>x.remove());const r=document.createElement('div');r.className='obrys';o.append(r);const c=$('canvas',o);
 const obr=k=>{const b=k&&m.ob[k];r.classList.toggle('jest',!!b&&b[2]*b[3]<.6);if(!b)return;const p=4/c.offsetWidth,w=c.offsetWidth,h=c.offsetHeight;r.style.cssText=`left:${c.offsetLeft+(b[0]-p)*w}px;top:${c.offsetTop-(o.classList.contains('prost')?h/2:0)+(b[1]-p)*h}px;width:${(b[2]+2*p)*w}px;height:${(b[3]+2*p)*h}px`};
 const D=typ('dane').map(u=>u.k).sort((a,b)=>m.ob[a][2]*m.ob[a][3]-m.ob[b][2]*m.ob[b][3]);
 const pod=e=>{const w=c.getBoundingClientRect(),x=(e.clientX-w.left)/w.width,y=(e.clientY-w.top)/w.height,t=.015;return D.find(k=>{const b=m.ob[k];return x>b[0]-t&&x<b[0]+b[2]+t&&y>b[1]-t&&y<b[1]+b[3]+t})};
 o.style.pointerEvents='auto';o.onpointermove=e=>{const k=pod(e);o.style.cursor=k?'pointer':'';obr(k)};o.onpointerleave=()=>obr(null);
 o.onclick=e=>{const k=pod(e);if(!k)return;otworz('d');const s=$(`[data-s="${k}"]`,el);s.scrollIntoView({block:'center',behavior:S.still?'auto':'smooth'});s.focus({preventScroll:true});const w=s.closest('.wrs');w.classList.remove('blysk');void w.offsetWidth;w.classList.add('blysk')};
 $$('[data-u]',el).forEach(x=>{x.onpointerenter=()=>obr(m.typ[x.dataset.u]==='mini'?null:x.dataset.u);x.onpointerleave=()=>obr(null)});
 pokaz();clearInterval(buduj.t);buduj.t=setInterval(()=>{if(teraz)pokaz()},20000)}
})();
