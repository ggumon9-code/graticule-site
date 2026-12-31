const BAZA = (() => {
const FR = Math.fround;
class Ob { $a() { return null; } $b(b) { return this === b; } $c() { return 'Obj'; } $d() { return 1; } $aFW() { const o = this; return Object.assign(new Ob(), { $g: () => o, $cce: () => true }); } }
class F { constructor(v, d) { this.v = d ? v : FR(v); if (d) this.d = 1; } }
const f = v => new F(v), D = v => new F(v, 1);
class Ch { constructor(c) { this.c = c; } }
const CH = new Map(), ch = c => { let x = CH.get(c); if (!x) CH.set(c, x = new Ch(c)); return x; };
const num = a => typeof a === 'number' ? a : a instanceof F ? a.v : typeof a === 'bigint' ? Number(a) : a instanceof Ch ? a.c.charCodeAt(0) : zle(a);
const zle = a => { throw new Er('typ ' + a); };
const wyn = (a, b, r) => (typeof a === 'bigint' || typeof b === 'bigint') && !(a instanceof F) && !(b instanceof F) ? BigInt(Math.trunc(r)) : new F(r, (a.d || b.d) ? 1 : 0);
const str = a => a === null || a === undefined ? 'null' : typeof a === 'string' ? a : a.$c ? a.$c() : String(a);
const add = (a, b) => typeof a === 'number' && typeof b === 'number' ? (a + b) | 0 : typeof a === 'string' || typeof b === 'string' ? str(a) + str(b) : a instanceof Ch || b instanceof Ch ? ch(String.fromCharCode(num(a) + num(b))) : typeof a === 'bigint' && typeof b === 'bigint' ? a + b : wyn(a, b, num(a) + num(b));
const sub = (a, b) => typeof a === 'number' && typeof b === 'number' ? (a - b) | 0 : a instanceof Ch ? num(a) - num(b) : wyn(a, b, num(a) - num(b));
const mul = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.imul(a, b) : wyn(a, b, num(a) * num(b));
const div = (a, b) => { if (typeof a === 'number' && typeof b === 'number') { if (!b) throw new Er('dzielenie przez 0'); return Math.trunc(a / b) | 0; } return wyn(a, b, num(a) / num(b)); };
const mod = (a, b) => typeof a === 'number' && typeof b === 'number' ? (b ? a % b | 0 : zle(b)) : typeof a === 'bigint' || typeof b === 'bigint' ? BigInt(a) % BigInt(b) : zle(a);
const bit = (a, b, g, h) => typeof a === 'boolean' ? h(a, b) : typeof a === 'bigint' || typeof b === 'bigint' ? BigInt(g(Number(a), Number(b))) : g(num(a), num(b));
const and = (a, b) => bit(a, b, (x, y) => x & y, (x, y) => x && y), or = (a, b) => bit(a, b, (x, y) => x | y, (x, y) => x || y), xor = (a, b) => bit(a, b, (x, y) => x ^ y, (x, y) => x !== y);
const shl = (a, b) => typeof a === 'bigint' ? a << BigInt(b) : num(a) << num(b), shr = (a, b) => typeof a === 'bigint' ? a >> BigInt(b) : num(a) >> num(b);
const neg = a => typeof a === 'number' ? -a | 0 : typeof a === 'bigint' ? -a : new F(-a.v, a.d);
const licz = a => typeof a === 'number' || a instanceof F || typeof a === 'bigint';
const eq = (a, b) => a === b || (a === undefined && b === null) || (a === null && b === undefined) || (licz(a) && licz(b) && num(a) === num(b)) || (a instanceof Ch && typeof b === 'number' && num(a) === b);
const ne = (a, b) => !eq(a, b), lt = (a, b) => num(a) < num(b), gt = (a, b) => num(a) > num(b), le = (a, b) => num(a) <= num(b), ge = (a, b) => num(a) >= num(b);
class Er extends Ob { constructor(m) { super(); this.m = m; if (window.SLAD) this.stack = new Error(m).stack; } $e() { return String(this.m); } $f() { return null; } $a(m) { if (m) this.m = m; return null; } }
const kl = k => k instanceof F ? k.v : k;
class Dict extends Ob {
constructor(L) { super(); this.m = new Map(L); }
$g(k) { const v = this.m.get(kl(k)); return v === undefined ? null : v; } $h(k) { return this.m.has(kl(k)); } $i(k, v) { this.m.set(kl(k), v); return null; }
$j() { return [...this.m.keys()]; } $k() { return [...this.m.values()]; } $l() { return this.m.size; } $m() { return !this.m.size; } $n(k) { this.m.delete(kl(k)); return null; }
}
const dict = L => new Dict(L);
const ix = (a, i) => { if (a instanceof Dict) return a.$g(i); if (typeof i === 'string' && i[0] === '$' && a && typeof a === 'object' && !Array.isArray(a)) return a[i] === undefined ? null : a[i]; const n = num(i), j = n < 0 ? a.length + n : n; if (j >= a.length || j < 0) throw new Er('indeks ' + j + '/' + a.length); return a[j]; };
const sx = (a, i, v) => { if (a instanceof Dict) return a.$i(i, v), v; const n = num(i), j = n < 0 ? a.length + n : n; if (j >= a.length || j < 0) throw new Er('indeks ' + j); return (a[j] = v); };
const newa = n => new Array(num(n)).fill(null), newb = n => new Array(num(n)).fill(0);
const nw = (K, ...a) => { const o = new K(); o.$a(...a); return o; };
const sup = (K, n, t, ...a) => { const g = K && K.prototype && K.prototype[n]; return g ? g.apply(t, a) : null; };
const meth = (o, s) => ({ $o: (...a) => o[s](...a) });
const has = (o, s) => o !== null && o !== undefined && (o instanceof Dict ? false : o[s] !== undefined);
const inst = (a, K) => { if (a === null || a === undefined || !K) return false; if (K.is) return K.is(a); return a instanceof K; };
const mix = (o, g) => { for (const k of Object.keys(g)) o[k] = g[k]; };
const lz = (o, k, g) => Object.defineProperty(o, k, { configurable: true, enumerable: true, get() { Object.defineProperty(o, k, { configurable: true, enumerable: true, writable: true, value: null }); return (o[k] = g()); }, set(v) { Object.defineProperty(o, k, { configurable: true, enumerable: true, writable: true, value: v }); } });
const fmt = (s, v) => {
const m = /^(.*?)%([-+0 ]*)(\d*)(?:\.(\d+))?([a-zA-Z])(.*)$/.exec(s); if (!m) return s;
let w = num(v), t, z = w < 0 || Object.is(w, -0) && m[5] === 'f' ? '-' : ''; w = Math.abs(w);
if (m[5] === 'd' || m[5] === 'i' || m[5] === 'u') t = String(Math.trunc(w)); else if (m[5] === 'f') t = w.toFixed(m[4] === undefined ? 6 : +m[4]); else if (/x/i.test(m[5])) { t = (num(v) >>> 0).toString(16); z = ''; if (m[5] === 'X') t = t.toUpperCase(); } else t = String(w);
if (!z && m[2].includes('+')) z = '+';
const n = +m[3] || 0; t = m[2].includes('0') ? z + t.padStart(n - z.length, '0') : (z + t).padStart(n); return m[1] + t + m[6];
};
const def = (P, o) => { for (const k of Object.keys(o)) Object.defineProperty(P, k, { configurable: true, writable: true, value: o[k] }); };
const val = x => num(x.valueOf ? x.valueOf() : x), L0 = {
$p() { const v = val(this); return Number.isFinite(v) ? Math.trunc(v) | 0 : 0; }, $q() { return f(val(this)); }, $r() { return D(val(this)); }, $s() { return BigInt(Math.trunc(val(this))); },
$t(s) { return fmt(s, val(this)); }, $b(b) { return licz(b) && num(b) === val(this); }, $d() { return val(this) | 0; }, $u() { return ch(String.fromCharCode(val(this))); }
};
def(Number.prototype, { ...L0, $v() { return Math.abs(+this); }, $c() { return String(+this); } });
def(BigInt.prototype, { ...L0, $c() { return String(this.valueOf()); } });
def(Boolean.prototype, { $c() { return String(this.valueOf()); }, $b(b) { return this.valueOf() === b; } });
F.prototype.valueOf = function () { return this; };
def(F.prototype, { ...L0, $v() { return new F(Math.abs(this.v), this.d); }, $c() { return Number.isNaN(this.v) ? 'nan' : this.v.toFixed(6); } });
def(Ch.prototype, { $c() { return this.c; }, $p() { return this.c.charCodeAt(0); }, $b(b) { return b === this; }, $w() { return ch(this.c.toLowerCase()); }, $x() { return ch(this.c.toUpperCase()); }, $d() { return this.c.charCodeAt(0); } });
const S = x => String(x);
def(String.prototype, {
$y() { return S(this).length; }, $c() { return S(this); }, $b(b) { return b === S(this); }, $x() { return S(this).toUpperCase(); }, $w() { return S(this).toLowerCase(); },
$z(a, b) { const s = S(this), n = s.length; let p = a === null || a === undefined ? 0 : num(a), k = b === null || b === undefined ? n : num(b); if (p < 0) p += n; if (k < 0) k += n; if (p > n || p < 0) return null; return s.slice(p, Math.max(p, k)); },
$A(x) { const i = S(this).indexOf(str(x)); return i < 0 ? null : i; }, $p() { const v = parseInt(S(this), 10); return Number.isNaN(v) ? null : v; }, $q() { const v = parseFloat(S(this)); return Number.isNaN(v) ? null : f(v); },
$B() { return [...S(this)].map(ch); }, $d() { let h = 0; for (const c of S(this)) h = Math.imul(h, 31) + c.charCodeAt(0) | 0; return h; }, $C(b) { const a = S(this); return a < b ? -1 : a > b ? 1 : 0; }
});
def(Array.prototype, {
$l() { return this.length; }, $D(x) { this.push(x); return this; }, $E(a) { this.push(...a); return this; }, $n(x) { const i = this.findIndex(y => eq(x, y)); if (i >= 0) this.splice(i, 1); return i >= 0; },
$F(x) { return this.findIndex(y => eq(x, y) || (y && y.$b && y.$b(x))); }, $G(a, b) { return this.slice(a === null || a === undefined ? 0 : num(a), b === null || b === undefined ? undefined : num(b)); },
$H() { return [...this].reverse(); }, $I() { return this.sort((a, b) => num(a) - num(b)); }, $c() { return '[' + this.map(str).join(', ') + ']'; }, $b(b) { return this === b; }
});
return { Ob, F, f, D, Ch, ch, num, str, add, sub, mul, div, mod, and, or, xor, shl, shr, neg, licz, eq, ne, lt, gt, le, ge, Er, kl, Dict, dict, ix, sx, newa, newb, nw, sup, meth, has, inst, mix, lz };
})();
function ZY(E) {
const T = {}, M = {}, R = {}, { Ob, F, f, D, Ch, ch, num, str, add, sub, mul, div, mod, and, or, xor, shl, shr, neg, licz, eq, ne, lt, gt, le, ge, Er, kl, Dict, dict, ix, sx, newa, newb, nw, sup, meth, has, inst, mix, lz } = BAZA;
const er = x => { if (x instanceof Er) return x; if (E.bledy) E.bledy.push(String(x && x.stack || x)); return new Er(String(x)); };
T.$J = {
$K: { is: () => true }, $L: { is: a => typeof a === 'number' }, $M: { is: a => a instanceof F && !a.d }, $N: { is: a => a instanceof F && !!a.d }, $O: { is: a => typeof a === 'bigint' }, $P: { is: a => typeof a === 'string' && a[0] !== '$' }, $Q: { is: a => typeof a === 'string' && a[0] === '$' },
$R: { is: a => typeof a === 'boolean' }, $S: { is: Array.isArray }, $T: { is: a => a instanceof Dict }, $U: { is: a => a instanceof Ch }, $V: Er, $W: class extends Er { }, $X: class extends Er { }, $Y: class extends Er { }, $Z: Ob,
$t(s, a) { return s.replace(/\$(\d+)\$/g, (m, i) => str(a[i - 1])); }
};
const m1 = g => a => new F(g(num(a)), a.d);
T.$aa = { $ab: D(Math.PI), $ac: D(Math.E), $ad: m1(Math.sin), $ae: m1(Math.cos), $af: m1(Math.tan), $ag: m1(Math.asin), $ah: m1(Math.acos), $ai: m1(Math.atan), $aj: m1(Math.sqrt), $ak: m1(Math.floor), $al: m1(Math.ceil), $am: m1(x => Math.sign(x) * Math.floor(Math.abs(x) + .5)), $an: m1(Math.log), $ao: m1(x => x * Math.PI / 180), $ap: m1(x => x * 180 / Math.PI), $aq: (a, b) => f(Math.log(num(a)) / Math.log(num(b))), $ar: (a, b) => new F(Math.atan2(num(a), num(b)), a.d || b.d), $as: (a, b) => new F(Math.pow(num(a), num(b)), a.d || b.d), $at: () => (Math.random() * 2147483647) | 0, $au: () => null };
const teraz = () => E.czas ? E.czas() : new Date();
class Dur extends Ob { $a(s) { this.t = num(s) | 0; return null; } $av() { return this.t; } $D(b) { return nw(this.constructor, this.t + b.t); } $aw(b) { return nw(Dur, Math.abs(this.t - b.t)); } $ax(b) { return this.t > b.t; } $ay(b) { return this.t < b.t; } $az(b) { return this.t - b.t; } $aA(b) { return nw(Dur, this.t * num(b)); } $b(b) { return this.t === b.t; } }
class Mom extends Dur { $aw(b) { return b instanceof Mom ? nw(Dur, Math.abs(this.t - b.t)) : nw(Mom, this.t - b.t); } }
const mom = d => nw(Mom, Math.floor(d.getTime() / 1000));
const info = (d, u) => { const g = u ? 'UTC' : '', o = new Ob(); o.$aB = d[`get${g}FullYear`](); o.$aC = d[`get${g}Month`]() + 1; o.$aD = d[`get${g}Date`](); o.$aE = d[`get${g}Day`]() + 1; o.$aF = d[`get${g}Hours`](); o.$aG = d[`get${g}Minutes`](); o.$aH = d[`get${g}Seconds`](); return o; };
T.$aI = {
$aJ: Mom, $aK: Dur, $aL: 0, $aM: 1, $aN: 2, $aO: () => mom(teraz()), $aP: () => { const d = new Date(teraz()); d.setHours(0, 0, 0, 0); return mom(d); }, $aQ: () => mom(teraz()),
$aR: { $aS: 86400, $aT: 3600, $aU: 60, $aV: m => info(new Date(m.t * 1000)), $aW: m => info(new Date(m.t * 1000), 1), $aX: o => nw(Dur, num(o.$g('$aY') || 0) * 86400 + num(o.$g('$aZ') || 0) * 3600 + num(o.$g('$ba') || 0) * 60 + num(o.$g('$bb') || 0)), $bc: o => { const g = (k, z) => { const v = o.$g(k); return v === null ? z : num(v); }; return nw(Mom, Date.UTC(g('$aB', 1970), g('$aC', 1) - 1, g('$aD', 1), g('$aF', 0), g('$bd', 0), g('$be', 0)) / 1000); } }
};
const obj = o => { const x = new Ob(); return Object.assign(x, o); };
const st0 = performance.now();
T.$bf = {
$bg: s => { if (E.log) E.log(str(s)); return null; }, $bh: () => null, $bi: () => (performance.now() - st0 + (E.skok || 0)) | 0, $bj: 8389353, $bk: 1, $bl: 2, $bm: 3, $bn: 4, $bo: 5, $bp: 6, $bq: 7, $br: 8, $bs: 9, $bt: 10,
$bu: 0, $bv: 1, $bw: 1, $bx: 2, $by: 3, $bz: 4, $bA: Ob, $bB: () => null,
$bC: () => { const d = teraz(), o = obj({ $aF: d.getHours(), $aG: d.getMinutes(), $aH: d.getSeconds(), $bD: -d.getTimezoneOffset() * 60, $bE: 0 }); return o; },
$bF: () => obj({ $bG: f(E.bat), $bH: f(E.bat / 7), $bI: false, $bJ: 60000, $bK: 60000, $bL: 120000, $bM: null }),
$bN: () => { const u = E.imp ? 1 : 0; return obj({ $bO: !!E.h24, $bP: u, $bQ: u, $bR: u, $bS: u, $bT: u, $bU: u, $bV: 8389353, $bW: E.W, $bX: E.H, $bY: E.ksz || 1, $bZ: E.bpp !== 1 && E.bpp !== 8, $ca: E.powiad, $cb: 1, $cc: true, $cd: false, $ce: E.imp ? 1 : 2, $cf: !!(E.dot ?? 1), $cg: '006-B4536-00', $ch: [5, 2, 0], $ci: 'x', $cj: f(1), $ck: true, $cl: true, $cm: false, $cn: false, $co: dict([]) }); }
};
const skl = {};
T.$cp = {
$cq: class extends Ob { $cr() { return null; } $cs() { return null; } $ct() { return null; } $cu() { return null; } $cv(k) { return T.$cp.$cw.$cx(k); } },
$cw: { $cx: k => { if (!(k in E.ust)) throw new Er('brak ustawienia ' + k); return E.ust[k]; }, $cy: (k, v) => { E.ust[k] = v; return null; } },
$cz: { $cx: k => k in skl ? skl[k] : null, $cy: (k, v) => { skl[k] = v; return null; }, $cA: k => { delete skl[k]; return null; } }, $cB: () => E.app, $cC: r => res(r)
};
const res = r => r.s !== undefined ? r.s : r.j ? r.j() : r;
const V = class extends Ob { $cD() { return null; } $cE() { return null; } $cF() { return null; } $cG() { return null; } $cH() { return null; } $cI() { return null; } };
T.$cJ = { $cK: V, $cL: class extends V { }, $cM: class extends V { }, $cN: class extends V { }, $cO: Ob, $cP: Ob, $cQ: Ob, $cR: Ob, $cS: Ob, $cT: Ob, $cU: Ob, $cV: Ob, $cW: Ob, $cX: Ob, $cY: Ob, $cZ: Bm, $da: Fo, $cC: res, $db: () => E.sub ? obj({ $dc: E.sub[0], $dd: E.sub[1], $de: E.sub[2], $df: E.sub[3] }) : null, $dg: () => { if (E.odswiez) E.odswiez(); return null; }, $dh: () => null, $di: () => null, $dj: () => null, $dk: 0, $dl: 1, $dm: 2, $dn: 3, $do: 4 };
const mgrs = (la, lo) => {
const a = 6378137, e2 = .00669438, k0 = .9996, r = Math.PI / 180, z = Math.floor((lo + 180) / 6) + 1, p = la * r, ep = e2 / (1 - e2), n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), t = Math.tan(p) ** 2, c = ep * Math.cos(p) ** 2, A = Math.cos(p) * (lo - (z * 6 - 183)) * r;
const m = a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64) * p - (3 * e2 / 8 + 3 * e2 ** 2 / 32) * Math.sin(2 * p) + (15 * e2 ** 2 / 256) * Math.sin(4 * p));
const E1 = k0 * n * (A + (1 - t + c) * A ** 3 / 6) + 5e5; let N1 = k0 * (m + n * Math.tan(p) * (A * A / 2 + (5 - t + 9 * c + 4 * c * c) * A ** 4 / 24)); if (la < 0) N1 += 1e7;
const w = 'CDEFGHJKLMNPQRSTUVWXX'[Math.floor((la + 80) / 8)], kol1 = ['STUVWXYZ', 'ABCDEFGH', 'JKLMNPQR'][z % 3][Math.floor(E1 / 1e5) - 1], wr = 'ABCDEFGHJKLMNPQRSTUV'[(Math.floor(N1 / 1e5) + (z % 2 ? 0 : 5)) % 20], q = x => String(Math.floor(x) % 1e5).padStart(5, '0');
return `${z}${w} ${kol1}${wr} ${q(E1)} ${q(N1)}`;
};
const loc = (a, b) => ({ __proto__: Ob.prototype, a, b, $ap() { return [D(this.a), D(this.b)]; }, $ao() { return [D(this.a * Math.PI / 180), D(this.b * Math.PI / 180)]; }, $dp() { return this; }, $dq(k) { return k === 3 ? mgrs(this.a, this.b) : this.a.toFixed(5) + ' ' + this.b.toFixed(5); } });
class Loc extends Ob { $a(o) { const k = o.$g('$t') === '$dr' ? 180 / Math.PI : 1; Object.assign(this, loc(num(o.$g('$ds')) * k, num(o.$g('$dt')) * k)); return null; } }
T.$du = { $dv: Loc, $dw: 0, $dx: 1, $dy: 2, $dz: 3, $dA: 4, $dB: 0, $dC: 3, $dD: () => obj({ $dE: loc(E.lat, E.lon), $dF: 4, $dG: f(E.wys), $dH: mom(teraz()), $dI: f(0), $dJ: f(0) }), $dK: () => null, $dL: 0 };
T.$dM = { $dN: Ob, $dO: 0, $dP: 1, $dQ: 2, $dR: 3, $dS: () => obj({ $dT: E.hr, $dG: f(E.wys), $dU: f(E.cisn - E.wys * 11.7), $dV: f(E.cisn - E.wys * 11.7), $dW: f(E.cisn), $dX: loc(E.lat, E.lon), $dY: 4, $dZ: 97, $ea: 0, $eb: f(.6) }) };
const GODZ = [0, 0, 0, 0, 0, 0, 180, 920, 700, 380, 460, 540, 1320, 560, 380, 470, 610, 1450, 1720, 640, 260, 110, 0, 0];
const krokiDo = (h, m) => { let w = 0; for (let i = 0; i < h; i++) w += GODZ[i]; return Math.round(w + GODZ[h] * m / 60); };
E.krokiG = GODZ;
const czDnia = () => { const d = teraz(); return Math.min(1, Math.max(.03, (d.getHours() * 60 + d.getMinutes() - 390) / 900)); };
T.$ec = {
$dN: Ob, $ed: Ob, $ee: 255,
$dD: () => { const q = czDnia(), d = teraz(), am = x => obj({ $ef: x, $eg: x, $eh: 0 }); return obj({ $ei: E.kroki ?? krokiDo(d.getHours(), d.getMinutes()), $ej: 10000, $ek: Math.round(1650 * (d.getHours() * 60 + d.getMinutes()) / 1440 + 620 * q), $el: Math.round(76 * krokiDo(d.getHours(), d.getMinutes())), $em: Math.round(14 * q), $en: 10, $eo: Math.round(11 * q), $ep: f(42 * q), $eq: f(33 * q), $er: am(Math.round(46 * q)), $es: am(148 + Math.round(46 * q)), $et: 150, $eu: E.stres, $ev: 14, $ew: 11, $ex: 0, $ey: 0, $ez: 0, $eA: false }); },
$eB: (p, r) => iter('hr', p instanceof Dur ? p.t : typeof p === 'number' ? p * 60 : 14400, !!r), $eC: () => [6, 5, 4, 3, 2, 1, 0].map(i => obj({ $ei: [8200, 11300, 6900, 12800, 9700, 7400, 10100][i], $ej: 10000, $ek: 2300 + i * 40, $el: 700000, $em: 9, $eD: obj({ $ef: 30, $eg: 30, $eh: 0 }), $eE: nw(Mom, T.$aI.$aP().t - 86400 * (7 - i)) }))
};
const szum = t => Math.sin(t / 1711) * .5 + Math.sin(t / 613 + 1) * .3 + Math.sin(t / 211 + 2) * .2;
const seria = { hr: t => Math.round(E.hr + 14 * szum(t) + 22 * Math.max(0, Math.sin(t / 5300) - .6)), bb: t => Math.round(Math.min(98, E.bb + (teraz().getTime() / 1000 - t) / 620)), st: t => Math.round(E.stres + 14 * szum(t)), pr: t => f(E.cisn + (E.trend || 0) * (teraz().getTime() / 1000 - t) / 10800 + 25 * szum(t)), al: t => f(E.wys + 38 * szum(t) + (E.wysTrend || 0) * (teraz().getTime() / 1000 - t) / 3600), sp: t => 96 + Math.round(szum(t)), te: () => f(24) };
const iter = (k, sek, now) => {
const kon = Math.floor(teraz().getTime() / 1000), kr = 120, n = Math.min(720, Math.floor((sek || 14400) / kr)), L = []; for (let i = 0; i <= n; i++) { const t = kon - i * kr, v = seria[k](t); L.push(obj({ $eF: v, $dH: nw(Mom, t), $eG: v })); }
if (!now) L.reverse(); let i = 0; const w = L.map(x => num(x.$eF)); return obj({ $eH: () => L[i++] || null, $eI: () => Math.max(...w), $eJ: () => Math.min(...w), $eK: () => nw(Mom, kon), $eL: () => nw(Mom, kon - n * kr) });
};
const hist = k => (o) => { const p = o && o.$g('$eM'); return iter(k, p instanceof Dur ? p.t : typeof p === 'number' ? p * 120 : 14400, !o || o.$g('$eN') !== 1); };
T.$eO = { $eP: 0, $eQ: 1, $eR: Ob, $eB: hist('hr'), $eS: hist('bb'), $eT: hist('st'), $eU: hist('pr'), $eV: hist('al'), $eW: hist('sp'), $eX: hist('te') };
T.$eY = { $eZ: 1, $fa: 0, $fb: 0, $bEO: () => 0, $fc: Ob, $fd: Ob, $fe: () => obj({ $ff: teraz().getFullYear() - 38, $fg: 1, $df: 180, $fh: 78000, $fi: 52, $fj: 53, $fk: 50, $fl: 49, $fm: 51, $fn: nw(Dur, 82800), $fo: nw(Dur, 24300) }), $fp: () => [92, 111, 129, 148, 166, 185], $fq: () => { let i = 0; const t = Math.floor(teraz().getTime() / 1000); const A = [[1, 3100, 9800], [2, 4300, 31500], [3, 2700, 8200], [5, 5100, 42000]]; return obj({ $eH: () => { const a = A[i++]; return a ? obj({ $fr: nw(Mom, t - a[0] * 86400), $aX: nw(Dur, a[1]), $el: a[2], $fs: 1 }) : null; } }); } };
const slonce = (la, lo, m, wsch) => {
const d = new Date(m.t * 1000), p = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12), JD = p.getTime() / 86400000 + 2440587.5, r = Math.PI / 180, n = Math.round(JD - 2451545 + .0008 + lo / 360), J = n - lo / 360, G = (357.5291 + .98560028 * J) % 360, C = 1.9148 * Math.sin(G * r) + .02 * Math.sin(2 * G * r) + .0003 * Math.sin(3 * G * r), l = (G + C + 282.9372) % 360;
const tr = 2451545 + J + .0053 * Math.sin(G * r) - .0069 * Math.sin(2 * l * r), de = Math.asin(Math.sin(l * r) * Math.sin(23.44 * r)), c = (Math.sin(-.833 * r) - Math.sin(la * r) * Math.sin(de)) / (Math.cos(la * r) * Math.cos(de));
if (c > 1 || c < -1) return null; const w = Math.acos(c) / r / 360; return nw(Mom, Math.round((tr + (wsch ? -w : w) - 2440587.5) * 86400));
};
const war = '$ft $fu $fv $fw $fx $fy $fz $fA $fB $fC $fD $fE $fF $fG $fH $fI $fJ $fK $fL $fM $fN $fO $fP $fQ $fR $fS $fT $fU $fV $fW $fX $fY $fZ $ga $gb $gc $gd $ge $gf $gg $gh $gi $gj $gk $gl $gm $gn $go $gp $gq $gr $gs $gt $gu'.split(' ');
const DESZCZ = [20, 15, 30, 55, 75, 60, 40, 25, 15, 10, 10, 5];
T.$gv = {
$gw: () => obj({ $gx: E.pogoda, $gy: E.temp, $gz: f(E.temp - 1), $gA: E.temp + 3, $gB: E.temp - 6, $gC: E.wiatrK, $gD: f(E.wiatr), $gE: E.opad, $gF: 61, $gG: f(3), $gH: loc(E.lat, E.lon), $gI: '', $gJ: nw(Mom, Math.floor(teraz().getTime() / 1000) - 900) }),
$gK: () => [0, 1, 2, 3, 4].map(i => obj({ $gx: E.pogoda, $gA: E.temp + 3 - i, $gB: E.temp - 6 + i, $gE: E.opad, $gL: nw(Mom, T.$aI.$aP().t + i * 86400 + 43200) })),
$gM: () => Array.from({ length: 12 }, (_, i) => obj({ $gx: DESZCZ[i] > 45 ? 3 : E.pogoda, $gy: E.temp + Math.round(2 * Math.sin(i / 3)), $gE: DESZCZ[i], $gD: f(E.wiatr), $gC: E.wiatrK, $gL: nw(Mom, Math.floor(teraz().getTime() / 1000) + 3600 * (i + 1)) })),
$gN: (l, m) => slonce(l.a, l.b, m, 1), $gO: (l, m) => slonce(l.a, l.b, m, 0)
};
war.forEach((n, i) => { T.$gv[n] = i; });
const N = x => Math.trunc(num(x)), kol = c => '#' + (num(c) & 0xFFFFFF).toString(16).padStart(6, '0');
const rgba = n => `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${(n >>> 24) / 255})`;
function Bm() { } function Fo() { }
const plotno = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
class Dc extends Ob {
constructor(c) { super(); this.c = c; this.x = c.getContext('2d'); this.fg = 0xFFFFFF; this.bg = -1; this.pw = 1; this.x.lineCap = 'butt'; this.x.lineJoin = 'round'; }
$gP() { return this.c.width; } $gQ() { return this.c.height; } $gR() { return null; }
$gS(a, b) { this.fg = num(a); this.bg = num(b); return null; } $gT(w) { this.pw = Math.max(1, N(w)); return null; }
$gU() { return null; }
$aYB(c) { const n = num(c) | 0; this.wf = n === -1 ? null : rgba(n); return null; } $aZa(c) { const n = num(c) | 0; this.ws = n === -1 ? null : rgba(n); return null; }
$gV() { this.x.fillStyle = kol(this.bg === -1 ? 0 : this.bg); this.x.fillRect(0, 0, this.c.width, this.c.height); return null; }
get farba() { return this.fg !== -1; }
$gW() { if (this.cl) { this.x.restore(); this.cl = 0; } return null; }
$gX(x, y, w, h) { this.$gW(); this.x.save(); this.cl = 1; this.x.beginPath(); this.x.rect(N(x), N(y), N(w), N(h)); this.x.clip(); return null; }
wy() { if (this.wf || this.farba) { this.x.fillStyle = this.wf || kol(this.fg); this.x.fill(); } return null; } ob() { if (this.ws || this.farba) { this.x.strokeStyle = this.ws || kol(this.fg); this.x.lineWidth = this.pw; this.x.stroke(); } return null; }
$gY(x, y, w, h) { if (this.wf || this.farba) { this.x.fillStyle = this.wf || kol(this.fg); this.x.fillRect(N(x), N(y), Math.max(0, N(w)), Math.max(0, N(h))); } return null; }
$gZ(x, y, w, h) { const q = this.pw; this.x.beginPath(); this.x.rect(N(x) + q / 2, N(y) + q / 2, N(w) - q, N(h) - q); return this.ob(); }
$ha(x, y, w, h, r) { const W = Math.max(0, N(w)), H = Math.max(0, N(h)); this.x.beginPath(); this.x.roundRect(N(x), N(y), W, H, Math.min(N(r), W / 2, H / 2)); return this.wy(); }
$hb(x, y, w, h, r) { const q = this.pw; this.x.beginPath(); this.x.roundRect(N(x) + q / 2, N(y) + q / 2, Math.max(0, N(w) - q), Math.max(0, N(h) - q), Math.max(0, N(r))); return this.ob(); }
$hc(a, b, c, d) { const o = this.pw % 2 ? .5 : 0; this.x.beginPath(); this.x.moveTo(N(a) + o, N(b) + o); this.x.lineTo(N(c) + o, N(d) + o); return this.ob(); }
$hd(a, b) { return this.$gY(a, b, 1, 1); }
$he(a, b, r) { this.x.beginPath(); this.x.arc(N(a) + OF, N(b) + OF, Math.max(0, N(r) + .5), 0, 7); return this.wy(); }
$hf(a, b, r) { this.x.beginPath(); this.x.arc(N(a) + OF, N(b) + OF, Math.max(0, N(r)), 0, 7); return this.ob(); }
$hg(a, b, r, q) { this.x.beginPath(); this.x.ellipse(N(a) + OF, N(b) + OF, Math.max(0, N(r) + .5), Math.max(0, N(q) + .5), 0, 0, 7); return this.wy(); }
$hh(a, b, r, q) { this.x.beginPath(); this.x.ellipse(N(a) + OF, N(b) + OF, Math.max(0, N(r)), Math.max(0, N(q)), 0, 0, 7); return this.ob(); }
$hi(a, b, r, k, s, e) { s = N(s); e = N(e); this.x.beginPath(); if (s === e) this.x.arc(N(a) + OF, N(b) + OF, Math.max(0, N(r)), 0, 7); else this.x.arc(N(a) + OF, N(b) + OF, Math.max(0, N(r)), -s * Math.PI / 180, -e * Math.PI / 180, k === 0); return this.ob(); }
$hj(P) { this.x.beginPath(); P.forEach((p, i) => { const x = num(p[0]), y = num(p[1]); i ? this.x.lineTo(x + OP, y + OP) : this.x.moveTo(x + OP, y + OP); }); this.x.closePath(); return this.wy(); }
$hk(s, F0) { return szer(str(s), F0); } $hl(F0) { return F0.h || 20; } $hm(s, F0) { return [szer(str(s), F0), F0.h]; }
$hn(x, y, F0, s, j) {
if (F0 && !F0.g && F0.h && this.farba) { const X = this.x, k = j & 3; X.font = kroj(F0); X.fillStyle = kol(this.fg); X.textBaseline = j & 4 ? 'middle' : 'top'; X.textAlign = k === 1 ? 'center' : k ? 'left' : 'right'; X.fillText(str(s), N(x), N(y) + (j & 4 ? F0.h * .04 : 0)); return null; }
if (!F0 || !F0.g || !this.farba) return null; s = str(s); x = N(x); y = N(y); j = N(j); const w = szer(s, F0), jj = j & 3;
if (jj === 1) x -= Math.trunc(w / 2); else if (jj === 0) x -= w; if (j & 4) y -= Math.trunc(F0.h / 2);
if (this.bg !== -1) { this.x.fillStyle = kol(this.bg); this.x.fillRect(x, y, w, F0.h); }
const a = atlas(F0, this.fg & 0xFFFFFF); if (!a) return null;
for (const c of s) { const g = F0.g[c]; if (!g) continue; if (g[2]) this.x.drawImage(a, g[0], g[1], g[2], g[3], x + g[4], y + g[5], g[2], g[3]); x += g[6]; } return null;
}
$ho(x, y, b) { const i = obraz(b); if (i) this.x.drawImage(i, N(x), N(y)); return null; }
$hp(x, y, b, o) {
let i = obraz(b); if (!i) return null; const g = k => { const v = o && o.$g(k); return v === null || v === undefined ? null : v; }, X = this.x, t = g('$hq'), tr = g('$hr');
const sx0 = num(g('$hs') ?? 0), sy0 = num(g('$ht') ?? 0), w = num(g('$hu') ?? i.width), h = num(g('$hv') ?? i.height);
if (t !== null && (num(t) & 0xFFFFFF) !== 0xFFFFFF) { const c = plotno(i.width, i.height), q = c.getContext('2d'); q.drawImage(i, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = kol(t); q.fillRect(0, 0, c.width, c.height); q.globalCompositeOperation = 'destination-in'; q.drawImage(i, 0, 0); i = c; }
X.save(); X.translate(num(x), num(y)); if (tr) X.transform(...tr.m); X.drawImage(i, sx0, sy0, w, h, 0, 0, w, h); X.restore(); return null;
}
$hw(x, y, w, h, b) { const i = obraz(b); if (i) this.x.drawImage(i, N(x), N(y), N(w), N(h)); return null; }
}
let OF = E.OF ?? 0, OP = E.OP ?? 0;
const kroj = F0 => `bold ${F0.h * .8}px "Arial Narrow","Inter Tight",Arial,sans-serif`, miar = plotno(4, 4).getContext('2d');   /* kroje systemowe zegarka: tylko Instinct */
const szer = (s, F0) => { let w = 0; if (F0 && !F0.g && F0.h) { miar.font = kroj(F0); return Math.round(miar.measureText(s).width); } if (F0 && F0.g) for (const c of s) { const g = F0.g[c]; if (g) w += g[6]; } return w; };
const obraz = b => { if (!b) return null; if (b.c) return b.c; if (b.b) return b.b.c; if (!b.im) { b.im = new Image(); E.czeka++; const k = () => { E.czeka--; E.gotowe(); }; b.im.src = b.u; b.im.decode().then(() => { b.ok = 1; k(); }, k); } if (!b.ok) { E.brakuje = 1; return null; } return b.im; };
const atlas = (F0, c) => { const i = obraz(F0); if (!i) return null; F0.at = F0.at || new Map(); let a = F0.at.get(c); if (!a) { if (F0.at.size > 24) F0.at.clear(); a = plotno(i.width, i.height); const q = a.getContext('2d'); q.drawImage(i, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = kol(c); q.fillRect(0, 0, a.width, a.height); F0.at.set(c, a); } return a; };
class Bb extends Ob { constructor(w, h) { super(); this.c = plotno(w, h); this.width = w; this.height = h; } $hx() { return this.d || (this.d = new Dc(this.c)); } $gP() { return this.c.width; } $gQ() { return this.c.height; } $g() { return this; } $hy() { return true; } }
const bufor = o => new Bb(num(o.$g('$de')), num(o.$g('$df')));
class Af extends Ob { constructor() { super(); this.m = [1, 0, 0, 1, 0, 0]; } x(b) { const [a, c, e, g, h, i] = this.m, [A, C, G, H, K, L] = b; this.m = [a * A + e * C, c * A + g * C, a * G + e * H, c * G + g * H, a * K + e * L + h, c * K + g * L + i]; return null; } $a() { return null; } $hz(a, b) { return this.x([1, 0, 0, 1, num(a), num(b)]); } $hA(a, b) { return this.x([num(a), 0, 0, num(b), 0, 0]); } $hB(r) { const c = Math.cos(num(r)), s = Math.sin(num(r)); return this.x([c, s, -s, c, 0, 0]); } }
T.$hC = {
$hD: Dc, $hE: Bb, $hF: Bb, $hG: Af, $hH: Ob, $hI: bufor, $aYC: (a, r, g, b) => (num(a) & 255) << 24 | (num(r) & 255) << 16 | (num(g) & 255) << 8 | num(b) & 255, $hJ: 1, $hK: 0, $hL: -1, $hM: 0xFFFFFF, $hN: 0xAAAAAA, $hO: 0x555555, $hP: 0, $hQ: 0xFF0000, $hR: 0xAA0000, $hS: 0xFF5500, $hT: 0xFFAA00, $hU: 0x00FF00, $hV: 0x00AA00, $hW: 0x00AAFF, $hX: 0x0000FF, $hY: 0xAA00FF, $hZ: 0xFF00FF,
$ia: 0, $ib: 1, $ic: 2, $id: 4, $ie: 0, $if: 1, $ig: { h: 20 }, $ih: { h: 24 }, $ii: { h: 28 }, $ij: { h: 34 }, $ik: { h: 40 }, $il: s => s, $hl: F0 => F0.h
};
const bmp = o => { o.$gP = () => o.w; o.$gQ = () => o.h; o.$de = o.w; o.$df = o.h; o.width = o.w; o.height = o.h; return Object.setPrototypeOf(o, Object.assign(Bm.prototype, Ob.prototype)); };
M.$im = R; M.$in = T;
const kompl = t => { const ai = T.$ec.$dD(), h = T.$eO; return { 1: E.bat, 2: ai.$ei, 3: ai.$ek, 4: ai.$em, 5: ai.$es.$ef, 12: '14:30', 15: f(E.wys), 16: f(E.cisn), 17: E.powiad, 18: E.hr, 19: f(21400), 20: f(48200), 21: 11 * 60, 22: E.stres, 23: num(h.$eS(null).$eH().$eF), 24: 49, 25: 51, 26: 'PRODUCTIVE', 27: 1335, 28: 2790, 29: 6240, 30: 13080, 37: 34, 39: null, 35: 97, 36: 14, 38: E.temp, 42: 82 }[t] ?? null; };
T.$dqS = { $dqT: 0, $dqU: 1, $dqV: s => Array.from(atob(s), c => c.charCodeAt(0)) };
T.$io = { $ip: class extends Ob { $a(t) { this.t = t; return null; } }, $iq: Ob, $ir: Ob, $dqW: 0, $is: 1, $it: 2, $ayt: 3, $ayu: 4, $ayv: 5, $crf: 6, $dqX: 7, $ayx: 8, $dqY: 9, $dqZ: 10, $dra: 11, $ayB: 12, $aIl: 13, $ayA: 14, $ayy: 15, $ayz: 16, $aIo: 17, $ayw: 18, $cqX: 19, $cqY: 20, $ays: 21, $ayp: 22, $iu: 23, $aIm: 24, $cqV: 25, $cqW: 26, $cqZ: 27, $cra: 28, $crb: 29, $crc: 30, $drb: 31, $drc: 32, $drd: 33, $dre: 34, $ayq: 35, $ayr: 36, $crd: 37, $cIz: 38, $crg: 39, $drf: 40, $drg: 41, $aIn: 42, $iv: i => obj({ $av: kompl(i.t), $iw: null }), $ix: () => null, $iy: () => false, $iz: () => null };
T.$iA = { $iA: class extends Ob { $iB(m, ms, p) { this.$iC(); const g = () => { if (E.koniec) return this.$iC(); m.$o(); }; this.i = p ? setInterval(g, Math.max(50, num(ms))) : setTimeout(g, Math.max(50, num(ms))); this.p = p; return null; } $iC() { if (this.i) (this.p ? clearInterval : clearTimeout)(this.i); this.i = 0; return null; } } };
const wczytaj = () => { const L = []; for (const g of [R.$iD, R.$iE]) for (const k of Object.keys(g || {})) { obraz(g[k]); L.push(g[k].im.decode().then(() => { g[k].ok = 1; }, () => { })); } return Promise.all(L); };
return { wczytaj, num, E, T, M, R, Ob, F, f, D, ch, add, sub, mul, div, mod, and, or, xor, shl, shr, neg, eq, ne, lt, gt, le, ge, er, dict, ix, sx, newa, newb, nw, sup, meth, has, inst, mix, lz, Dc, bmp, plotno };
}
// uruchomienie tarczy na wskazanym płótnie
// historia, którą zegarek zbiera sam po kilku dniach noszenia: przykładowa
const PRZED = {
plasma: (E, Z) => {
const H = Z.M.$aZz, d = E.czas(), dn = x => x.getFullYear() * 10000 + (x.getMonth() + 1) * 100 + x.getDate(), h = d.getHours(), m = d.getMinutes(), im = E.krokiG.map(k => Math.round(k > 1400 ? 14 : k > 900 ? 5 : 0));
H.$cCj = true; if (!H.$jZ.length) { for (let i = 10; i > 0; i--) { const q = new Date(d.getTime() - i * 864e5), z = .75 + .35 * Math.abs(Math.sin(i * 2.1)); H.$jZ.push([dn(q), q.getDay() + 1, 0, ...E.krokiG.map((k, j) => Math.round(k * z * (.7 + .5 * Math.abs(Math.sin(i + j))))), ...im]); } H.$cCo = 10; }
H.$aD = dn(d); H.$cCk = d.getDay() + 1; H.$cCl = 0; H.$cCm = Math.floor(d.getTime() / 1000);
H.$bNT = E.krokiG.map((k, j) => j < h ? k : j === h ? Math.round(k * m / 60) : 0); H.$cCg = im.map((k, j) => j < h ? k : 0); H.$caX = H.$bNT.reduce((a, b) => a + b, 0); H.$cCn = H.$cCg.reduce((a, b) => a + b, 0);
},
'heartscape-pro': (E, Z) => {   // „Twoja norma” godzin: po kilku dniach noszenia, tu z przykładowej doby
const D = Z.M.$iO, G = D.$dxd;
const mi = Math.floor(E.czas().getTime() / 6e4); if (mi < D.$dxc) { D.$dxc = -1; D.$dxe = 0; D.$bbw = 0; D.$aZR = -1; D.$Uo = null; D.$dwT = -1; }   // na stronie czas można cofnąć: doba od nowa
if (D.$dwT >= 0) for (let k = 0; k < 46; k++) { const m = 410 + k, x = k < 6 ? 96 + k * 6 : k < 38 ? 134 + 14 * Math.sin(k / 5) + (k % 12 > 8 ? 20 : 0) : 134 - (k - 37) * 6; D.$aq[((m - D.$dxl) % G + G) % G] = Math.round(x); }   // poranny bieg 6:50–7:35, żeby strefy miały co pokazać
if (D.$dwZ === 0 || D.$dwT >= 0 || D.$Uo || D._dBs) return; D._dBs = 1;
for (let h = 0; h < 24; h++) { let s = 0, c = 0; for (let q = 0; q < 4; q++) { let m = 0; for (let j = 0; j < 15; j++) for (let k = 0; k < D.$dxd; k += 1440) { const x = Z.num(D.$aq[(((h * 60 + q * 15 + j - D.$dxl) % D.$dxd) + D.$dxd + k) % D.$dxd]); if (x > m) m = x; } if (m) { s += m; c++; } } D.$aOP[h] = Math.round((c ? s / c : 60) * 10 * (.97 + .05 * Math.sin(h * 1.7))); D.$dxR[h] = 7; }
D.$dxQ = 1e9; D.$bab();
}
};
// tarcze, które czytają dobę historii po kawałku, potrzebują więcej klatek na start
const KLATKI = { dualtrace: 6, 'heartscape-pro': 20 };
window.zywa = function (slug, canvas, opcje) {
const p0 = window.ZYWE[slug], p = opcje && opcje.war ? Object.assign({}, p0, window.ZYWE[opcje.war]) : p0, W = p.W, H = p.H || W, zi = new Date(2026, 0, 1).getTimezoneOffset(), le = new Date(2026, 6, 1).getTimezoneOffset();
const E = Object.assign({ W, H, czas: () => new Date(), lat: 47.37, lon: -Math.max(zi, le) / 4 - 3, bat: 78, hr: 64, bb: 71, stres: 24, wys: 412, cisn: 101600, trend: 0, powiad: 2, temp: 14, pogoda: 1, wiatr: 3.4, wiatrK: 240, opad: 20, h24: true, imp: false, sub: p.sub !== undefined ? p.sub : W === 176 ? [113, 0, 62, 62] : null, ksz: p.ks ? { round: 1, rectangle: 3, semioctagon: 4 }[p.ks] : W === 176 ? 4 : W === H ? 1 : 3, bpp: p.bpp || (W === 176 ? 1 : 16), dot: p.dot ?? 1, czeka: 0, bledy: [] }, opcje);
const dom = Object.assign({}, p.ust, slug === 'tactical-pro' ? { BaseMgrs: '33TTN7620053400', HHour: '16:00' } : null);
E.ust = Object.assign({}, dom, opcje && opcje.ust);
const Z = ZY(E); let app, view, dc, tyl, plan = 0, zyje = 1, jeszcze = Math.max(6, KLATKI[slug] || 0);
canvas.width = W; canvas.height = H; const cx = canvas.getContext('2d', { willReadFrequently: p.bpp < 16 });
/* ekran MIP: 64 barwy (fēnix, Forerunner) albo czerń i biel (Instinct), dokładnie tyle, ile ma zegarek */
const L64 = new Uint8ClampedArray(256).map((v, i) => Math.round(i / 85) * 85);
const mip = () => { const q = cx.getImageData(0, 0, W, H), d = q.data; if (E.bpp === 8) for (let i = 0; i < d.length; i += 4) { d[i] = L64[d[i]]; d[i + 1] = L64[d[i + 1]]; d[i + 2] = L64[d[i + 2]]; } else for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11 > 127 ? 255 : 0; cx.putImageData(q, 0, 0); };
const rysuj = () => {
plan = 0; if (!zyje || !view) return; E.maluje = 1;
try { if (PRZED[slug]) PRZED[slug](E, Z); view.$cG(dc); } catch (e) { E.bledy.push('onUpdate ' + (e.stack || e.m || e)); }
E.maluje = 0; dc.$gW(); cx.drawImage(tyl, 0, 0); if (p.bpp < 16) mip(); if (E.poRysunku) E.poRysunku(); if (jeszcze > 0) { jeszcze--; popros(); }
};
const popros = () => { if (!plan && !E.maluje) plan = requestAnimationFrame(rysuj); };
E.odswiez = popros; E.gotowe = () => {};
p.kod(Z, p.z); tyl = Z.plotno(W, H); dc = new Z.Dc(tyl);
if (slug === 'tactical-field') { const sc = dc.$gS; dc.$gS = function (a, b) { this.wf = null; return sc.call(this, a, b); }; }   // 31.12.2026: na zegarku setColor po setFill znowu maluje swoją barwą; bez tego wskazówki były czarne
const K = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === 'function' && v.prototype instanceof Z.T.$cp.$cq) return v; } return null; };
const gotowa = Z.wczytaj().then(() => {          /* najpierw wszystkie kroje i obrazki, potem pierwszy ekran */
if (!zyje) return; app = E.app = Z.nw(K(Z.M)); app.$cr(null); const w = app.$cu(); view = Array.isArray(w) ? w[0] : w;
view.$cD(dc); view.$cE(); rysuj(); E.skok = (E.skok || 0) + 700000; rysuj();
});
// barwa pozycji z listy ustawień (null = „jak motyw”)
const barwa = (k, i) => {
const M = Z.M; let c = null;
if (slug === 'waypost') c = M.$iF.$iG(i, false);
else if (slug === 'phosphor') c = i ? M.$iH.$iI[i] : null;
else if (slug === 'tactical-ops') c = i ? M.$iJ.$iK(i, false) : null;
else if (slug === 'herbarium') c = i > 0 && i < 31 ? M.$iF.$iG(i) : i ? -1 : null;
else if (slug === 'bloom') { const j = k === 'MIN' ? i - 1 : i; c = j > 0 ? M.$iF.$iG(j, 0, false) : null; }
else if (slug === 'squall') c = (k === 'KR' ? M.$iH.$iL : k === 'KG' ? M.$iH.$iM : M.$iH.$iN)[i];
return c === null ? null : c === -1 ? 'conic-gradient(#ff6f59,#ffd21f,#4cd964,#2cd6e0,#b48cff,#ff6f59)' : '#' + (Z.num(c) & 0xFFFFFF).toString(16).padStart(6, '0');
};
return {
E, gotowa, bledy: E.bledy, set: p.set, dom, rysuj: popros, teraz: rysuj, tyl, barwa,
ustaw(k, v) { if (typeof k === 'object') Object.assign(E.ust, k); else E.ust[k] = v; if (app) app.$ct(); jeszcze = Math.max(6, KLATKI[slug] || 0); popros(); },
dane(o) { Object.assign(E, o); E.skok = (E.skok || 0) + 700000; jeszcze = Math.max(jeszcze, KLATKI[slug] || 1); popros(); },
koniec() { zyje = 0; E.koniec = 1; }
};
};