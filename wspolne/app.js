/* Wspólne dla A, B i C: zgodność z zegarkiem (lista modeli z publicznego API sklepu), zdjęcia z podmienianym ekranem, linki do sklepu. */
(function () {
  const G = window.G, I = '/wspolne/img/';
  G.faces.forEach(f => [f.app, f.trial].forEach(a => { if (a && typeof a.dev === 'number') a.dev = G.devs[a.dev]; }));   /* listy modeli wspólne dla wielu tarcz */
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const by = Object.fromEntries(G.faces.map(f => [f.slug, f]));
  const LOGO = '<svg viewBox="85 85 342 342" aria-hidden="true"><path fill="currentColor" d="M392.859,186.267A153.6,153.6 0 0 0 269.455,102.99L256,126.976L242.545,102.99A153.6,153.6 0 1 0 409.044,242.944L372.004,242.944A116.736,116.736 0 1 1 349.619,186.267Z"/><rect x="302.08" y="242.944" width="70.656" height="26.112" fill="#FF6A1F"/></svg>';
  const KEY = 'graticule-watch';
  const INNY = { label: 'watch you have', id: '-', ekran: null };
  let dev = null;
  try { dev = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* bez pamięci też działa */ }

  /* via: app = wersja główna, x = wersja na prostokątny ekran, trial = tylko darmowa wersja */
  function fit(f, d = dev) {
    if (!d || d.id === '-') return { ok: true, via: 'app', app: f.app, trial: f.trial };
    const m = a => a && a.dev.includes(d.id);
    if (m(f.app)) return { ok: true, via: 'app', app: f.app, trial: m(f.trial) ? f.trial : null };
    if (m(f.x)) return { ok: true, via: 'x', app: f.x, trial: null };
    if (m(f.trial)) return { ok: true, via: 'trial', app: null, trial: f.trial };
    return { ok: false };
  }
  const grupy = [['sport', 'Sport and training', 'Sport'], ['tactical', 'Tactical and field', 'Tactical'], ['classic', 'Classic', 'Classic'], ['nature', 'Nature and light', 'Nature'], ['weather', 'Weather', 'Weather'], ['big', 'Big digits and data', 'Big digits'], ['retro', 'Retro', 'Retro']];
  const price = a => (a.price ? '$' + a.price.toFixed(2) : 'Free');

  /* ta sama tarcza na ekran o innym kształcie: Clear i Clear X, Herbarium i Herbarium X */
  const brat = f => { const b = by[f.slug.endsWith('-x') ? f.slug.slice(0, -2) : f.slug + '-x']; return b && fit(b).ok ? b : null; };
  function links(f, mimo) {
    const t = mimo ? { ok: true, app: f.app, trial: f.trial } : fit(f), ext = 'target="_blank" rel="noopener"';
    if (!t.ok) return `<p class="uw">${f.name} does not run on your ${dev.label}. ${brat(f) ? `<a class="lk" href="/${brat(f).slug}/">${brat(f).name} does</a>` : ''} </p><a class="kup" href="/#catalogue"><span>See the ${list().length} faces that do</span></a><button type="button" class="lk uw" data-mimo="${f.slug}">Show the store page anyway</button>`;
    let h = '';
    if (t.app) h += `<a class="kup" ${ext} href="${t.app.url}"><span>${t.app.price ? 'Buy in the Connect IQ Store' : 'Get it in the Connect IQ Store'}</span><b>${price(t.app)}</b></a>`;
    if (t.trial) h += t.app
      ? `<a class="proba" ${ext} href="${t.trial.url}">${t.trial.lite ? 'Start with the free Lite version</a>' : 'Try it free for 7 days</a><p class="uw">After 7 days it turns into a basic version you can keep.</p>'}`
      : `<a class="kup" ${ext} href="${t.trial.url}"><span>Get the free version</span><b>Free</b></a>`;
    if (t.via === 'trial') h += `<p class="uw">On the ${dev.label} only the free version is available.</p>`;
    if (dev && dev.ekran === 'mip' && !inst())
      h += '<p class="uw mipn">Your watch has a MIP screen with 64 colours, so the shades are simpler than in this photograph.</p>';
    return h;
  }

  function set(d) {
    dev = d;
    try { if (d) localStorage.setItem(KEY, JSON.stringify(d)); else localStorage.removeItem(KEY); } catch (e) { /* jw. */ }
    $$('[data-wybor]').forEach(pick);
    document.dispatchEvent(new Event('zegarek'));
  }

  /* zwykła lista systemowa: na telefonie otwiera się wygodny wybór */
  function pick(el) {
    const opt = G.models.map(([g, l]) => `<optgroup label="${g}">${l.map(([n, i, s]) => `<option value="${n}" data-id="${i}" data-s="${s}">${n}</option>`).join('')}</optgroup>`).join('');
    el.innerHTML = `<label><span class="et">${el.dataset.et || 'Your watch'}</span><select autocomplete="off"><option value="">${el.dataset.pusty || 'Choose your model'}</option>${opt}<option value="-">My watch is not listed</option></select></label>`;
    const s = $('select', el);
    s.value = dev ? (dev.id === '-' ? '-' : dev.label) : '';
    s.onchange = () => {
      const o = s.selectedOptions[0];
      set(!s.value ? null : s.value === '-' ? INNY : { label: o.value, id: o.dataset.id, ekran: o.dataset.s });
    };
  }
  const brak = 'No face here is confirmed for that watch yet. Write to hello@larklock.com and tell us which one you wear. <button type="button" class="lk" data-czysc>Show every face</button>';
  /* zdjęcie dla konkretnego zegarka, gdy tarcza wygląda na nim inaczej: Venu X1 i czarno-biały Instinct */
  const inst = () => dev && dev.ekran === 'mip' && dev.id.startsWith('instinct');
  const zdj = f => (inst() && f.slug === 'waypost') ? { s: 'mono-line', e: 'mono-line_waypost.webp', z: 1, t: '10:08', alt: 'Waypost on a black-and-white Instinct' } : null;
  const ile = n => !dev ? '' : dev.id === '-' ? 'We can’t confirm your watch here. The store will tell you which faces run on it.' : `${n} of ${G.faces.length} run on your ${dev.label}`;
  const list = () => G.faces.filter(f => fit(f).ok);

  /* zdjęcie: scena (klucz G.img), wariant tile | tall | wide | stage, ekran = plik nakładki albo nic */
  function foto(el, scena, war, ekran, alt, teraz) {
    const v = G.img[scena][war] || G.img[scena][war.slice(1)] || G.img[scena].tall, k = document.createElement('div');
    k.className = 'kadr';
    k.style.cssText = `--r:${v.w / v.h};--cx:${v.cx};--cy:${v.cy};--d:${v.d}`;
    const im = new Image();
    im.alt = alt || ''; im.decoding = teraz ? 'sync' : 'async';
    if (teraz) im.fetchPriority = 'high'; else im.loading = 'lazy';
    if (war === 'wide' && G.img[scena].wide) { im.sizes = '100vw'; im.srcset = `${I}${scena}_w1400.webp 1400w,${I}${scena}_w.webp 2400w`; }
    im.src = I + v.src;
    k.append(im);
    if (!im.complete || !im.naturalWidth) { k.classList.add('czeka'); im.addEventListener('load', () => k.classList.remove('czeka'), { once: true }); }   /* tarcza nigdy bez zegarka */
    const stary = $('.kadr', el);
    if (stary) stary.replaceWith(k); else el.prepend(k);
    el._k = k;
    if (ekran) screen(el, ekran, true);
    return k;
  }
  function screen(el, plik, zaraz) {
    const k = el._k; if (!k) return;
    const n = new Image();
    n.className = 'ekran'; n.alt = ''; n.decoding = 'async';
    el._chce = plik;
    if (zaraz) { n.src = I + plik; k.replaceChildren(k.firstElementChild, n); return; }
    n.onload = () => {
      if (el._chce !== plik) return;
      const stare = $$('.ekran', k);
      n.style.opacity = 0; k.append(n);
      requestAnimationFrame(() => requestAnimationFrame(() => { n.style.opacity = 1; }));
      setTimeout(() => stare.forEach(x => k.contains(x) && k.removeChild(x)), 520);
    };
    n.src = I + plik;
  }
  /* lista zgodnych modeli; na telefonie zwinięta rodzinami */
  const modele = f => G.models.map(([g, l]) => {
    const m = l.filter(([n, i]) => fit(f, { id: i }).ok).map(x => x[0]);
    return m.length ? `<details><summary><strong>${g}</strong> <span>${m.length} model${m.length > 1 ? 's' : ''}</span></summary>${m.join('<br>')}</details>` : '';
  }).join('');
  /* film: okładka i zwykły przycisk, kontrolki dopiero po starcie */
  function film(el, plik, okl, opis) {
    el.innerHTML = `<div class="film-r"><video preload="none" playsinline poster="${I}${okl}" src="/wspolne/film/${plik}" aria-label="${opis}"></video><button type="button" class="graj"><span>Play the film</span><i>0:47</i></button></div>`;
    const v = $('video', el), b = $('.graj', el);
    b.onclick = () => { v.controls = true; b.hidden = true; v.play(); v.focus(); };
  }
  /* Dzień przy przewijaniu: góra strony = 10:00, dół = 21:00, każdy zegarek w pobliżu ekranu pokazuje prawdziwy ekran z tej godziny.
     Klatki dochodzą dopiero, gdy zegarek się zbliża. Kto wybrał inny kolor, temu zegarek stoi (el._stoi). */
  const T0 = G.tyki ? G.tyki.indexOf('1000') : 0, TN = G.tyki ? G.tyki.length - 1 - T0 : 0;
  let chodzi = [], sluchamy = false, tik = -1, czeka = false;
  const dzienny = f => f.slug === 'analog' ? 'porcelain' : f.pal[0].id;   /* kolor, w którym mamy cały dzień */
  function klatka(o, i, pokaz) {
    const h = G.doba[o.s][T0 + i];
    let n = o.n[h];
    if (!n) {
      n = o.n[h] = new Image(); n.className = 'ekran'; n.alt = ''; n.style.cssText = 'transition:none;visibility:hidden';
      n.src = `${I}${o.s}_t${h}.webp`; n._ok = n.decode().then(() => { n._jest = true; }).catch(() => { delete o.n[h]; });
    }
    if (!pokaz) return;
    o.chce = h;
    const daj = () => {
      if (o.chce !== h || o.el._stoi || !n._jest) return;
      if (n.parentNode !== o.el._k) o.el._k.append(n);
      n.style.visibility = 'visible';
      if (o.jest && o.jest !== n) o.jest.style.visibility = 'hidden';
      o.jest = n;
    };
    n._jest ? daj() : n._ok.then(daj);
  }
  let gm = 608;                                              /* godzina, którą pokazują zegarki na stronie, w minutach */
  const minuta = () => gm;
  function idzie() {
    czeka = false;
    const m = document.documentElement.scrollHeight - innerHeight, i = m > 0 ? Math.min(TN, Math.max(0, Math.round(scrollY / m * TN))) : 0, w = i < tik ? -1 : 1;
    const g = i ? 600 + Math.round(Math.min(1, scrollY / m) * 132) * 5 : 608;
    if (g !== gm) { gm = g; document.dispatchEvent(new Event('godzina')); }
    tik = i;
    chodzi = chodzi.filter(o => o.el.isConnected);
    for (const o of chodzi) {
      if (o.el._stoi) continue;
      const r = o.el.getBoundingClientRect();
      if (r.bottom < -innerHeight * .5 || r.top > innerHeight * 1.5) continue;
      if (!i) { o.chce = null; if (o.jest) { o.jest.style.visibility = 'hidden'; o.jest = null; } }   /* na samej górze zostaje zdjęcie wyjściowe */
      else klatka(o, i, true);
      for (const d of [1, 2, 3]) { const j = i + w * d; if (j > 0 && j <= TN) klatka(o, j, false); }
    }
  }
  const zaraz = () => { if (!czeka) { czeka = true; requestAnimationFrame(idzie); } };
  function doba(el, scena) {
    if (window.S.still || !G.doba || !G.doba[scena] || (navigator.connection && navigator.connection.saveData)) return;
    if (!sluchamy) { sluchamy = true; addEventListener('scroll', zaraz, { passive: true }); addEventListener('resize', zaraz); }
    chodzi.push({ el, s: scena, n: {}, jest: null, chce: null }); zaraz();
  }
  /* kolor: dzienny = zegarek chodzi dalej, inny = stoi na wybranym kolorze */
  function kolor(el, f, id) {
    const o = chodzi.find(x => x.el === el);
    if (!o) return screen(el, pal(f, id));
    el._stoi = id !== dzienny(f);
    if (o.jest) { o.jest.style.visibility = 'hidden'; o.jest = null; }
    o.chce = null; screen(el, pal(f, id)); o.n = {}; zaraz();
  }
  const pal = (f, p) => `${f.near}_${p}.webp`;                       /* ekran w scenie tej tarczy */
  const marm = (f, p) => (f.slug === 'tactical-mono' ? pal(f, p) : `m_${f.slug}_${p}.webp`);  /* ten sam zegarek na marmurze */

  function swatches(el, f, akt, cb, ile) {
    const L = ile ? f.pal.slice(0, ile) : f.pal;
    el.innerHTML = L.map(p => `<button type="button" aria-pressed="${p.id === akt}" aria-label="${p.name}" title="${p.name}" data-p="${p.id}"><img loading="lazy" alt="" src="${I}${pal(f, p.id)}"></button>`).join('');
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', el).forEach(x => x.setAttribute('aria-pressed', x === b));
      cb(f.pal.find(p => p.id === b.dataset.p));
    };
  }

  const STOPKA = `<p>Graticule faces are sold only in Garmin’s Connect IQ Store. You buy and install them there, and we never see your card. Prices are in US dollars; the store shows your local price.</p>
<p>The screens are the watch faces themselves, running in your browser with sample data. The scenes around them are digitally created.</p>
<p>Garmin, fēnix, epix, Forerunner, Venu, vívoactive, Instinct, Enduro, MARQ, tactix, quatix, Descent, Approach, D2, Connect IQ and Body Battery are trademarks of Garmin Ltd. or its subsidiaries. Graticule is an independent developer.</p>
<p class="kon"><a href="mailto:hello@larklock.com">hello@larklock.com</a><a href="https://larklock.com/">Larklock, the studio behind Graticule</a><span>No cookies. We count visits, not visitors’ details</span></p>`;

  document.addEventListener('click', e => {
    const m = e.target.closest('[data-mimo]');
    if (m) m.closest('.akcje').innerHTML = links(by[m.dataset.mimo], true);
    if (e.target.closest('[data-czysc]')) { e.preventDefault(); set(null); } });
  /* „wstecz”: przeglądarka odtwarza stary stan strony, a zegarek mógł się w międzyczasie zmienić */
  window.addEventListener('pageshow', e => {
    let z = dev;
    try { z = JSON.parse(localStorage.getItem(KEY)); } catch (x) { /* jw. */ }
    if (e.persisted && JSON.stringify(z) !== JSON.stringify(dev)) set(z);
    else $$('[data-wybor] select').forEach(s => { s.value = dev ? (dev.id === '-' ? '-' : dev.label) : ''; });
  });
  /* Licznik wejść (GoatCounter, bez ciasteczek). Pusty kod = wyłączony. Adres z ?ja na końcu wyłącza liczenie w tej przeglądarce na stałe, ?ja=0 włącza. */
  const LICZNIK = 'graticule';
  (() => {
    const ja = new URLSearchParams(location.search).get('ja'); let moje = ja !== null && ja !== '0';
    try { if (ja === '0') localStorage.removeItem('gr-nie-licz'); else if (moje) localStorage.setItem('gr-nie-licz', '1'); moje = moje || localStorage.getItem('gr-nie-licz') === '1'; } catch (e) { /* bez pamięci działa sam adres */ }
    if (ja !== null) document.addEventListener('DOMContentLoaded', () => {
      const i = document.createElement('div'); i.setAttribute('role', 'status'); i.textContent = moje ? 'Twoje wejścia nie są liczone w tej przeglądarce.' : 'Wejścia z tej przeglądarki są znowu liczone.';
      i.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:99;margin:auto;max-width:420px;padding:14px 18px;border-radius:10px;background:#f1efe6;color:#10201b;font:600 16px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 8px 30px #0008';
      document.body.append(i); setTimeout(() => i.remove(), 6000); });
    if (!LICZNIK || moje || navigator.webdriver || location.hostname !== 'graticule.larklock.com') return;
    const s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = `https://${LICZNIK}.goatcounter.com/count`; document.head.append(s);
    const licz = (path, title) => { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path, title, event: true }); };
    const tarcza = () => (by[document.documentElement.dataset.f] || {}).name || 'strona główna';
    document.addEventListener('click', e => { const a = e.target.closest('a[href*="apps.garmin.com"]'); if (a) licz('sklep: ' + tarcza(), 'Kliknięcie do sklepu Garmina'); }, true);
    document.addEventListener('change', e => { const w = e.target; if (w.matches && w.matches('#nz select, [data-wybor] select') && w.value && w.value !== '-' && w.value !== 'f') licz('zegarek: ' + w.options[w.selectedIndex].textContent.trim(), 'Wybrany zegarek'); });
  })();

  document.addEventListener('DOMContentLoaded', () => {
    $$('[data-wybor]').forEach(pick);
    $$('[data-znak]').forEach(e => { e.innerHTML = LOGO + '<span>Graticule</span>'; });
    $$('[data-stopka]').forEach(e => { e.innerHTML = STOPKA; });
  });

  const q = new URLSearchParams(location.search);
  window.S = {
    G, I, $, $$, by, fit, price, grupy, links, set, list, brak, zdj, inst, ile, modele, brat, film, foto, screen, doba, minuta, kolor, dzienny, pal, marm, swatches,
    get dev() { return dev; },
    dzienne: f => !!(f.pal && G.doba[f.near]),
    face: by[document.documentElement.dataset.f] || by['tactical-ops'],
    still: q.has('still') || matchMedia('(prefers-reduced-motion:reduce)').matches
  };
})();
