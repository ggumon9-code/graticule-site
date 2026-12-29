/* Żywy ekran na zdjęciu: prawdziwy kod tarczy (wspolne/zywe/<slug>.js) rysuje na płótnie leżącym w szkle zegarka. */
(function () {
  const { $, G } = S, Z = '/wspolne/zywe/', w = {};
  const skrypt = u => w[u] || (w[u] = new Promise((ok, zle) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => { delete w[u]; zle(new Error(u)); }; document.head.append(s); }));
  const wez = async slug => { await skrypt(Z + 'rt.js'); await skrypt(Z + slug + '.js'); return window.ZYWE[slug]; };
  /* scena: szkło ze zdjęcia. Najpierw gotowy obrazek ekranu, potem w to samo miejsce wchodzi płótno. */
  function szklo(el, f, war) {
    const sc = f.near, v = G.img[sc][war] || G.img[sc][war.slice(1)] || G.img[sc].tall, g = G.szk[sc], o = document.createElement('div');
    o.className = 'zywo' + (v.pr ? ' prost' : g[0] < g[1] ? ' kwadr' : '');
    if (v.pr) o.style.setProperty('--pr', v.pr);
    else o.style.cssText = `--e:${g[0] * 100}%;--s:${g[1] * 50}%;--ob:${g[2]}deg;--sy:${g[3] || 1}`;
    const i = new Image(); i.alt = ''; i.decoding = 'async'; if (war === 'ctile') i.loading = 'lazy'; i.src = Z + f.slug + '.webp'; o.append(i);
    if (!v.pr) { const b = new Image(); b.alt = ''; b.className = 'blik'; if (war === 'ctile') b.loading = 'lazy'; b.src = `${S.I}${G.img[sc].g || sc}_g.webp`; o.append(b); }
    el._k.append(o); return o;
  }
  async function start(o, f, opcje) {
    await wez(f.slug); if (opcje.war) await skrypt(Z + 'm/' + opcje.war + '.js'); if (!o.isConnected) return null;
    const c = document.createElement('canvas'), q = window.zywa(f.slug, c, opcje); await q.gotowa;
    if (!o.isConnected) { q.koniec(); return null; }
    const i = $('img:not(.blik),canvas', o); if (o._img === undefined) o._img = i;
    if (i) i.replaceWith(c); else o.prepend(c); return q;
  }
  /* ten sam ekran na zegarku odwiedzającego: nasz model 3D (wspolne/zegarki), prawdziwa rozdzielczość, kształt i liczba barw */
  async function naZegarku(el, f, d, opcje) {
    const g = G.zeg[d.id], P = await wez(f.slug), n = P.mod[d.id], w = document.createElement('div'), im = new Image(), o = document.createElement('div');
    w.className = 'moj'; im.alt = `${f.name} on a ${d.label}`; im.src = `/wspolne/zegarki/${d.id}.webp`;
    o.className = 'zywo ' + { r: g[2] === 448 ? 'px1' : 'psq', s: 'okt' }[g[4] === 'r' && g[2] !== g[3] ? 'r' : g[4]] + (g[5] < 16 ? ' mip' : ''); if (g[4] === 'r' && g[2] === g[3]) o.className = 'zywo okr' + (g[5] < 16 ? ' mip' : '');
    o.style.cssText = `width:${g[0]}%;height:${g[1]}%`; w.append(im, o); el.append(w); await im.decode().catch(() => {});
    const war = n < 0 ? null : `${f.slug}_${n}`, q = await start(o, f, Object.assign({}, opcje, { war })); if (!q) { w.remove(); return null; }
    const sub = q.E.sub; if (sub && g[4] === 's') { const c = g[2] === 176 ? 23.3 : 14.6, r = document.createElement('i'), k = sub[2] * (g[2] === 176 ? .2 : .16); r.className = 'okienko'; r.style.cssText = `left:${(sub[0] - k) / g[2] * 100}%;top:${(sub[1] - k) / g[3] * 100}%;width:${(sub[2] + 2 * k) / g[2] * 100}%;height:${(sub[3] + 2 * k) / g[3] * 100}%;--g:${k / g[2] * 100}cqw;--pl:${{ instinct2: '#3a3b3c', instinct2x: '#3a3b3c', instinct2s: '#2f3031' }[d.id] || '#050506'};--li:${{ instinct3solar45mm: '#c2481c', instinct2s: '#55585a', instincte40mm: '#7a7d7f' }[d.id] || '#8f9294'}`; o.style.setProperty('--c', c + '%'); o.append(r); }
    return { q, o, w, P: Object.assign({}, P, war ? window.ZYWE[war] : null) };
  }
  const obraz = o => { const c = $('canvas', o); if (c && o._img) c.replaceWith(o._img); };
  const dzis = m => { const d = new Date(); d.setHours(m / 60 | 0, m % 60, 32); return d; };
  /* karty: żyją tylko te, które są blisko ekranu; godzina idzie razem z przewijaniem strony */
  const karty = new Map(); let kol = Promise.resolve();
  const oko = new IntersectionObserver(L => L.forEach(x => { const k = karty.get(x.target); if (!k) return; k.blisko = x.isIntersecting; if (x.isIntersecting) ozyw(k); else usnij(k); }), { rootMargin: '120px 0px' });
  function ozyw(k) {
    if (k.q || k.idzie) return k.idzie; k.idzie = kol = kol.catch(() => {}).then(async () => {
      if (!k.blisko && !k.chce) return; k.min = S.minuta();
      k.q = await start(k.o, k.f, { czas: () => dzis(k.min), ust: k.ust }).catch(() => null);
    }).finally(() => { k.idzie = null; if (!k.blisko && k.q) usnij(k); });
    return k.idzie;
  }
  function usnij(k) { if (!k.q) return; k.q.koniec(); k.q = null; obraz(k.o); }
  function karta(el, f) { const k = { f, ust: null, o: szklo(el, f, 'ctile') }; karty.set(el, k); if (!S.still && !(navigator.connection && navigator.connection.saveData)) oko.observe(el); return k; }
  async function motyw(el, klucz, v) { const k = karty.get(el); k.ust = { [klucz]: v }; k.chce = 1; if (!k.q) await ozyw(k); if (k.q) k.q.ustaw(klucz, v); }
  document.addEventListener('godzina', () => karty.forEach((k, el) => { if (!el.isConnected) { usnij(k); oko.unobserve(el); karty.delete(el); return; } if (k.q) { k.min = S.minuta(); k.q.dane({}); } }));
  /* miniatury motywów: jeden obrazek na tarczę, 10 w rzędzie */
  const mini = (f, n, ile) => `<img alt="" loading="lazy" decoding="async" src="${Z}${f.slug}_m.webp" style="width:1000%;height:${Math.ceil(ile / 10) * 100}%;left:${n % 10 * -100}%;top:${(n / 10 | 0) * -100}%">`;
  /* mała karta tarczy: cała prowadzi na jej stronę, próbki przebierają ją na miejscu. Katalog i „podobne” na stronie tarczy */
  S.mala = f => {
    const e = document.createElement('article'), t = S.fit(f), a = `/${f.slug}/`, q = S.zdj(f), m = f.mot; e.className = 'karta mala';
    e.innerHTML = `<div class="foto"></div><div class="kt"><div class="n"><h3><a href="${a}">${f.name}</a></h3><span>${f.new ? '<i>New</i> ' : ''}${S.price(t.app || { price: 0 })}</span></div><p>${f.line}</p><div class="probki"></div></div>`;
    const o = $('.foto', e), b = $('.probki', e); if (q) { S.foto(o, q.s, 'tile', q.e, q.alt); b.hidden = true; return e; }
    S.foto(o, f.near, 'ctile', null, `${f.name} on a watch`); karta(o, f);
    if (!m || m[2].length < 2) { b.hidden = true; return e; }
    b.innerHTML = m[3].n.map((n, i) => `<button type="button" class="mini${G.img[f.near].tile.pr ? ' pro' : ''}" aria-pressed="${i === m[4]}" aria-label="${n}" title="${n}" data-i="${i}">${mini(f, m[1] + i, m[3].ile)}</button>`).join('') + (m[2].length > 5 ? `<span>+${m[2].length - 5}</span>` : '');
    b.onclick = x => { const c = x.target.closest('button'); if (!c) return; S.$$('button', b).forEach(y => y.setAttribute('aria-pressed', y === c)); motyw(o, m[0], m[2][+c.dataset.i]); };
    return e;
  };
  Object.assign(S, { zywo: { szklo, start, naZegarku, wez, karta, motyw, mini, dzis } });
})();
