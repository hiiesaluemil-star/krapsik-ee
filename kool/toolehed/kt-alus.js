'use strict';
// Krapsiku töölehed koolile (1.–4. klass): ühised abifunktsioonid ja lehe raam.
// Iga leht on üks A4 SVG (mm). Kõik käib brauseris, nimesid ei saadeta kuhugi.

const INK = '#263633', B = '#2F6FA8', BD = '#1F4F7C', SOFT = '#E8F0F8', LINE = '#D5DBD8', GREY = '#9AA5A0', HALL2 = '#B3BDB9';
const VAST = '#D8463B'; // vastused
const Y0 = 54, YMAX = 274; // sisu ala

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(s) { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
const rInt = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pick = (r, list) => list[Math.floor(r() * list.length)];
function shuffle(r, list) { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const f2 = (n) => (+n).toFixed(2).replace(/\.?0+$/, '');
/** Arv eesti moodi: tuhanded tühikuga (12 500). */
const arv = (n) => { const s = String(Math.abs(n)); return (n < 0 ? '−' : '') + (s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : s); };

// --- Tekst ----------------------------------------------------------------
const _cv = document.createElement('canvas').getContext('2d');
const laius = (t, size, bold) => { _cv.font = `${bold ? 700 : 400} 100px KK`; return _cv.measureText(String(t)).width * size / 100; };
function tekst(t, x, y, size, { bold = false, color = INK, anchor = 'start', cls = '', spacing = 0 } = {}) {
  return `<text x="${f2(x)}" y="${f2(y)}" font-size="${f2(size)}"${bold ? ' font-weight="700"' : ''} fill="${color}" text-anchor="${anchor}"${cls ? ` class="${cls}"` : ''}${spacing ? ` letter-spacing="${spacing}"` : ''}>${esc(t)}</text>`;
}
/** Vastus punasega (vastuste lehel). */
const vt = (t, x, y, size, o = {}) => tekst(t, x, y, size, { bold: true, color: VAST, cls: 'v', ...o });
function murra(t, w, size, bold) {
  const read = []; let r = '';
  for (const s of String(t).split(/\s+/).filter(Boolean)) {
    const k = r ? r + ' ' + s : s;
    if (r && laius(k, size, bold) > w) { read.push(r); r = s; } else r = k;
  }
  if (r) read.push(r);
  return read.length ? read : [''];
}
/** Mitmerealine tekst. y = esimese rea ülaserv. Tagastab { svg, h }. */
function loik(t, x, y, w, size, { bold = false, color = INK, rida = 1.4 } = {}) {
  const rr = murra(t, w, size, bold);
  return { svg: rr.map((r, i) => tekst(r, x, y + size * 0.8 + i * size * rida, size, { bold, color })).join(''), h: size * (0.8 + (rr.length - 1) * rida) + size * 0.45 };
}
const joon = (x1, y1, x2, y2, c = LINE, w = 0.4, extra = '') => `<line x1="${f2(x1)}" y1="${f2(y1)}" x2="${f2(x2)}" y2="${f2(y2)}" stroke="${c}" stroke-width="${w}"${extra}/>`;
const ruut = (x, y, w, h, { r = 1.2, fill = '#fff', stroke = INK, sw = 0.4, cls = '' } = {}) => `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${cls ? ` class="${cls}"` : ''}/>`;
/** Ühe osa pealkiri lehel (nt „A. Kirjuta naabrid“). */
const osa = (t, x, y) => tekst(t, x, y, 3.9, { bold: true, color: BD, cls: 'c' });
/** Ruuduline ala nagu matemaatika vihikus (5 mm). */
function ruudustik(x, y, w, h, s = 5, c = '#E3E8E6') {
  let o = '';
  for (let i = 0; i <= Math.round(w / s); i++) o += joon(x + i * s, y, x + i * s, y + h, c, 0.25);
  for (let j = 0; j <= Math.round(h / s); j++) o += joon(x, y + j * s, x + w, y + j * s, c, 0.25);
  return o;
}

/**
 * Avaldis: osad on tekst või { l: vastus } (lünk). Joonistab järjest, lünga kohal kast.
 * Tagastab { svg, w }.
 */
function avaldis(osad, x, y, size, v, { kastW = 0, joonena = false } = {}) {
  let cx = x, o = '';
  const h = size * 1.35;
  osad.forEach((p, i) => {
    if (i) cx += size * 0.28;
    if (p && typeof p === 'object') {
      const w = Math.max(kastW || 0, laius(String(p.l), size, true) + size * 1.1, size * 2.2);
      if (joonena) o += joon(cx, y + size * 0.25, cx + w, y + size * 0.25, INK, 0.4);
      else o += ruut(cx, y - size * 0.98, w, h, { stroke: '#8FA19C', sw: 0.35 });
      if (v) o += vt(p.l, cx + w / 2, y, size, { anchor: 'middle' });
      cx += w;
    } else {
      o += tekst(p, cx, y, size);
      cx += laius(p, size, false);
    }
  });
  return { svg: o, w: cx - x };
}

// --- Leht -------------------------------------------------------------------
const AINED = { mata: 'Matemaatika', eesti: 'Eesti keel' };

/** Ühe A4 lehe raam: aine ja klass, pealkiri, nimi ja kuupäev, ülesanne, hall jalus. */
function kLeht(o, { aine, pealkiri, juhend, vast = false, variant = '', ok = '' }, keha) {
  const yla = [vast ? 'VASTUSED' : '', AINED[aine] || aine, `${o.klass}. klass`].filter(Boolean).join(' · ').toLocaleUpperCase('et');
  const p = pealkiri.toLocaleUpperCase('et');
  const pS = Math.min(7.2, 108 / Math.max(1, laius(p, 1, true)));
  const jS = Math.min(4, 182 / Math.max(1, laius(juhend, 1, true)));
  const nimi = o.nimi || '';
  const nS = nimi ? Math.min(5.6, 34 / Math.max(1, laius(nimi, 1, true))) : 0;
  return `<svg class="leht${o.mv ? ' bw' : ''}${vast ? ' vast' : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">
  <rect width="210" height="297" fill="#fff"/>
  ${tekst(yla, 12, 17.5, 3.1, { bold: true, color: vast ? VAST : B, cls: vast ? 'v' : 'c', spacing: 0.4 })}
  ${tekst(p, 12, 28.5, pS, { bold: true })}
  ${vast && !nimi ? '' : tekst('NIMI', 128, 17.5, 2.7, { bold: true, color: B, cls: 'c', spacing: 0.4 }) + joon(128, 28.6, 164, 28.6, '#8FA19C', 0.35)}${o.kuupaev !== false ? joon(170, 28.6, 198, 28.6, '#8FA19C', 0.35) : ''}
  ${nimi ? tekst(nimi, 129, 27.4, nS, { bold: true }) : ''}
  ${o.kuupaev !== false ? tekst('KUUPÄEV', 170, 17.5, 2.7, { bold: true, color: B, cls: 'c', spacing: 0.4 }) : ''}
  ${joon(12, 33.5, 198, 33.5, LINE, 0.35)}
  <rect class="hdr" x="12" y="37" width="186" height="10" rx="2.5" fill="${SOFT}"/>
  ${tekst(juhend, 16, 43.6, jS, { bold: true })}
  ${keha}
  ${jalus(o, ok, vast, variant)}
</svg>`;
}

/** Lehe jalus: õpieesmärk õppekavast, enesehinnang ja viide. */
function jalus(o, ok, vast, variant) {
  const v = typeof okViited === 'function' ? okViited(ok, o.klass) : null;
  if (!v) return joon(12, 281, 198, 281, LINE, 0.3) + tekst('Krapsik – mängi ja õpi', 12, 287.5, 2.6, { color: HALL2 })
    + (variant ? tekst(variant, 105, 287.5, 2.6, { color: HALL2, anchor: 'middle' }) : '') + tekst('krapsik.ee', 198, 287.5, 2.6, { color: HALL2, anchor: 'end' });
  let k = joon(12, 276.5, 198, 276.5, LINE, 0.3);
  k += tekst('ÕPIEESMÄRK', 12, 280.8, 2.4, { bold: true, color: vast ? VAST : B, cls: vast ? 'v' : 'c', spacing: 0.3 });
  const eesm = v.list.map(x => x.t.charAt(0).toLocaleUpperCase('et') + x.t.slice(1)).join('. ') + '.';
  const w = vast ? 160 : 114;
  murra(eesm, w, 2.6, false).slice(0, 2).forEach((r, i) => { k += tekst(r, 33, 280.8 + i * 3.4, 2.6, { color: INK }); });
  if (!vast) {
    k += tekst('OSKAN', 152, 280.8, 2.4, { bold: true, color: B, cls: 'c', spacing: 0.3 });
    k += ruut(163, 278.4, 3.2, 3.2, { r: 0.6, stroke: '#8FA19C', sw: 0.3 }) + tekst('hästi', 167.4, 280.8, 2.6);
    k += ruut(176, 278.4, 3.2, 3.2, { r: 0.6, stroke: '#8FA19C', sw: 0.3 }) + tekst('harjutan veel', 180.4, 280.8, 2.6);
  }
  const viide = 'Riiklik õppekava: ' + v.list.map(x => x.v).join('; ') + (vast && v.markus ? ' · ' + v.markus : '');
  const vr = murra(viide, variant ? 150 : 165, 2.2, false);
  vr.slice(0, 2).forEach((r, i) => { k += tekst(r, 12, 288.2 + i * 2.9, 2.2, { color: GREY }); });
  k += tekst((variant ? variant + ' · ' : '') + 'krapsik.ee', 198, 288.2, 2.2, { color: HALL2, anchor: 'end' });
  return k;
}

/** Lehtede register: id → { aine, nimi, kirj, klassid, valikud, vaikimisi(klass), tee(o, r, v, sd) }. */
const KT_LEHED = [];
function lisaLeht(l) { KT_LEHED.push(l); }
