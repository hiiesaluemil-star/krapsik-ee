'use strict';
// Krapsiku rühmamängud: abifunktsioonid, tegelased, riietus, pildistiilid ja kaardikujundused.
// Kõik lehed on A4 SVG-d (mm). Pildid tulevad töölehtede pildikogust (/toolehed/tegija/pildid*.js).

const INK = '#263633', GREEN = '#47766F', GREY = '#9AA5A0', HALL2 = '#B3BDB9', LINE = '#D5DBD8';
const VOWEL = '#D8463B', CONS = '#2F6DB8';
const RAAMID = ['#47766F', '#E08A4F', '#2F6DB8', '#8E5BB5', '#D8463B', '#2E8A4C'];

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
function shuffle(r, list) { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const f2 = (n) => (+n).toFixed(2).replace(/\.?0+$/, '');
/** Heledam toon: [osa] 0 = sama, 1 = valge. */
function hele(hex, osa) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const n = parseInt(h, 16), m = (v) => Math.round(v + (255 - v) * osa);
  return '#' + [m(n >> 16), m((n >> 8) & 255), m(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
}

// --- Tekst -------------------------------------------------------------------
const _cv = document.createElement('canvas').getContext('2d');
const laius = (t, size, bold) => { _cv.font = `${bold ? 700 : 400} 100px KK`; return _cv.measureText(String(t)).width * size / 100; };
function tekst(t, x, y, size, { bold = false, color = INK, anchor = 'start', cls = '', spacing = 0 } = {}) {
  return `<text x="${f2(x)}" y="${f2(y)}" font-size="${f2(size)}"${bold ? ' font-weight="700"' : ''} fill="${color}" text-anchor="${anchor}"${cls ? ` class="${cls}"` : ''}${spacing ? ` letter-spacing="${spacing}"` : ''}>${esc(t)}</text>`;
}
/** Tekst, mis mahub laiusesse [w]: suurus kuni [max]. */
function mahuTekst(t, cx, y, w, max, o = {}) {
  const s = Math.min(max, max * w / Math.max(0.01, laius(t, max, o.bold)));
  return tekst(t, cx, y, s, { anchor: 'middle', ...o });
}
function murra(t, w, size, bold) {
  const read = []; let r = '';
  for (const s of String(t).split(/\s+/).filter(Boolean)) {
    const k = r ? r + ' ' + s : s;
    if (r && laius(k, size, bold) > w) { read.push(r); r = s; } else r = k;
  }
  if (r) read.push(r);
  return read.length ? read : [''];
}
const joon = (x1, y1, x2, y2, c = LINE, w = 0.4, extra = '') => `<line x1="${f2(x1)}" y1="${f2(y1)}" x2="${f2(x2)}" y2="${f2(y2)}" stroke="${c}" stroke-width="${w}"${extra}/>`;

// --- Tegelased ------------------------------------------------------------------
// 100 × 100 kast nagu pildikogus. a: pea ülaserv (top), silmade kõrgus (eye), silmade vahe (dx),
// prilliklaasi raadius (gr), lõug (chin). Nende järgi pannakse peale müts, prillid või lips.
const silmad = (y, dx = 10, r = 4.3) => [-1, 1].map(sg => `<circle class="k silm" fill="${INK}" cx="${50 + sg * dx}" cy="${y}" r="${r}" stroke="none"/><circle class="silm" fill="#fff" cx="${f2(50 + sg * dx + r * 0.3)}" cy="${f2(y - r * 0.33)}" r="${f2(r * 0.34)}" stroke="none"/>`).join('');
const posed = (y, dx = 17) => [-1, 1].map(sg => `<ellipse class="p" fill="#f6a5a0" opacity=".8" cx="${50 + sg * dx}" cy="${y}" rx="4.4" ry="2.7" stroke="none"/>`).join('');
const peegel = (d) => d; // tee loetavuse jaoks

function siiliOgad() {
  const p = [];
  const a0 = Math.PI * 0.9, a1 = Math.PI * 2.1, n = 17;
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * i / n, R = i % 2 ? 30 : 41;
    p.push(f2(50 + R * Math.cos(a)) + ' ' + f2(60 + R * Math.sin(a)));
  }
  return `<path class="p" fill="#795548" d="M${p.join('L')}L76 86L24 86Z"/>`;
}

const TEGELASED = {
  krapsik: { nimi: 'Krapsik', a: { top: 33, eye: 55, dx: 10, gr: 7.5, chin: 87 }, svg: `
    <path class="p" fill="#d9772b" d="M60 86C86 90 99 66 93 46C89 32 95 18 83 12C71 8 63 20 71 32C79 46 77 64 60 74Z"/>
    <path class="p" fill="#e8833a" d="M29 45L24 13L46 33Z"/><path class="p" fill="#e8833a" d="M71 45L76 13L54 33Z"/>
    <path class="p" fill="#f6b48a" d="M31 38L28.5 22L39 32Z" stroke="none"/><path class="p" fill="#f6b48a" d="M69 38L71.5 22L61 32Z" stroke="none"/>
    <circle class="p" fill="#e8833a" cx="50" cy="60" r="27"/>
    <path class="p" fill="#ffe3bf" d="M50 61C40 59 33 64 34 72C35.5 81 43 86.5 50 86.5C57 86.5 64.5 81 66 72C67 64 60 59 50 61Z" stroke="none"/>
    ${silmad(55, 10, 4.5)}${posed(68, 18)}
    <ellipse class="k" fill="${INK}" cx="50" cy="65" rx="3.6" ry="2.6" stroke="none"/>
    <path fill="none" stroke-width="2.4" d="M44 70Q50 74.5 56 70"/>
    <path class="w" fill="#fff" stroke-width="1.6" d="M47.3 72H52.7V77Q50 78.2 47.3 77Z"/>
    <path fill="none" stroke-width="1.4" d="M50 72.2V77.6"/>` },
  janes: { nimi: 'Jänes', a: { top: 36, eye: 58, dx: 10, gr: 7.5, chin: 88 }, svg: `
    <path class="p" fill="#eceff1" d="M40 42C31 20 33 4 40 4C47 4 49 20 47 42Z"/><path class="p" fill="#eceff1" d="M60 42C69 20 67 4 60 4C53 4 51 20 53 42Z"/>
    <path class="p" fill="#f8bbd0" d="M40.6 34C36.5 21 37.5 11 40 11C42.5 11 43.6 21 43.4 34Z" stroke="none"/><path class="p" fill="#f8bbd0" d="M59.4 34C63.5 21 62.5 11 60 11C57.5 11 56.4 21 56.6 34Z" stroke="none"/>
    <circle class="p" fill="#eceff1" cx="50" cy="62" r="26"/>
    ${silmad(58, 10)}${posed(69, 16)}
    <path class="p" fill="#f48fb1" stroke-width="1.6" d="M46.5 66H53.5L50 69.5Z"/>
    <path fill="none" stroke-width="2.2" d="M50 69.5V73M44.5 74Q47.5 77.5 50 73Q52.5 77.5 55.5 74"/>
    <path class="w" fill="#fff" stroke-width="1.4" d="M48 75.2H52V79H48Z"/>` },
  karu: { nimi: 'Karu', a: { top: 32, eye: 54, dx: 11, gr: 7.5, chin: 88 }, svg: `
    <circle class="p" fill="#8d6e63" cx="28" cy="37" r="11"/><circle class="p" fill="#8d6e63" cx="72" cy="37" r="11"/>
    <circle class="p" fill="#d7ccc8" cx="28" cy="37" r="5.5" stroke="none"/><circle class="p" fill="#d7ccc8" cx="72" cy="37" r="5.5" stroke="none"/>
    <circle class="p" fill="#8d6e63" cx="50" cy="60" r="28"/>
    <ellipse class="p" fill="#d7ccc8" cx="50" cy="71" rx="14" ry="10.5"/>
    ${silmad(54, 11)}${posed(64, 20)}
    <ellipse class="k" fill="${INK}" cx="50" cy="66.5" rx="5" ry="3.6" stroke="none"/>
    <path fill="none" stroke-width="2.2" d="M50 70V74M45 76Q50 79.5 55 76"/>` },
  rebane: { nimi: 'Rebane', a: { top: 32, eye: 55, dx: 11, gr: 7.5, chin: 88 }, svg: `
    <path class="p" fill="#f57c00" d="M27 49L22 13L49 34Z"/><path class="p" fill="#f57c00" d="M73 49L78 13L51 34Z"/>
    <path class="k" fill="#5d4037" d="M28 37L25.5 21L38.5 31Z" stroke="none"/><path class="k" fill="#5d4037" d="M72 37L74.5 21L61.5 31Z" stroke="none"/>
    <circle class="p" fill="#f57c00" cx="50" cy="60" r="28"/>
    <path class="p" fill="#fff" d="M22.6 63Q31 64 38 69.5Q44 74 50 74Q56 74 62 69.5Q69 64 77.4 63Q74 81 50 88Q26 81 22.6 63Z"/>
    ${silmad(55, 11)}${posed(65, 19)}
    <ellipse class="k" fill="${INK}" cx="50" cy="74.5" rx="3.8" ry="2.9" stroke="none"/>
    <path fill="none" stroke-width="2" d="M46 80Q50 82.5 54 80"/>` },
  konn: { nimi: 'Konn', a: { top: 22, eye: 40, dx: 17, gr: 10, chin: 88 }, svg: `
    <circle class="p" fill="#6bbf59" cx="33" cy="40" r="13"/><circle class="p" fill="#6bbf59" cx="67" cy="40" r="13"/>
    <ellipse class="p" fill="#6bbf59" cx="50" cy="64" rx="34" ry="24"/>
    <ellipse class="p" fill="#c5e1a5" cx="50" cy="76" rx="20" ry="9" stroke="none"/>
    <circle class="w" fill="#fff" cx="33" cy="40" r="8" stroke-width="2"/><circle class="w" fill="#fff" cx="67" cy="40" r="8" stroke-width="2"/>
    ${silmad(41, 17, 4)}${posed(68, 25)}
    <circle class="k" fill="${INK}" cx="46" cy="57" r="1.3" stroke="none"/><circle class="k" fill="${INK}" cx="54" cy="57" r="1.3" stroke="none"/>
    <path fill="none" stroke-width="3" d="M30 64Q50 80 70 64"/>` },
  kass: { nimi: 'Kass', a: { top: 33, eye: 56, dx: 10.5, gr: 7.5, chin: 87 }, svg: `
    <path class="p" fill="#ffb74d" d="M26 49L24 15L49 33Z"/><path class="p" fill="#ffb74d" d="M74 49L76 15L51 33Z"/>
    <path class="p" fill="#f8bbd0" d="M29 41L28 24L40 33Z" stroke="none"/><path class="p" fill="#f8bbd0" d="M71 41L72 24L60 33Z" stroke="none"/>
    <circle class="p" fill="#ffb74d" cx="50" cy="60" r="27"/>
    <path fill="none" stroke-width="2.4" stroke="#e08a2e" class="ps" d="M50 34V42M43.5 35L45.5 42M56.5 35L54.5 42"/>
    <ellipse class="p" fill="#ffe3bf" cx="50" cy="71" rx="12.5" ry="8.5" stroke="none"/>
    ${silmad(56, 10.5)}${posed(67, 19)}
    <path class="p" fill="#f48fb1" stroke-width="1.6" d="M47 65H53L50 68.4Z"/>
    <path fill="none" stroke-width="2.1" d="M50 68.4Q47 72.5 44 70.5M50 68.4Q53 72.5 56 70.5"/>
    <path fill="none" stroke-width="1.5" d="M33 66L16 63M33 70L17 72.5M67 66L84 63M67 70L83 72.5"/>` },
  siil: { nimi: 'Siil', a: { top: 24, eye: 61, dx: 9, gr: 7, chin: 87 }, svg: `
    ${siiliOgad()}
    <circle class="p" fill="#f1dcc0" cx="31" cy="47" r="6"/><circle class="p" fill="#f1dcc0" cx="69" cy="47" r="6"/>
    <ellipse class="p" fill="#f1dcc0" cx="50" cy="65" rx="24" ry="22"/>
    ${silmad(61, 9, 4)}${posed(71, 16)}
    <ellipse class="k" fill="${INK}" cx="50" cy="70" rx="4.2" ry="3.3" stroke="none"/>
    <path fill="none" stroke-width="2.1" d="M45 76Q50 79.5 55 76"/>` },
  hiir: { nimi: 'Hiir', a: { top: 37, eye: 58, dx: 9.5, gr: 7, chin: 87 }, svg: `
    <circle class="p" fill="#b0bec5" cx="25" cy="40" r="16"/><circle class="p" fill="#b0bec5" cx="75" cy="40" r="16"/>
    <circle class="p" fill="#f8bbd0" cx="25" cy="40" r="9.5" stroke="none"/><circle class="p" fill="#f8bbd0" cx="75" cy="40" r="9.5" stroke="none"/>
    <circle class="p" fill="#b0bec5" cx="50" cy="62" r="25"/>
    ${silmad(58, 9.5)}${posed(69, 15)}
    <circle class="p" fill="#f48fb1" stroke-width="1.6" cx="50" cy="67.5" r="3.4"/>
    <path fill="none" stroke-width="2" d="M50 71V73.6M45.5 74.6Q48 77.4 50 73.6Q52 77.4 54.5 74.6"/>
    <path fill="none" stroke-width="1.4" d="M37 67L20 64M37 71L21 73.5M63 67L80 64M63 71L79 73.5"/>` },
};

// --- Riietus --------------------------------------------------------------------------
const LILLED = ['#f48fb1', '#ffd54f', '#90caf9', '#ce93d8', '#ffab91'];
function lilleke(cx, cy, r, c) {
  let s = '';
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; s += `<circle class="p" fill="${c}" cx="${f2(cx + r * Math.cos(a))}" cy="${f2(cy + r * Math.sin(a))}" r="${f2(r * 0.78)}" stroke-width="1.1"/>`; }
  return s + `<circle class="p" fill="#fff59d" cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r * 0.6)}" stroke-width="1.1"/>`;
}
const RIIETUS = {
  ilma: { nimi: 'Ilma', ik: '—', tee: () => '' },
  talvemyts: { nimi: 'Talvemüts', ik: '🧶', tee: (a) => { const t = a.top, w = 26; return `
    <path class="p" fill="#4f8fd6" d="M${50 - w + 2} ${t + 8}C${50 - w + 2} ${t - 15} ${50 + w - 2} ${t - 15} ${50 + w - 2} ${t + 8}Z"/>
    <path fill="none" stroke="#9cc3ec" class="ps" stroke-width="2.2" d="M${50 - w + 6} ${t - 1}Q50 ${t - 7} ${50 + w - 6} ${t - 1}M${50 - 12} ${t - 9}Q50 ${t - 13} ${50 + 12} ${t - 9}"/>
    <rect class="p" fill="#e3eefa" x="${50 - w}" y="${t + 1.5}" width="${2 * w}" height="10" rx="5"/>
    <circle class="p" fill="#fff" cx="50" cy="${t - 15}" r="6.5"/>`; } },
  pakapikk: { nimi: 'Päkapikumüts', ik: '🎅', tee: (a) => { const t = a.top, w = 26; return `
    <path class="p" fill="#e53935" d="M${50 - w + 1} ${t + 6}C${50 - w + 6} ${t - 22} ${56} ${t - 31} ${50 + w + 12} ${t - 18}C${50 + w - 2} ${t - 13} ${50 + w - 4} ${t - 4} ${50 + w - 1} ${t + 6}Z"/>
    <rect class="p" fill="#fff" x="${50 - w}" y="${t + 1}" width="${2 * w}" height="10" rx="5"/>
    <circle class="p" fill="#fff" cx="${50 + w + 13}" cy="${t - 18}" r="6"/>`; } },
  kroon: { nimi: 'Kroon', ik: '👑', tee: (a) => { const t = a.top + 2; return `
    <path class="p" fill="#ffc83d" d="M32 ${t + 8}L30 ${t - 13}L41 ${t - 2}L50 ${t - 17}L59 ${t - 2}L70 ${t - 13}L68 ${t + 8}Z"/>
    <circle class="p" fill="#ffc83d" cx="30" cy="${t - 14}" r="2.4" stroke-width="1.4"/><circle class="p" fill="#ffc83d" cx="50" cy="${t - 18}" r="2.4" stroke-width="1.4"/><circle class="p" fill="#ffc83d" cx="70" cy="${t - 14}" r="2.4" stroke-width="1.4"/>
    <circle class="p" fill="#e53935" cx="50" cy="${t + 2}" r="2.8" stroke-width="1.3"/><circle class="p" fill="#42a5f5" cx="39" cy="${t + 3}" r="2.1" stroke-width="1.2"/><circle class="p" fill="#42a5f5" cx="61" cy="${t + 3}" r="2.1" stroke-width="1.2"/>`; } },
  pidu: { nimi: 'Peokübar', ik: '🥳', tee: (a) => { const t = a.top + 3; return `<g transform="rotate(-14 50 ${t})">
    <path class="p" fill="#ab47bc" d="M37 ${t + 4}L50 ${t - 27}L63 ${t + 4}Z"/>
    <circle class="p" fill="#ffd54f" cx="47" cy="${t - 5}" r="2.2" stroke="none"/><circle class="p" fill="#ffd54f" cx="54" cy="${t - 1}" r="2.2" stroke="none"/><circle class="p" fill="#ffd54f" cx="50" cy="${t - 14}" r="2" stroke="none"/><circle class="p" fill="#4dd0e1" cx="44" cy="${t + 1}" r="1.8" stroke="none"/><circle class="p" fill="#4dd0e1" cx="53" cy="${t - 9}" r="1.8" stroke="none"/>
    <circle class="p" fill="#ffd54f" cx="50" cy="${t - 28}" r="4.6"/></g>`; } },
  prillid: { nimi: 'Prillid', ik: '👓', tee: (a) => { const y = a.eye, dx = a.dx, r = a.gr; return `
    <circle cx="${50 - dx}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".22" stroke-width="2.6"/><circle cx="${50 + dx}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".22" stroke-width="2.6"/>
    <path fill="none" stroke-width="2.4" d="M${50 - dx + r} ${y}Q50 ${y - 3.5} ${50 + dx - r} ${y}M${50 - dx - r} ${y - 1}L${50 - dx - r - 8} ${y - 3}M${50 + dx + r} ${y - 1}L${50 + dx + r + 8} ${y - 3}"/>`; } },
  lips: { nimi: 'Kikilips', ik: '🎀', tee: (a) => { const y = a.chin + 2; return `
    <path class="p" fill="#e53935" stroke-width="2.2" d="M50 ${y}L37 ${y - 6.5}L37 ${y + 6.5}Z"/><path class="p" fill="#e53935" stroke-width="2.2" d="M50 ${y}L63 ${y - 6.5}L63 ${y + 6.5}Z"/>
    <circle class="p" fill="#c62828" cx="50" cy="${y}" r="3.3" stroke-width="1.8"/>`; } },
  parg: { nimi: 'Lillepärg', ik: '🌼', tee: (a) => { const t = a.top + 4; let s = ''; for (let i = 0; i < 5; i++) { const x = 50 + (i - 2) * 11.5, y = t + Math.abs(i - 2) * 3.2; if (i < 4) s += `<ellipse class="p" fill="#7cb342" cx="${f2(x + 5.7)}" cy="${f2(y + 1.6)}" rx="3.4" ry="1.8" stroke-width="1" transform="rotate(${i < 2 ? -20 : 20} ${f2(x + 5.7)} ${f2(y + 1.6)})"/>`; s += lilleke(x, y, 3.3, LILLED[i]); } return s; } },
  kokk: { nimi: 'Kokamüts', ik: '👨‍🍳', tee: (a) => { const t = a.top + 3; return `
    <path class="p" fill="#fff" d="M33 ${t + 6}V${t - 4}C22 ${t - 8} 26 ${t - 27} 38 ${t - 22}C41 ${t - 33} 59 ${t - 33} 62 ${t - 22}C74 ${t - 27} 78 ${t - 8} 67 ${t - 4}V${t + 6}Z"/>
    <path fill="none" stroke-width="2" d="M33 ${t}H67"/>`; } },
};

/** Tegelane riietusega 100-kastis, nihutatud punkti (x, y) ja suurusega [s] mm. */
function tegelane(k, ri, x, y, s) {
  const t = TEGELASED[k] || TEGELASED.krapsik, r = RIIETUS[ri] || RIIETUS.ilma;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${(s / 100).toFixed(4)})" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">${t.svg}${r.tee(t.a)}</g>`;
}

/** Tegelane pildistiilis: "varvi" teeb pinnad valgeks (lapsed värvivad), "pastell" heledamaks. */
function tegelaneStiil(k, ri, x, y, s, stiil = 'varviline', { ilmaSilmadeta = false, joon = 0 } = {}) {
  let g = tegelane(k, ri, x, y, s);
  // Suurel tegelasel (mask, nukk) peenem joon: [joon] = välisjoone paksus mm.
  if (joon && s > 40) { const f = Math.min(1, joon / (s / 100) / 3.2); g = g.replace(/stroke-width="([\d.]+)"/g, (m, v) => `stroke-width="${f2(v * f)}"`); }
  if (ilmaSilmadeta) g = g.replace(/<circle class="(k )?silm"[^>]*\/>/g, '');
  if (stiil === 'varvi') g = g.replace(/class="p" fill="[^"]*"/g, 'class="p" fill="#fff"').replace(/fill="#f6a5a0"/g, 'fill="none"').replace(/class="k" fill="#5d4037"/g, 'class="k" fill="#fff"');
  if (stiil === 'pastell') g = g.replace(/class="p" fill="(#[0-9a-fA-F]{3,6})"/g, (m, c) => `class="p" fill="${hele(c, 0.42)}"`);
  return g;
}

// --- Pildistiilid ----------------------------------------------------------------------
const PILDISTIILID = {
  varviline: { nimi: 'Värviline', kirj: 'Selged värvid' },
  pastell: { nimi: 'Pastell', kirj: 'Pehmed toonid' },
  visand: { nimi: 'Pliiats', kirj: 'Nagu käega joonistatud' },
  kleebis: { nimi: 'Kleebis', kirj: 'Valge äär ja vari' },
  varvi: { nimi: 'Värvi ise', kirj: 'Lapsed värvivad enne mängu' },
};
const _fill = /fill="(#[0-9a-fA-F]{3,6})"/g;
function pildiSisu(k) { const p = PILDID[k]; return p ? p.svg : ''; }
function gr(x, y, s, extra, sisu) {
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${(s / 100).toFixed(4)})" stroke-linejoin="round" stroke-linecap="round" ${extra}>${sisu}</g>`;
}
/** Pilt valitud stiilis, ülanurk (x, y), suurus s mm. */
function stiilPilt(k, x, y, s, stiil = 'varviline') {
  let svg = pildiSisu(k);
  if (!svg) return '';
  if (stiil === 'pastell') {
    svg = svg.replace(_fill, (m, c) => c.toLowerCase() === INK.toLowerCase() ? m : `fill="${hele(c, 0.42)}"`);
    return gr(x, y, s, 'stroke="#5F716C" stroke-width="3"', svg);
  }
  if (stiil === 'varvi') return gr(x, y, s, `stroke="${INK}" stroke-width="3.2"`, svg.replace(/class="p" fill="[^"]*"/g, 'class="p" fill="#fff"'));
  if (stiil === 'visand') {
    const taide = svg.replace(_fill, (m, c) => c.toLowerCase() === INK.toLowerCase() ? m : `fill="${hele(c, 0.18)}"`);
    const piir = svg.replace(/class="(p|w)" fill="[^"]*"/g, 'class="$1" fill="none"');
    return gr(x, y, s, 'stroke="none" opacity=".92"', `<g transform="translate(3.2 2.6)">${taide}</g>`) +
      gr(x, y, s, 'stroke="#33415C" stroke-width="2.5" filter="url(#rmVisand)"', piir);
  }
  if (stiil === 'kleebis') {
    const alus = svg.replace(/fill="(#[0-9a-fA-F]{3,6})"/g, 'fill="#fff"').replace(/stroke="none"/g, '').replace(/stroke-width="[^"]*"/g, '');
    return gr(x, y, s, 'stroke="#fff" stroke-width="15" filter="url(#rmVari)"', alus) + gr(x, y, s, `stroke="${INK}" stroke-width="3.4"`, svg);
  }
  if (stiil === 'siluett') {
    const v = svg.replace(/class="(p|w|k|ps)"/g, 'class="s"').replace(_fill, `fill="${INK}"`).replace(/stroke="#[0-9a-fA-F]{3,6}"/g, `stroke="${INK}"`);
    return gr(x, y, s, `stroke="${INK}" stroke-width="3.5"`, v);
  }
  return gr(x, y, s, `stroke="${INK}" stroke-width="3.5"`, svg);
}

// --- Kaardikujundused ------------------------------------------------------------------
const KUJUNDUSED = {
  puhas: { nimi: 'Lihtne', tume: '#8A9894', hele: '#FFFFFF' },
  mets: { nimi: 'Mets', tume: '#47766F', hele: '#E6F1EA' },
  tapid: { nimi: 'Täpid', tume: '#E08A4F', hele: '#FFF0E2' },
  vikerkaar: { nimi: 'Vikerkaar', tume: '#8E5BB5', hele: '#F3ECFA' },
  talv: { nimi: 'Talv', tume: '#4F8FC0', hele: '#E7F1FA' },
  muinasjutt: { nimi: 'Muinasjutt', tume: '#B8891F', hele: '#FFF5DC' },
  kevad: { nimi: 'Lilled', tume: '#D16A93', hele: '#FDECF3' },
  meri: { nimi: 'Meri', tume: '#2E86A8', hele: '#E3F2F7' },
};
const kujVarv = (kuj, i) => kuj === 'vikerkaar' ? RAAMID[i % RAAMID.length] : KUJUNDUSED[kuj].tume;
const kujHele = (kuj, i) => kuj === 'vikerkaar' ? hele(RAAMID[i % RAAMID.length], 0.86) : KUJUNDUSED[kuj].hele;

function leheke(cx, cy, d, rot, c) {
  return `<g transform="translate(${f2(cx)} ${f2(cy)}) rotate(${rot}) scale(${f2(d / 10)})"><path class="p cs" fill="${hele(c, 0.35)}" stroke="${c}" stroke-width="${f2(0.8 / (d / 10) * 0.6)}" d="M-5 0C-3 -4.5 3 -4.5 5 0C3 4.5 -3 4.5 -5 0Z"/><path fill="none" class="cs" stroke="${c}" stroke-width="${f2(0.5 / (d / 10) * 0.6)}" d="M-4.6 0H4"/></g>`;
}
function helves(cx, cy, d, c) {
  let s = '';
  for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3, dx = Math.cos(a) * d / 2, dy = Math.sin(a) * d / 2; s += joon(cx - dx, cy - dy, cx + dx, cy + dy, c, d * 0.09, ' class="cs" stroke-linecap="round"'); }
  return s + `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(d * 0.1)}" fill="${c}" class="c"/>`;
}
function tahekene(cx, cy, d, c) {
  return `<polygon class="p cs" fill="${hele(c, 0.4)}" points="${tahtKuju(cx, cy, d / 2, d / 4.6)}" stroke="${c}" stroke-width="${f2(d * 0.06)}" stroke-linejoin="round"/>`;
}
function lill2(cx, cy, d, c) {
  let s = '';
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; s += `<circle class="p cs" fill="${hele(c, 0.45)}" cx="${f2(cx + d * 0.27 * Math.cos(a))}" cy="${f2(cy + d * 0.27 * Math.sin(a))}" r="${f2(d * 0.21)}" stroke="${c}" stroke-width="${f2(d * 0.04)}"/>`; }
  return s + `<circle class="p cs" fill="#FFD54F" cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(d * 0.15)}" stroke="${c}" stroke-width="${f2(d * 0.04)}"/>`;
}

/**
 * Kaardi taust ja kaunistused. Tagastab { alla, peale, sisu: {x, y, w, h} } –
 * [sisu] on valge ala, kuhu pilt käib.
 */
function tahvliRaam(x, y, w, h, kuj, i = 0) {
  const c = kujVarv(kuj, i), bg = kuj === 'puhas' ? '#fff' : kujHele(kuj, i), r = 5;
  let alla = `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${r}" fill="${kuj === 'tapid' ? 'url(#rmTapid)' : bg}" class="p cs" stroke="${c}" stroke-width="0.9"/>`;
  if (kuj === 'muinasjutt') alla += `<rect x="${f2(x + 2.6)}" y="${f2(y + 2.6)}" width="${f2(w - 5.2)}" height="${f2(h - 5.2)}" rx="3" fill="none" stroke="${c}" stroke-width="0.35" stroke-dasharray="1.4 1" class="cs"/>`;
  if (kuj === 'meri') {
    const yy = y + h - 4.4, a = (w - 2 * r) / 12;
    let d = `M${f2(x + r)} ${f2(yy)}`;
    for (let k = 0; k < 12; k++) d += `q${f2(a / 4)} -1.6 ${f2(a / 2)} 0t${f2(a / 2)} 0`;
    alla += `<path d="${d}" fill="none" stroke="${c}" stroke-width="0.8" class="cs" stroke-linecap="round" opacity=".7"/>`;
  }
  const n = [[x + 4.5, y + 4.5], [x + w - 4.5, y + 4.5], [x + 4.5, y + h - 4.5], [x + w - 4.5, y + h - 4.5]];
  let peale = '';
  if (kuj === 'mets') peale = leheke(n[0][0], n[0][1], 8, -40, c) + leheke(n[3][0], n[3][1], 8, 140, c) + leheke(n[1][0], n[1][1], 6.5, 40, c) + leheke(n[2][0], n[2][1], 6.5, -140, c);
  else if (kuj === 'talv') peale = n.map(([a, b]) => helves(a, b, 6.4, c)).join('');
  else if (kuj === 'muinasjutt') peale = n.map(([a, b]) => tahekene(a, b, 7.4, c)).join('');
  else if (kuj === 'kevad') peale = n.map(([a, b]) => lill2(a, b, 7.6, c)).join('');
  else if (kuj === 'meri') peale = `<circle cx="${f2(x + w - 5)}" cy="${f2(y + 5.5)}" r="1.5" fill="#fff" stroke="${c}" stroke-width="0.4" class="cs"/><circle cx="${f2(x + w - 9.5)}" cy="${f2(y + 3.6)}" r="1" fill="#fff" stroke="${c}" stroke-width="0.4" class="cs"/>`;
  return { alla, peale };
}

function kaart(x, y, w, h, kuj, i = 0, { suur = false } = {}) {
  const c = kujVarv(kuj, i), bg = kujHele(kuj, i), m0 = Math.min(w, h);
  const r = m0 * (suur ? 0.035 : 0.09);
  if (kuj === 'puhas') {
    return { alla: `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${f2(r)}" fill="#fff" stroke="${c}" stroke-width="${suur ? 0.6 : 0.45}" class="cs"/>`, peale: '', sisu: { x, y, w, h } };
  }
  const m = suur ? m0 * 0.045 : Math.min(m0 * 0.09, 5.2);
  const fill = kuj === 'tapid' ? `url(#rmTapid)` : bg;
  let alla = `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${f2(r)}" fill="${fill}" class="p cs" stroke="${c}" stroke-width="${suur ? 0.9 : 0.6}"/>`;
  const ix = x + m, iy = y + m, iw = w - 2 * m, ih = h - 2 * m, ir = Math.max(0.6, r - m * 0.6);
  alla += `<rect x="${f2(ix)}" y="${f2(iy)}" width="${f2(iw)}" height="${f2(ih)}" rx="${f2(ir)}" fill="#fff"${kuj === 'muinasjutt' ? ` stroke="${c}" stroke-width="0.3" stroke-dasharray="1.2 0.9" class="cs"` : ''}/>`;
  if (kuj === 'meri') {
    const yy = y + h - m * 0.55, a = (w - 2 * r) / 8;
    let d = `M${f2(x + r)} ${f2(yy)}`;
    for (let k = 0; k < 8; k++) d += `q${f2(a / 4)} ${f2(-m * 0.35)} ${f2(a / 2)} 0t${f2(a / 2)} 0`;
    alla += `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f2(m * 0.13)}" class="cs" stroke-linecap="round" opacity=".7"/>`;
  }
  const d = suur ? Math.min(m0 * 0.08, 12) : Math.min(m0 * 0.2, 9.5);
  let peale = '';
  if (kuj === 'mets') peale = leheke(x + m * 1.1, y + m * 1.1, d, -40, c) + leheke(x + w - m * 1.1, y + h - m * 1.1, d, 140, c);
  else if (kuj === 'talv') peale = [[x + m, y + m], [x + w - m, y + m], [x + m, y + h - m], [x + w - m, y + h - m]].map(([a, b]) => helves(a, b, d * 0.62, c)).join('');
  else if (kuj === 'muinasjutt') peale = [[x + m, y + m], [x + w - m, y + m], [x + m, y + h - m], [x + w - m, y + h - m]].map(([a, b]) => tahekene(a, b, d * 0.85, c)).join('');
  else if (kuj === 'kevad') peale = lill2(x + m * 1.15, y + m * 1.15, d, c) + lill2(x + w - m * 1.15, y + h - m * 1.15, d, c);
  else if (kuj === 'meri') peale = `<circle cx="${f2(x + w - m * 1.3)}" cy="${f2(y + m * 1.6)}" r="${f2(d * 0.16)}" fill="#fff" stroke="${c}" stroke-width="${f2(d * 0.04)}" class="cs"/><circle cx="${f2(x + w - m * 2.1)}" cy="${f2(y + m * 1)}" r="${f2(d * 0.1)}" fill="#fff" stroke="${c}" stroke-width="${f2(d * 0.04)}" class="cs"/>`;
  return { alla, peale, sisu: { x: ix, y: iy, w: iw, h: ih } };
}

/** Kaardi tagakülg: tegelane keskel, kujunduse muster ümber. */
function tagakylg(x, y, w, h, kuj, teg, ri, i = 0) {
  const c = kujVarv(kuj, i), bg = kuj === 'puhas' ? '#F1F4F3' : kujHele(kuj, i), m0 = Math.min(w, h), r = m0 * 0.09;
  let s = `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${f2(r)}" fill="${bg}" class="p cs" stroke="${c}" stroke-width="0.6"/>`;
  s += `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${f2(r)}" fill="url(#rmMuster)" opacity=".5"/>`;
  const m = m0 * 0.07;
  s += `<rect x="${f2(x + m)}" y="${f2(y + m)}" width="${f2(w - 2 * m)}" height="${f2(h - 2 * m)}" rx="${f2(r * 0.7)}" fill="none" stroke="${c}" class="cs" stroke-width="0.45" stroke-dasharray="1.4 1"/>`;
  const R = m0 * 0.33, cx = x + w / 2, cy = y + h / 2;
  s += `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R)}" fill="#fff" stroke="${c}" class="cs" stroke-width="0.7"/>`;
  s += tegelane(teg, ri, cx - R * 0.95, cy - R * 1.02, R * 1.9);
  return s;
}

/** Iga lehe <defs>: pliiatsi filter, kleebise vari ja mustrid. */
function defs(kuj) {
  const c = KUJUNDUSED[kuj] ? KUJUNDUSED[kuj].tume : GREEN;
  return `<defs>
  <filter id="rmVisand" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.8"/></filter>
  <filter id="rmVari" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#263633" flood-opacity=".25"/></filter>
  <pattern id="rmTapid" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="${KUJUNDUSED.tapid.hele}" class="p"/><circle cx="2.5" cy="2.5" r="0.85" fill="#F4B98C" class="g"/></pattern>
  <pattern id="rmMuster" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.5" cy="3.5" r="1" fill="${c}" class="g"/></pattern>
</defs>`;
}

// --- Numbrid, täpid ja tähed -------------------------------------------------------------
/** Täringutäpid 1–6, 7–10 kümnekaardina. */
function taplid(n, x, y, w, h, c = INK) {
  const cx = x + w / 2, cy = y + h / 2;
  if (n <= 6) {
    const d = Math.min(w, h) * 0.8, q = d * 0.3, r = d * 0.1;
    const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[n];
    return P.map(([a, b]) => `<circle cx="${f2(cx + a * q)}" cy="${f2(cy + b * q)}" r="${f2(r)}" fill="${c}" class="c"/>`).join('');
  }
  const cw = Math.min(w / 5.4, h / 2.8), r = cw * 0.36;
  let s = '';
  for (let i = 0; i < 10; i++) {
    const col = i % 5, row = Math.floor(i / 5), px = cx + (col - 2) * cw, py = cy + (row - 0.5) * cw;
    s += `<rect x="${f2(px - cw / 2)}" y="${f2(py - cw / 2)}" width="${f2(cw)}" height="${f2(cw)}" fill="none" stroke="${LINE}" stroke-width="0.35"/>`;
    if (i < n) s += `<circle cx="${f2(px)}" cy="${f2(py)}" r="${f2(r)}" fill="${c}" class="c"/>`;
  }
  return s;
}
/** n pilti kastis (kogus). */
function kogus(k, n, x, y, w, h, stiil) {
  let cols = 1, best = 0;
  for (let c = 1; c <= n; c++) { const q = Math.min(w / c, h / Math.ceil(n / c)); if (q > best + 0.01) { best = q; cols = c; } }
  const rows = Math.ceil(n / cols), s = Math.min(w / cols, h / rows) * 1.0;
  let o = '';
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / cols), inRow = Math.min(cols, n - row * cols), col = i % cols;
    const px = x + w / 2 + (col - (inRow - 1) / 2) * (w / cols) - s / 2, py = y + h / 2 + (row - (rows - 1) / 2) * (h / rows) - s / 2;
    o += stiilPilt(k, px, py, s, stiil);
  }
  return o;
}
const TAHED = ['A', 'B', 'D', 'E', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'Õ', 'Ä', 'Ö', 'Ü'];
const TAISH = 'AEIOUÕÄÖÜ';
const tvarv = (t) => TAISH.includes(t) ? VOWEL : CONS;
