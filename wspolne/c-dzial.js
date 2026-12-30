/* Działy i poradniki: statyczne karty zamieniają się w żywe tarcze; na stronach o konkretnym zegarku klik zapamiętuje ten zegarek. */
(function(){
const {G,$,$$}=S,by=Object.fromEntries(G.faces.map(f=>[f.slug,f]));
const rys=()=>$$('[data-lista]').forEach(e=>{const L=e.dataset.lista.split(' ').map(s=>by[s]).filter(Boolean),Z=L.filter(f=>S.fit(f).ok),m=$('#moj'),d=S.dev&&S.dev.id!=='-';
 e.replaceChildren(...(Z.length?Z:[]).map(S.mala));if(!m){if(!Z.length)e.closest('section').hidden=true;return}
 m.hidden=!d||Z.length===L.length;m.innerHTML=d?`${Z.length?`${Z.length} of these ${L.length} run`:'None of these run'} on your ${S.dev.label}. <button type="button" class="lk" data-czysc>Show all ${L.length}</button>`:''});
rys();document.addEventListener('zegarek',rys);
$$('[data-zeg]').forEach(k=>k.addEventListener('click',e=>{if(!e.target.closest('a'))return;try{const n=JSON.parse(k.dataset.zeg),s=S.dev;if(!s||$$('[data-zeg]').every(x=>JSON.parse(x.dataset.zeg).id!==s.id))localStorage.setItem('graticule-watch',JSON.stringify(n))}catch(x){}}));
})();
