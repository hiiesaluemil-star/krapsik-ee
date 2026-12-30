'use strict';
// Krapsiku rühmamängud: pildipakid, tegevused ja viis mängu (loto, memoriin, bingo, doomino, liikumistäring).

const PAKID = {
  koduloomad: { nimi: 'Koduloomad', ik: '🐄', pildid: ['kass', 'koer', 'lehm', 'siga', 'lammas', 'kana', 'tibu', 'hiir'] },
  metsloomad: { nimi: 'Metsloomad', ik: '🦊', pildid: ['janes', 'karu', 'rebane', 'siil', 'orav', 'poder', 'hunt', 'ilves'] },
  pisi: { nimi: 'Putukad ja pisiloomad', ik: '🐞', pildid: ['liblikas', 'mesilane', 'lepatriinu', 'sipelgas', 'rohutirts', 'amblik', 'uss', 'rovik'] },
  vesi: { nimi: 'Vee-elukad', ik: '🐟', pildid: ['kala', 'krabi', 'meritaht', 'haug', 'ahven', 'lest', 'konn', 'kulles'] },
  puuviljad: { nimi: 'Puuviljad ja marjad', ik: '🍎', pildid: ['oun', 'pirn', 'kirss', 'banaan', 'ploom', 'viinamari', 'mustikas', 'maasikas'] },
  koogiviljad: { nimi: 'Köögiviljad', ik: '🥕', pildid: ['porgand', 'tomat', 'kurk', 'kartul', 'kapsas', 'korvits'] },
  toit: { nimi: 'Toit', ik: '🍞', pildid: ['leib', 'kukkel', 'muna', 'juust', 'tort', 'piparkook', 'komm', 'jaatis', 'meepott'] },
  soidukid: { nimi: 'Sõidukid', ik: '🚗', pildid: ['auto', 'buss', 'rong', 'lennuk', 'laev', 'jalgratas', 'paasteauto', 'rakett'] },
  riided: { nimi: 'Riided', ik: '🧦', pildid: ['sokk', 'myts', 'kindas', 'saabas', 'lips', 'kiiver'] },
  ilm: { nimi: 'Ilm ja taevas', ik: '🌦️', pildid: ['paike', 'pilv', 'vihm', 'vikerkaar', 'lumehelves', 'kuu', 'taht', 'valk', 'planeet'] },
  lilled: { nimi: 'Lilled', ik: '🌷', pildid: ['lill', 'tulp', 'rukkilill', 'sinilill', 'ulane', 'voilill', 'kullerkupp', 'maikelluke'] },
  puud: { nimi: 'Puud ja mets', ik: '🌲', pildid: ['puu', 'kuusk', 'tamm', 'kask', 'mand', 'vaher', 'pihlakas', 'seen', 'kukeseen', 'puravik', 'kabi', 'toru', 'leht'] },
  asjad: { nimi: 'Asjad kodus', ik: '🏠', pildid: ['maja', 'uks', 'tool', 'kell', 'vihmavari', 'amber', 'redel', 'telefon', 'kohver', 'haamer', 'hambahari', 'seep'] },
  mangud: { nimi: 'Mänguasjad ja muusika', ik: '🎈', pildid: ['pall', 'ohupall', 'trumm', 'kannel', 'noot', 'kelk', 'nukk'] },
  kool: { nimi: 'Kool', ik: '✏️', pildid: ['koolikott', 'pliiats', 'raamat', 'kiri', 'gloobus', 'kell'] },
  keha: { nimi: 'Keha', ik: '👂', pildid: ['silm', 'korv', 'nina', 'suu', 'kasi', 'jalg', 'hammas'] },
  tunded: { nimi: 'Tunded', ik: '🙂', pildid: ['roomus', 'kurb', 'vihane', 'yllatunud'] },
  ametid: { nimi: 'Ametid', ik: '👩‍🚒', pildid: ['kokk', 'arst', 'politseinik', 'paastja', 'ehitaja'] },
  talv: { nimi: 'Talv ja jõulud', ik: '🎄', pildid: ['kuusk', 'kink', 'kuunal', 'piparkook', 'komm', 'lumememm', 'kelk', 'kindas', 'lumehelves', 'taht', 'myts'] },
  eesti: { nimi: 'Eesti', ik: '🇪🇪', pildid: ['lipp', 'rukkilill', 'lind', 'torn', 'kannel', 'eesti'] },
};
// Väike nukk ei ole pildikogus; jäta välja kõik, mida pole.
for (const p of Object.values(PAKID)) p.pildid = p.pildid.filter(k => PILDID[k]);

const TEGEVUSED = {
  janes: { pilt: 'janes', t: 'HÜPPA NAGU JÄNES' },
  konn: { pilt: 'konn', t: 'HÜPPA KÜKKIS NAGU KONN' },
  karu: { pilt: 'karu', t: 'KÕNNI NAGU KARU' },
  lind: { pilt: 'lind', t: 'LEHVITA TIIBU NAGU LIND' },
  siil: { pilt: 'siil', t: 'TÕMBA END KERRA NAGU SIIL' },
  liblikas: { pilt: 'liblikas', t: 'LENDA NAGU LIBLIKAS' },
  uss: { pilt: 'uss', t: 'ROOMA NAGU USS' },
  kass: { pilt: 'kass', t: 'SIRUTA END NAGU KASS' },
  hiir: { pilt: 'hiir', t: 'HIILI VAIKSELT NAGU HIIR' },
  rebane: { pilt: 'rebane', t: 'LUURA NAGU REBANE' },
  koer: { pilt: 'koer', t: 'LIPUTA SABA NAGU KOER' },
  kana: { pilt: 'kana', t: 'NOKI TERI NAGU KANA' },
  kala: { pilt: 'kala', t: 'UJU NAGU KALA' },
  mesilane: { pilt: 'mesilane', t: 'SURISE NAGU MESILANE' },
  poder: { pilt: 'poder', t: 'ASTU UHKELT NAGU PÕDER' },
  puu: { pilt: 'puu', t: 'KÕIGU NAGU PUU TUULES' },
  lumehelves: { pilt: 'lumehelves', t: 'KEERLE NAGU LUMEHELVES' },
  pall: { pilt: 'pall', t: 'PÕRKA NAGU PALL' },
  lennuk: { pilt: 'lennuk', t: 'LENDA NAGU LENNUK' },
  rong: { pilt: 'rong', t: 'SÕIDA NAGU RONG' },
};
const TEGEVUS_ALG = ['janes', 'konn', 'karu', 'lind', 'siil', 'liblikas'];

const SOBIVUSED = {
  sama: { nimi: 'Sama pilt', A: 'pilt', B: 'pilt' },
  vari: { nimi: 'Pilt ja vari', A: 'pilt', B: 'vari' },
  sona: { nimi: 'Pilt ja sõna', A: 'pilt', B: 'sona' },
  haalik: { nimi: 'Pilt ja esimene häälik', A: 'pilt', B: 'haalik' },
  kogus: { nimi: 'Mitu pilti ja number', A: 'kogus', B: 'number', arv: true },
  tapid: { nimi: 'Täpid ja number', A: 'tapid', B: 'number', arv: true },
};
const esimene = (k) => [...PILDID[k].sona][0];

// --- Lehe raam ----------------------------------------------------------------------
/**
 * A4 leht. [loika]: väljalõigatavate kaartide leht (väike päis, ilma nimeta).
 * Sisu ala: mängulehel y 40…262, lõikelehel y 17…262 (ilma juhendita kuni 280).
 */
function mLeht(o, { pealkiri, alam = '', nimi = null, juhend = '', loika = false }, keha) {
  const c = KUJUNDUSED[o.kuj].tume, bg = o.kuj === 'puhas' ? '#F1F4F3' : KUJUNDUSED[o.kuj].hele;
  let p = '';
  if (loika) {
    p += tekst('✂  LÕIKA VÄLJA · ' + pealkiri.toLocaleUpperCase('et') + (alam ? ' · ' + alam.toLocaleUpperCase('et') : ''), 12, 12.6, 3.1, { bold: true, color: GREY, spacing: 0.3 });
  } else {
    p += `<rect class="hdr p" x="10" y="9" width="190" height="27" rx="5" fill="${bg}"/>`;
    p += `<circle cx="24" cy="22.5" r="11.2" fill="#fff" stroke="${c}" stroke-width="0.6" class="cs"/>` + tegelane(o.teg, o.ri, 13.2, 11.4, 21.6);
    p += tekst(o.silt || 'KRAPSIKU RÜHMAMÄNG', 39, 18, 3.1, { bold: true, color: c, cls: 'c', spacing: 0.5 });
    const pk = pealkiri.toLocaleUpperCase('et') + (alam ? ' · ' + alam.toLocaleUpperCase('et') : '');
    const maxW = nimi !== null ? 84 : 150;
    p += tekst(pk, 39, 30.4, Math.min(8, 8 * maxW / Math.max(1, laius(pk, 8, true))), { bold: true });
    if (nimi !== null) {
      p += tekst('NIMI', 130, 17, 2.8, { bold: true, color: c, cls: 'c', spacing: 0.4 });
      p += `<rect x="129" y="19" width="67" height="13" rx="2.5" fill="#fff" stroke="${LINE}" stroke-width="0.4"/>`;
      if (nimi) p += tekst(nimi, 132, 28.6, Math.min(7, 7 * 60 / Math.max(1, laius(nimi, 7, true))), { bold: true });
    }
  }
  if (juhend) {
    const rr = murra(juhend, 150, 3.4);
    p += `<rect class="hdr p" x="10" y="265" width="190" height="${rr.length > 2 ? 17 : 14}" rx="3" fill="${bg}"/>`;
    p += tekst('KUIDAS MÄNGIDA', 14, 270.4, 2.9, { bold: true, color: c, cls: 'c', spacing: 0.3 });
    rr.slice(0, 3).forEach((r, i) => { p += tekst(r, 45, 270.4 + i * 4.4, 3.4); });
  }
  return `<svg class="leht${o.mv ? ' bw' : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">
  <rect width="210" height="297" fill="#fff"/>${defs(o.kuj)}
  ${p}${keha}
  ${joon(10, 285, 200, 285, LINE, 0.3)}
  ${tekst('Krapsik – mängi ja õpi', 10, 290.6, 3, { color: HALL2 })}
  ${tekst('krapsik.ee', 200, 290.6, 3, { color: HALL2, anchor: 'end' })}
</svg>`;
}

/** Kaardid lõikelehtedele: [kaardid] = [{ joonista(x, y, w, h) }]. Tagastab lehtede SVG-de keha. */
function loikeLehed(kaardid, cw, ch, y1first, { tagus = null } = {}) {
  const y0 = 17, cols = Math.max(1, Math.floor(190 / cw));
  const lehed = [];
  let i = 0, nr = 0;
  while (i < kaardid.length) {
    const y1 = nr === 0 ? y1first : 280;
    const rows = Math.max(1, Math.floor((y1 - y0) / ch)), per = cols * rows;
    const osa = kaardid.slice(i, i + per);
    const x0 = 105 - cols * cw / 2;
    const tee = (peegel) => {
      let k = '';
      osa.forEach((kk, j) => {
        let col = j % cols; const row = Math.floor(j / cols);
        if (peegel) col = cols - 1 - col;
        k += (peegel ? tagus : kk.joonista)(x0 + col * cw + 1.5, y0 + row * ch + 1.5, cw - 3, ch - 3, j);
      });
      const lines = [], nah = new Set();
      const viiv = (x1, y1, x2, y2) => { const key = [x1, y1, x2, y2].map(f2).join(','); if (nah.has(key)) return; nah.add(key); lines.push(joon(x1, y1, x2, y2, GREY, 0.25, ' stroke-dasharray="2 1.5"')); };
      osa.forEach((_, j) => {
        let col = j % cols; const row = Math.floor(j / cols);
        if (peegel) col = cols - 1 - col;
        const x = x0 + col * cw, y = y0 + row * ch;
        viiv(x, y, x + cw, y); viiv(x, y + ch, x + cw, y + ch); viiv(x, y, x, y + ch); viiv(x + cw, y, x + cw, y + ch);
      });
      return lines.join('') + k;
    };
    lehed.push({ keha: tee(false), nr });
    if (tagus) lehed.push({ keha: tee(true), nr, tagus: true });
    i += per; nr++;
  }
  return lehed;
}

// --- Kaardi pool: üks pool kaardist või ruudust ------------------------------------------
function pool(tyyp, it, b, o) {
  const { x, y, w, h } = b, m = Math.min(w, h), cx = x + w / 2, cy = y + h / 2;
  if (tyyp === 'pilt') { const s = m * 0.84; return stiilPilt(it.k, cx - s / 2, cy - s / 2, s, o.stiil); }
  if (tyyp === 'vari') { const s = m * 0.84; return stiilPilt(it.k, cx - s / 2, cy - s / 2, s, 'siluett'); }
  if (tyyp === 'sona') { const t = PILDID[it.k].sona, sz = Math.min(h * 0.3, h * 0.3 * w * 0.86 / laius(t, h * 0.3, true)); return tekst(t, cx, cy + sz * 0.36, sz, { bold: true, anchor: 'middle' }); }
  if (tyyp === 'sonaPilt') { const s = Math.min(w * 0.7, h * 0.62); const t = PILDID[it.k].sona, sz = Math.min(h * 0.17, h * 0.17 * w * 0.86 / laius(t, h * 0.17, true)); return stiilPilt(it.k, cx - s / 2, y + h * 0.05, s, o.stiil) + tekst(t, cx, y + h * 0.9, sz, { bold: true, anchor: 'middle' }); }
  if (tyyp === 'haalik') { const t = it.t || esimene(it.k), sz = h * 0.66; return tekst(t, cx, cy + sz * 0.35, sz, { bold: true, anchor: 'middle', color: tvarv(t), cls: 'c' }); }
  if (tyyp === 'tahtPilt') { const t = it.t, s = Math.min(w * 0.46, h * 0.72), sz = Math.min(h * 0.5, w * 0.42); return tekst(t, x + w * 0.28, cy + sz * 0.35, sz, { bold: true, anchor: 'middle', color: tvarv(t), cls: 'c' }) + (it.k ? stiilPilt(it.k, x + w * 0.52, cy - s / 2, s, o.stiil) : ''); }
  if (tyyp === 'kogus') return kogus(it.k, it.n, x + w * 0.06, y + h * 0.06, w * 0.88, h * 0.88, o.stiil);
  if (tyyp === 'tapid') return taplid(it.n, x + w * 0.08, y + h * 0.08, w * 0.84, h * 0.84, INK);
  if (tyyp === 'number') { const sz = h * 0.62; return tekst(String(it.n), cx, cy + sz * 0.35, sz, { bold: true, anchor: 'middle' }); }
  if (tyyp === 'numberTapid') { const sz = h * 0.42; return tekst(String(it.n), cx, y + h * 0.48, sz, { bold: true, anchor: 'middle' }) + taplid(it.n, x + w * 0.15, y + h * 0.56, w * 0.7, h * 0.36, INK); }
  return '';
}
/** Kaart: kujunduse raam + sisu. */
function kaardike(tyyp, it, x, y, w, h, o, i) {
  const k = kaart(x, y, w, h, o.kuj, i);
  return k.alla + pool(tyyp, it, k.sisu, o) + k.peale;
}

// --- Abi: esemete valik ---------------------------------------------------------------------
function piltideValik(o, sob) {
  let p = [...o.pool];
  if (sob === 'haalik') {
    const nah = new Set();
    p = p.filter(k => { const t = esimene(k); if (!TAHED.includes(t) || nah.has(t)) return false; nah.add(t); return true; });
  }
  return p;
}
function arvud(o, mitu, r) {
  const kuni = o.sd.kuni || 10, list = Array.from({ length: kuni }, (_, i) => i + 1);
  return shuffle(r, list).slice(0, mitu);
}
const loendus = (o) => o.pool.length ? o.pool : ['oun'];

// --- Memoriin -------------------------------------------------------------------------------
const MEMO_SUURUS = { suur: 62, kesk: 47, vaike: 37.5 };
function memoriin(o) {
  const sob = SOBIVUSED[o.sd.sobivus], r = rng(o.seed);
  let items, teade = '';
  if (sob.arv) {
    const n = Math.min(o.sd.paare, o.sd.kuni || 10);
    if (n < o.sd.paare) teade = `Arvud 1–${o.sd.kuni}: paare saab olla ${n}.`;
    const L = loendus(o);
    items = arvud(o, n, r).sort((a, b) => a - b).map((n2, i) => ({ n: n2, k: L[i % L.length] }));
  } else {
    const p = shuffle(r, piltideValik(o, o.sd.sobivus));
    if (p.length < 2) return { lehed: [], teade: 'Vali vähemalt 2 pilti.' };
    if (p.length < o.sd.paare) teade = (o.sd.sobivus === 'haalik' ? `Eri häälikuga algavaid pilte on ${p.length}` : `Pilte on valitud ${p.length}`) + `, seega tuli ${p.length} paari. Lisa pilte, kui tahad rohkem.`;
    items = p.slice(0, o.sd.paare).map(k => ({ k }));
  }
  const c = MEMO_SUURUS[o.sd.suurus];
  const kaardid = [];
  items.forEach((it, i) => {
    kaardid.push({ joonista: (x, y, w, h) => kaardike(sob.A, it, x, y, w, h, o, i) });
    kaardid.push({ joonista: (x, y, w, h) => kaardike(sob.B, it, x, y, w, h, o, i) });
  });
  const juhend = 'Pange kaardid pildiga alla. Mängija keerab kaks kaarti. Kui need sobivad kokku, saab ta paari endale. Kui ei sobi, keerab ta need tagasi ja järgmine proovib.' + (o.sd.tagus ? ' Kahepoolne printimine: keera pika serva kaudu.' : '');
  const tg = o.sd.tagus ? (x, y, w, h, j) => tagakylg(x, y, w, h, o.kuj, o.teg, o.ri, j) : null;
  const lehed = [];
  for (let k = 0; k < o.komplekte; k++) {
    loikeLehed(kaardid, c, c, 262, { tagus: tg }).forEach(l => lehed.push({
      svg: mLeht(o, { pealkiri: 'Memoriin', alam: l.tagus ? 'tagakülg' : sob.nimi, loika: true, juhend: l.nr === 0 && !l.tagus ? juhend : '' }, l.keha),
      silt: 'Memoriin' + (l.tagus ? ' · tagakülg' : '') + (o.komplekte > 1 ? ` · komplekt ${k + 1}` : ''),
    }));
  }
  return { lehed, teade };
}

// --- Loto -------------------------------------------------------------------------------------
const LOTO = { 4: [2, 2, 84], 6: [2, 3, 66], 9: [3, 3, 58], 12: [3, 4, 50], 16: [4, 4, 44] };
function loto(o) {
  const sob = SOBIVUSED[o.sd.sobivus], r = rng(o.seed);
  const [cols, rows, c] = LOTO[o.sd.ruudud], n = cols * rows;
  let koik;
  if (sob.arv) {
    const kuni = Math.max(o.sd.kuni || 10, n), L = loendus(o);
    koik = Array.from({ length: kuni }, (_, i) => ({ n: i + 1, k: L[i % L.length] }));
  } else koik = piltideValik(o, o.sd.sobivus).map(k => ({ k }));
  if (koik.length < n) return { lehed: [], teade: o.sd.sobivus === 'haalik' ? `Tahvlil on ${n} ruutu, aga eri häälikuga algavaid pilte on ${koik.length} (iga häälik saab tahvlil olla üks kord). Lisa pilte või vali väiksem tahvel.` : `Tahvlil on ${n} ruutu, aga pilte on valitud ${koik.length}. Lisa veel ${n - koik.length} pilti või vali väiksem tahvel.` };
  const mangijad = o.nimed.length ? o.nimed : Array.from({ length: o.mangijad }, () => '');
  const sega = shuffle(r, koik);
  const tahvlid = mangijad.map((nimi, b) => {
    const valik = [];
    for (let j = 0; valik.length < n; j++) { const it = sega[(b * n + j) % sega.length]; if (!valik.includes(it)) valik.push(it); }
    return { nimi, ruudud: shuffle(rng(o.seed + 31 * b + 7), valik) };
  });
  const lehed = [];
  const juhend = 'Kaardid on pakis pildiga allapoole. Võta kaart ja näita teistele. Kelle tahvlil on sobiv ruut, see katab selle kaardiga. Kes saab esimesena tahvli täis, hüüab: LOTO!';
  const W = cols * c, H = rows * c, x0 = 105 - W / 2, y0 = 40 + (222 - H) / 2;
  tahvlid.forEach((t, b) => {
    const raam = tahvliRaam(x0 - 9, y0 - 9, W + 18, H + 18, o.kuj, b);
    let k = raam.alla;
    t.ruudud.forEach((it, j) => {
      const x = x0 + (j % cols) * c, y = y0 + Math.floor(j / cols) * c;
      k += `<rect x="${f2(x + 1.5)}" y="${f2(y + 1.5)}" width="${f2(c - 3)}" height="${f2(c - 3)}" rx="${f2(c * 0.07)}" fill="#fff" stroke="${kujVarv(o.kuj, b)}" stroke-width="0.5" class="cs"/>`;
      k += pool(sob.B, it, { x: x + 1.5, y: y + 1.5, w: c - 3, h: c - 3 }, o);
    });
    k += raam.peale;
    lehed.push({ svg: mLeht(o, { pealkiri: 'Loto', alam: sob.nimi, nimi: t.nimi, juhend: b === 0 ? juhend : '' }, k), silt: 'Loto · tahvel ' + (b + 1) + (t.nimi ? ' · ' + t.nimi : '') });
  });
  let kaardiItems = [];
  if (o.sd.kaardid === 'yks') { const nah = new Set(); for (const t of tahvlid) for (const it of t.ruudud) if (!nah.has(it)) { nah.add(it); kaardiItems.push(it); } }
  else kaardiItems = tahvlid.flatMap(t => t.ruudud);
  const kaardid = kaardiItems.map((it, i) => ({ joonista: (x, y, w, h) => kaardike(sob.A, it, x, y, w, h, o, i) }));
  const tg = o.sd.tagus ? (x, y, w, h, j) => tagakylg(x, y, w, h, o.kuj, o.teg, o.ri, j) : null;
  loikeLehed(kaardid, c, c, 280, { tagus: tg }).forEach(l => lehed.push({ svg: mLeht(o, { pealkiri: 'Loto kaardid', alam: l.tagus ? 'tagakülg' : '', loika: true }, l.keha), silt: 'Loto kaardid' + (l.tagus ? ' · tagakülg' : '') }));
  return { lehed, teade: '' };
}

// --- Bingo -----------------------------------------------------------------------------------
const BINGO_SISU = {
  pildid: { nimi: 'Pildid', tahvel: 'pilt', kaart: 'pilt' },
  sonad: { nimi: 'Sõnad', tahvel: 'sona', kaart: 'sonaPilt' },
  tahed: { nimi: 'Tähed', tahvel: 'haalik', kaart: 'tahtPilt' },
  numbrid: { nimi: 'Numbrid', tahvel: 'number', kaart: 'numberTapid' },
  tapid: { nimi: 'Täpid', tahvel: 'tapid', kaart: 'number' },
};
function bingoItems(o) {
  const sisu = o.sd.sisu;
  if (sisu === 'tahed') {
    const pildiga = {};
    for (const k of [...o.pool, ...Object.keys(PILDID).filter(k => !SEGASED_RM.includes(k)), ...Object.keys(PILDID)]) { const t = esimene(k); if (!pildiga[t]) pildiga[t] = k; }
    return TAHED.map(t => ({ t, k: pildiga[t] }));
  }
  if (sisu === 'numbrid') return Array.from({ length: o.sd.kuni === 20 ? 20 : 10 }, (_, i) => ({ n: i + 1 }));
  if (sisu === 'tapid') return Array.from({ length: 10 }, (_, i) => ({ n: i + 1 }));
  return o.pool.map(k => ({ k }));
}
const SEGASED_RM = ['loke', 'urb', 'valk', 'piisk', 'noot', 'hein', 'urg', 'kuut', 'laut', 'vork', 'kont', 'tuli', 'eesti', 'vesi', 'koobas', 'kiri', 'mask', 'kohver', 'meepott', 'prygikast', 'taru', 'redel', 'foor', 'amber', 'loik', 'kudu', 'idu', 'seeme', 'jahu', 'karp', 'taldrik', 'mahe', 'munakoor', 'ounasyda', 'banaanikoor', 'piimapakk', 'klaaspurk', 'ajaleht', 'purk', 'tuul', 'poolpilv', 'aike', 'rovik', 'helkur', 'kustuti', 'gloobus', 'kannel', 'torn', 'planeet', 'lips', 'telefon', 'haamer', 'leht', 'oks', 'nool', 'kurb', 'vihane', 'yllatunud', 'roomus', 'kiiver', 'hambahari', 'nukk', 'kulles', 'klaaspudel', 'pudel', 'urb'];
function bingo(o) {
  const S = BINGO_SISU[o.sd.sisu], r = rng(o.seed);
  const n = o.sd.ruudud, cols = Math.round(Math.sqrt(n)), vaba = o.sd.vaba && cols % 2 === 1, vaja = n - (vaba ? 1 : 0);
  const koik = bingoItems(o);
  if (koik.length < vaja) return { lehed: [], teade: `Tahvlil on ${vaja} ruutu, aga valikus on ${koik.length}. ` + (o.sd.sisu === 'numbrid' ? 'Vali numbrid kuni 20 või väiksem tahvel.' : ['pildid', 'sonad'].includes(o.sd.sisu) ? 'Lisa pilte (veel ' + (vaja - koik.length) + ') või vali väiksem tahvel.' : 'Vali väiksem tahvel.') };
  const mangijad = o.nimed.length ? o.nimed : Array.from({ length: o.mangijad }, () => '');
  const c = { 3: 58, 4: 44, 5: 35 }[cols], W = cols * c, x0 = 105 - W / 2, y0 = 40 + (222 - W) / 2;
  const lehed = [];
  const juhend = 'Õpetaja tõmbab kaardi ja ütleb selle välja. Kellel on see tahvlil, katab ruudu nööbi või kiviga. Kes saab täis rea püsti, pikali või risti, hüüab: BINGO!';
  mangijad.forEach((nimi, b) => {
    const valik = shuffle(rng(o.seed + 97 * b + 3), koik).slice(0, vaja);
    const raam = tahvliRaam(x0 - 9, y0 - 9, W + 18, W + 18, o.kuj, b);
    let k = raam.alla, j2 = 0;
    for (let j = 0; j < n; j++) {
      const x = x0 + (j % cols) * c, y = y0 + Math.floor(j / cols) * c, b2 = { x: x + 1.5, y: y + 1.5, w: c - 3, h: c - 3 };
      k += `<rect x="${f2(b2.x)}" y="${f2(b2.y)}" width="${f2(b2.w)}" height="${f2(b2.h)}" rx="${f2(c * 0.07)}" fill="#fff" stroke="${kujVarv(o.kuj, b)}" stroke-width="0.5" class="cs"/>`;
      if (vaba && j === (n - 1) / 2) {
        k += `<rect x="${f2(b2.x)}" y="${f2(b2.y)}" width="${f2(b2.w)}" height="${f2(b2.h)}" rx="${f2(c * 0.07)}" fill="${kujHele(o.kuj, b)}" class="p"/>`;
        k += tegelane(o.teg, o.ri, b2.x + b2.w * 0.14, b2.y + b2.h * 0.02, b2.w * 0.72) + tekst('VABA', b2.x + b2.w / 2, b2.y + b2.h * 0.92, b2.h * 0.15, { bold: true, anchor: 'middle', color: kujVarv(o.kuj, b), cls: 'c' });
      } else k += pool(S.tahvel, valik[j2++], b2, o);
    }
    k += raam.peale;
    lehed.push({ svg: mLeht(o, { pealkiri: 'Bingo', alam: S.nimi, nimi, juhend: b === 0 ? juhend : '' }, k), silt: 'Bingo · tahvel ' + (b + 1) + (nimi ? ' · ' + nimi : '') });
  });
  // Õpetaja leht: kõik, mida välja hõigata, linnukesega.
  const cc = koik.length > 20 ? 5 : 4, rr = Math.ceil(koik.length / cc), cw = 190 / cc, ch = Math.min(46, 222 / rr);
  let k = '';
  koik.forEach((it, j) => {
    const x = 10 + (j % cc) * cw, y = 42 + Math.floor(j / cc) * ch;
    k += `<rect x="${f2(x + 1.5)}" y="${f2(y + 1.5)}" width="${f2(cw - 3)}" height="${f2(ch - 3)}" rx="3" fill="#fff" stroke="${LINE}" stroke-width="0.4"/>`;
    k += `<circle cx="${f2(x + cw - 7)}" cy="${f2(y + 7)}" r="3" fill="#fff" stroke="${GREY}" stroke-width="0.4"/>`;
    k += pool(S.kaart, it, { x: x + 3, y: y + 3, w: cw - 12, h: ch - 6 }, o);
  });
  lehed.push({ svg: mLeht(o, { pealkiri: 'Bingo', alam: 'õpetaja leht', juhend: 'Märgi ringi linnuke, kui oled selle välja hõiganud. Nii näed, mis on juba olnud, ja saad võitja tahvli üle kontrollida.' }, k), silt: 'Bingo · õpetaja leht' });
  if (o.sd.kaardid) {
    const kaardid = shuffle(r, koik).map((it, i) => ({ joonista: (x, y, w, h) => kaardike(S.kaart, it, x, y, w, h, o, i) }));
    loikeLehed(kaardid, 47, 47, 280).forEach(l => lehed.push({ svg: mLeht(o, { pealkiri: 'Bingo kaardid', loika: true }, l.keha), silt: 'Bingo · kaardid õpetajale' }));
  }
  return { lehed, teade: '' };
}

// --- Doomino ---------------------------------------------------------------------------------
function doomino(o) {
  const sob = SOBIVUSED[o.sd.sobivus], r = rng(o.seed);
  let N = o.sd.arv, items, teade = '';
  if (sob.arv) {
    const kuni = o.sd.kuni || 10, L = loendus(o);
    items = [];
    let eelmine = 0;
    while (items.length < N) for (const n of shuffle(r, Array.from({ length: kuni }, (_, i) => i + 1))) { if (items.length >= N) break; if (n === eelmine) continue; items.push({ n, k: L[items.length % L.length] }); eelmine = n; }
    if (items.length > 1 && items[0].n === items[items.length - 1].n) items[0] = { ...items[0], n: items[0].n % kuni + 1 === items[1].n ? (items[0].n + 1) % kuni + 1 : items[0].n % kuni + 1 };
  } else {
    const p = shuffle(r, piltideValik(o, o.sd.sobivus));
    if (p.length < 3) return { lehed: [], teade: 'Vali vähemalt 3 pilti.' };
    if (p.length < N) { teade = (o.sd.sobivus === 'haalik' ? `Eri häälikuga algavaid pilte on ${p.length}` : `Pilte on valitud ${p.length}`) + `, seega tuli ${p.length} doominot. Lisa pilte, kui tahad rohkem.`; N = p.length; }
    items = p.slice(0, N).map(k => ({ k }));
  }
  const kivid = items.map((it, i) => ({ v: it, p: items[(i + 1) % items.length], i }));
  const kaardid = shuffle(rng(o.seed + 5), kivid).map(kv => ({ joonista: (x, y, w, h) => {
    const k = kaart(x, y, w, h, o.kuj, kv.i);
    const s = k.sisu, pw = s.w / 2;
    return k.alla + joon(s.x + pw, s.y + 1.5, s.x + pw, s.y + s.h - 1.5, kujVarv(o.kuj, kv.i), 0.5, ' stroke-dasharray="1.6 1.1" class="cs"') +
      pool(sob.B, kv.v, { x: s.x, y: s.y, w: pw, h: s.h }, o) + pool(sob.A, kv.p, { x: s.x + pw, y: s.y, w: pw, h: s.h }, o) + k.peale;
  } }));
  const juhend = 'Jagage doominod laiali. Üks doomino pannakse lauale. Kordamööda lisatakse otsa doomino, mille pool sobib kokku. Lõpuks läheb ring kinni!';
  const lehed = [];
  for (let k = 0; k < o.komplekte; k++) {
    loikeLehed(kaardid, 95, 49, 262).forEach(l => lehed.push({ svg: mLeht(o, { pealkiri: 'Doomino', alam: sob.nimi, loika: true, juhend: l.nr === 0 ? juhend : '' }, l.keha), silt: 'Doomino' + (o.komplekte > 1 ? ` · komplekt ${k + 1}` : '') }));
  }
  return { lehed, teade };
}

// --- Liikumistäring ----------------------------------------------------------------------------
// Ristikujuline lõige: tahud (veerg, rida). Liimiribad pannakse 7 servale.
const TAHUD = [[1, 0], [1, 1], [1, 2], [1, 3], [0, 1], [2, 1]];
const RIBAD = { '0L': 1, '0R': 1, '3B': 1, '2L': 1, '2R': 1, '3L': 1, '3R': 1 };
function loige(sisu, o, x0, y0, s) {
  let k = '', loike = '', voltimine = '';
  const has = (c, r) => TAHUD.some(([a, b]) => a === c && b === r);
  TAHUD.forEach(([c, r], i) => {
    const x = x0 + c * s, y = y0 + r * s;
    const bg = o.kuj === 'puhas' ? '#fff' : kujHele(o.kuj, i);
    k += `<rect x="${f2(x)}" y="${f2(y)}" width="${s}" height="${s}" fill="${bg}" class="p"/>`;
    const m = s * 0.06;
    k += `<rect x="${f2(x + m)}" y="${f2(y + m)}" width="${f2(s - 2 * m)}" height="${f2(s - 2 * m)}" rx="${f2(s * 0.06)}" fill="#fff" stroke="${kujVarv(o.kuj, i)}" stroke-width="0.5" class="cs"/>`;
    k += sisu(i, x + m, y + m, s - 2 * m, s - 2 * m);
    const servad = { T: [x, y, x + s, y, c, r - 1], B: [x, y + s, x + s, y + s, c, r + 1], L: [x, y, x, y + s, c - 1, r], R: [x + s, y, x + s, y + s, c + 1, r] };
    for (const [n, [xa, ya, xb, yb, nc, nr]] of Object.entries(servad)) {
      if (has(nc, nr)) { if (n === 'B' || n === 'R') voltimine += joon(xa, ya, xb, yb, GREY, 0.35, ' stroke-dasharray="1.8 1.4"'); continue; }
      if (RIBAD[i + n]) {
        voltimine += joon(xa, ya, xb, yb, GREY, 0.35, ' stroke-dasharray="1.8 1.4"');
        const d = 8, e = 6, dx = n === 'L' ? -d : n === 'R' ? d : 0, dy = n === 'T' ? -d : n === 'B' ? d : 0;
        const ex = yb === ya ? e : 0, ey = xb === xa ? e : 0;
        const pts = [[xa, ya], [xa + dx + ex, ya + dy + ey], [xb + dx - ex, yb + dy - ey], [xb, yb]];
        k += `<path d="M${pts.map(p => f2(p[0]) + ' ' + f2(p[1])).join('L')}Z" fill="#F1F4F3" stroke="${INK}" stroke-width="0.5"/>`;
        const mx = (xa + xb) / 2 + dx / 2, my = (ya + yb) / 2 + dy / 2, rot = n === 'L' ? -90 : n === 'R' ? 90 : 0;
        k += `<text x="${f2(mx)}" y="${f2(my + 1)}" font-size="2.6" fill="${GREY}" text-anchor="middle" font-weight="700" transform="rotate(${rot} ${f2(mx)} ${f2(my)})">LIIMI</text>`;
      } else loike += joon(xa, ya, xb, yb, INK, 0.6);
    }
  });
  return k + voltimine + loike;
}
function tegevusTahk(key, o) {
  const t = TEGEVUSED[key];
  return (x, y, w, h) => {
    const s = h * 0.56, rr = murra(t.t, w * 0.9, h * 0.1, true);
    let k = stiilPilt(t.pilt, x + w / 2 - s / 2, y + h * 0.05, s, o.stiil);
    const sz = Math.min(h * 0.1, ...rr.map(q => h * 0.1 * w * 0.9 / laius(q, h * 0.1, true)));
    rr.slice(0, 2).forEach((q, j) => { k += tekst(q, x + w / 2, y + h * (rr.length > 1 ? 0.76 : 0.83) + j * sz * 1.18, sz, { bold: true, anchor: 'middle' }); });
    return k;
  };
}
function taring(o) {
  const sd = o.sd, lehed = [];
  const keys = [...new Set([...(sd.tegevused || []), ...TEGEVUS_ALG])].filter(k => TEGEVUSED[k]).slice(0, 6);
  const osad = sd.osad || ['taring'];
  const s = 50, x0 = 105 - 1.5 * s, y0 = 44;
  for (let k = 0; k < o.komplekte; k++) {
    if (osad.includes('taring')) {
      const kk = loige((i, x, y, w, h) => tegevusTahk(keys[i], o)(x, y, w, h), o, x0, y0, s);
      lehed.push({ svg: mLeht(o, { pealkiri: 'Liikumistäring', alam: 'mida teha?', juhend: 'Lõika välja mööda pidevat joont, murra punktiiri kohalt ja liimi kokku. Paksem paber on parem. Viska täringut ja tee seda, mida täring näitab!' + (osad.includes('arvud') ? ' Arvutäring ütleb, mitu korda.' : '') }, kk), silt: 'Liikumistäring' });
    }
    if (osad.includes('arvud')) {
      const n6 = sd.arvud === 'tapid3' ? [1, 2, 3, 1, 2, 3] : [1, 2, 3, 4, 5, 6];
      const kk = loige((i, x, y, w, h) => sd.arvud === 'num6' ? tekst(String(n6[i]), x + w / 2, y + h * 0.72, h * 0.62, { bold: true, anchor: 'middle' }) : taplid(n6[i], x + w * 0.1, y + h * 0.1, w * 0.8, h * 0.8, INK), o, x0, y0, s);
      lehed.push({ svg: mLeht(o, { pealkiri: 'Arvutäring', alam: 'mitu korda?', juhend: 'Viska koos liikumistäringuga. Liikumistäring ütleb, mida teha, arvutäring ütleb, mitu korda. Loeme koos valjusti!' }, kk), silt: 'Arvutäring' });
    }
    if (osad.includes('kaardid')) {
      let kk = '';
      keys.forEach((key, i) => {
        const x = 12 + (i % 2) * 95, y = 42 + Math.floor(i / 2) * 74, ka = kaart(x, y, 91, 70, o.kuj, i);
        kk += ka.alla + tegevusTahk(key, o)(ka.sisu.x, ka.sisu.y, ka.sisu.w, ka.sisu.h) + ka.peale;
      });
      kk += joon(8, 114, 202, 114, GREY, 0.25, ' stroke-dasharray="2 1.5"') + joon(8, 188, 202, 188, GREY, 0.25, ' stroke-dasharray="2 1.5"') + joon(105, 40, 105, 262, GREY, 0.25, ' stroke-dasharray="2 1.5"');
      lehed.push({ svg: mLeht(o, { pealkiri: 'Liikumiskaardid', juhend: 'Lõika kaardid lahti. Laps tõmbab kaardi ja kõik teevad koos. Sobib ka ringi algusesse või õue.' }, kk), silt: 'Liikumiskaardid' });
    }
  }
  return { lehed, teade: '' };
}

// --- Mängude kirjeldus menüü jaoks ---------------------------------------------------------------
// Mängu nupu väike pilt (oma joonis, mitte emoji), 40 × 40.
const ruut = (x, y, w, h, f, st = '#47766F', rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${st}" stroke-width="1.1"/>`;
const MIK = {
  loto: () => ruut(2, 2, 36, 36, '#E6F1EA', '#47766F', 4) + [[5, 5, 'oun'], [21, 5, 'kass'], [5, 21, 'auto'], [21, 21, 'lill']].map(([x, y, k]) => ruut(x, y, 14, 14, '#fff') + pilt(k, x + 1.5, y + 1.5, 11, { joon: 5 })).join(''),
  memo: () => `<g transform="rotate(-12 14 21)">${ruut(4, 8, 19, 25, '#47766F', '#35605A', 3)}<circle cx="13.5" cy="20.5" r="5" fill="#fff"/></g><g transform="rotate(10 26 20)">${ruut(17, 7, 19, 25, '#fff', '#47766F', 3)}${pilt('kass', 18.5, 11, 16, { joon: 5 })}</g>`,
  bingo: () => { let s = ruut(2, 2, 36, 36, '#FFF5DC', '#B8891F', 4); for (let i = 0; i < 9; i++) { const x = 5 + (i % 3) * 10.3, y = 5 + Math.floor(i / 3) * 10.3; s += ruut(x, y, 9.4, 9.4, '#fff', '#B8891F', 1.5); if ([0, 4, 8].includes(i)) s += i === 4 ? `<polygon points="${tahtKuju(x + 4.7, y + 4.9, 4.2, 1.8)}" fill="#ffd54f" stroke="#B8891F" stroke-width=".7"/>` : `<circle cx="${x + 4.7}" cy="${y + 4.7}" r="3.1" fill="#E08A4F"/>`; } return s; },
  doomino: () => `<g transform="rotate(-14 20 20)">${ruut(2, 11, 36, 18, '#fff', '#E08A4F', 3.5)}<line x1="20" y1="13" x2="20" y2="27" stroke="#E08A4F" stroke-width="1" stroke-dasharray="1.6 1.2"/>${pilt('oun', 4.5, 12.5, 14, { joon: 5 })}<circle cx="25" cy="16" r="1.8" fill="#263633"/><circle cx="29" cy="20" r="1.8" fill="#263633"/><circle cx="33" cy="24" r="1.8" fill="#263633"/></g>`,
  taring: () => `<path d="M7 13L19 7L35 11L23 17Z" fill="#E6F1EA" stroke="#47766F" stroke-width="1.1" stroke-linejoin="round"/><path d="M23 17L35 11V29L23 35Z" fill="#D2E6DA" stroke="#47766F" stroke-width="1.1" stroke-linejoin="round"/>${ruut(7, 13, 16, 22, '#fff', '#47766F', 1)}${pilt('janes', 7.5, 15, 15, { joon: 5 })}<circle cx="21" cy="11.5" r="1.3" fill="#263633"/><circle cx="29" cy="20" r="1.3" fill="#263633"/><circle cx="29" cy="26" r="1.3" fill="#263633"/>`,
};
const lauseks = (t) => t.charAt(0) + t.slice(1).toLocaleLowerCase('et');
const ARV_NOTE = (sd) => SOBIVUSED[sd.sobivus] && SOBIVUSED[sd.sobivus].arv ? 'Pildid on loendamiseks: kaardil on mitu sama pilti.' : '';
const SOB_V = (ilmaArvuta) => Object.entries(SOBIVUSED).filter(([k, v]) => !ilmaArvuta || !v.arv).map(([k, v]) => [k, v.nimi]);
const KUNI_V = { k: 'kuni', silt: 'Arvud', v: [[5, '1–5'], [10, '1–10']], nah: (sd) => SOBIVUSED[sd.sobivus] && SOBIVUSED[sd.sobivus].arv };
const MANGUD = {
  loto: { nimi: 'Loto', kirj: 'Igaühel oma tahvel, kaardid katavad ruudud', ik: MIK.loto, pildidNote: ARV_NOTE, tee: loto, mangijad: true,
    alg: { sobivus: 'sama', ruudud: 6, kaardid: 'iga', tagus: false, kuni: 10 },
    valikud: [
      { k: 'sobivus', silt: 'Mis kokku sobib', v: SOB_V() }, KUNI_V,
      { k: 'ruudud', silt: 'Tahvli suurus', v: [[4, '4 ruutu'], [6, '6'], [9, '9'], [12, '12'], [16, '16']] },
      { k: 'kaardid', silt: 'Kaardid', v: [['iga', 'Iga tahvli kaardid'], ['yks', 'Igast pildist üks']] },
      { k: 'tagus', silt: 'Kaartide tagakülg', v: [[false, 'Ei'], [true, 'Jah, tegelasega']] },
    ] },
  memo: { nimi: 'Memoriin', kirj: 'Leia paarid: sama pilt, vari, sõna või häälik', ik: MIK.memo, pildidNote: ARV_NOTE, tee: memoriin,
    alg: { sobivus: 'sama', paare: 8, suurus: 'kesk', tagus: true, kuni: 10 },
    valikud: [
      { k: 'sobivus', silt: 'Mis on paar', v: SOB_V() }, KUNI_V,
      { k: 'paare', silt: 'Paare', v: [[6, '6'], [8, '8'], [10, '10'], [12, '12'], [15, '15']] },
      { k: 'suurus', silt: 'Kaardi suurus', v: [['suur', 'Suur 6 cm'], ['kesk', 'Keskmine 4,5 cm'], ['vaike', 'Väike 3,5 cm']] },
      { k: 'tagus', silt: 'Tagakülg', v: [[true, 'Jah, tegelasega'], [false, 'Ei']] },
    ] },
  bingo: { nimi: 'Bingo', kirj: 'Õpetaja hõikab, lapsed katavad ruudud', ik: MIK.bingo, pildid: (sd) => ['pildid', 'sonad'].includes(sd.sisu), tee: bingo, mangijad: true,
    alg: { sisu: 'pildid', ruudud: 9, vaba: true, kaardid: true, kuni: 10 },
    valikud: [
      { k: 'sisu', silt: 'Tahvlil on', v: Object.entries(BINGO_SISU).map(([k, v]) => [k, v.nimi]) },
      { k: 'kuni', silt: 'Numbrid', v: [[10, '1–10'], [20, '1–20']], nah: (sd) => sd.sisu === 'numbrid' },
      { k: 'ruudud', silt: 'Tahvli suurus', v: [[9, '3 × 3'], [16, '4 × 4'], [25, '5 × 5']] },
      { k: 'vaba', silt: 'Keskel tegelane (vaba ruut)', v: [[true, 'Jah'], [false, 'Ei']], nah: (sd) => sd.ruudud !== 16 },
      { k: 'kaardid', silt: 'Hõikamise kaardid', v: [[true, 'Lisa'], [false, 'Ei, piisab õpetaja lehest']] },
    ] },
  doomino: { nimi: 'Doomino', kirj: 'Pane doominod ritta, ring läheb kinni', ik: MIK.doomino, pildidNote: ARV_NOTE, tee: doomino,
    alg: { sobivus: 'sama', arv: 12, kuni: 10 },
    valikud: [
      { k: 'sobivus', silt: 'Mis kokku sobib', v: SOB_V() }, KUNI_V,
      { k: 'arv', silt: 'Doominoid', v: [[10, '10'], [12, '12'], [16, '16'], [20, '20']] },
    ] },
  taring: { nimi: 'Liikumistäring', kirj: 'Hüppa nagu jänes! Täring, arvutäring, kaardid', ik: MIK.taring, pildid: false, tee: taring,
    korjaja: { k: 'tegevused', silt: 'Täringu tegevused', max: 6, kirjed: () => Object.entries(TEGEVUSED).map(([k, t]) => [k, pilt(t.pilt, 4, 4, 92), lauseks(t.t)]),
      info: (n) => n < 6 ? `Valitud ${n} / 6. Puuduvad täidan ise.` : 'Valitud 6 / 6. Uue valimiseks eemalda enne üks.' },
    alg: { tegevused: TEGEVUS_ALG, osad: ['taring', 'arvud'], arvud: 'tapid6' },
    valikud: [
      { k: 'osad', silt: 'Mida teha', multi: true, v: [['taring', 'Liikumistäring'], ['arvud', 'Arvutäring'], ['kaardid', 'Liikumiskaardid']] },
      { k: 'arvud', silt: 'Arvutäring', v: [['tapid6', 'Täpid 1–6'], ['num6', 'Numbrid 1–6'], ['tapid3', 'Täpid 1–3 (väikestele)']], nah: (sd) => (sd.osad || []).includes('arvud') },
    ] },
};
