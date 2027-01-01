// SUOMENKIELINEN VERSIO – tehty automaattisesti tiedostosta ../tegija/lehed2.js (build_fi.js). Älä muokkaa käsin.
// Krapsiku töölehtede tegija, teine osa (30.12.2026): uued ülesanded.
// Laaditakse pärast lehed.js. Kõik pildid on omajoonistatud (pildid*.js).

const SININE = '#2F6DB8', LILLA = '#8E5BB5', PUNANE = '#D8463B', TUMEROH = '#2E8A4C';
const RAAMID = [GREEN, ORANGE, SININE, LILLA, PUNANE, TUMEROH];

/** Lisab uued lehed kataloogi pärast lehte [peale]. */
function lisaLehed(peale, ...uued) {
  const i = TOOLEHED.findIndex(t => t.id === peale);
  TOOLEHED.splice(i < 0 ? TOOLEHED.length : i + 1, 0, ...uued);
}
/** Teksti murdmine ridadeks umbes [mark] tähemärgi kaupa. */
function murra(t, mark) {
  const read = []; let rida = '';
  for (const s of String(t).split(' ')) {
    if ((rida + ' ' + s).trim().length > mark && rida) { read.push(rida); rida = s; } else rida = (rida + ' ' + s).trim();
  }
  if (rida) read.push(rida);
  return read;
}
const tahti = (p) => [...PILDID[p].sona].length;
// Pildid, mille nime laps ilma abita ära tunneb (sõnaülesannete jaoks).
const SEGASED = ['loke', 'urb', 'helkur', 'kustuti', 'valk', 'piisk', 'noot', 'hein', 'urg', 'kuut', 'laut', 'vork', 'kont', 'tuli', 'gloobus', 'kannel', 'torn', 'eesti', 'vesi', 'koobas', 'planeet', 'kiri', 'mask', 'lips', 'kohver', 'meepott', 'prygikast', 'telefon', 'haamer', 'taru', 'leht', 'oks', 'kurb', 'roomus', 'vihane', 'yllatunud', 'redel', 'foor', 'kiiver', 'amber', 'hambahari', 'loik', 'kudu', 'nukk', 'idu', 'seeme', 'jahu', 'vili', 'karp', 'taldrik', 'mahe', 'munakoor', 'ounasyda', 'banaanikoor', 'piimapakk', 'klaaspurk', 'ajaleht', 'purk', 'tuul', 'poolpilv', 'aike', 'kulles', 'rovik'];
const selged = () => Object.keys(PILDID).filter(k => !SEGASED.includes(k));
/** Valib [list]-ist teema pildid eespool, kuid ainult selged. */
const tjSelged = (r, filter = () => true) => tj(r, selged().filter(filter));

// --- Mis ei sobi hulka? -----------------------------------------------------------
// ryhm: suurem rühm. Kerge leht võtab "võõra" teisest suuremast rühmast, raske lähedasest.
const HULGAD = {
  puuviljad: { ryhm: 'soodav', omast: 'hedelmät', pildid: ['oun', 'pirn', 'kirss', 'banaan', 'ploom', 'viinamari', 'mustikas', 'maasikas'] },
  koogiviljad: { ryhm: 'soodav', omast: 'vihannekset', pildid: ['porgand', 'tomat', 'kurk', 'kartul', 'kapsas', 'korvits'] },
  toit: { ryhm: 'soodav', pildid: ['leib', 'kukkel', 'muna', 'juust', 'tort', 'piparkook', 'komm'] },
  koduloomad: { ryhm: 'elus', omast: 'kotieläimet', pildid: ['kass', 'koer', 'lehm', 'siga', 'lammas', 'kana'] },
  metsloomad: { ryhm: 'elus', omast: 'metsän eläimet', pildid: ['janes', 'karu', 'rebane', 'siil', 'orav', 'poder', 'hunt', 'ilves'] },
  putukad: { ryhm: 'elus', omast: 'hyönteiset', pildid: ['liblikas', 'mesilane', 'lepatriinu', 'sipelgas', 'rohutirts'] },
  veeloomad: { ryhm: 'elus', pildid: ['kala', 'krabi', 'meritaht', 'haug', 'ahven', 'lest'] },
  soidukid: { ryhm: 'asi', omast: 'kulkuneuvot', pildid: ['auto', 'buss', 'rong', 'lennuk', 'laev', 'jalgratas', 'paasteauto', 'rakett'] },
  riided: { ryhm: 'asi', omast: 'vaatteet', pildid: ['sokk', 'myts', 'kindas', 'saabas', 'lips'] },
  kool: { ryhm: 'asi', pildid: ['pliiats', 'raamat', 'koolikott'] },
  muusika: { ryhm: 'asi', pildid: ['trumm', 'kannel', 'noot'] },
  lilled: { ryhm: 'loodus', omast: 'kukat', pildid: ['lill', 'tulp', 'rukkilill', 'sinilill', 'ulane', 'voilill', 'kullerkupp', 'maikelluke'] },
  puud: { ryhm: 'loodus', omast: 'puut', pildid: ['puu', 'kuusk', 'tamm', 'kask', 'mand', 'vaher', 'pihlakas'] },
  ilm: { ryhm: 'loodus', pildid: ['paike', 'pilv', 'vihm', 'vikerkaar', 'lumehelves'] },
  seened: { ryhm: 'loodus', omast: 'sienet', pildid: ['seen', 'kukeseen', 'puravik', 'riisikas'] },
};
const LAHEDASED = [['puuviljad', 'koogiviljad'], ['koduloomad', 'metsloomad'], ['lilled', 'puud'], ['metsloomad', 'veeloomad'], ['putukad', 'veeloomad'], ['kool', 'muusika'], ['seened', 'lilled']];
const hulk = (id) => HULGAD[id].pildid.filter(k => PILDID[k]);

function hulkLeht(o, r) {
  const m = o.vanus <= 3 ? 5 : 6;
  const raskeid = { 2: 0, 3: 0, 4: 1, 5: 3, 6: 4 }[o.vanus];
  const ids = Object.keys(HULGAD).filter(id => hulk(id).length >= 3);
  const kasutatud = new Set();
  const teemaSkoor = (id) => TEEMA ? hulk(id).filter(teemas).length : 0;
  const read = [];
  const jarjekord = [...shuffle(r, ids.filter(id => teemaSkoor(id) >= 2)), ...shuffle(r, ids.filter(id => teemaSkoor(id) < 2))];
  const raskeRead = new Set(shuffle(r, [...Array(m).keys()]).slice(0, raskeid));
  for (let i = 0, j = 0; i < m && j < 200; j++) {
    const a = jarjekord[j % jarjekord.length];
    const vabad = (id) => hulk(id).filter(k => !kasutatud.has(k));
    if (vabad(a).length < 3) continue;
    let b;
    if (raskeRead.has(i)) {
      const paar = shuffle(r, LAHEDASED.filter(p => p.includes(a))).find(p => vabad(p[0] === a ? p[1] : p[0]).length);
      if (paar) b = paar[0] === a ? paar[1] : paar[0];
    }
    if (!b) b = pick(r, ids.filter(id => HULGAD[id].ryhm !== HULGAD[a].ryhm && vabad(id).length));
    if (read.some(rr => rr.a === a)) continue;
    const kolm = (TEEMA ? tj(r, vabad(a)) : shuffle(r, vabad(a))).slice(0, 3);
    const voor = pick(r, vabad(b));
    [...kolm, voor].forEach(k => kasutatud.add(k));
    const pildid = shuffle(r, [...kolm, voor]);
    read.push({ a, pildid });
    i++;
  }
  const h = 210 / read.length;
  let k = '';
  read.forEach(({ pildid }, i) => {
    const y = 56 + i * h, s = Math.min(34, h - 7);
    k += `<rect x="12" y="${y + 1}" width="186" height="${h - 3}" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += tekst(String(i + 1), 17, y + h / 2 + 1.6, 4.4, { bold: true, color: GREEN, cls: 'c' });
    pildid.forEach((p, j) => { const cx = 36 + 21 + j * 42; k += pilt(p, cx - s / 2, y + (h - s) / 2 - 0.5, s); });
  });
  return [leht(o, 'Mikä ei kuulu joukkoon?', 'Ympyröi kuva, joka ei sovi muiden joukkoon. Kerro, miksi.', k)];
}

// --- Täida sõna -------------------------------------------------------------------
function taidaSonaLeht(o, r) {
  const noor = o.vanus <= 5;
  const maxP = noor ? 5 : 8, m = noor ? 8 : 10;
  const valik = tjSelged(r, k => tahti(k) >= 3 && tahti(k) <= maxP && /^[A-ZÄÖÅ]+$/.test(PILDID[k].sona)).slice(0, m);
  // Lisaküsimus: tee ring ümber kõigi ... (kui lehel on vähemalt 2 sama rühma ja 2 muud pilti).
  const kys = Object.entries(HULGAD).filter(([, H]) => H.omast).map(([id, H]) => [H, valik.filter(p => H.pildid.includes(p)).length]).filter(([, n]) => n >= 2 && n <= valik.length - 2);
  const lisa = kys.length ? pick(r, kys)[0] : null;
  const rows = m / 2, h = 212 / rows;
  let k = '';
  valik.forEach((p, i) => {
    const x = 12 + (i % 2) * 95, y = 56 + Math.floor(i / 2) * h;
    const t = [...PILDID[p].sona], n = t.length;
    const ps = Math.min(30, h - 8);
    k += `<rect x="${x}" y="${y + 1}" width="91" height="${h - 3}" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += pilt(p, x + 3, y + (h - ps) / 2, ps);
    const bs = Math.min(noor ? 11.5 : 9.5, (91 - ps - 8) / n);
    const bx = x + ps + 5 + ((91 - ps - 8) - bs * n) / 2, by = y + (h - bs) / 2;
    // Puuduvad tähed: noorematel 1–2, vanematel pool (esimene täht jääb alati alles).
    const kohad = noor ? shuffle(r, [...Array(n).keys()]).slice(0, n <= 4 ? 1 : 2) : shuffle(r, [...Array(n).keys()].slice(1)).slice(0, Math.ceil(n / 2));
    t.forEach((c, j) => {
      const tyhi = kohad.includes(j);
      k += `<rect x="${bx + j * bs}" y="${by}" width="${bs}" height="${bs}" rx="1.2" fill="#fff" stroke="${tyhi ? GREEN : GREY}" stroke-width="${tyhi ? 0.8 : 0.4}" class="${tyhi ? 'cs' : ''}"/>`;
      if (!tyhi) k += tekst(c, bx + j * bs + bs / 2, by + bs * 0.74, bs * 0.66, { bold: true, anchor: 'middle' });
    });
  });
  const ul = 'Kirjoita puuttuvat kirjaimet.' + (lisa ? ` Ympyröi kaikki ${lisa.omast}.` : '');
  return [leht(o, 'Täydennä sana', ul, k)];
}

// --- Arvuristik -----------------------------------------------------------------
function arvuristikLeht(o, r) {
  const noor = o.vanus <= 5;
  const max = noor ? 10 : 20, n = noor ? 4 : 6, ops = noor ? ['+'] : ['+', '−'];
  const calc = (a, op, b) => op === '+' ? a + b : a - b;
  // Rida/veerg: [lahter, lahter, tulemus, märk]
  const VORR = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8]];
  function ristik() {
    for (let katse = 0; katse < 2000; katse++) {
      const lo = noor ? 1 : 2, hi = noor ? 5 : 12;
      const a = rInt(r, lo, hi), b = rInt(r, lo, hi), d = rInt(r, lo, hi), e = rInt(r, lo, hi);
      const o1 = pick(r, ops), o2 = pick(r, ops), v1 = pick(r, ops), v2 = pick(r, ops);
      const c = calc(a, o1, b), f = calc(d, o2, e), g = calc(a, v1, d), h = calc(b, v2, e);
      if ([c, f, g, h].some(x => x < 0 || x > max)) continue;
      const lahendus = [];
      for (const o3 of ops) for (const v3 of ops) { const i1 = calc(g, o3, h); if (i1 === calc(c, v3, f) && i1 >= 0 && i1 <= max) lahendus.push([o3, v3, i1]); }
      if (!lahendus.length) continue;
      const [o3, v3, i] = pick(r, lahendus);
      const v = [a, b, c, d, e, f, g, h, i], op = [o1, o2, o3, v1, v2, v3];
      // Tühjad lahtrid: lapsel peab olema alati võrrand, kus on ainult üks tundmatu.
      const voimalik = noor ? [2, 5, 6, 7, 8] : [0, 1, 2, 3, 4, 5, 6, 7, 8];
      const mitu = noor ? rInt(r, 2, 3) : rInt(r, 4, 5);
      for (let k2 = 0; k2 < 40; k2++) {
        const tyhjad = shuffle(r, voimalik).slice(0, mitu);
        const teada = new Set([...Array(9).keys()].filter(x => !tyhjad.includes(x)));
        let muutus = true;
        while (muutus) { muutus = false; for (const vr of VORR) { const pole = vr.filter(x => !teada.has(x)); if (pole.length === 1) { teada.add(pole[0]); muutus = true; } } }
        if (teada.size === 9) return { v, op, tyhjad };
      }
    }
    return null;
  }
  const B = noor ? 17 : 13.5, G = noor ? 9 : 7;
  const W = 3 * B + 2 * G, P = 6, cols = 2, rowsN = n / cols;
  const FW = W + 2 * P, gapX = Math.min(24, 186 - cols * FW), gapY = Math.min(14, (214 - rowsN * FW) / Math.max(1, rowsN - 1));
  const sx = 12 + (186 - cols * FW - gapX) / 2;
  let k = '';
  for (let u = 0; u < n; u++) {
    const R = ristik();
    if (!R) continue;
    const fx = sx + (u % cols) * (FW + gapX), fy = 56 + Math.floor(u / cols) * (FW + gapY);
    const varv = RAAMID[u % RAAMID.length];
    k += `<rect x="${fx}" y="${fy}" width="${W + 2 * P}" height="${W + 2 * P}" rx="4" fill="none" stroke="${varv}" stroke-width="1.4" class="cs"/>`;
    const x0 = fx + P, y0 = fy + P, pos = (i) => [x0 + (i % 3) * (B + G), y0 + Math.floor(i / 3) * (B + G)];
    for (let i = 0; i < 9; i++) {
      const [x, y] = pos(i), tyhi = R.tyhjad.includes(i);
      k += `<rect x="${x}" y="${y}" width="${B}" height="${B}" rx="1.5" fill="${tyhi ? '#fff' : '#F1F5F3'}" stroke="${tyhi ? varv : INK}" stroke-width="${tyhi ? 0.9 : 0.45}" class="${tyhi ? 'cs' : ''}"/>`;
      if (!tyhi) k += tekst(String(R.v[i]), x + B / 2, y + B * 0.72, B * (R.v[i] > 9 ? 0.56 : 0.62), { bold: true, anchor: 'middle' });
    }
    const mark = (t, x, y) => tekst(t, x, y, B * 0.6, { bold: true, anchor: 'middle', color: INK });
    // Ridade märgid
    for (let rr = 0; rr < 3; rr++) {
      const [, y] = pos(rr * 3);
      k += mark(R.op[rr], x0 + B + G / 2, y + B * 0.7) + mark('=', x0 + 2 * B + G * 1.5, y + B * 0.7);
    }
    // Veergude märgid
    for (let cc = 0; cc < 3; cc++) {
      const [x] = pos(cc);
      k += mark(R.op[3 + cc], x + B / 2, y0 + B + G * 0.78) + mark('=', x + B / 2, y0 + 2 * B + G * 1.78);
    }
  }
  return [leht(o, 'Numeroristikko', noor ? 'Laske yhteen. Kirjoita vastaukset tyhjiin laatikoihin.' : 'Laske riveittäin ja sarakkeittain. Kirjoita puuttuvat luvut.', k)];
}

// --- Pildisudoku ------------------------------------------------------------------
function sudokuLahendusi(g, piir = 2) {
  let n = 0;
  const i = g.indexOf(-1);
  if (i < 0) return 1;
  const rr = Math.floor(i / 4), cc = i % 4, br = rr - rr % 2, bc = cc - cc % 2;
  for (let v = 0; v < 4 && n < piir; v++) {
    let ok = true;
    for (let j = 0; j < 4 && ok; j++) if (g[rr * 4 + j] === v || g[j * 4 + cc] === v) ok = false;
    for (let a = br; a < br + 2 && ok; a++) for (let b = bc; b < bc + 2; b++) if (g[a * 4 + b] === v) ok = false;
    if (!ok) continue;
    g[i] = v; n += sudokuLahendusi(g, piir - n); g[i] = -1;
  }
  return n;
}
function sudokuLeht(o, r) {
  const sym = shuffle(r, [0, 1, 2, 3]);
  const rida = shuffle(r, [0, 1]).concat(shuffle(r, [2, 3])), veerg = shuffle(r, [0, 1]).concat(shuffle(r, [2, 3]));
  const ribad = r() < 0.5, pinud = r() < 0.5, transp = r() < 0.5;
  const lah = [];
  for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
    let rr = rida[a], cc = veerg[b];
    if (ribad) rr = (rr + 2) % 4;
    if (pinud) cc = (cc + 2) % 4;
    if (transp) [rr, cc] = [cc, rr];
    lah.push(sym[((rr % 2) * 2 + Math.floor(rr / 2) + cc) % 4]);
  }
  const tyhjaks = { 2: 3, 3: 4, 4: 4, 5: 6, 6: 8 }[o.vanus];
  const g = [...lah], tyhjad = [];
  for (const i of shuffle(r, [...Array(16).keys()])) {
    if (tyhjad.length >= tyhjaks) break;
    const v = g[i]; g[i] = -1;
    if (sudokuLahendusi([...g]) === 1) tyhjad.push(i); else g[i] = v;
  }
  const alus = ['oun', 'kala', 'auto', 'lill', 'kass', 'pall', 'taht', 'seen', 'maja', 'syda', 'kuusk', 'liblikas', 'paike', 'janes', 'kirss', 'pirn', 'lind', 'konn'];
  const teemalt = TEEMA ? TEEMA.pildid.filter(k => PILDID[k] && selged().includes(k)) : [];
  const pildid = tj(r, [...new Set([...teemalt, ...alus])]).slice(0, 4);
  const c = 33, x0 = 105 - 2 * c, y0 = 58;
  let k = '';
  for (let i = 0; i < 16; i++) {
    const x = x0 + (i % 4) * c, y = y0 + Math.floor(i / 4) * c;
    k += `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="${tyhjad.includes(i) ? '#fff' : '#F6F8F7'}"/>`;
    if (!tyhjad.includes(i)) k += pilt(pildid[lah[i]], x + 4, y + 4, c - 8);
  }
  let d = '';
  for (let j = 0; j <= 4; j++) d += `M${x0 + j * c} ${y0}v${4 * c}M${x0} ${y0 + j * c}h${4 * c}`;
  k += `<path d="${d}" stroke="${GREY}" stroke-width="0.5" fill="none"/>`;
  k += `<path d="M${x0 + 2 * c} ${y0}v${4 * c}M${x0} ${y0 + 2 * c}h${4 * c}" stroke="${INK}" stroke-width="1.6"/>`;
  k += `<rect x="${x0}" y="${y0}" width="${4 * c}" height="${4 * c}" fill="none" stroke="${INK}" stroke-width="1.6" rx="1"/>`;
  // Välja lõigatavad pildid (täpselt need, mis puudu).
  const kaardid = shuffle(r, tyhjad.map(i => lah[i]));
  const w = 24, perRida = Math.min(kaardid.length, 6), rows = Math.ceil(kaardid.length / perRida);
  const ky = y0 + 4 * c + 22;
  k += tekst('LEIKKAA TÄSTÄ JA LIIMAA TYHJIIN RUUTUIHIN', 105, ky - 5, 3.4, { anchor: 'middle', bold: true, color: GREY });
  kaardid.forEach((v, i) => { const rr = Math.floor(i / perRida), nRida = Math.min(perRida, kaardid.length - rr * perRida); const x = 105 - (nRida * w) / 2 + (i % perRida) * w, y = ky + rr * w; k += pilt(pildid[v], x + 3, y + 3, w - 6); });
  for (let rr = 0; rr < rows; rr++) {
    const nRida = Math.min(perRida, kaardid.length - rr * perRida);
    k += loikeJooned(105 - (nRida * w) / 2, ky + rr * w, nRida, 1, w, w);
  }
  return [leht(o, 'Kuvasudoku', 'Jokaisella rivillä, sarakkeella ja paksureunaisessa ruudussa on jokainen kuva kerran.', k)];
}

// --- Arvumaja -------------------------------------------------------------------
/** Hele toon värvist (segatud valgega). */
function hele(hex, osa = 0.28) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(255 - (255 - v) * osa));
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
}
function arvumajaLeht(o, r) {
  const noor = o.vanus <= 5;
  const arvud = shuffle(r, noor ? [3, 4, 5, 6, 7] : [5, 6, 7, 8, 9, 10]).slice(0, noor ? 3 : 6).sort((a, b) => a - b);
  const majad = noor ? [...arvud, ...shuffle(r, [3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b)] : arvud;
  const W = 56, roof = 24, vahe = 14;
  const maxRead = [majad.slice(0, 3), majad.slice(3)].map(m => Math.max(...m) - 1);
  const rh = Math.min(13, (214 - 2 * roof - vahe) / (maxRead[0] + maxRead[1]));
  let k = '';
  majad.forEach((N, i) => {
    const x = 12 + (i % 3) * (W + 9);
    const y = i < 3 ? 56 : 56 + roof + maxRead[0] * rh + vahe;
    const varv = RAAMID[i % RAAMID.length];
    k += `<rect x="${x + W * 0.7}" y="${y + roof * 0.15}" width="6" height="${roof * 0.7}" fill="#fff" stroke="${INK}" stroke-width="0.6"/>`;
    k += `<path d="M${x - 3} ${y + roof}L${x + W / 2} ${y}L${x + W + 3} ${y + roof}Z" class="p" fill="${hele(varv)}" stroke="${INK}" stroke-width="0.7" stroke-linejoin="round"/>`;
    k += `<circle cx="${x + W / 2}" cy="${y + roof * 0.6}" r="7.2" fill="#fff" stroke="${INK}" stroke-width="0.6"/>`;
    k += tekst(String(N), x + W / 2, y + roof * 0.6 + 3, 8.4, { bold: true, anchor: 'middle' });
    let paarid = [...Array(N - 1).keys()].map(a => [a + 1, N - a - 1]);
    if (!noor) paarid = shuffle(r, paarid);
    paarid.forEach(([a, b], j) => {
      const yy = y + roof + j * rh, vasak = r() < 0.5;
      k += `<rect x="${x}" y="${yy}" width="${W / 2}" height="${rh}" fill="#fff" stroke="${INK}" stroke-width="0.5"/><rect x="${x + W / 2}" y="${yy}" width="${W / 2}" height="${rh}" fill="#fff" stroke="${INK}" stroke-width="0.5"/>`;
      k += tekst(String(vasak ? a : b), x + (vasak ? W / 4 : (3 * W) / 4), yy + rh * 0.72, rh * 0.62, { bold: true, anchor: 'middle' });
    });
    k += `<rect x="${x}" y="${y + roof}" width="${W}" height="${(N - 1) * rh}" fill="none" stroke="${INK}" stroke-width="0.9"/>`;
  });
  return [leht(o, 'Lukutalo', 'Kerroksen kaksi lukua ovat yhteensä katon luku. Kirjoita puuttuva luku.', k)];
}

// --- Pusle ----------------------------------------------------------------------
function pusleLeht(o, r) {
  const [cols, rows] = { 2: [2, 2], 3: [2, 2], 4: [3, 2], 5: [3, 3], 6: [4, 3] }[o.vanus];
  const nupud = o.vanus >= 5;
  const valik = tp(['oun', 'kass', 'maja', 'auto', 'kala', 'liblikas', 'janes', 'koer', 'lumememm', 'kuusk', 'rong', 'lennuk', 'siil', 'karu', 'lill', 'tort', 'rebane', 'lehm', 'laev', 'rakett']);
  const p = pick(r, valik.filter(k => !['lumehelves', 'kell', 'valk', 'piisk'].includes(k) && !TUNDED.includes(k)));
  const X = 20, Y = 56, S = 170;
  let k = `<rect x="${X}" y="${Y}" width="${S}" height="${S * 0.66}" class="p" fill="#dcefff"/><rect x="${X}" y="${Y + S * 0.66}" width="${S}" height="${S * 0.34}" class="p" fill="#d7ecc0"/>`;
  k += `<circle cx="${X + 22}" cy="${Y + 22}" r="11" class="p" fill="#ffd54f" stroke="${INK}" stroke-width="0.5"/>`;
  k += `<path d="M${X + 120} ${Y + 30}q6-9 14-4q8-8 15 1q8 1 6 8h-35q-6-2 0-5z" class="p" fill="#fff" stroke="${INK}" stroke-width="0.5"/>`;
  k += pilt(p, X + 22, Y + 26, 126, { joon: 2.4 });
  // Lõikejooned
  const cw = S / cols, ch = S / rows;
  const serv = (x1, y1, x2, y2, suund) => {
    if (!nupud) return `M${x1} ${y1}L${x2} ${y2}`;
    const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    const R = len * 0.11, a = len / 2 - R * 0.62, b = len / 2 + R * 0.62;
    return `M${x1} ${y1}L${(x1 + ux * a).toFixed(2)} ${(y1 + uy * a).toFixed(2)}A${R.toFixed(2)} ${R.toFixed(2)} 0 1 ${suund ? 1 : 0} ${(x1 + ux * b).toFixed(2)} ${(y1 + uy * b).toFixed(2)}L${x2} ${y2}`;
  };
  let d = '';
  for (let c = 1; c < cols; c++) for (let rr = 0; rr < rows; rr++) d += serv(X + c * cw, Y + rr * ch, X + c * cw, Y + (rr + 1) * ch, r() < 0.5);
  for (let rr = 1; rr < rows; rr++) for (let c = 0; c < cols; c++) d += serv(X + c * cw, Y + rr * ch, X + (c + 1) * cw, Y + rr * ch, r() < 0.5);
  k += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="0.7" stroke-dasharray="${nupud ? 'none' : '2.6 1.6'}"/>`;
  k += `<rect x="${X}" y="${Y}" width="${S}" height="${S}" fill="none" stroke="${INK}" stroke-width="0.9"/>`;
  k += tekst('✂', X - 1, Y - 1.5, 5, { color: GREY });
  // Juhend ja näidis
  const ty = Y + S + 14;
  ['1. Väritä kuva.', '2. Leikkaa viivoja pitkin palasiksi.', '3. Sekoita palat ja kokoa palapeli.'].forEach((t, i) => { k += tekst(t, 22, ty + 4 + i * 9, 5, { bold: i === 0 }); });
  k += `<rect x="156" y="${ty - 9}" width="34" height="34" rx="3" fill="#fff" stroke="${LIGHT}" stroke-width="0.5"/>` + pilt(p, 159, ty - 6, 28);
  k += tekst('MALLI', 173, ty + 30, 2.8, { anchor: 'middle', bold: true, color: GREY });
  return [leht(o, 'Palapeli', `Väritä, leikkaa ${cols * rows} palaksi ja kokoa.`, k)];
}

// --- Ruudupildid: peegelda ja värvi numbri järgi ------------------------------------
const RUUDUVARVID = {
  r: ['PUNAINEN', '#e53935'], o: ['ORANSSI', '#fb8c00'], y: ['KELTAINEN', '#fdd835'], g: ['VIHREÄ', '#43a047'], b: ['SININEN', '#1e88e5'],
  B: ['VAALEANSININEN', '#90caf9'], p: ['VAALEANPUNAINEN', '#f48fb1'], v: ['VIOLETTI', '#8e24aa'], k: ['RUSKEA', '#8d6e63'], n: ['MUSTA', '#37474f'], s: ['VAALEANRUSKEA', '#e6c79c'],
};
const RUUDUPILDID = {
  syda: ['..........', '.rr....rr.', 'rrrr..rrrr', 'rrrrrrrrrr', 'rrrrrrrrrr', '.rrrrrrrr.', '..rrrrrr..', '...rrrr...', '....rr....', '..........'],
  kuusk: ['....yy....', '....gg....', '...gggg...', '..gggggg..', '...gggg...', '..gggggg..', '.gggggggg.', 'gggggggggg', '....kk....', '....kk....'],
  maja: ['....rr....', '...rrrr...', '..rrrrrr..', '.rrrrrrrr.', 'rrrrrrrrrr', '.yyyyyyyy.', '.yBByyBBy.', '.yBByyBBy.', '.yyykkyyy.', '.yyykkyyy.'],
  seen: ['...rrrr...', '.rrrrrrrr.', 'rrwrrrrwrr', 'rrrrwwrrrr', 'rrrrrrrrrr', '...ssss...', '...ssss...', '...ssss...', '..ssssss..', '..........'],
  liblikas: ['..........', 'vv......vv', 'vvv.nn.vvv', 'vvvvnnvvvv', '.vvpnnpvv.', '..vvnnvv..', '.vvvnnvvv.', 'vvvvnnvvvv', 'vvv.nn.vvv', '.v......v.'],
  lill: ['...pppp...', '..pppppp..', '.ppyyyypp.', '.ppyyyypp.', '..pppppp..', '...pppp...', '....gg....', '.gg.gg.gg.', '..gggggg..', '....gg....'],
  paike: ['y...yy...y', '.y..yy..y.', '...yyyy...', '.yyyyyyyy.', 'yyyyooyyyy', 'yyyyooyyyy', '.yyyyyyyy.', '...yyyy...', '.y..yy..y.', 'y...yy...y'],
  rakett: ['....rr....', '...rrrr...', '...bbbb...', '...bBBb...', '...bBBb...', '...bbbb...', '..rbbbbr..', '.rrbbbbrr.', '.rr.oo.rr.', '....oo....'],
  kass: ['.o......o.', '.oo....oo.', '.oooooooo.', 'oonoooonoo', 'oooooooooo', 'oooonnoooo', '.oooooooo.', '..oooooo..', '..........', '..........'],
  kroon: ['..........', 'y...yy...y', 'yy..yy..yy', 'yyy.yy.yyy', 'yyyyyyyyyy', 'yyryyyyryy', 'yyyyyyyyyy', '.yyyyyyyy.', '..........', '..........'],
  lepatriinu: ['....nn....', '...nnnn...', '..rrnnrr..', '.rrrnnrrr.', '.rnrnnrnr.', '.rrrnnrrr.', '.rnrnnrnr.', '.rrrnnrrr.', '..rrnnrr..', '...n..n...'],
  konn: ['.gg....gg.', 'gngg..ggng', 'gggggggggg', 'gggggggggg', 'grrrrrrrrg', '.gggggggg.', '..gggggg..', '.gg....gg.', 'gg......gg', '..........'],
};
const RUUDUNIMED = { syda: 'SYDÄN', kuusk: 'KUUSI', maja: 'TALO', seen: 'SIENI', liblikas: 'PERHONEN', lill: 'KUKKA', paike: 'AURINKO', rakett: 'RAKETTI', kass: 'KISSA', kroon: 'KRUUNU', lepatriinu: 'LEPPÄKERTTU', konn: 'SAMMAKKO' };
function ruudupildid(r) {
  // Teema pildid eespool.
  const ids = Object.keys(RUUDUPILDID);
  return [...shuffle(r, ids.filter(teemas)), ...shuffle(r, ids.filter(k => !teemas(k)))];
}

function peegelLeht(o, r) {
  const ids = ruudupildid(r).slice(0, 2);
  const c = 9.2, n = 10, x0 = 105 - (n * c) / 2;
  let k = '';
  ids.forEach((id, u) => {
    const y0 = 60 + u * 106, P = RUUDUPILDID[id];
    for (let rr = 0; rr < n; rr++) for (let cc = 0; cc < n; cc++) {
      const ch = P[rr][cc], vasak = cc < n / 2, tais = vasak && ch !== '.' && ch !== 'w';
      k += `<rect x="${x0 + cc * c}" y="${y0 + rr * c}" width="${c}" height="${c}" fill="${tais ? RUUDUVARVID[ch][1] : '#fff'}" class="${tais ? 'g' : ''}" stroke="${GREY}" stroke-width="0.35"/>`;
    }
    k += `<line x1="105" y1="${y0 - 4}" x2="105" y2="${y0 + n * c + 4}" stroke="${ORANGE}" stroke-width="1" stroke-dasharray="2.4 1.6" class="cs"/>`;
    k += `<rect x="${x0}" y="${y0}" width="${n * c}" height="${n * c}" fill="none" stroke="${INK}" stroke-width="0.7"/>`;
  });
  return [leht(o, 'Peilikuva', 'Väritä oikealle puolelle samat ruudut kuin peilissä.', k)];
}

function numbriVarvLeht(o, r) {
  const noor = o.vanus <= 4;
  const id = ruudupildid(r)[0], P = RUUDUPILDID[id];
  // Taust saab vanematel ka oma numbri (helesinine), noorematel jääb valgeks.
  const varvid = [...new Set(P.join('').split('').filter(ch => ch !== '.' && ch !== 'w'))];
  const taust = noor ? null : ['B', 'y', 'p', 'g'].find(ch => !varvid.includes(ch));
  const koik = taust ? [...varvid, taust] : varvid;
  const nr = Object.fromEntries(koik.map((ch, i) => [ch, i + 1]));
  const n = 10, c = noor ? 16 : 15, x0 = 105 - (n * c) / 2, y0 = 58;
  let k = '';
  for (let rr = 0; rr < n; rr++) for (let cc = 0; cc < n; cc++) {
    let ch = P[rr][cc];
    if (ch === '.' && taust) ch = taust;
    const x = x0 + cc * c, y = y0 + rr * c;
    k += `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="#fff" stroke="${GREY}" stroke-width="0.35"/>`;
    if (nr[ch]) k += tekst(String(nr[ch]), x + c / 2, y + c * 0.66, c * 0.42, { anchor: 'middle', color: '#7d8a86' });
  }
  k += `<rect x="${x0}" y="${y0}" width="${n * c}" height="${n * c}" fill="none" stroke="${INK}" stroke-width="0.7"/>`;
  // Värvide võti
  const ky = y0 + n * c + 10, kw = 186 / Math.min(koik.length, 4);
  koik.forEach((ch, i) => {
    const x = 12 + (i % 4) * kw, y = ky + Math.floor(i / 4) * 15;
    k += tekst(String(i + 1), x + 4, y + 8.2, 7, { bold: true, anchor: 'middle' });
    k += `<rect x="${x + 9}" y="${y}" width="11" height="11" rx="2" class="p" fill="${RUUDUVARVID[ch][1]}" stroke="${INK}" stroke-width="0.5"/>`;
    k += tekst(RUUDUVARVID[ch][0], x + 23, y + 7.8, Math.min(4.6, (kw - 25) / (RUUDUVARVID[ch][0].length * 0.6)), { bold: true });
  });
  return [leht(o, 'Numeroväritys', 'Väritä jokainen ruutu sen numeron värillä. Mikä kuva tulee?', k)];
}

// --- Sõnarägastik ------------------------------------------------------------------
const TAITETAHED = 'AAAAIIIITTTEEENNNSSSLLLOOKKUUÄÄMMVVRRJHYPDÖ';
function ragLeht(o, r) {
  const noor = o.vanus <= 5;
  const n = noor ? 6 : 8, mitu = noor ? 4 : 7;
  const sobivad = tjSelged(r, k => tahti(k) >= 3 && tahti(k) <= n && /^[A-ZÄÖÅ]+$/.test(PILDID[k].sona));
  let parim = null;
  for (let katse = 0; katse < 30 && !parim; katse++) {
    const g = [...Array(n * n)].fill('');
    const pandud = [];
    for (const p of sobivad) {
      if (pandud.length >= mitu) break;
      const t = [...PILDID[p].sona];
      if (pandud.some(q => q.t.join('') === t.join(''))) continue;
      for (let j = 0; j < 60; j++) {
        const alla = !noor && r() < 0.45;
        const rr = rInt(r, 0, alla ? n - t.length : n - 1), cc = rInt(r, 0, alla ? n - 1 : n - t.length);
        const kohad = t.map((_, i) => alla ? (rr + i) * n + cc : rr * n + cc + i);
        if (kohad.every((x, i) => g[x] === '' || g[x] === t[i]) && kohad.some((x) => g[x] === '') ) {
          kohad.forEach((x, i) => { g[x] = t[i]; });
          pandud.push({ p, t, kohad });
          break;
        }
      }
    }
    if (pandud.length >= mitu) parim = { g, pandud };
  }
  if (!parim) return [];
  const { g, pandud } = parim;
  for (let i = 0; i < g.length; i++) if (!g[i]) g[i] = pick(r, [...TAITETAHED]);
  const c = noor ? 16 : 13.5, x0 = 105 - (n * c) / 2, y0 = 58;
  let k = `<rect x="${x0 - 2}" y="${y0 - 2}" width="${n * c + 4}" height="${n * c + 4}" rx="3" fill="${CREAM}" class="hdr"/>`;
  g.forEach((ch, i) => {
    const x = x0 + (i % n) * c, y = y0 + Math.floor(i / n) * c;
    k += `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="#fff" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += tekst(ch, x + c / 2, y + c * 0.7, c * 0.58, { bold: true, anchor: 'middle' });
  });
  k += `<rect x="${x0}" y="${y0}" width="${n * c}" height="${n * c}" fill="none" stroke="${INK}" stroke-width="0.7"/>`;
  const ly = y0 + n * c + 14;
  k += tekst(noor ? 'ETSI NÄMÄ SANAT:' : 'ETSI NÄMÄ SANAT. NE OVAT RIVEILLÄ JA SARAKKEISSA:', 14, ly - 3, 3.6, { bold: true, color: GREEN, cls: 'c' });
  const w = Math.min(46, 186 / Math.ceil(pandud.length / (pandud.length > 4 ? 2 : 1))), perRida = Math.floor(186 / w);
  pandud.forEach(({ p }, i) => {
    const x = 12 + (i % perRida) * w + (186 - Math.min(pandud.length, perRida) * w) / 2, y = ly + Math.floor(i / perRida) * 34;
    k += pilt(p, x + w / 2 - 11, y, 22);
    const t = PILDID[p].sona;
    k += tekst(t, x + w / 2, y + 28, Math.min(4.6, (w - 4) / (t.length * 0.66)), { bold: true, anchor: 'middle' });
  });
  return [leht(o, 'Sanaetsintä', 'Etsi sanat ruudukosta ja väritä ne. Piirrä löytyneen kuvan päälle rasti.', k)];
}

// --- Peidetud sõna -----------------------------------------------------------------
const SALASONAD = ['KISSA', 'KALA', 'TALO', 'PALLO', 'TALVI', 'KESÄ', 'KEVÄT', 'YSTÄVÄ', 'ÄITI', 'ISÄ', 'KAKKU', 'KUKKA', 'KOULU', 'LUMI', 'AURINKO', 'KOTI', 'PUU', 'MUNA', 'AUTO', 'TÄHTI', 'SYDÄN', 'MARJA', 'HUNAJA', 'RUUSU', 'KUUSI', 'JOULU', 'LAHJA', 'LINTU', 'SIENI', 'LAULU', 'ILO', 'HIENO'];
function peidetudLeht(o, r) {
  const noor = o.vanus <= 5;
  const tahega = {};
  for (const k of selged()) { const t = [...PILDID[k].sona][0]; if (tahti(k) <= 8 && /^[A-ZÄÖÅ]+$/.test(PILDID[k].sona)) (tahega[t] = tahega[t] || []).push(k); }
  const kas = (sona) => {
    const v = new Set(), list = [];
    for (const t of [...sona]) {
      const voi = (tahega[t] || []).filter(k => !v.has(k) && PILDID[k].sona !== sona);
      if (!voi.length) return null;
      const p = tj(r, voi)[0]; v.add(p); list.push(p);
    }
    return list;
  };
  // Teema pildi sõna on parim salasõna (pärast saab selle joonistada).
  const teemaSonad = TEEMA ? shuffle(r, TEEMA.pildid.filter(k => PILDID[k] && selged().includes(k) && tahti(k) >= 3 && tahti(k) <= 6).map(k => PILDID[k].sona)) : [];
  const kandidaadid = [...teemaSonad, ...shuffle(r, SALASONAD)].filter(s => [...s].length >= 3 && [...s].length <= 6);
  let sala = null, read = null;
  for (const s of kandidaadid) { const l = kas(s); if (l) { sala = s; read = l; break; } }
  if (!sala) return [];
  const L = read.length, maxLen = Math.max(...read.map(tahti));
  const h = Math.min(30, 150 / L), bs = Math.min(12, h - 4, (186 - 46) / maxLen);
  const bx = 52;
  let k = '';
  read.forEach((p, i) => {
    const y = 56 + i * h, ps = h - 4;
    k += pilt(p, 20, y + 2, ps);
    const t = [...PILDID[p].sona];
    t.forEach((c, j) => {
      const x = bx + j * bs, by = y + (h - bs) / 2;
      const esimene = j === 0;
      k += `<rect x="${x}" y="${by}" width="${bs}" height="${bs}" rx="1" class="${esimene ? 'p' : ''}" fill="${esimene ? '#FDE2C6' : '#fff'}" stroke="${esimene ? ORANGE : GREY}" stroke-width="${esimene ? 0.9 : 0.4}"/>`;
      if (noor && !esimene) k += tekst(c, x + bs / 2, by + bs * 0.74, bs * 0.64, { bold: true, anchor: 'middle', color: GREY });
    });
  });
  const sy = 56 + L * h + 12;
  k += tekst('SALASANA:', 20, sy + 9, 6, { bold: true, color: ORANGE, cls: 'c' });
  for (let j = 0; j < L; j++) k += `<rect x="${62 + j * 14}" y="${sy}" width="13" height="13" rx="1.5" class="p" fill="#FDE2C6" stroke="${ORANGE}" stroke-width="0.9"/>`;
  const jy = sy + 20;
  if (272 - jy > 30) {
    k += `<rect x="20" y="${jy}" width="170" height="${270 - jy}" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.5"/>`;
    k += tekst('PIIRRÄ TÄHÄN SALASANA', 105, jy + 7, 3.4, { anchor: 'middle', bold: true, color: GREY });
  }
  return [leht(o, 'Piilosana', noor ? 'Kirjoita ensimmäinen äänne oranssiin laatikkoon. Lue salasana.' : 'Kirjoita sanat. Oranssit kirjaimet muodostavat salasanan.', k)];
}

// --- Plakat ja suured sõnakaardid ---------------------------------------------------
function plakatiPildid() {
  const ok = (k) => !TUNDED.includes(k) && !['eesti', 'vesi', 'piisk', 'valk', 'urg', 'noot'].includes(k);
  return TEEMA ? TEEMA.pildid.filter(k => PILDID[k] && ok(k)) : selged().filter(ok);
}
function paljasLeht(o, k, jalus) {
  return `<svg class="leht${o.mv ? ' bw' : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">
  <rect width="210" height="297" fill="#fff"/>${k}
  <image href="tegija/ikoon.png" x="10" y="279" width="9" height="9"/>
  ${tekst('Krapsik', 21, 285.4, 4.2, { bold: true, color: GREEN, cls: 'c' })}
  ${tekst(jalus, 39, 285.2, 3, { color: GREY })}
</svg>`;
}
function plakatLeht(o, r) {
  const list = plakatiPildid();
  const p = list[((o.lapseNr || 0) + (o.vahetus || 0) + Math.floor(r() * 0)) % list.length];
  const varv = RAAMID[(list.indexOf(p)) % RAAMID.length];
  let k = `<rect x="10" y="10" width="190" height="262" rx="10" fill="none" stroke="${varv}" stroke-width="2.4" class="cs"/>`;
  if (TEEMA) k += tekst((TEEMA.lyhi || TEEMA.nimi).toLocaleUpperCase('fi'), 105, 26, 5, { anchor: 'middle', bold: true, color: varv, cls: 'c', spacing: 0.8 });
  k += (o.mv ? '<g class="o">' : '<g>') + pilt(p, 30, 38, 150, { joon: 2 }) + '</g>';
  const t = PILDID[p].sona;
  k += tekst(t, 105, 250, Math.min(36, 176 / (tahti(p) * 0.68)), { anchor: 'middle', bold: true });
  return [paljasLeht(o, k, 'Juliste seinälle · krapsik.ee/toolehed/fi')];
}
function suuredKaardidLeht(o, r) {
  const list = plakatiPildid();
  const i0 = (((o.lapseNr || 0) + (o.vahetus || 0)) * 2) % list.length;
  const kaks = [list[i0], list[(i0 + 1) % list.length]];
  let k = '';
  kaks.forEach((p, i) => {
    const y = 12 + i * 133;
    k += `<rect x="12" y="${y}" width="186" height="127" rx="6" fill="#fff" stroke="${RAAMID[(i0 + i) % RAAMID.length]}" stroke-width="1.6" class="cs"/>`;
    k += pilt(p, 20, y + 10, 104, { joon: 2.4 });
    const t = PILDID[p].sona;
    k += tekst(t, 160, y + 72, Math.min(20, 66 / (tahti(p) * 0.66)), { anchor: 'middle', bold: true });
  });
  k += `<line x1="8" y1="142" x2="202" y2="142" stroke="${GREY}" stroke-width="0.4" stroke-dasharray="2.4 1.6"/>` + tekst('✂', 8, 140.6, 4, { color: GREY });
  return [paljasLeht(o, k, 'Isot sanakortit · leikkaa kahtia · krapsik.ee/toolehed/fi')];
}

// --- Kataloogi lisamine ----------------------------------------------------------
lisaLehed('ruudustik', { id: 'peegel', nimi: 'Peilikuva', ryhm: 'Käden taidot ja värittäminen', kirjeldus: 'Väritä kuvan toinen puoli', vanus: [5, 6], teha: peegelLeht, uus: true });
lisaLehed('tapid', { id: 'numbrivarv', nimi: 'Väritä numeroiden mukaan', ryhm: 'Käden taidot ja värittäminen', kirjeldus: 'Numero kertoo värin – tulee kuva', vanus: [4, 6], teha: numbriVarvLeht, uus: true });
lisaLehed('erinev', { id: 'hulk', nimi: 'Mikä ei kuulu joukkoon?', ryhm: 'Havainnointi ja ajattelu', kirjeldus: 'Yksi kuva on toisesta ryhmästä', vanus: [3, 6], teha: hulkLeht, uus: true });
lisaLehed('muster', { id: 'sudoku', nimi: 'Kuvasudoku', ryhm: 'Havainnointi ja ajattelu', kirjeldus: 'Jokainen kuva joka rivillä kerran', vanus: [4, 6], teha: sudokuLeht, uus: true });
lisaLehed('lahuta', { id: 'arvumaja', nimi: 'Lukutalo', ryhm: 'Numerot ja matematiikka', kirjeldus: 'Luvun hajotelma: 5 = 2 + 3', vanus: [5, 6], teha: arvumajaLeht, uus: true },
  { id: 'arvuristik', nimi: 'Numeroristikko', ryhm: 'Numerot ja matematiikka', kirjeldus: 'Laske riveillä ja sarakkeissa', vanus: [5, 6], teha: arvuristikLeht, uus: true });
lisaLehed('sonad', { id: 'taidasona', nimi: 'Täydennä sana', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Kirjoita puuttuvat kirjaimet', vanus: [5, 6], teha: taidaSonaLeht, uus: true },
  { id: 'peidetud', nimi: 'Piilosana', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Ensimmäiset kirjaimet muodostavat salasanan', vanus: [5, 6], teha: peidetudLeht, uus: true },
  { id: 'rag', nimi: 'Sanaetsintä', ryhm: 'Kirjaimet ja kieli', kirjeldus: 'Etsi sanat kirjainten joukosta', vanus: [5, 6], teha: ragLeht, uus: true });
lisaLehed('sonakaardid', { id: 'pusle', nimi: 'Palapeli', ryhm: 'Pelit (leikkaa irti)', kirjeldus: 'Väritä, leikkaa palasiksi, kokoa', vanus: [3, 6], teha: pusleLeht, uus: true });
lisaLehed('diplom', { id: 'plakat', nimi: 'Juliste', ryhm: 'Kortit ja julisteet', kirjeldus: 'Yksi iso kuva ja sana seinälle', vanus: [2, 6], teha: plakatLeht, uus: true },
  { id: 'suurkaardid', nimi: 'Isot sanakortit', ryhm: 'Kortit ja julisteet', kirjeldus: 'Kaksi isoa kuvakorttia sivulla', vanus: [2, 6], teha: suuredKaardidLeht, uus: true });

// Vana rühma nimi uueks.
for (const t of TOOLEHED) if (t.ryhm === 'Kortit ja palkitseminen') t.ryhm = 'Kortit ja julisteet';
