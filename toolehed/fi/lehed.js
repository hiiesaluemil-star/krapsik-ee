// SUOMENKIELINEN VERSIO – tehty automaattisesti tiedostosta ../tegija/lehed.js (build_fi.js). Älä muokkaa käsin.
// Krapsiku töölehtede tegija: iga tööleht on üks A4 SVG (mm-ühikutes).
// Number 3: kaks ümarat kaart, mis kohtuvad keskel (äpi andmetes algas alumine kaar sirge jupiga).
JOONED['3'] = [[[0.33,0.27],[0.343,0.25],[0.356,0.234],[0.371,0.22],[0.387,0.208],[0.404,0.199],[0.421,0.192],[0.44,0.186],[0.459,0.183],[0.479,0.181],[0.5,0.18],[0.529,0.182],[0.556,0.188],[0.581,0.197],[0.603,0.21],[0.622,0.225],[0.638,0.243],[0.65,0.262],[0.659,0.284],[0.664,0.306],[0.665,0.33],[0.661,0.359],[0.651,0.385],[0.638,0.408],[0.62,0.428],[0.599,0.446],[0.576,0.46],[0.551,0.472],[0.524,0.481],[0.497,0.487],[0.47,0.49],[0.513,0.492],[0.55,0.498],[0.584,0.508],[0.612,0.52],[0.636,0.536],[0.656,0.555],[0.671,0.576],[0.682,0.599],[0.688,0.624],[0.69,0.65],[0.686,0.682],[0.676,0.711],[0.659,0.737],[0.638,0.76],[0.614,0.779],[0.586,0.795],[0.557,0.807],[0.527,0.814],[0.498,0.817],[0.47,0.815],[0.436,0.808],[0.411,0.798],[0.39,0.785]]];
// Kõik käib brauseris – nimesid ei saadeta kuhugi.

const INK = '#263633', GREEN = '#47766F', GREY = '#9AA5A0', LIGHT = '#D5DBD8';
const CREAM = '#FFF4E0', SOFT = '#E3EFE9', START = '#2FB457', ORANGE = '#E08A4F';
const VOWEL = '#D8463B', CONS = '#2F6DB8', STOP = '#2E8A4C';

const TAHESTIK = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'Å', 'Ä', 'Ö'];

function haalikuVarv(t) {
  const c = t.toLowerCase();
  if ('aeiouyäöå'.includes(c)) return VOWEL;
  if ('gbdkptq'.includes(c)) return STOP;
  if ('hjlmnrsšzžvfcwx'.includes(c)) return CONS;
  return INK;
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Juhuslikkus, mis kordub sama seemnega.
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
function hash(s) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}
const rInt = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pick = (r, list) => list[Math.floor(r() * list.length)];

// Valitud teema lehtede koostamise ajal (teemad.js).
let TEEMA = null;
const teemas = (k) => !!TEEMA && TEEMA.pildid.includes(k);
/** [list] segatult, teema pildid eespool. */
function tj(r, list) { return [...shuffle(r, list.filter(teemas)), ...shuffle(r, list.filter(k => !teemas(k)))]; }
/** Teema pildid, kui neid on vähemalt kolm, muidu kogu [list]. */
function tp(list) { const a = list.filter(teemas); return a.length >= 3 ? a : list; }
function shuffle(r, list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// --- Kirjutamisjooned ------------------------------------------------------

/** Kaks abijoont: tähe üla- ja alaserv (nagu äpis). */
function abijooned(x, y, w, s) {
  return `<line x1="${x}" y1="${y + 0.2 * s}" x2="${x + w}" y2="${y + 0.2 * s}" stroke="${LIGHT}" stroke-width="0.3"/>` +
    `<line x1="${x}" y1="${y + 0.8 * s}" x2="${x + w}" y2="${y + 0.8 * s}" stroke="${LIGHT}" stroke-width="0.3"/>`;
}

/**
 * Üks täht või number kirjutamisjoontega kastis (x, y, külg s).
 * viis: 'naide' – värviline täisjoon ja rohelised alguspunktid; 'jalg' – hall katkendjoon.
 */
function mark(t, x, y, s, viis = 'jalg', { punktid = viis === 'naide', varv } = {}) {
  const jooned = JOONED[t];
  if (!jooned) return '';
  const naide = viis === 'naide';
  const c = varv || (naide ? haalikuVarv(t) : GREY);
  const w = naide ? Math.max(0.9, s * 0.04) : Math.max(0.45, s * 0.022);
  const dash = naide ? '' : ` stroke-dasharray="${(w * 2.2).toFixed(2)} ${(w * 2.2).toFixed(2)}"`;
  let out = `<g fill="none" stroke="${c}" class="${naide ? 'cs' : ''}" stroke-width="${w.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"${dash}>`;
  for (const st of jooned) {
    if (st.length === 1) {
      out += `<circle cx="${(x + st[0][0] * s).toFixed(2)}" cy="${(y + st[0][1] * s).toFixed(2)}" r="${(w * 1.2).toFixed(2)}" fill="${c}" class="${naide ? 'c' : ''}" stroke="none"/>`;
      continue;
    }
    out += `<polyline points="${st.map(p => (x + p[0] * s).toFixed(2) + ',' + (y + p[1] * s).toFixed(2)).join(' ')}"/>`;
  }
  out += '</g>';
  if (punktid) {
    for (const st of jooned) {
      if (st.length < 2) continue;
      const px = x + st[0][0] * s, py = y + st[0][1] * s;
      out += `<circle cx="${px.toFixed(2)}" cy="${py.toFixed(2)}" r="${(w * 2.4).toFixed(2)}" fill="#fff"/>` +
        `<circle cx="${px.toFixed(2)}" cy="${py.toFixed(2)}" r="${(w * 1.8).toFixed(2)}" fill="${START}" class="start"/>`;
    }
  }
  return out;
}

/** Tähe laius kastis (0..1), et nime tähed tihedalt kõrvuti panna. */
function ulatus(t) {
  const j = JOONED[t];
  if (!j) return t === ' ' ? [0, 0.35] : null;
  let a = 1, b = 0;
  for (const st of j) for (const p of st) { a = Math.min(a, p[0]); b = Math.max(b, p[0]); }
  return [a, b];
}

/** Sõna või nimi kirjutamisjoontega. Tagastab { svg, w }. */
function sona(text, x, y, s, viis = 'jalg', opts = {}) {
  const chars = [...text.toLocaleUpperCase('fi')].filter(c => JOONED[c] || c === ' ' || c === '-');
  const vahe = 0.16 * s;
  let cx = x, out = '';
  chars.forEach((c, i) => {
    if (c === ' ' || c === '-') { cx += 0.35 * s; return; }
    const [a, b] = ulatus(c);
    out += mark(c, cx - a * s, y, s, viis, opts);
    cx += (b - a) * s + (i < chars.length - 1 ? vahe : 0);
  });
  return { svg: out, w: cx - x };
}
function sonaLaius(text, s) { return sona(text, 0, 0, s).w; }

/** Sõna, mis mahub laiusesse w: väiksem s, kui vaja. */
function sonaMahub(text, x, y, s, w, viis, opts) {
  const l = sonaLaius(text, s);
  const ss = l > w ? s * w / l : s;
  return { ...sona(text, x, y, ss, viis, opts), s: ss };
}

function tekst(t, x, y, size, { bold = false, color = INK, anchor = 'start', cls = '', spacing = 0 } = {}) {
  return `<text x="${x}" y="${y}" font-size="${size}" ${bold ? 'font-weight="700"' : ''} fill="${color}" text-anchor="${anchor}" class="${cls}"${spacing ? ` letter-spacing="${spacing}"` : ''}>${esc(t)}</text>`;
}

function kast(x, y, w, h, r = 2.5) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" stroke="${INK}" stroke-width="0.5"/>`;
}

// --- Leht ------------------------------------------------------------------

function nimeTekst(nimi, x, y, w) {
  const size = Math.min(7, (w / Math.max(4, nimi.length)) * 1.6);
  return tekst(nimi, x, y, size.toFixed(1), { bold: true });
}

/** Ühe A4 lehe raam: päis (logo, pealkiri, nimi), ülesanne, jalus ja vesipilt. */
function leht(o, pealkiri, ulesanne, keha) {
  const nimi = o.nimi || '';
  const peaS = Math.min(7.6, 86 / (pealkiri.length * 0.62));
  return `<svg class="leht${o.mv ? ' bw' : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">
  <rect width="210" height="297" fill="#fff"/>
  <image class="wm" href="tegija/krapsik.png" x="166" y="240" width="32" height="32" opacity="0.14"/>
  <rect class="hdr" x="10" y="10" width="190" height="26" rx="5" fill="${CREAM}"/>
  <image href="tegija/ikoon.png" x="14" y="13" width="20" height="20"/>
  ${(() => { const p = 'KRAPSIKIN TEHTÄVÄ' + (TEEMA ? ' · ' + (TEEMA.lyhi || TEEMA.nimi).toLocaleUpperCase('fi') : ''); return tekst(p, 38, 19.5, Math.min(3.4, 84 / (p.length * 0.82)), { bold: true, color: GREEN, cls: 'c', spacing: p.length > 26 ? 0.25 : 0.6 }); })()}
  ${tekst(pealkiri.toLocaleUpperCase('fi'), 38, 30, peaS, { bold: true })}
  ${tekst('NIMI', 129, 17.2, 2.8, { bold: true, color: GREEN, cls: 'c', spacing: 0.4 })}
  ${o.kpLehel ? (o.kpTekst ? tekst('PÄIVÄYS', 174, 17.2, 2.8, { bold: true, color: GREEN, cls: 'c', spacing: 0.4, anchor: 'end' }) + tekst(o.kpTekst, 196, 17.4, 3.4, { bold: true, anchor: 'end' }) : tekst('PÄIVÄYS', 148, 17.2, 2.8, { bold: true, color: GREEN, cls: 'c', spacing: 0.4 }) + `<line x1="164" y1="17.6" x2="196" y2="17.6" stroke="${GREY}" stroke-width="0.35"/>`) : ''}
  <rect x="128" y="19" width="68" height="13" rx="2.5" fill="#fff" stroke="${LIGHT}" stroke-width="0.4"/>
  ${nimi ? nimeTekst(nimi, 131, 28.6, 62) : ''}
  <rect class="hdr" x="10" y="39" width="190" height="10" rx="3" fill="${SOFT}"/>
  ${tekst(ulesanne.toLocaleUpperCase('fi'), 15, 45.6, ulesanne.length > 70 ? 3.4 : 4.2, { bold: true })}
  ${keha}
  <line x1="10" y1="276" x2="200" y2="276" stroke="${LIGHT}" stroke-width="0.3"/>
  <image href="tegija/ikoon.png" x="10" y="279" width="9" height="9"/>
  ${tekst('Krapsik', 21, 285.4, 4.2, { bold: true, color: GREEN, cls: 'c' })}
  ${tekst('Tulosta lisää tehtäviä: krapsik.ee/toolehed/fi', 39, 285.2, 3, { color: GREY })}
  ${tekst('', 186, 285.2, 2.6, { color: GREY, anchor: 'end' })}
</svg>`;
}

// --- Töölehed --------------------------------------------------------------

const PILT_TAHEGA = {};
for (const [k, p] of Object.entries(PILDID)) {
  const t = [...p.sona][0];
  (PILT_TAHEGA[t] = PILT_TAHEGA[t] || []).push(k);
}
const LYHIKESED = Object.keys(PILDID).filter(k => [...PILDID[k].sona].length <= 5);

function vanus(o) { return o.tase; } // 1: 3–4 a, 2: 5–6 a, 3: 6–7 a

function nimeLeht(o) {
  const nimi = (o.nimi || '').trim();
  let k = '';
  if (!nimi) {
    k += tekst('Lisää vasemmalla lapsen nimi – silloin tähän tulee hänen nimensä kirjoitettavaksi.', 105, 120, 5, { anchor: 'middle', color: GREY });
    return [leht(o, 'Minun nimeni', 'Kirjoita nimesi', k)];
  }
  const ex = sonaMahub(nimi, 12, 56, 38, 186, 'naide');
  k += abijooned(12, 56, 186, ex.s);
  k += sona(nimi, 12 + (186 - ex.w) / 2, 56, ex.s, 'naide').svg;
  const s = Math.min(26, ex.s);
  const one = sonaLaius(nimi, s);
  const korda = Math.max(1, Math.floor((186 + 12) / (one + 12)));
  const rows = [100, 134, 168];
  for (const y of rows) {
    k += abijooned(12, y, 186, s);
    let x = 12;
    for (let i = 0; i < korda; i++) { k += sona(nimi, x, y, s, 'jalg').svg; x += one + 12; }
  }
  for (const y of [202, 236]) k += abijooned(12, y, 186, s);
  return [leht(o, 'Minun nimeni', 'Aloita vihreästä pisteestä. Kirjoita nimi mallin mukaan, sitten itse.', k)];
}

function tahtedeRida(t, y, s) {
  let k = abijooned(12, y, 186, s);
  const vahe = (186 - 6 * s) / 5;
  for (let i = 0; i < 6; i++) k += mark(t, 12 + i * (s + vahe), y, s, i === 0 ? 'naide' : 'jalg');
  return k;
}

function tahtedeLeht(o) {
  const tahed = o.tahed.length ? o.tahed : ['A'];
  const lehed = [];
  if (tahed.length === 1) {
    const t = tahed[0];
    let k = abijooned(12, 56, 76, 76) + mark(t, 12, 56, 76, 'naide');
    const pildid = (PILT_TAHEGA[t] || []).slice(0, 3);
    pildid.forEach((p, i) => {
      const x = 98 + i * 34;
      k += pilt(p, x, 64, 30);
      k += tekst(PILDID[p].sona, x + 15, 104, PILDID[p].sona.length > 6 ? 4 : 5, { anchor: 'middle', bold: true });
    });
    if (!pildid.length) k += tekst(`${t} ${t.toLocaleLowerCase('fi')}`, 150, 100, 26, { anchor: 'middle', bold: true, color: haalikuVarv(t), cls: 'c' });
    for (const y of [138, 172]) k += tahtedeRida(t, y, 27);
    for (const y of [206, 238]) k += abijooned(12, y, 186, 27);
    lehed.push(leht(o, `Kirjain ${t}`, 'Aloita vihreästä pisteestä. Kirjoita kirjain mallin mukaan, sitten itse.', k));
    return lehed;
  }
  for (let i = 0; i < tahed.length; i += 4) {
    const osa = tahed.slice(i, i + 4);
    let k = '', y = 56;
    for (const t of osa) {
      k += tahtedeRida(t, y, 24);
      k += abijooned(12, y + 25, 186, 24);
      y += 53;
    }
    lehed.push(leht(o, `Kirjaimet ${osa.join(' ')}`, 'Aloita vihreästä pisteestä. Kirjoita kirjaimia mallin mukaan, sitten itse.', k));
  }
  return lehed;
}

function haalikuLeht(o, r) {
  let valik = Object.keys(PILDID).filter(k => !['lumehelves'].includes(k));
  if (o.tahed.length) {
    const eelis = valik.filter(k => o.tahed.includes([...PILDID[k].sona][0]));
    valik = [...shuffle(r, eelis), ...shuffle(r, valik.filter(k => !eelis.includes(k)))];
  } else valik = tj(r, valik);
  // Igast algustähest üks pilt.
  const nahtud = new Set(), pildid = [];
  for (const k of valik) {
    const t = [...PILDID[k].sona][0];
    if (nahtud.has(t)) continue;
    nahtud.add(t); pildid.push(k);
    if (pildid.length === 8) break;
  }
  const koik = [...new Set(Object.values(PILDID).map(p => [...p.sona][0]))];
  let k = '';
  pildid.forEach((p, i) => {
    const x = 12 + (i % 2) * 95, y = 56 + Math.floor(i / 2) * 53;
    k += `<rect x="${x}" y="${y}" width="90" height="48" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += pilt(p, x + 4, y + 4, 40);
    const oige = [...PILDID[p].sona][0];
    const muud = shuffle(r, koik.filter(t => t !== oige)).slice(0, o.tase === 1 ? 1 : 2);
    shuffle(r, [oige, ...muud]).forEach((t, j, all) => {
      const cx = x + 56 + j * (all.length === 2 ? 22 : 15) + (all.length === 2 ? 4 : 0);
      k += `<circle cx="${cx}" cy="${y + 24}" r="6.5" fill="#fff" stroke="${LIGHT}" stroke-width="0.4"/>`;
      k += tekst(t, cx, y + 27.6, 10, { anchor: 'middle', bold: true, color: haalikuVarv(t), cls: 'c' });
    });
  });
  return [leht(o, 'Millä äänteellä alkaa?', 'Sano kuvan nimi. Millä äänteellä se alkaa? Ympyröi.', k)];
}

function tahejahiLeht(o, r) {
  const tahed = (o.tahed.length ? o.tahed : ['A']).slice(0, 4);
  return tahed.map(t => {
    const cols = o.tase === 1 ? 6 : 8, rows = o.tase === 1 ? 7 : 9;
    const n = cols * rows, oigeid = o.tase === 1 ? 10 : 14;
    const muud = TAHESTIK.filter(x => !'CQWXZÅ'.includes(x)).filter(x => x !== t);
    const kohad = shuffle(r, [...Array(n).keys()]).slice(0, oigeid);
    const cw = 186 / cols, ch = 176 / rows;
    let k = '';
    for (let i = 0; i < n; i++) {
      const c = kohad.includes(i) ? t : pick(r, muud);
      const x = 12 + (i % cols) * cw + cw / 2, y = 56 + Math.floor(i / cols) * ch + ch * 0.72;
      k += tekst(c, x, y, Math.min(14, ch * 0.75), { anchor: 'middle', bold: true });
    }
    k += tekst(`Montako ${t}-kirjainta löysit?`, 12, 252, 6, { bold: true });
    k += kast(120, 240, 22, 18);
    k += mark(t, 160, 236, 26, 'naide', { punktid: false });
    return leht(o, `Kirjainjahti: ${t}`, `Etsi kaikki ${t}-kirjaimet ja ympyröi ne.`, k);
  });
}

function sonadeLeht(o, r) {
  let valik = tj(r, LYHIKESED);
  if (o.tahed.length) {
    const eelis = valik.filter(k => o.tahed.includes([...PILDID[k].sona][0]));
    valik = [...eelis, ...valik.filter(k => !eelis.includes(k))];
  }
  const sonad = valik.slice(0, 6);
  let k = '';
  sonad.forEach((p, i) => {
    const y = 56 + i * 35;
    k += pilt(p, 12, y + 2, 28);
    const s = 17;
    const w = sona(PILDID[p].sona, 46, y + 6, s, i === 0 && o.tase === 1 ? 'naide' : 'jalg');
    k += abijooned(46, y + 6, 152, s) + w.svg;
    if (w.w < 100) k += `<line x1="${46 + w.w + 10}" y1="${y + 6 + 0.8 * s}" x2="198" y2="${y + 6 + 0.8 * s}" stroke="${GREY}" stroke-width="0.35"/>`;
  });
  return [leht(o, 'Kirjoita sanoja', 'Lue sana. Kirjoita mallin mukaan. Kirjoita sitten sana itse viivalle.', k)];
}

function varviJaKirjutaLeht(o, r) {
  let valik = tj(r, LYHIKESED.filter(k => [...PILDID[k].sona].length <= 4));
  if (o.tahed.length) {
    const eelis = valik.filter(k => o.tahed.includes([...PILDID[k].sona][0]));
    valik = [...eelis, ...valik.filter(k => !eelis.includes(k))];
  }
  let k = '';
  valik.slice(0, 4).forEach((p, i) => {
    const x = 12 + (i % 2) * 95, y = 56 + Math.floor(i / 2) * 106;
    k += `<rect x="${x}" y="${y}" width="91" height="101" rx="5" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += `<g class="o">${pilt(p, x + 15, y + 4, 62, { joon: 2.6 })}</g>`;
    const w = sonaMahub(PILDID[p].sona, 0, 0, 16, 80);
    k += abijooned(x + 4, y + 72, 83, w.s);
    k += sona(PILDID[p].sona, x + (91 - w.w) / 2, y + 72, w.s, 'jalg').svg;
  });
  return [leht(o, 'Väritä ja kirjoita', 'Väritä kuva. Kirjoita sana mallin mukaan.', k)];
}

function numbriteRida(n, y, s) {
  const t = String(n);
  let k = abijooned(12, y, 186, s);
  const w = t.length > 1 ? s * 1.2 : s;
  const mitu = t.length > 1 ? 5 : 6;
  const vahe = (186 - mitu * w) / (mitu - 1);
  for (let i = 0; i < mitu; i++) {
    const x = 12 + i * (w + vahe);
    k += t.length > 1 ? sona(t, x, y, s, i === 0 ? 'naide' : 'jalg', i === 0 ? { varv: INK } : {}).svg
      : mark(t, x, y, s, i === 0 ? 'naide' : 'jalg', i === 0 ? { varv: INK } : {});
  }
  return k;
}

function taplid(n, x, y, d) {
  let k = '';
  for (let i = 0; i < n; i++) {
    const cx = x + (i % 10) * d * 1.45 + (i % 10 >= 5 ? d * 0.6 : 0) + d / 2, cy = y + Math.floor(i / 10) * d * 1.4 + d / 2;
    k += `<circle cx="${cx}" cy="${cy}" r="${d / 2}" fill="${ORANGE}" class="p" stroke="${INK}" stroke-width="0.35"/>`;
  }
  return k;
}

function numbriteLeht(o, r) {
  const nr = o.numbrid.length ? o.numbrid : [1];
  if (nr.length === 1) {
    const n = nr[0], t = String(n);
    let k = abijooned(12, 56, 90, 76);
    k += t.length > 1 ? sona(t, 12, 56, 64, 'naide', { varv: INK }).svg : mark(t, 12, 56, 76, 'naide', { varv: INK });
    const p = pick(r, tp(LOENDA));
    for (let i = 0; i < n; i++) k += pilt(p, 104 + (i % 4) * 23, 60 + Math.floor(i / 4) * 23, 20);
    for (const y of [140, 174]) k += numbriteRida(n, y, 27);
    for (const y of [208, 240]) k += abijooned(12, y, 186, 27);
    return [leht(o, `Numero ${n}`, `Laske kuvat. Aloita vihreästä pisteestä ja kirjoita ${n}.`, k)];
  }
  const lehed = [];
  for (let i = 0; i < nr.length; i += 3) {
    const osa = nr.slice(i, i + 3);
    let k = '', y = 56;
    for (const n of osa) {
      k += numbriteRida(n, y, 24);
      k += taplid(n, 14, y + 27, 6);
      k += abijooned(12, y + 40, 186, 24);
      y += 70;
    }
    lehed.push(leht(o, `Numerot ${osa.join(' ')}`, 'Aloita vihreästä pisteestä. Kirjoita numeroita mallin mukaan, sitten itse.', k));
  }
  return lehed;
}

function ulem(o) { return { 2: 3, 3: 5, 4: 6, 5: 10, 6: 12 }[o.vanus] || 10; }

function piltideRuut(p, n, x, y, w, h, { outline = false, rist = 0 } = {}) {
  const cols = n <= 4 ? 2 : n <= 9 ? 3 : 4;
  const rows = Math.ceil(n / cols);
  const s = Math.min(w / cols, h / rows) * 0.9;
  let k = '';
  for (let i = 0; i < n; i++) {
    const cx = x + (w - cols * s / 0.9) / 2 + (i % cols) * s / 0.9, cy = y + (h - rows * s / 0.9) / 2 + Math.floor(i / cols) * s / 0.9;
    k += outline ? `<g class="o">${pilt(p, cx, cy, s)}</g>` : pilt(p, cx, cy, s);
  }
  return k;
}

function loendaLeht(o, r) {
  let k = '';
  const pildid = tj(r, LOENDA);
  for (let i = 0; i < 6; i++) {
    const x = 12 + (i % 2) * 95, y = 56 + Math.floor(i / 2) * 70;
    const n = rInt(r, 1, ulem(o));
    k += `<rect x="${x}" y="${y}" width="91" height="65" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += piltideRuut(pildid[i], n, x + 3, y + 3, 60, 59);
    k += kast(x + 68, y + 22, 19, 21);
  }
  return [leht(o, 'Laske ja kirjoita', 'Montako on? Laske ja kirjoita numero laatikkoon.', k)];
}

function varviNiiMituLeht(o, r) {
  let k = '';
  const pildid = tj(r, LOENDA);
  for (let i = 0; i < 6; i++) {
    const y = 56 + i * 35;
    const n = rInt(r, 1, Math.min(ulem(o), 9));
    k += `<rect x="12" y="${y}" width="186" height="31" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += tekst(String(n), 24, y + 23, 20, { anchor: 'middle', bold: true });
    for (let j = 0; j < 10; j++) k += `<g class="o">${pilt(pildid[i], 38 + j * 16, y + 8, 15)}</g>`;
  }
  return [leht(o, 'Väritä yhtä monta', 'Katso numeroa. Väritä yhtä monta kuvaa.', k)];
}

function uhendaLeht(o, r) {
  const m = o.tase === 1 ? 4 : 6;
  const arvud = shuffle(r, [...Array(ulem(o)).keys()].map(x => x + 1)).slice(0, m);
  const parem = shuffle(r, arvud);
  const pildid = tj(r, LOENDA);
  const h = 206 / m;
  let k = '';
  arvud.forEach((n, i) => {
    const y = 56 + i * h;
    k += tekst(String(n), 30, y + h * 0.68, Math.min(20, h * 0.6), { anchor: 'middle', bold: true });
    k += `<circle cx="52" cy="${y + h / 2}" r="1.8" fill="${INK}"/>`;
  });
  parem.forEach((n, i) => {
    const y = 56 + i * h;
    k += `<circle cx="120" cy="${y + h / 2}" r="1.8" fill="${INK}"/>`;
    k += `<rect x="126" y="${y + 2}" width="72" height="${h - 4}" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += o.tase === 1 ? piltideRuut(pildid[i], n, 128, y + 3, 68, h - 6) : taplidKastis(n, 128, y + 3, 68, h - 6);
  });
  return [leht(o, 'Yhdistä', 'Yhdistä numero ja joukko viivalla.', k)];
}
function taplidKastis(n, x, y, w, h) {
  const d = Math.min(7, w / 8);
  const per = 5, rows = Math.ceil(n / per);
  let k = '';
  for (let i = 0; i < n; i++) {
    const cx = x + (w - per * d * 1.4) / 2 + (i % per) * d * 1.4 + d * 0.7, cy = y + (h - rows * d * 1.4) / 2 + Math.floor(i / per) * d * 1.4 + d * 0.7;
    k += `<circle cx="${cx}" cy="${cy}" r="${d / 2}" fill="${ORANGE}" class="p" stroke="${INK}" stroke-width="0.35"/>`;
  }
  return k;
}

function piltideRida(p, n, x, y, s, rist = 0) {
  let k = '';
  for (let i = 0; i < n; i++) {
    k += pilt(p, x + i * s * 1.06, y, s);
    if (i >= n - rist) k += `<path d="M${x + i * s * 1.06 + 1} ${y + 1}L${x + i * s * 1.06 + s - 1} ${y + s - 1}M${x + i * s * 1.06 + s - 1} ${y + 1}L${x + i * s * 1.06 + 1} ${y + s - 1}" stroke="${INK}" stroke-width="0.9" stroke-linecap="round"/>`;
  }
  return k;
}

function liidaLeht(o, r) {
  const max = o.vanus <= 4 ? 5 : 10;
  let k = '';
  const pildid = tj(r, LOENDA);
  for (let i = 0; i < 6; i++) {
    const y = 56 + i * 35;
    const a = rInt(r, 1, Math.min(5, max - 1)), b = rInt(r, 1, Math.min(5, max - a));
    const s = 11;
    k += `<rect x="12" y="${y}" width="186" height="31" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += piltideRida(pildid[i], a, 16, y + 6, s);
    k += tekst('+', 79, y + 19, 12, { anchor: 'middle', bold: true });
    k += piltideRida(pildid[i], b, 88, y + 6, s);
    k += tekst('=', 152, y + 19, 12, { anchor: 'middle', bold: true });
    k += kast(162, y + 5, 22, 21);
    if (o.tase === 3) {
      k += tekst(String(a), 16 + a * s * 1.06 / 2, y + 28.5, 3.6, { anchor: 'middle', color: GREY });
      k += tekst(String(b), 88 + b * s * 1.06 / 2, y + 28.5, 3.6, { anchor: 'middle', color: GREY });
    }
  }
  return [leht(o, 'Yhteenlasku', 'Montako yhteensä? Laske ja kirjoita laatikkoon.', k)];
}

function lahutaLeht(o, r) {
  const max = o.vanus <= 4 ? 5 : o.vanus === 5 ? 8 : 10;
  let k = '';
  const pildid = tj(r, LOENDA);
  for (let i = 0; i < 6; i++) {
    const y = 56 + i * 35;
    const n = rInt(r, 2, max), m = rInt(r, 1, n - 1);
    k += `<rect x="12" y="${y}" width="186" height="31" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    const ps = Math.min(11.5, 116 / (n * 1.06));
    k += piltideRida(pildid[i], n, 16, y + 15.5 - ps / 2, ps, m);
    k += tekst(`${n} − ${m} =`, 158, y + 20, 7, { anchor: 'end', bold: true });
    k += kast(164, y + 5, 22, 21);
  }
  return [leht(o, 'Vähennyslasku', 'Yliviivatut kuvat ovat lähteneet pois. Montako jäi jäljelle?', k)];
}

function vordleLeht(o, r) {
  const max = ulem(o);
  const margid = o.tase === 3;
  let k = '';
  const pildid = tj(r, LOENDA);
  for (let i = 0; i < 5; i++) {
    const y = 56 + i * 42;
    let a = rInt(r, 1, max), b = rInt(r, 1, max);
    if (!margid) while (a === b) b = rInt(r, 1, max);
    k += `<rect x="12" y="${y}" width="80" height="38" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.5"/>`;
    k += `<rect x="118" y="${y}" width="80" height="38" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.5"/>`;
    k += piltideRuut(pildid[i], a, 14, y + 2, 76, 34);
    k += piltideRuut(pildid[i], b, 120, y + 2, 76, 34);
    if (margid) k += `<circle cx="105" cy="${y + 19}" r="8" fill="#fff" stroke="${INK}" stroke-width="0.5"/>`;
  }
  return [leht(o, 'Kummassa on enemmän?', margid ? 'Laske. Kirjoita ympyrään merkki >, < tai =.' : 'Laske. Ympyröi laatikko, jossa on enemmän.', k)];
}

const KUJUND = {
  ring: (x, y, s) => `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * 0.45}"/>`,
  ruut: (x, y, s) => `<rect x="${x + s * 0.08}" y="${y + s * 0.08}" width="${s * 0.84}" height="${s * 0.84}"/>`,
  kolmnurk: (x, y, s) => `<polygon points="${x + s / 2},${y + s * 0.06} ${x + s * 0.95},${y + s * 0.92} ${x + s * 0.05},${y + s * 0.92}"/>`,
  ristkylik: (x, y, s) => `<rect x="${x}" y="${y + s * 0.22}" width="${s * 1.0}" height="${s * 0.56}"/>`,
  ovaal: (x, y, s) => `<ellipse cx="${x + s / 2}" cy="${y + s / 2}" rx="${s * 0.5}" ry="${s * 0.32}"/>`,
  romb: (x, y, s) => `<polygon points="${x + s / 2},${y} ${x + s},${y + s / 2} ${x + s / 2},${y + s} ${x},${y + s / 2}"/>`,
  taht: (x, y, s) => `<polygon points="${tahtKuju(x + s / 2, y + s * 0.54, s * 0.5, s * 0.21)}"/>`,
};
const KUJUNDI_VARV = { ring: '#ef5350', ruut: '#42a5f5', kolmnurk: '#ffca28', ristkylik: '#66bb6a', ovaal: '#ab47bc', romb: '#ff9a1f', taht: '#ffd54f' };
const KUJUNDI_NIMI = { ring: 'YMPYRÄ', ruut: 'NELIÖ', kolmnurk: 'KOLMIO', ristkylik: 'SUORAKULMIO', ovaal: 'SOIKIO', romb: 'VINONELIÖ', taht: 'TÄHTI' };

function kujund(nimi, x, y, s, { viis = 'taid', w = 0.5 } = {}) {
  if (viis === 'taid') return `<g class="p" fill="${KUJUNDI_VARV[nimi]}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round">${KUJUND[nimi](x, y, s)}</g>`;
  if (viis === 'tuhi') return `<g fill="none" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round">${KUJUND[nimi](x, y, s)}</g>`;
  return `<g fill="none" stroke="${GREY}" stroke-width="0.6" stroke-dasharray="1.4 1.4" stroke-linejoin="round">${KUJUND[nimi](x, y, s)}</g>`;
}

function kujundiLeht(o, r) {
  const koik = o.tase === 1 ? ['ring', 'ruut', 'kolmnurk', 'ristkylik'] : o.tase === 2 ? ['ring', 'ruut', 'kolmnurk', 'ristkylik', 'ovaal'] : ['ring', 'ruut', 'kolmnurk', 'ristkylik', 'romb', 'taht'];
  const nimed = o.vahetus ? shuffle(r, koik) : koik;
  const h = 212 / nimed.length;
  let k = '';
  nimed.forEach((n, i) => {
    const y = 56 + i * h, s = Math.min(26, h - 12);
    k += tekst(KUJUNDI_NIMI[n], 12, y + 5, 4, { bold: true, color: GREEN, cls: 'c' });
    for (let j = 0; j < 5; j++) k += kujund(n, 14 + j * 38, y + 8, s, { viis: j === 0 ? 'taid' : 'jalg' });
  });
  return [leht(o, 'Muodot', 'Piirrä muodot mallin mukaan. Väritä ne. Sano muodon nimi.', k)];
}

const MUSTRID = {
  1: [[0, 1], [0, 0, 1], [0, 1, 1]],
  2: [[0, 1, 2], [0, 0, 1, 1], [0, 1, 1], [0, 0, 1]],
  3: [[0, 1, 2, 3], [0, 0, 1, 2], [0, 1, 0, 2], [0, 1, 2, 2]],
};
function mustriLeht(o, r) {
  let k = '';
  for (let i = 0; i < 6; i++) {
    const y = 56 + i * 35;
    const muster = pick(r, MUSTRID[o.tase]);
    const piltidega = i % 2 === 1;
    const elemendid = piltidega ? tj(r, LOENDA).slice(0, 4) : shuffle(r, ['ring', 'ruut', 'kolmnurk', 'taht']).slice(0, 4);
    k += `<rect x="12" y="${y}" width="186" height="31" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    const naha = Math.max(6, muster.length * 2);
    for (let j = 0; j < 10; j++) {
      const x = 15 + j * 18.2, e = elemendid[muster[j % muster.length]];
      if (j < Math.min(naha, 7)) k += piltidega ? pilt(e, x, y + 7.5, 16) : kujund(e, x + 1, y + 8.5, 14);
      else k += `<rect x="${x + 0.5}" y="${y + 7.5}" width="16" height="16" rx="2" fill="none" stroke="${GREY}" stroke-width="0.4" stroke-dasharray="1.2 1.2"/>`;
    }
  }
  return [leht(o, 'Jatka sarjaa', 'Katso sarjaa. Piirrä, mitä tulee seuraavaksi.', k)];
}

function rajaTee(tyyp, x1, x2, y, h) {
  const w = x2 - x1;
  const pts = [];
  const n = 200;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x1 + w * t;
    let yy = y;
    if (tyyp === 'sirge') yy = y;
    if (tyyp === 'laine') yy = y + Math.sin(t * Math.PI * 4) * h * 0.32;
    if (tyyp === 'mag') yy = y - Math.abs(Math.sin(t * Math.PI * 3)) * h * 0.55 + h * 0.2;
    if (tyyp === 'sakk') { const f = (t * 6) % 1; yy = y + (f < 0.5 ? f * 2 - 0.5 : 1.5 - f * 2) * h * 0.6; }
    if (tyyp === 'pisisakk') { const f = (t * 10) % 1; yy = y + (f < 0.5 ? f * 2 - 0.5 : 1.5 - f * 2) * h * 0.45; }
    if (tyyp === 'trepp') { const f = (t * 6) % 1; yy = y + (f < 0.5 ? -h * 0.25 : h * 0.25); }
    if (tyyp === 'aasad') {
      const a = t * Math.PI * 2 * 5;
      pts.push([x1 + w * t + Math.sin(a) * -h * 0.22 * 0.9, y - Math.cos(a) * h * 0.28 + h * 0.08]);
      continue;
    }
    pts.push([x, yy]);
  }
  if (tyyp === 'trepp') {
    const p = [];
    for (let s = 0; s < 6; s++) {
      const a = x1 + w * s / 6, b = x1 + w * (s + 0.5) / 6, c = x1 + w * (s + 1) / 6;
      p.push([a, y - h * 0.25], [b, y - h * 0.25], [b, y + h * 0.25], [c, y + h * 0.25]);
      if (s < 5) p.push([c, y - h * 0.25]);
    }
    return p;
  }
  return pts;
}

function jooneLeht(o, r) {
  const koikPaarid = [['auto', 'maja'], ['liblikas', 'lill'], ['kass', 'kala'], ['lind', 'puu'], ['janes', 'porgand'], ['konn', 'leht'], ['uss', 'oun'], ['kass', 'pall'], ['lind', 'pilv'], ['hiir', 'tort'], ['amblik', 'oks'], ['buss', 'maja'], ['janes', 'kabi'], ['liblikas', 'paike']];
  let paarid = o.vahetus ? shuffle(r, koikPaarid).slice(0, 6) : koikPaarid.slice(0, 6);
  if (TEEMA) { const t = teemaPildid(r, 12, TUNDED); paarid = [0, 1, 2, 3, 4, 5].map(i => [t[i], t[i + 6] || t[(i + 1) % t.length]]); }
  const alus = o.vanus <= 3 ? ["sirge", "sirge", "laine", "mag", "sirge", "laine"] : o.tase === 1 ? ['sirge', 'laine', 'mag', 'sakk', 'sirge', 'laine'] : o.tase === 2 ? ['laine', 'mag', 'sakk', 'trepp', 'aasad', 'laine'] : ['pisisakk', 'aasad', 'trepp', 'mag', 'sakk', 'aasad'];
  const tyybid = o.vahetus ? shuffle(r, alus) : alus;
  let k = '';
  paarid.forEach(([a, b], i) => {
    const y = 56 + i * 35, mid = y + 16;
    k += pilt(a, 12, y + 4, 24) + pilt(b, 174, y + 4, 24);
    const pts = rajaTee(tyybid[i], 42, 168, mid, 24);
    k += `<polyline points="${pts.map(p => p[0].toFixed(2) + ',' + p[1].toFixed(2)).join(' ')}" fill="none" stroke="${GREY}" stroke-width="${o.vanus <= 3 ? 1.5 : 0.8}" stroke-dasharray="${o.vanus <= 3 ? "2.4 2" : "1.6 1.6"}" stroke-linecap="round" stroke-linejoin="round"/>`;
    k += `<circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="2.2" fill="${START}" class="start"/>`;
  });
  return [leht(o, 'Näytä tie', 'Aloita vihreästä pisteestä. Vie kynä viivaa pitkin perille.', k)];
}

function labyrindiLeht(o, r) {
  const [cols, rows] = { 2: [4, 5], 3: [5, 6], 4: [7, 8], 5: [9, 11], 6: [12, 15] }[o.vanus];
  const c = Math.min(176 / cols, 190 / rows);
  const x0 = 12 + (186 - cols * c) / 2, y0 = 62;
  const seinad = [...Array(rows)].map(() => [...Array(cols)].map(() => ({ p: true, l: true, n: false })));
  // p = parem sein, l = alumine sein
  const nahtud = [...Array(rows)].map(() => Array(cols).fill(false));
  const pinu = [[0, 0]];
  nahtud[0][0] = true;
  while (pinu.length) {
    const [rr, cc] = pinu[pinu.length - 1];
    const naabrid = [[rr - 1, cc], [rr + 1, cc], [rr, cc - 1], [rr, cc + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < rows && b < cols && !nahtud[a][b]);
    if (!naabrid.length) { pinu.pop(); continue; }
    const [a, b] = pick(r, naabrid);
    if (a === rr) seinad[rr][Math.min(b, cc)].p = false; else seinad[Math.min(a, rr)][cc].l = false;
    nahtud[a][b] = true;
    pinu.push([a, b]);
  }
  let d = '';
  d += `M${x0 + c} ${y0}H${x0 + cols * c}`; // ülemine serv, sissepääs vasakul üleval
  d += `M${x0} ${y0}V${y0 + rows * c}`;
  d += `M${x0} ${y0 + rows * c}H${x0 + (cols - 1) * c}`; // alumine serv, väljapääs paremal all
  for (let rr = 0; rr < rows; rr++) for (let cc = 0; cc < cols; cc++) {
    const x = x0 + cc * c, y = y0 + rr * c;
    if (seinad[rr][cc].p && !(cc === cols - 1 && false)) d += `M${x + c} ${y}V${y + c}`;
    if (seinad[rr][cc].l && rr < rows - 1) d += `M${x} ${y + c}H${x + c}`;
  }
  let k = `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${o.tase === 3 ? 0.9 : 1.3}" stroke-linecap="round"/>`;
  k += `<image href="tegija/krapsik.png" x="${x0 - 2}" y="${y0 - 17}" width="16" height="16"/>`;
  k += `<circle cx="${x0 + c / 2}" cy="${y0 + 0.5}" r="2" fill="${START}" class="start"/>`;
  k += pilt('toru', x0 + (cols - 1) * c + c / 2 - 8, y0 + rows * c + 1, 16);
  return [leht(o, 'Labyrintti', 'Auta Krapsikia pääsemään terhon luo.', k)];
}

function paarideLeht(o, r) {
  const m = { 2: 3, 3: 4, 4: 5, 5: 6, 6: 6 }[o.vanus];
  const pildid = tj(r, Object.keys(PILDID).filter(k => k !== 'lumehelves')).slice(0, m);
  const parem = shuffle(r, pildid);
  const h = 206 / m;
  let k = '';
  pildid.forEach((p, i) => {
    const y = 56 + i * h, s = Math.min(30, h - 6);
    k += pilt(p, 30, y + (h - s) / 2, s);
    k += `<circle cx="72" cy="${y + h / 2}" r="1.8" fill="${INK}"/>`;
  });
  parem.forEach((p, i) => {
    const y = 56 + i * h, s = Math.min(30, h - 6);
    k += `<circle cx="138" cy="${y + h / 2}" r="1.8" fill="${INK}"/>`;
    k += o.tase === 3 ? `<g class="o">${pilt(p, 150, y + (h - s) / 2, s)}</g>` : pilt(p, 150, y + (h - s) / 2, s);
  });
  return [leht(o, 'Etsi parit', 'Yhdistä samanlaiset kuvat viivalla.', k)];
}

function diplomiLeht(o) {
  const nimi = (o.nimi || '').trim();
  const tekstRida = (o.diplom || 'on taitava oppija!').trim();
  const kp = o.kuupaev || '';
  const servad = [...Array(16)].map((_, i) => {
    const x = 30 + (i % 8) * 21.4, y = i < 8 ? 24 : 254;
    if (TEEMA) { const tp = TEEMA.pildid.filter(k => PILDID[k] && !TUNDED.includes(k)); return pilt(tp[i % tp.length], x - 5, y - 5, 10); }
    return `<polygon class="p" fill="${i % 2 ? '#ffd54f' : '#ff9a1f'}" stroke="${INK}" stroke-width="0.35" points="${tahtKuju(x, y, 4.5, 2)}"/>`;
  }).join('');
  return `<svg class="leht${o.mv ? ' bw' : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">
  <rect width="210" height="297" fill="#fff"/>
  <rect x="9" y="9" width="192" height="258" rx="8" fill="${CREAM}" class="hdr" stroke="${GREEN}" stroke-width="1.6"/>
  <rect x="14" y="14" width="182" height="248" rx="6" fill="none" stroke="${GREEN}" stroke-width="0.5" stroke-dasharray="2 1.5" class="cs"/>
  ${servad}
  ${tekst('DIPLOMI', 105, 52, 22, { anchor: 'middle', bold: true, color: ORANGE, cls: 'c', spacing: 2 })}
  <image href="tegija/krapsik.png" x="62" y="62" width="86" height="86"/>
  ${nimi ? tekst(nimi, 105, 174, Math.min(16, 300 / Math.max(6, nimi.length)), { anchor: 'middle', bold: true }) : `<line x1="40" y1="174" x2="170" y2="174" stroke="${GREY}" stroke-width="0.4"/>`}
  ${tekst(tekstRida, 105, 192, tekstRida.length > 30 ? 6.5 : 8, { anchor: 'middle', bold: true, color: GREEN, cls: 'c' })}
  <line x1="28" y1="236" x2="92" y2="236" stroke="${GREY}" stroke-width="0.4"/>
  <line x1="118" y1="236" x2="182" y2="236" stroke="${GREY}" stroke-width="0.4"/>
  ${kp ? tekst(kp, 60, 233, 5, { anchor: 'middle' }) : ''}
  ${tekst('PÄIVÄYS', 60, 242, 3.2, { anchor: 'middle', color: GREY, spacing: 0.4 })}
  ${tekst('OPETTAJA', 150, 242, 3.2, { anchor: 'middle', color: GREY, spacing: 0.4 })}
  <image href="tegija/ikoon.png" x="10" y="279" width="9" height="9"/>
  ${tekst('Krapsik', 21, 285.4, 4.2, { bold: true, color: GREEN, cls: 'c' })}
  ${tekst('Tulosta lisää tehtäviä: krapsik.ee/toolehed/fi', 39, 285.2, 3, { color: GREY })}
</svg>`;
}

// --- Noorematele ja eelkoolile -------------------------------------------

function varviPiltLeht(o, r) {
  const sobivad = ['oun', 'seen', 'lill', 'maja', 'auto', 'kala', 'kass', 'pall', 'liblikas', 'paike', 'kuusk', 'konn', 'janes', 'lind', 'ohupall', 'tort', 'vikerkaar', 'jaatis', 'syda', 'buss'];
  const p = pick(r, TEEMA ? TEEMA.pildid.filter(k => PILDID[k]) : sobivad);
  let k = `<g class="o">${pilt(p, 30, 62, 150, { joon: 2.2 })}</g>`;
  k += tekst(PILDID[p].sona, 105, 238, 16, { anchor: 'middle', bold: true, color: GREY });
  return [leht(o, 'Väritä kuva', 'Väritä kuva. Sano, mikä se on.', k)];
}

function suurVaikeLeht(o, r) {
  const kolm = o.vanus >= 4;
  const pildid = tj(r, LOENDA);
  let k = '';
  for (let i = 0; i < 5; i++) {
    const y = 56 + i * 42;
    k += `<rect x="12" y="${y}" width="186" height="38" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    const suurused = shuffle(r, kolm ? [34, 22, 13] : [34, 14]);
    suurused.forEach((s, j) => {
      const cx = 12 + (186 / suurused.length) * (j + 0.5);
      k += `<g class="o">${pilt(pildid[i], cx - s / 2, y + 19 - s / 2, s)}</g>`;
    });
  }
  return [leht(o, 'Iso ja pieni', kolm ? 'Väritä suurin kuva. Ympyröi pienin.' : 'Väritä iso kuva.', k)];
}

function erinevLeht(o, r) {
  const peegel = o.vanus >= 5;
  const pildid = (peegel ? (x) => shuffle(r, x) : (x) => tj(r, [...new Set([...x, ...(TEEMA ? TEEMA.pildid.filter(k => PILDID[k]) : [])])]))(peegel ? ['kala', 'auto', 'lind', 'hiir', 'nool', 'banaan', 'sokk', 'kuu', 'uss', 'tool', 'buss', 'leht', 'oks'] : ['oun', 'pirn', 'kala', 'kass', 'auto', 'lind', 'janes', 'hiir', 'nool', 'kirss', 'banaan', 'porgand', 'sokk', 'kuu', 'jaatis', 'vihmavari']);
  let k = '';
  for (let i = 0; i < 6; i++) {
    const y = 56 + i * 35;
    const p = pildid[i], muu = pildid[i + 6];
    const koht = rInt(r, 0, 4);
    k += `<rect x="12" y="${y}" width="186" height="31" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    for (let j = 0; j < 5; j++) {
      const x = 22 + j * 36;
      if (j !== koht) k += pilt(p, x, y + 3, 25);
      else if (peegel) k += `<g transform="translate(${2 * x + 25} 0) scale(-1 1)">${pilt(p, x, y + 3, 25)}</g>`;
      else k += pilt(muu, x, y + 3, 25);
    }
  }
  return [leht(o, 'Etsi erilainen', peegel ? 'Yksi kuva katsoo toiseen suuntaan. Ympyröi se.' : 'Yksi kuva on erilainen. Ympyröi se.', k)];
}

function variLeht(o, r) {
  const m = o.vanus <= 3 ? 4 : 5;
  const valik = tj(r, [...new Set(['oun', 'kala', 'kass', 'maja', 'auto', 'kuusk', 'lind', 'janes', 'liblikas', 'seen', 'kirss', 'vihmavari', 'konn', 'jaatis', 'ohupall', 'amblik', 'hiir', 'kell', ...(TEEMA ? TEEMA.pildid.filter(k => PILDID[k] && !TUNDED.includes(k) && k !== 'piisk') : [])])]);
  const h = 206 / m;
  let k = '';
  for (let i = 0; i < m; i++) {
    const y = 56 + i * h, s = Math.min(30, h - 8);
    const p = valik[i];
    const variandid = shuffle(r, [p, valik[i + m], valik[i + 2 * m]]);
    k += `<rect x="12" y="${y + 1}" width="186" height="${h - 3}" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += pilt(p, 18, y + (h - s) / 2, s);
    k += `<line x1="56" y1="${y + 5}" x2="56" y2="${y + h - 6}" stroke="${LIGHT}" stroke-width="0.4"/>`;
    variandid.forEach((v, j) => { k += `<g class="vari">${pilt(v, 72 + j * 42, y + (h - s) / 2, s)}</g>`; });
  }
  return [leht(o, 'Etsi varjo', 'Mikä varjo kuuluu kuvalle? Ympyröi.', k)];
}

function sudamePunktid(n) {
  const p = [];
  for (let i = 0; i < n; i++) {
    const t = Math.PI + (i / n) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    p.push([50 + x * 2.7, 46 - y * 2.7]);
  }
  return p;
}
const TAPIPILDID = {
  maja: { sona: 'TALO', teemad: ['kodu'], p: [[10, 95], [10, 50], [50, 12], [66, 27], [66, 14], [78, 14], [78, 38], [90, 50], [90, 95]],
    d: '<rect x="42" y="68" width="16" height="27"/><rect x="18" y="58" width="15" height="14"/><path d="M25.5 58v14M18 65h15"/><rect x="67" y="58" width="15" height="14"/><path d="M74.5 58v14M67 65h15"/>' },
  taht: { sona: 'TÄHTI', teemad: ['joulud', 'kosmos'], p: tahtKuju(50, 54, 46, 19).split(' ').map(s => s.split(',').map(Number)),
    d: '<circle cx="43" cy="52" r="2.4" fill="#263633"/><circle cx="57" cy="52" r="2.4" fill="#263633"/><path d="M43 61Q50 67 57 61"/>' },
  kala: { sona: 'KALA', teemad: ['vesi'], p: [[8, 50], [22, 36], [42, 28], [62, 31], [76, 43], [94, 28], [94, 72], [76, 57], [62, 69], [42, 72], [22, 64]],
    d: '<circle cx="26" cy="46" r="3" fill="#263633"/><path d="M40 36Q47 50 40 64M50 46Q58 40 64 48Q58 54 50 52"/>' },
  kuusk: { sona: 'KUUSI', teemad: ['joulud', 'mets'], p: [[50, 6], [71, 36], [61, 36], [80, 60], [66, 60], [87, 85], [55, 85], [55, 95], [45, 95], [45, 85], [13, 85], [34, 60], [20, 60], [39, 36], [29, 36]],
    d: '<circle cx="50" cy="30" r="3.5"/><circle cx="42" cy="52" r="3.5"/><circle cx="60" cy="50" r="3.5"/><circle cx="36" cy="76" r="3.5"/><circle cx="54" cy="72" r="3.5"/><circle cx="70" cy="78" r="3.5"/>' },
  syda: { sona: 'SYDÄN', teemad: ['emadepaev', 'sobrapaev'], f: sudamePunktid,
    d: '<path d="M34 34Q38 26 46 28"/>' },
  laev: { sona: 'LAIVA', teemad: ['vesi', 'transport'], p: [[46, 6], [46, 62], [6, 62], [22, 86], [78, 86], [94, 62], [54, 62], [54, 56], [86, 56], [54, 6]],
    d: '<circle cx="34" cy="73" r="4"/><circle cx="50" cy="73" r="4"/><circle cx="66" cy="73" r="4"/><path d="M4 96Q14 90 24 96T44 96T64 96T84 96T100 96"/>' },
  rakett: { sona: 'RAKETTI', teemad: ['kosmos'], p: [[50, 4], [64, 22], [66, 62], [80, 82], [64, 77], [60, 88], [40, 88], [36, 77], [20, 82], [34, 62], [36, 22]],
    d: '<circle cx="50" cy="40" r="8"/><circle cx="50" cy="40" r="4.5"/><path d="M44 92L50 100L56 92"/>' },
  auto: { sona: 'AUTO', teemad: ['liiklus', 'transport'], p: [[6, 72], [6, 52], [24, 48], [36, 30], [68, 30], [82, 48], [94, 52], [94, 72]],
    d: '<path d="M39 35L31 48H50V35ZM55 35V48H76L66 35Z"/><circle cx="26" cy="74" r="10" fill="#fff"/><circle cx="26" cy="74" r="4"/><circle cx="74" cy="74" r="10" fill="#fff"/><circle cx="74" cy="74" r="4"/><circle cx="90" cy="58" r="2.5"/>' },
  kass: { sona: 'KISSA', teemad: ['koduloomad'], p: [[50, 92], [24, 85], [12, 62], [14, 34], [18, 8], [38, 24], [62, 24], [82, 8], [86, 34], [88, 62], [76, 85]],
    d: '<ellipse cx="36" cy="48" rx="4" ry="5.5" fill="#263633"/><ellipse cx="64" cy="48" rx="4" ry="5.5" fill="#263633"/><path d="M46 60L54 60L50 65Z" fill="#263633"/><path d="M50 65Q44 72 40 68M50 65Q56 72 60 68M40 62L20 58M40 66L20 68M60 62L80 58M60 66L80 68"/>' },
  liblikas: { sona: 'PERHONEN', teemad: ['putukad', 'kevad'], p: [[50, 30], [70, 10], [92, 16], [90, 40], [70, 50], [86, 70], [78, 90], [56, 80], [50, 62], [44, 80], [22, 90], [14, 70], [30, 50], [10, 40], [8, 16], [30, 10]],
    d: '<ellipse cx="50" cy="52" rx="4" ry="22" fill="#fff"/><path d="M48 31Q42 16 36 12M52 31Q58 16 64 12"/><circle cx="28" cy="28" r="6"/><circle cx="72" cy="28" r="6"/><circle cx="30" cy="72" r="4.5"/><circle cx="70" cy="72" r="4.5"/>' },
  seen: { sona: 'SIENI', teemad: ['mets', 'sugis'], p: [[8, 52], [18, 26], [50, 10], [82, 26], [92, 52], [62, 52], [64, 90], [36, 90], [38, 52]],
    d: '<circle cx="32" cy="34" r="5"/><circle cx="54" cy="24" r="4"/><circle cx="70" cy="40" r="4.5"/><circle cx="46" cy="42" r="3"/>' },
  paike: { sona: 'AURINKO', teemad: ['ilm', 'suvi'], p: tahtKuju(50, 50, 47, 30, 10).split(' ').map(s => s.split(',').map(Number)),
    d: '<circle cx="50" cy="50" r="22"/><circle cx="42" cy="45" r="2.6" fill="#263633"/><circle cx="58" cy="45" r="2.6" fill="#263633"/><path d="M40 56Q50 65 60 56"/>' },
  kuu: { sona: 'KUU', teemad: ['kosmos', 'oo'], f: kuuPunktid, otsad: true,
    d: '<path d="M22 46Q27 50 32 46M24 62Q30 66 36 62"/><polygon points="' + tahtKuju(86, 24, 7, 3) + '"/><polygon points="' + tahtKuju(90, 74, 5, 2.2) + '"/>' },
  janes: { sona: 'JÄNIS', teemad: ['metsloomad', 'lihavotted'], p: [[50, 94], [26, 88], [18, 66], [26, 48], [28, 10], [42, 6], [44, 42], [56, 42], [58, 6], [72, 10], [74, 48], [82, 66], [74, 88]],
    d: '<path d="M34 14L37 42M66 14L63 42"/><circle cx="39" cy="62" r="3" fill="#263633"/><circle cx="61" cy="62" r="3" fill="#263633"/><ellipse cx="50" cy="72" rx="4" ry="3" fill="#263633"/><path d="M50 75V80M44 82Q50 86 56 82M42 74L28 72M42 77L28 80M58 74L72 72M58 77L72 80"/>' },
  puu: { sona: 'PUU', teemad: ['mets', 'sugis'], p: [[44, 94], [44, 66], [22, 66], [10, 52], [14, 34], [28, 20], [44, 10], [62, 12], [78, 22], [90, 38], [88, 56], [76, 66], [56, 66], [56, 94]],
    d: '<circle cx="30" cy="42" r="5"/><circle cx="58" cy="28" r="5"/><circle cx="72" cy="48" r="5"/><circle cx="44" cy="54" r="5"/><path d="M50 94V74M50 80L58 72"/>' },
  jaatis: { sona: 'JÄÄTELÖ', teemad: ['suvi'], p: [[50, 96], [30, 50], [22, 48], [16, 36], [24, 22], [38, 20], [44, 8], [58, 6], [66, 18], [80, 24], [84, 38], [76, 48], [70, 50]],
    d: '<path d="M36 60L54 78M47 54L60 67M64 60L46 78M53 54L40 67"/><circle cx="40" cy="36" r="2"/><circle cx="60" cy="30" r="2"/><circle cx="54" cy="16" r="2"/>' },
  vihmavari: { sona: 'SATEENVARJO', teemad: ['ilm', 'sugis'], p: [[6, 50], [14, 28], [32, 12], [50, 8], [68, 12], [86, 28], [94, 50], [82, 44], [72, 50], [62, 44], [53, 50], [53, 84], [46, 92], [36, 88], [40, 83], [47, 84], [47, 50], [38, 44], [28, 50], [18, 44]],
    d: '<path d="M50 8Q36 26 28 50M50 8Q64 26 72 50M50 8V50"/>' },
  lennuk: { sona: 'LENTOKONE', teemad: ['transport'], p: [[50, 4], [56, 14], [56, 38], [94, 56], [94, 64], [56, 56], [56, 80], [68, 90], [68, 96], [50, 92], [32, 96], [32, 90], [44, 80], [44, 56], [6, 64], [6, 56], [44, 38], [44, 14]],
    d: '<circle cx="50" cy="22" r="2.5"/><circle cx="50" cy="32" r="2.5"/><circle cx="50" cy="42" r="2.5"/><circle cx="50" cy="52" r="2.5"/>' },
  tulp: { sona: 'TULPPAANI', teemad: ['emadepaev', 'kevad'], p: [[26, 14], [38, 26], [50, 10], [62, 26], [74, 14], [76, 40], [66, 56], [54, 60], [54, 94], [46, 94], [46, 60], [34, 56], [24, 40]],
    d: '<path d="M46 86Q28 84 22 66Q40 68 46 80M54 80Q66 66 80 70Q74 84 54 88"/><path d="M38 28Q42 44 50 56M62 28Q58 44 50 56"/>' },
  kink: { sona: 'LAHJA', teemad: ['joulud', 'synnipaev'], p: [[14, 92], [14, 40], [30, 40], [22, 28], [26, 16], [40, 18], [50, 34], [60, 18], [74, 16], [78, 28], [70, 40], [86, 40], [86, 92]],
    d: '<path d="M44 40V92M56 40V92M14 56H86"/><circle cx="50" cy="38" r="4"/>' },
  muna: { sona: 'MUNA', teemad: ['lihavotted', 'kevad'], f: n => [...Array(n)].map((_, i) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; return [50 + 36 * Math.cos(a) * (0.84 + 0.16 * Math.sin(a)), 52 + 44 * Math.sin(a)]; }),
    d: '<path d="M18 50L26 42L34 50L42 42L50 50L58 42L66 50L74 42L82 50"/><path d="M20 66Q30 60 40 66T60 66T80 66"/><circle cx="40" cy="28" r="3"/><circle cx="60" cy="28" r="3"/><circle cx="50" cy="80" r="3"/>' },
};
function kuuPunktid(n) {
  // Sirp: välimine kaar vasakult ringi, sisemine kaar tagasi.
  const no = Math.max(4, Math.round(n * 0.6)), ni = n - no, p = [];
  for (let i = 0; i < no; i++) { const a = (-70 - (220 * i) / (no - 1)) * Math.PI / 180; p.push([50 + 42 * Math.cos(a), 50 + 42 * Math.sin(a)]); }
  const a0 = 100.9, a1 = 259.1;
  for (let i = 1; i <= ni; i++) { const a = (a0 + ((a1 - a0) * i) / (ni + 1)) * Math.PI / 180; p.push([72 + 40.2 * Math.cos(a), 50 + 40.2 * Math.sin(a)]); }
  return p;
}
// Mitu numbrit lehel: [vähim, suurim] vanuse järgi.
const TAPI_ARV = { 2: [6, 8], 3: [8, 10], 4: [10, 14], 5: [14, 20], 6: [20, 30] };
function tapiPunktid(kuju, n) {
  if (kuju.f) {
    if (kuju.otsad) return kuju.f(n);
    const tihe = kuju.f(n * 24), m = tihe.length, d = [0];
    for (let i = 1; i <= m; i++) d.push(d[i - 1] + Math.hypot(tihe[i % m][0] - tihe[i - 1][0], tihe[i % m][1] - tihe[i - 1][1]));
    const p = [];
    for (let k = 0, j = 0; k < n; k++) {
      const siht = (d[m] * k) / n;
      while (d[j + 1] < siht) j++;
      const t = (siht - d[j]) / (d[j + 1] - d[j] || 1), a = tihe[j], b = tihe[(j + 1) % m];
      p.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
    return p;
  }
  const v = kuju.p, m = v.length, L = v.map((a, i) => Math.hypot(v[(i + 1) % m][0] - a[0], v[(i + 1) % m][1] - a[1]));
  const kokku = L.reduce((a, b) => a + b, 0), lisa = Math.max(0, n - m);
  const k = L.map(l => (lisa * l) / kokku), t = k.map(Math.floor);
  let jaak = lisa - t.reduce((a, b) => a + b, 0);
  k.map((x, i) => [x - t[i], i]).sort((a, b) => b[0] - a[0]).slice(0, jaak).forEach(([, i]) => t[i]++);
  const p = [];
  v.forEach((a, i) => {
    const b = v[(i + 1) % m];
    p.push(a);
    for (let j = 1; j <= t[i]; j++) p.push([a[0] + ((b[0] - a[0]) * j) / (t[i] + 1), a[1] + ((b[1] - a[1]) * j) / (t[i] + 1)]);
  });
  return p;
}
function sees(p, x, y) {
  let s = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i], [xj, yj] = p[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) s = !s;
  }
  return s;
}
function loiguKaugus(px, py, [ax, ay], [bx, by]) {
  const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}
function tapiLeht(o, r) {
  const [lo, hi] = TAPI_ARV[o.vanus] || TAPI_ARV[6];
  const sobivad = Object.keys(TAPIPILDID).filter(k => !TAPIPILDID[k].p || TAPIPILDID[k].p.length <= hi);
  const rt = rng(hash('tapid|' + o.seeme + '|' + o.vanus));
  const omad = sobivad.filter(k => TEEMA && (TEEMA.pildid.includes(k) || TAPIPILDID[k].teemad.includes(TEEMA.id)));
  const jarg = [...shuffle(rt, omad), ...shuffle(rt, sobivad.filter(k => !omad.includes(k)))];
  const nimi = jarg[((o.lapseNr || 0) + (o.vahetus || 0)) % jarg.length], kuju = TAPIPILDID[nimi];
  const n = Math.max(kuju.p ? kuju.p.length : 12, lo + Math.floor(r() * (hi - lo + 1)));
  let pts = tapiPunktid(kuju, n);
  // Alguspunkt on alati mõni nurk; pilt võib olla peegelpildis.
  const algus = kuju.p ? pts.indexOf(pick(r, kuju.p)) : Math.floor(r() * pts.length);
  pts = [...pts.slice(algus), ...pts.slice(0, algus)];
  const peegel = r() < 0.5 && nimi !== 'taht';
  const s = 1.72, x0 = 19, y0 = 58;
  const P = pts.map(([x, y]) => [x0 + (peegel ? 100 - x : x) * s, y0 + y * s]);
  const suur = o.vanus <= 4, rr = suur ? 2.3 : 1.8, fs = suur ? 6 : P.length > 19 ? 4.3 : 4.8;
  const tr = peegel ? `translate(${x0 + 100 * s} ${y0}) scale(${-s} ${s})` : `translate(${x0} ${y0}) scale(${s})`;
  let k = `<g transform="${tr}" fill="none" stroke="${INK}" stroke-width="${0.45 / s}" stroke-linecap="round" stroke-linejoin="round">${kuju.d || ''}</g>`;
  k += `<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[1][0]}" y2="${P[1][1]}" stroke="${GREY}" stroke-width="0.6" stroke-dasharray="1.4 1.4"/>`;
  const sildid = [];
  P.forEach(([px, py], i) => {
    const a = P[(i - 1 + P.length) % P.length], b = P[(i + 1) % P.length];
    let u1x = a[0] - px, u1y = a[1] - py, u2x = b[0] - px, u2y = b[1] - py;
    const l1 = Math.hypot(u1x, u1y) || 1, l2 = Math.hypot(u2x, u2y) || 1;
    let bx = -(u1x / l1 + u2x / l2), by = -(u1y / l1 + u2y / l2);
    if (Math.hypot(bx, by) < 0.2) { bx = (b[1] - a[1]); by = -(b[0] - a[0]); }
    const bl = Math.hypot(bx, by) || 1; bx /= bl; by /= bl;
    if (sees(P, px + bx * 1.5, py + by * 1.5)) { bx = -bx; by = -by; }
    const base = Math.atan2(by, bx), w = String(i + 1).length * fs * 0.32 + 1.2;
    let koht = null;
    for (const d of [fs * 0.95, fs * 1.25, fs * 1.6]) {
      for (const da of [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.6, -1.6, Math.PI]) {
        const cx = px + Math.cos(base + da) * d, cy = py + Math.sin(base + da) * d;
        const ok = P.every(([qx, qy]) => Math.hypot(qx - cx, qy - cy) > w + rr * 0.5)
          && P.every((q, j) => loiguKaugus(cx, cy, q, P[(j + 1) % P.length]) > fs * 0.5)
          && sildid.every(([sx, sy, sw]) => Math.abs(sx - cx) > sw + w || Math.abs(sy - cy) > fs * 0.95)
          && cx > 8 && cx < 202 && cy > 54 && cy < 272;
        if (ok) { koht = [cx, cy]; break; }
      }
      if (koht) break;
    }
    if (!koht) koht = [px + Math.cos(base) * fs, py + Math.sin(base) * fs];
    sildid.push([koht[0], koht[1], w]);
    k += `<circle cx="${px}" cy="${py}" r="${i === 0 ? rr * 1.25 : rr}" fill="${i === 0 ? START : INK}" class="${i === 0 ? 'start' : ''}"/>`;
    k += tekst(String(i + 1), koht[0], koht[1] + fs * 0.35, fs, { anchor: 'middle', bold: true, color: i === 0 ? START : INK, cls: i === 0 ? 'c' : '' });
  });
  const ul = `Yhdistä pisteet järjestyksessä: 1, 2, 3 … ${P.length} asti. Mikä kuva tuli? Väritä se.`;
  return [leht(o, 'Yhdistä pisteet', ul, k)];
}

function kellaLeht(o, r) {
  const pool = o.vanus >= 6 && r() < 2;
  const ajad = shuffle(r, [...Array(12).keys()].map(h => h + 1)).slice(0, 6).map((h, i) => [h, pool && i % 2 ? 30 : 0]);
  let k = '';
  ajad.forEach(([h, m], i) => {
    const cx = 12 + (i % 2) * 95 + 46, cy = 56 + Math.floor(i / 3 * 1) * 0 + Math.floor(i / 2) * 70 + 30;
    k += `<circle cx="${cx}" cy="${cy}" r="24" fill="#fff" stroke="${INK}" stroke-width="0.8"/>`;
    for (let t = 1; t <= 12; t++) {
      const a = (t / 12) * Math.PI * 2 - Math.PI / 2;
      k += tekst(String(t), cx + Math.cos(a) * 19, cy + Math.sin(a) * 19 + 1.6, 4.4, { anchor: 'middle', bold: true });
    }
    const ah = ((h % 12) + m / 60) / 12 * Math.PI * 2 - Math.PI / 2, am = m / 60 * Math.PI * 2 - Math.PI / 2;
    k += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(ah) * 11}" y2="${cy + Math.sin(ah) * 11}" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`;
    k += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(am) * 16.5}" y2="${cy + Math.sin(am) * 16.5}" stroke="${VOWEL}" class="cs" stroke-width="0.9" stroke-linecap="round"/>`;
    k += `<circle cx="${cx}" cy="${cy}" r="1.4" fill="${INK}"/>`;
    k += tekst('KELLO ON', cx - 6, cy + 35, 4.4, { anchor: 'end', bold: true });
    k += kast(cx - 3, cy + 28, 26, 10, 2);
  });
  return [leht(o, 'Paljonko kello on?', 'Katso pientä viisaria. Kirjoita, paljonko kello on.', k)];
}

function ruudustikuLeht(o, r) {
  const n = o.vanus <= 5 ? 5 : 6;
  let k = '';
  for (let u = 0; u < 2; u++) {
    const y0 = 60 + u * 105, c = 15;
    // Juhuslik sümmeetriline kujund.
    const v = [...Array(n)].map(() => Array(n).fill(false));
    const tais = o.vanus <= 5 ? 0.38 : 0.45;
    for (let rr = 0; rr < n; rr++) for (let cc = 0; cc < Math.ceil(n / 2); cc++) {
      const on = r() < tais;
      v[rr][cc] = on; v[rr][n - 1 - cc] = on;
    }
    for (const x0 of [16, 110]) {
      for (let rr = 0; rr < n; rr++) for (let cc = 0; cc < n; cc++) {
        const fill = x0 === 16 && v[rr][cc];
        k += `<rect x="${x0 + cc * c}" y="${y0 + rr * c}" width="${c}" height="${c}" fill="${fill ? '#42a5f5' : '#fff'}" class="${fill ? 'g' : ''}" stroke="${GREY}" stroke-width="0.4"/>`;
      }
    }
    k += `<path d="M${16 + n * c + 6} ${y0 + n * c / 2}h${110 - 16 - n * c - 14}" stroke="${GREY}" stroke-width="0.8"/><path d="M${110 - 8} ${y0 + n * c / 2 - 3}l4 3l-4 3" fill="none" stroke="${GREY}" stroke-width="0.8"/>`;
  }
  return [leht(o, 'Piirrä mallin mukaan', 'Väritä oikealle samat ruudut kuin vasemmalla.', k)];
}

function lugemiseLeht(o, r) {
  const m = 6;
  const valik = tj(r, LYHIKESED).slice(0, m);
  // Ükski pilt ei ole oma sõnaga samal real ega kõrvalreal.
  let parem = shuffle(r, valik);
  for (let katse = 0; katse < 500; katse++) {
    if (parem.every((p, i) => Math.abs(valik.indexOf(p) - i) >= 2)) break;
    parem = shuffle(r, valik);
  }
  const h = 206 / m;
  let k = '';
  valik.forEach((p, i) => {
    const y = 56 + i * h;
    const laius = [...PILDID[p].sona].reduce((s, c) => s + (c === 'I' ? 2.9 : 'MWÖÄÅ'.includes(c) ? 7.4 : 6.2), 0);
    k += tekst(PILDID[p].sona, 14, y + h * 0.62, 9, { bold: true });
    k += `<circle cx="${14 + laius + 5}" cy="${y + h * 0.62 - 3.2}" r="1.8" fill="${INK}"/>`;
  });
  parem.forEach((p, i) => {
    const y = 56 + i * h, s = Math.min(28, h - 6);
    k += `<circle cx="138" cy="${y + h / 2}" r="1.8" fill="${INK}"/>`;
    k += pilt(p, 152, y + (h - s) / 2, s);
  });
  return [leht(o, 'Lue ja yhdistä', 'Lue sana. Yhdistä se oikeaan kuvaan.', k)];
}

const SILBID = { oun: 1, pirn: 1, seen: 1, lill: 1, leht: 1, kabi: 2, toru: 2, paike: 2, pilv: 1, taht: 1, kala: 2, kass: 1, maja: 2, auto: 2, puu: 1, kuusk: 1, pall: 1, muna: 2, syda: 2, liblikas: 3, lumehelves: 4, jaatis: 2, vihmavari: 4, kell: 1, porgand: 2, kirss: 1, banaan: 2, sokk: 1, myts: 1, kuu: 1, konn: 1, hiir: 1, hammas: 2, janes: 2, lind: 1, nool: 1, redel: 2, uks: 1, uss: 1, vikerkaar: 3, amber: 2, amblik: 2, ohupall: 3, tort: 1, tool: 1, buss: 1, oks: 1, mustikas: 3, maasikas: 3 };
function silpideLeht(o, r) {
  // Igast silpide arvust midagi.
  const rühmad = [1, 2, 3, 4].map(n => tj(r, Object.keys(PILDI_INFO).filter(k => PILDI_INFO[k][0] === n && !TUNDED.includes(k))));
  const valik = shuffle(r, [...rühmad[0].slice(0, 3), ...rühmad[1].slice(0, 3), ...rühmad[2].slice(0, 1), ...rühmad[3].slice(0, 1)]);
  let k = '';
  valik.forEach((p, i) => {
    const x = 12 + (i % 2) * 95, y = 56 + Math.floor(i / 2) * 53;
    k += `<rect x="${x}" y="${y}" width="90" height="48" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += pilt(p, x + 4, y + 4, 34);
    k += tekst(PILDID[p].sona, x + 64, y + 15, PILDID[p].sona.length > 7 ? 4.2 : 5.2, { anchor: 'middle', bold: true });
    for (let j = 0; j < 4; j++) k += `<circle cx="${x + 46 + j * 12}" cy="${y + 32}" r="4.5" fill="#fff" stroke="${INK}" stroke-width="0.5"/>`;
  });
  return [leht(o, 'Montako tavua?', 'Sano sana ja taputa. Väritä yhtä monta ympyrää kuin taputit.', k)];
}

// --- Teemad ja mängud (lõika välja) ------------------------------------------

/** [n] pilti, valitud teema omad eespool. */
function teemaPildid(r, n, valja = []) {
  return tj(r, LOENDA.filter(k => !valja.includes(k))).slice(0, n);
}
const TUNDED = ['roomus', 'kurb', 'vihane', 'yllatunud'];

function loikeJooned(x0, y0, cols, rows, w, h) {
  let d = '';
  for (let c = 0; c <= cols; c++) d += `M${x0 + c * w} ${y0}V${y0 + rows * h}`;
  for (let rr = 0; rr <= rows; rr++) d += `M${x0} ${y0 + rr * h}H${x0 + cols * w}`;
  return `<path d="${d}" fill="none" stroke="${GREY}" stroke-width="0.4" stroke-dasharray="2 1.4"/>` +
    tekst('✂', x0 - 1, y0 - 1.2, 4, { color: GREY });
}

/** Õõnsad tähed värvimiseks; pikk tervitus läheb mitmele reale. */
function ooneTekst(t, cx, y, maxLaius, suurim) {
  const sonad = t.split(' '), read = [];
  let rida = '';
  for (const s of sonad) {
    if ((rida + ' ' + s).trim().length > 13 && rida) { read.push(rida); rida = s; } else rida = (rida + ' ' + s).trim();
  }
  read.push(rida);
  const pikim = Math.max(...read.map(x => x.length));
  const s = Math.min(suurim, maxLaius / (pikim * 0.7));
  // Kaks kihti: paks joon all, valge täide peal – nii ei paista tähe sees kattuvaid jooni.
  const kiht = (rr, i, lisa) => `<text x="${cx}" y="${y + i * s * 1.12}" font-size="${s}" font-weight="700" text-anchor="middle" letter-spacing="${s * 0.03}" font-family="KK, sans-serif" ${lisa}>${esc(rr)}</text>`;
  return read.map((rr, i) => kiht(rr, i, `fill="${INK}" stroke="${INK}" stroke-width="${s / 17}" stroke-linejoin="round"`) + kiht(rr, i, 'fill="#fff"')).join('');
}

function kaardiLeht(o, r) {
  const tervitus = TEEMA ? (TEEMA.tervitus || (TEEMA.lyhi || TEEMA.nimi).toLocaleUpperCase('fi')) : 'PALJON ONNEA!';
  const pool = TEEMA ? TEEMA.pildid.filter(k => PILDID[k] && !TUNDED.includes(k)) : ['tort', 'kink', 'ohupall', 'syda', 'lill', 'taht', 'kuunal'];
  const suured = pool.filter(k => !['lumehelves', 'kell', 'valk', 'piisk'].includes(k));
  const p = pick(r, suured.slice(0, 3));
  const pildid = [p, ...shuffle(r, pool.filter(k => k !== p))];
  const read = Math.ceil(tervitus.length / 13);
  let k = `<rect x="9" y="9" width="192" height="262" rx="6" fill="none" stroke="${GREY}" stroke-width="0.5" stroke-dasharray="2.4 1.6"/>`;
  k += tekst('✂', 9, 7.4, 5, { color: GREY });
  for (let i = 0; i < 7; i++) k += `<g class="o">${pilt(pildid[(i + 1) % pildid.length], 16 + i * 26, 16, 18)}</g>`;
  k += ooneTekst(tervitus, 105, 62, 176, 26);
  const yP = 62 + read * 26 * 0.9;
  const s = Math.min(118, 228 - yP);
  k += `<g class="o">${pilt(p, 105 - s / 2, yP, s, { joon: 2 })}</g>`;
  k += tekst('KENELLE:', 22, 246, 4.4, { bold: true, color: GREEN, cls: 'c' });
  k += `<line x1="46" y1="246" x2="188" y2="246" stroke="${GREY}" stroke-width="0.4"/>`;
  k += tekst('TEKIJÄ:', 22, 262, 4.4, { bold: true, color: GREEN, cls: 'c' });
  k += o.lapseNimi ? tekst(o.lapseNimi, 46, 261, 7, { bold: true }) : `<line x1="46" y1="262" x2="188" y2="262" stroke="${GREY}" stroke-width="0.4"/>`;
  return [`<svg class="leht${o.mv ? ' bw' : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">
  <rect width="210" height="297" fill="#fff"/>${k}
  <image href="tegija/ikoon.png" x="10" y="279" width="9" height="9"/>
  ${tekst('Krapsik', 21, 285.4, 4.2, { bold: true, color: GREEN, cls: 'c' })}
  ${tekst('Väritä kortti, leikkaa irti ja anna lahjaksi · krapsik.ee/toolehed/fi', 39, 285.2, 3, { color: GREY })}
</svg>`];
}

const JOONISTA = ['Piirrä itsesi.', 'Piirrä lemmikkieläimesi.', 'Piirrä, mitä teit tänään.', 'Piirrä kotisi.', 'Piirrä ystäväsi.', 'Piirrä, mistä pidät.'];
function joonistaLeht(o, r) {
  const ul = pick(r, (TEEMA && TEEMA.joonista) || JOONISTA);
  let k = `<rect x="14" y="56" width="182" height="${o.vanus >= 5 ? 168 : 206}" rx="6" fill="#fff" stroke="${INK}" stroke-width="0.6"/>`;
  if (TEEMA) {
    const p = teemaPildid(r, 2, TUNDED);
    k += `<g class="o">${pilt(p[0], 18, 60, 16)}</g><g class="o">${pilt(p[1], 176, 60, 16)}</g>`;
  }
  if (o.vanus >= 5) {
    k += tekst('MITÄ PIIRSIT?', 14, 236, 4, { bold: true, color: GREEN, cls: 'c' });
    k += abijooned(14, 240, 182, 14) + abijooned(14, 256, 182, 14);
  }
  return [leht(o, 'Piirrä itse', ul, k)];
}

function maluLeht(o, r) {
  const [cols, rows] = o.vanus <= 3 ? [3, 4] : [4, 4];
  const n = (cols * rows) / 2;
  const pildid = teemaPildid(r, n, TUNDED.slice(1));
  const kaardid = shuffle(r, [...pildid, ...pildid]);
  const w = 186 / cols, h = 216 / rows, x0 = 12, y0 = 56;
  let k = '';
  kaardid.forEach((p, i) => {
    const x = x0 + (i % cols) * w, y = y0 + Math.floor(i / cols) * h;
    const sona = o.vanus >= 6, s = Math.min(w, h) - (sona ? 20 : 12);
    k += pilt(p, x + (w - s) / 2, y + (sona ? 5 : (h - s) / 2), s);
    if (sona) k += tekst(PILDID[p].sona, x + w / 2, y + h - 6, Math.min(5.4, (w - 6) / (PILDID[p].sona.length * 0.62)), { anchor: 'middle', bold: true });
  });
  k += loikeJooned(x0, y0, cols, rows, w, h);
  return [leht(o, 'Muistipeli', 'Leikkaa kortit irti. Käännä kuvapuoli alaspäin ja etsi parit.', k)];
}

function bingoLeht(o, r) {
  const n = o.vanus <= 4 ? 3 : 4;
  // Kõigil lastel sama pildikomplekt, kaart on igaühel oma.
  const ryhm = rng(hash('bingo|' + o.seeme + '|' + (TEEMA ? TEEMA.id : '') + '|' + o.vanus));
  const kogu = teemaPildid(ryhm, n * n + (n === 3 ? 3 : 4), TUNDED.slice(1));
  const kaart = shuffle(r, kogu).slice(0, n * n);
  const c = n === 3 ? 54 : 41, x0 = 105 - (n * c) / 2, y0 = 58;
  let k = '';
  kaart.forEach((p, i) => {
    const x = x0 + (i % n) * c, y = y0 + Math.floor(i / n) * c;
    if (n === 3 && i === 4) {
      k += `<image href="tegija/ikoon.png" x="${x + 8}" y="${y + 8}" width="${c - 16}" height="${c - 16}"/>`;
      return;
    }
    k += pilt(p, x + 6, y + 6, c - 12);
  });
  let d = '';
  for (let i = 0; i <= n; i++) d += `M${x0 + i * c} ${y0}V${y0 + n * c}M${x0} ${y0 + i * c}H${x0 + n * c}`;
  k += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="0.8"/>`;
  k += tekst('BINGO', 105, y0 + n * c + 15, 12, { anchor: 'middle', bold: true, color: ORANGE, cls: 'c', spacing: 2 });
  const yl = y0 + n * c + 25;
  k += tekst('OPETTAJALLE – PELISSÄ OVAT NÄMÄ KUVAT:', 14, yl, 3.2, { bold: true, color: GREY });
  kogu.forEach((p, i) => { k += pilt(p, 14 + i * 9.2, yl + 2.5, 8.4); });
  return [leht(o, 'Bingo', 'Opettaja sanoo kuvan nimen. Jos se on sinun kortillasi, peitä se. Täysi rivi – BINGO!', k)];
}

function sonakaardiLeht(o, r) {
  const pildid = tj(r, LOENDA.filter(k => [...PILDID[k].sona].length <= 9 && !TUNDED.includes(k))).slice(0, 8);
  const w = 93, h = 54, x0 = 12, y0 = 56;
  let k = '';
  pildid.forEach((p, i) => {
    const x = x0 + (i % 2) * w, y = y0 + Math.floor(i / 2) * h;
    k += pilt(p, x + 6, y + 8, 38);
    const t = PILDID[p].sona;
    k += tekst(t, x + 68, y + h / 2 + 3, Math.min(9, 44 / (t.length * 0.62)), { anchor: 'middle', bold: true });
  });
  k += loikeJooned(x0, y0, 2, 4, w, h);
  return [leht(o, 'Sanakortit', 'Leikkaa kortit irti. Lue sana ja katso kuvaa.', k)];
}

// Sorteeri: kaks kasti, all väljalõigatavad pildid.
const SORDID = [
  { a: 'HEDELMÄT', b: 'VIHANNEKSET', pa: ['oun', 'pirn', 'kirss', 'ploom', 'banaan', 'mustikas', 'maasikas', 'viinamari'], pb: ['porgand', 'tomat', 'kartul', 'kapsas', 'korvits', 'kurk'] },
  { a: 'KOTIELÄIMET', b: 'METSÄN ELÄIMET', pa: ['kass', 'koer', 'lehm', 'siga', 'lammas', 'kana'], pb: ['janes', 'karu', 'rebane', 'siil'] },
  { a: 'KULKUNEUVOT', b: 'ELÄIMET', pa: ['auto', 'lennuk', 'buss', 'rong', 'laev', 'jalgratas', 'paasteauto', 'rakett'], pb: ['kass', 'koer', 'lehm', 'janes', 'karu', 'siil', 'kana', 'lammas'] },
  { a: 'VAATTEET', b: 'RUOKA', pa: ['sokk', 'myts', 'lips', 'kindas', 'saabas', 'kiiver'], pb: ['muna', 'kukkel', 'tort', 'leib', 'piparkook', 'oun', 'banaan'] },
  { a: 'TALVI', b: 'KESÄ', pa: ['lumehelves', 'lumememm', 'kelk', 'kindas', 'myts'], pb: ['jaatis', 'tulp', 'paike', 'rukkilill', 'maasikas', 'lill'] },
  { a: 'LENTÄÄ', b: 'EI LENNÄ', pa: ['lind', 'lennuk', 'rakett', 'liblikas', 'ohupall', 'mesilane', 'lepatriinu'], pb: ['koer', 'kass', 'auto', 'buss', 'siil', 'lehm', 'maja'] },
  { a: 'VOI SYÖDÄ', b: 'EI VOI SYÖDÄ', pa: ['oun', 'leib', 'banaan', 'porgand', 'muna', 'tort', 'kukkel', 'juust', 'meepott'], pb: ['pall', 'auto', 'tool', 'sokk', 'pliiats', 'raamat', 'kell'] },
];

function sortLeht(o, r) {
  const sordid = SORDID.map(s => ({ ...s, pa: s.pa.filter(k => PILDID[k]), pb: s.pb.filter(k => PILDID[k]) }));
  const skoor = s => TEEMA ? [...s.pa, ...s.pb].filter(teemas).length : 0;
  const rt = rng(hash('sort|' + o.seeme + '|' + o.vanus));
  const omad = sordid.filter(s => skoor(s) >= 2).sort((x, y) => skoor(y) - skoor(x));
  const jarg = [...omad, ...shuffle(rt, sordid.filter(s => !omad.includes(s)))];
  let s = jarg[((o.lapseNr || 0) + (o.vahetus || 0)) % jarg.length];
  if (r() < 0.5) s = { a: s.b, b: s.a, pa: s.pb, pb: s.pa };
  const n = Math.min(o.vanus <= 3 ? 3 : o.vanus <= 5 ? 4 : 5, s.pa.length - 1, s.pb.length - 1);
  // Esimene pilt läheb kasti päisesse näidiseks, ülejäänud lõigatakse välja.
  const A = shuffle(r, s.pa), B = shuffle(r, s.pb.filter(k => !A.slice(0, n + 1).includes(k)));
  const naideA = A[0], naideB = B[0];
  const kaardid = shuffle(r, [...A.slice(1, n + 1), ...B.slice(1, n + 1)]);
  const sona = o.vanus >= 6;
  const w = n >= 5 ? 34 : 40, h = w;
  const cols = Math.ceil(kaardid.length / 2), rows = 2;
  const x0 = 105 - (cols * w) / 2, y0 = 272 - rows * h;
  let k = '';
  // Kastid
  const ky = 56, kh = y0 - 12 - ky;
  [[12, s.a, naideA, GREEN], [107, s.b, naideB, ORANGE]].forEach(([x, nimi, naide, varv]) => {
    k += `<rect x="${x}" y="${ky}" width="91" height="${kh}" rx="5" fill="#fff" stroke="${varv}" stroke-width="1" class="cs"/>`;
    k += `<g class="o">${pilt(naide, x + 4, ky + 3, 15)}</g>`;
    k += tekst(nimi, x + 22, ky + 13, Math.min(6.4, 66 / (nimi.length * 0.66)), { bold: true, color: varv, cls: 'c' });
    k += `<line x1="${x + 4}" y1="${ky + 21}" x2="${x + 87}" y2="${ky + 21}" stroke="${LIGHT}" stroke-width="0.4"/>`;
    // Kleepimiskohad
    const kc = 2, kr = Math.ceil(n / kc);
    const sy = ky + 25 + (kh - 28 - kr * (h + 2)) / 2;
    for (let i = 0; i < n; i++) {
      const rr = Math.floor(i / kc), vii = rr === kr - 1 && n % kc ? 1 : kc;
      const c = i % kc;
      const sx = x + 45.5 - (vii * (w + 2)) / 2 + c * (w + 2) + 1;
      k += `<rect x="${sx}" y="${sy + rr * (h + 2)}" width="${w}" height="${h}" rx="2" fill="none" stroke="${LIGHT}" stroke-width="0.5" stroke-dasharray="1.6 1.2"/>`;
    }
  });
  // Väljalõigatavad kaardid
  k += `<rect x="${x0}" y="${y0}" width="${cols * w}" height="${rows * h}" fill="#fff"/>`;
  k += tekst('LEIKKAA TÄSTÄ', 105, y0 - 4, 3.6, { anchor: 'middle', bold: true, color: GREY });
  kaardid.forEach((p, i) => {
    const x = x0 + (i % cols) * w, y = y0 + Math.floor(i / cols) * h;
    const ps = h - (sona ? 12 : 8);
    k += pilt(p, x + (w - ps) / 2, y + (sona ? 2.5 : 4), ps);
    if (sona) { const t = PILDID[p].sona; k += tekst(t, x + w / 2, y + h - 3.6, Math.min(4.6, (w - 4) / (t.length * 0.62)), { anchor: 'middle', bold: true }); }
  });
  k += loikeJooned(x0, y0, cols, rows, w, h);
  return [leht(o, 'Lajittele', 'Leikkaa kuvat irti ja liimaa oikeaan laatikkoon.', k)];
}

// --- Kes kus elab? / Kes mida sööb? -------------------------------------------
const SEOSED = {
  kuselab: { nimi: 'Kuka asuu missä?', ul: 'Yhdistä eläin viivalla sen kotiin.', paarid: [['karu', 'koobas'], ['rebane', 'urg'], ['lind', 'pesa'], ['kala', 'vesi'], ['koer', 'kuut'], ['lehm', 'laut'], ['mesilane', 'taru'], ['amblik', 'vork']] },
  midasoob: { nimi: 'Kuka syö mitä?', ul: 'Yhdistä eläin viivalla ruokaan, jota se syö.', paarid: [['janes', 'porgand'], ['koer', 'kont'], ['hiir', 'juust'], ['lehm', 'hein'], ['karu', 'meepott'], ['kass', 'kala'], ['lind', 'uss'], ['mesilane', 'lill']] },
};
function seosLeht(liik) {
  return (o, r) => {
    const S = SEOSED[liik];
    const m = { 2: 3, 3: 3, 4: 4, 5: 5, 6: 6 }[o.vanus];
    const paarid = shuffle(r, S.paarid.filter(([a, b]) => PILDID[a] && PILDID[b])).slice(0, m);
    // Paariline ei satu kunagi samale reale.
    let parem;
    for (let i = 0; i < 30; i++) { parem = shuffle(r, paarid.map(p => p[1])); if (parem.every((b, j) => b !== paarid[j][1])) break; }
    const sona = o.vanus >= 5, h = 210 / m;
    let k = '';
    const kaart = (p, x, y, s, varv) => {
      let t = `<rect x="${x}" y="${y}" width="62" height="${h - 5}" rx="5" fill="#fff" stroke="${varv}" stroke-width="0.7" class="cs"/>`;
      t += pilt(p, x + 31 - s / 2, sona ? y + 2.5 : y + (h - 5 - s) / 2, s);
      if (sona) t += tekst(PILDID[p].sona, x + 31, y + h - 8.5, Math.min(4.4, 54 / (PILDID[p].sona.length * 0.62)), { anchor: 'middle', bold: true });
      return t;
    };
    paarid.forEach(([a], i) => {
      const y = 56 + i * h, s = Math.min(sona ? 40 : 50, h - (sona ? 15 : 10));
      k += kaart(a, 14, y, s, GREEN);
      k += `<circle cx="82" cy="${y + (h - 5) / 2}" r="2.2" fill="${INK}"/>`;
    });
    parem.forEach((b, i) => {
      const y = 56 + i * h, s = Math.min(sona ? 40 : 50, h - (sona ? 15 : 10));
      k += `<circle cx="128" cy="${y + (h - 5) / 2}" r="2.2" fill="${INK}"/>`;
      k += kaart(b, 134, y, s, ORANGE);
    });
    return [leht(o, S.nimi, S.ul, k)];
  };
}

// --- Tere, maailm! – lipud ja tervitused ---------------------------------------
const V = { sinine: '#1565c0', tumesinine: '#002f6c', must: '#1d1d1b', valge: '#ffffff', punane: '#d52b1e', tumepunane: '#9e3039', kollane: '#fecb00', roheline: '#009246', oranz: '#ff883e' };
const RIIGID = {
  eesti: { nimi: 'VIRO', tere: 'TERE!', h: [['sinine', '#0072ce'], ['must'], ['valge']] },
  soome: { nimi: 'SUOMI', tere: 'HEI!', rist: ['valge', ['sinine', '#002f6c']] },
  rootsi: { nimi: 'RUOTSI', tere: 'HEJ!', rist: [['sinine', '#006aa7'], 'kollane'] },
  taani: { nimi: 'TANSKA', tere: 'HEJ!', rist: [['punane', '#c8102e'], 'valge'] },
  lati: { nimi: 'LATVIA', tere: 'SVEIKI!', h: [['punane', '#9e3039', 2], ['valge', null, 1], ['punane', '#9e3039', 2]] },
  leedu: { nimi: 'LIETTUA', tere: 'LABAS!', h: [['kollane', '#fdb913'], ['roheline', '#006a44'], ['punane', '#c1272d']] },
  ukraina: { nimi: 'UKRAINA', tere: 'PRYVIT!', h: [['sinine', '#0057b7'], ['kollane', '#ffd700']] },
  saksamaa: { nimi: 'SAKSA', tere: 'HALLO!', h: [['must'], ['punane', '#dd0000'], ['kollane', '#ffce00']] },
  prantsusmaa: { nimi: 'RANSKA', tere: 'BONJOUR!', v: [['sinine', '#0055a4'], ['valge'], ['punane', '#ef4135']] },
  itaalia: { nimi: 'ITALIA', tere: 'CIAO!', v: [['roheline', '#009246'], ['valge'], ['punane', '#ce2b37']] },
  hispaania: { nimi: 'ESPANJA', tere: 'HOLA!', h: [['punane', '#c60b1e', 1], ['kollane', '#ffc400', 2], ['punane', '#c60b1e', 1]] },
  inglismaa: { nimi: 'ENGLANTI', tere: 'HELLO!', kesk: ['valge', ['punane', '#ce1124']] },
  jaapan: { nimi: 'JAPANI', tere: 'KONNICHIWA!', ring: ['valge', ['punane', '#bc002d']] },
};
const VN = { sinine: 'sininen', tumesinine: 'tummansininen', must: 'musta', valge: 'valkoinen', punane: 'punainen', tumepunane: 'tummanpunainen', kollane: 'keltainen', roheline: 'vihreä', oranz: 'oranssi' };
const vn = (s) => VN[s] || s;
const vv = (x) => Array.isArray(x) ? { s: x[0], c: x[1] || V[x[0]], w: x[2] || 1 } : { s: x, c: V[x], w: 1 };
/** Lipp; [varv] = näidis värvides, muidu tühi lipp värvinimedega. */
function lipuPilt(id, x, y, w, h, varv) {
  const L = RIIGID[id];
  const tk = (sona, cx, cy, ruum) => varv ? '' : tekst(sona, cx, cy + 1.2, Math.min(3.4, ruum / (sona.length * 0.6)), { anchor: 'middle', color: GREY });
  const ala = (d, v) => `<path d="${d}" fill="${varv ? v.c : '#fff'}" stroke="${INK}" stroke-width="0.5" stroke-linejoin="round"/>`;
  let k = '';
  if (L.h || L.v) {
    const osad = (L.h || L.v).map(vv), kokku = osad.reduce((a, b) => a + b.w, 0);
    let pos = 0;
    for (const o of osad) {
      const a = pos / kokku, b = (pos + o.w) / kokku; pos += o.w;
      if (L.h) { k += ala(`M${x} ${y + a * h}H${x + w}V${y + b * h}H${x}Z`, o); k += tk(vn(o.s), x + w / 2, y + (a + b) / 2 * h, w - 4); }
      else { k += ala(`M${x + a * w} ${y}H${x + b * w}V${y + h}H${x + a * w}Z`, o); k += tk(vn(o.s), x + (a + b) / 2 * w, y + h / 2, (b - a) * w - 2); }
    }
  } else if (L.rist || L.kesk) {
    const [taust, rist] = (L.rist || L.kesk).map(vv), t = h * 0.2, cx = L.rist ? x + w * 0.36 : x + w / 2, cy = y + h / 2;
    k += ala(`M${x} ${y}H${x + w}V${y + h}H${x}Z`, taust);
    k += ala(`M${cx - t / 2} ${y}H${cx + t / 2}V${cy - t / 2}H${x + w}V${cy + t / 2}H${cx + t / 2}V${y + h}H${cx - t / 2}V${cy + t / 2}H${x}V${cy - t / 2}H${cx - t / 2}Z`, rist);
    k += tk(vn(taust.s), x + w * (L.rist ? 0.72 : 0.78), y + h * 0.22, w * 0.36) + tk(vn(rist.s), x + w * (L.rist ? 0.72 : 0.78), cy, w * 0.4);
  } else if (L.ring) {
    const [taust, ring] = L.ring.map(vv);
    k += ala(`M${x} ${y}H${x + w}V${y + h}H${x}Z`, taust);
    k += `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="${h * 0.3}" fill="${varv ? ring.c : '#fff'}" stroke="${INK}" stroke-width="0.5"/>`;
    k += tk(vn(ring.s), x + w / 2, y + h / 2, h * 0.55) + tk(vn(taust.s), x + w * 0.86, y + h * 0.16, w * 0.24);
  }
  return k;
}
function riigiLeht(o, r) {
  const n = { 2: 4, 3: 4, 4: 4, 5: 5, 6: 6 }[o.vanus];
  const lahedal = ['eesti', 'rootsi', 'taani', 'lati', 'ukraina'];
  const muud = Object.keys(RIIGID).filter(x => x !== 'soome' && !lahedal.includes(x));
  const riigid = ['soome', ...(o.vanus <= 4 ? shuffle(r, lahedal) : shuffle(r, [...lahedal, ...muud]))].slice(0, n);
  const h = 212 / n, mv = o.mv;
  let k = '';
  riigid.forEach((id, i) => {
    const L = RIIGID[id], y = 55 + i * h, fh = Math.min(34, h - 10), fw = fh * 1.5;
    k += `<rect x="12" y="${y}" width="186" height="${h - 4}" rx="5" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    let x = 18;
    const fy = y + (h - 4 - fh) / 2;
    if (!mv) {
      k += lipuPilt(id, x, fy + fh * 0.2, fw * 0.6, fh * 0.6, true);
      x += fw * 0.6 + 3;
      k += `<path d="M${x} ${fy + fh / 2}h6m-2.2 -2.2l2.2 2.2l-2.2 2.2" fill="none" stroke="${GREY}" stroke-width="0.6" stroke-linecap="round" stroke-linejoin="round"/>`;
      x += 10;
    }
    k += lipuPilt(id, x, fy, fw, fh, false);
    x += fw + 8;
    const cy = y + (h - 4) / 2;
    k += tekst(L.nimi, x, cy - 5, 4.2, { bold: true, color: GREEN, cls: 'c', spacing: 0.4 });
    const bw = 196 - x - 4, ts = Math.min(10, bw / (L.tere.length * 0.68), h * 0.3);
    k += `<rect x="${x}" y="${cy - 2}" width="${bw}" height="${ts * 1.5}" rx="${ts * 0.5}" fill="${CREAM}" stroke="${ORANGE}" stroke-width="0.6" class="hdr"/>`;
    k += tekst(L.tere, x + bw / 2, cy - 2 + ts * 1.12, ts, { anchor: 'middle', bold: true });
  });
  return [leht(o, 'Hei, maailma!', mv ? 'Väritä lippu. Sano hei tämän maan kielellä.' : 'Väritä lippu mallin mukaan. Sano hei tämän maan kielellä.', k)];
}

// --- Kataloog ----------------------------------------------------------------

// vanus: [noorim, vanim]; 2 = sõim (2–3 a), 3 = 3–4 a, 4 = 4–5 a, 5 = 5–6 a, 6 = eelkool (6–7 a)
const TOOLEHED = [
  { id: 'varvipilt', nimi: 'Väritä kuva', ryhm: 'Käden taidot ja värittäminen', kirjeldus: 'Yksi iso kuva väritettäväksi', vanus: [2, 4], teha: varviPiltLeht },
  { id: 'jooned', nimi: 'Näytä tie', ryhm: 'Käden taidot ja värittäminen', kirjeldus: 'Viivoja käden harjoitteluun', vanus: [2, 6], teha: jooneLeht },
  { id: 'kujundid', nimi: 'Muodot', ryhm: 'Käden taidot ja värittäminen', kirjeldus: 'Piirrä mallin mukaan ja väritä', vanus: [3, 6], teha: kujundiLeht },
  { id: 'ruudustik', nimi: 'Piirrä mallin mukaan', ryhm: 'Käden taidot ja värittäminen', kirjeldus: 'Väritä ruudut mallin mukaan', vanus: [5, 6], teha: ruudustikuLeht },
  { id: 'tapid', nimi: 'Yhdistä pisteet', ryhm: 'Käden taidot ja värittäminen', kirjeldus: 'Yhdistä numerot – tulee kuva', vanus: [3, 6], teha: tapiLeht },

  { id: 'paarid', nimi: 'Etsi parit', ryhm: 'Havainnointi ja ajattelu', kirjeldus: 'Yhdistä samanlaiset kuvat', vanus: [2, 6], teha: paarideLeht },
  { id: 'suurvaike', nimi: 'Iso ja pieni', ryhm: 'Havainnointi ja ajattelu', kirjeldus: 'Etsi suurin ja pienin', vanus: [2, 5], teha: suurVaikeLeht },
  { id: 'erinev', nimi: 'Etsi erilainen', ryhm: 'Havainnointi ja ajattelu', kirjeldus: 'Yksi kuva on erilainen', vanus: [3, 6], teha: erinevLeht },
  { id: 'kuselab', nimi: 'Kuka asuu missä?', ryhm: 'Havainnointi ja ajattelu', kirjeldus: 'Yhdistä eläin ja sen koti', vanus: [3, 6], teha: seosLeht('kuselab') },
  { id: 'midasoob', nimi: 'Kuka syö mitä?', ryhm: 'Havainnointi ja ajattelu', kirjeldus: 'Yhdistä eläin ja sen ruoka', vanus: [3, 6], teha: seosLeht('midasoob') },
  { id: 'vari', nimi: 'Etsi varjo', ryhm: 'Havainnointi ja ajattelu', kirjeldus: 'Mikä varjo kuuluu kuvalle?', vanus: [3, 6], teha: variLeht },
  { id: 'muster', nimi: 'Jatka sarjaa', ryhm: 'Havainnointi ja ajattelu', kirjeldus: 'Mitä tulee seuraavaksi?', vanus: [3, 6], teha: mustriLeht },
  { id: 'labyrint', nimi: 'Labyrintti', ryhm: 'Havainnointi ja ajattelu', kirjeldus: 'Auta Krapsikia terhon luo', vanus: [3, 6], teha: labyrindiLeht },

  { id: 'loenda', nimi: 'Laske ja kirjoita', ryhm: 'Numerot ja matematiikka', kirjeldus: 'Montako on? Kirjoita laatikkoon', vanus: [3, 6], teha: loendaLeht },
  { id: 'varvimitu', nimi: 'Väritä yhtä monta', ryhm: 'Numerot ja matematiikka', kirjeldus: 'Väritä niin monta kuin numero näyttää', vanus: [3, 6], teha: varviNiiMituLeht },
  { id: 'numbrid', nimi: 'Kirjoita numeroita', ryhm: 'Numerot ja matematiikka', kirjeldus: 'Valitut numerot ja pisteet', vajab: 'numbrid', vanus: [4, 6], teha: numbriteLeht },
  { id: 'uhenda', nimi: 'Yhdistä numero ja joukko', ryhm: 'Numerot ja matematiikka', kirjeldus: 'Numero ja joukko viivalla', vanus: [4, 6], teha: uhendaLeht },
  { id: 'vordle', nimi: 'Kummassa on enemmän?', ryhm: 'Numerot ja matematiikka', kirjeldus: 'Vertaile joukkoja', vanus: [4, 6], teha: vordleLeht },
  { id: 'liida', nimi: 'Yhteenlasku', ryhm: 'Numerot ja matematiikka', kirjeldus: 'Yhteenlasku kuvilla', vanus: [5, 6], teha: liidaLeht },
  { id: 'lahuta', nimi: 'Vähennyslasku', ryhm: 'Numerot ja matematiikka', kirjeldus: 'Montako jäi jäljelle?', vanus: [5, 6], teha: lahutaLeht },
  { id: 'kell', nimi: 'Paljonko kello on?', ryhm: 'Numerot ja matematiikka', kirjeldus: 'Tasatunnit kellossa', vanus: [6, 6], teha: kellaLeht },

  { id: 'nimi', nimi: 'Minun nimeni', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Lapsen oma nimi mallin mukaan kirjoitettavaksi', vajab: 'nimi', vanus: [4, 6], teha: nimeLeht, segatav: false },
  { id: 'haalik', nimi: 'Millä äänteellä alkaa?', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Kuva ja ensimmäinen äänne', vanus: [5, 6], teha: haalikuLeht },
  { id: 'silbid', nimi: 'Montako tavua?', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Taputa ja väritä ympyrät', vanus: [5, 6], teha: silpideLeht },
  { id: 'tahed', nimi: 'Kirjoita kirjaimia', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Valitut kirjaimet aloituspisteineen', vajab: 'tahed', vanus: [5, 6], teha: tahtedeLeht, segatav: false },
  { id: 'jaht', nimi: 'Kirjainjahti', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Etsi kirjaimet muiden joukosta', vajab: 'tahed', vanus: [5, 6], teha: tahejahiLeht },
  { id: 'varvisona', nimi: 'Väritä ja kirjoita', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Isot kuvat ja sanat', vanus: [5, 6], teha: varviJaKirjutaLeht },
  { id: 'sonad', nimi: 'Kirjoita sanoja', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Kuva ja sana kirjoitettavaksi', vanus: [6, 6], teha: sonadeLeht },
  { id: 'lugemine', nimi: 'Lue ja yhdistä', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Sana ja oikea kuva', vanus: [6, 6], teha: lugemiseLeht },
  { id: 'riigid', nimi: 'Hei, maailma!', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Väritä liput, sano hei eri kielillä', vanus: [3, 6], teha: riigiLeht },

  { id: 'joonista', nimi: 'Piirrä itse', ryhm: 'Käden taidot ja värittäminen', kirjeldus: 'Iso kehys ja teeman tehtävä', vanus: [2, 6], teha: joonistaLeht },
  { id: 'malu', nimi: 'Muistipeli', ryhm: 'Pelit (leikkaa irti)', kirjeldus: 'Parikortit leikattaviksi', vanus: [3, 6], teha: maluLeht },
  { id: 'bingo', nimi: 'Bingo', ryhm: 'Pelit (leikkaa irti)', kirjeldus: 'Jokaiselle lapselle oma bingokortti', vanus: [3, 6], teha: bingoLeht, alatiErinev: true },
  { id: 'sort', nimi: 'Lajittele', ryhm: 'Pelit (leikkaa irti)', kirjeldus: 'Leikkaa kuvat irti ja liimaa oikeaan ryhmään', vanus: [2, 6], teha: sortLeht },
  { id: 'sonakaardid', nimi: 'Sanakortit', ryhm: 'Pelit (leikkaa irti)', kirjeldus: 'Kuva ja sana seinälle tai peliin', vanus: [4, 6], teha: sonakaardiLeht },
  { id: 'kaart', nimi: 'Onnittelukortti', ryhm: 'Kortit ja palkitseminen', kirjeldus: 'Juhlapäivän kortti väritettäväksi', vanus: [2, 6], teha: kaardiLeht },
  { id: 'diplom', nimi: 'Diplomi', ryhm: 'Kortit ja palkitseminen', kirjeldus: 'Diplomi lapsen nimellä', vanus: [2, 6], teha: (o) => [diplomiLeht(o)], segatav: false },
];

const VANUSED = { 2: '2–3 v (pienet)', 3: '3–4 v', 4: '4–5 v', 5: '5–6 v', 6: '6–7 v (esikoulu)' };

/** Kõik lehed valitud lastele: [{ svg, laps, leht }]. */
function koostaLehed(seaded) {
  const lapsed = seaded.nimed.length ? seaded.nimed : Array(Math.max(1, seaded.koopiad || 1)).fill('');
  const valitud = TOOLEHED.filter(t => seaded.lehed.includes(t.id));
  const tase = seaded.vanus <= 3 ? 1 : seaded.vanus <= 5 ? 2 : 3;
  const tulemus = [];
  TEEMA = (typeof TEEMAD !== 'undefined' && TEEMAD.find(x => x.id === seaded.teema)) || null;
  const yks = (laps, li, t) => {
    const eri = seaded.erinevad || t.alatiErinev;
    const k = t.id + '|' + (eri ? li : 0), v = (seaded.vahetus || {})[k] || 0;
    const seed = hash(t.id + '|' + seaded.seeme + '|' + (eri ? li : 0) + (v ? '|v' + v : '') + (TEEMA ? '|' + TEEMA.id : ''));
    const o = { ...seaded, tase, nimi: seaded.nimiLehel ? laps : '', lapseNimi: laps, lapseNr: seaded.erinevad ? li : 0, vahetus: v };
    if (t.id === 'nimi' || t.id === 'diplom') o.nimi = laps;
    return t.teha(o, rng(seed)).map(svg => ({ svg, laps, leht: t.nimi, k, v, segatav: t.segatav !== false }));
  };
  if (seaded.jarjekord === 'leht') {
    for (const t of valitud) lapsed.forEach((laps, li) => tulemus.push(...yks(laps, li, t)));
  } else {
    lapsed.forEach((laps, li) => { for (const t of valitud) tulemus.push(...yks(laps, li, t)); });
  }
  return tulemus;
}
