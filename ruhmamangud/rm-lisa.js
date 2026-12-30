'use strict';
// Rühmamängude lisad (31.12.2026): jutustamise kaardid ja jutukuubikud, õue avastusjaht.
// Vajab: rm-joonis.js, rm-pildid.js, rm-mangud.js.

PAKID.paev = { nimi: 'Päev lasteaias', ik: '🕘', pildid: ['hring', 'kauss', 'klotsid', 'jope', 'kiik', 'kraan', 'louna', 'voodi', 'tass', 'kaarid', 'palett', 'kast'] };
PAKID.tunded.pildid = ['roomus', 'kurb', 'vihane', 'yllatunud', 'vasinud', 'hirmunud'];
PAKID.ilm.pildid = ['paike', 'poolpilv', 'pilv', 'vihm', 'aike', 'lumesadu', 'udu', 'tuul', 'vikerkaar', 'kuu', 'taht'];

// --- Jutustamine -------------------------------------------------------------------------
const JUTT_KAT = {
  kes: { silt: 'KES?', varv: '#E08A4F', nimi: 'Kes?' },
  kus: { silt: 'KUS?', varv: '#47766F', nimi: 'Kus?' },
  mis: { silt: 'MIS?', varv: '#2F6DB8', nimi: 'Mis?' },
  millal: { silt: 'MILLAL?', varv: '#8E5BB5', nimi: 'Millal?' },
};
const JUTT = {
  kes: [
    ...Object.entries(TEGELASED).map(([k, t]) => ({ teg: k, t: t.nimi.toLocaleUpperCase('et') })),
    { k: 'kokk' }, { k: 'arst' }, { k: 'politseinik' }, { k: 'paastja' }, { k: 'ehitaja' },
    { k: 'lind' }, { k: 'lehm' }, { k: 'kana' }, { k: 'koer' }, { k: 'poder' }, { k: 'hunt' }, { k: 'orav' }, { k: 'mesilane' },
  ],
  kus: [
    { k: 'maja', t: 'KODUS' }, { k: 'kuusk', t: 'METSAS' }, { k: 'laev', t: 'MEREL' }, { k: 'koobas', t: 'KOOPAS' },
    { k: 'laut', t: 'LAUDAS' }, { k: 'planeet', t: 'KOSMOSES' }, { k: 'torn', t: 'LINNAS' }, { k: 'hring', t: 'LASTEAIAS' },
    { k: 'kiik', t: 'MÄNGUVÄLJAKUL' }, { k: 'rong', t: 'RONGIS' }, { k: 'buss', t: 'BUSSIS' }, { k: 'pesa', t: 'PESAS' },
    { k: 'loik', t: 'LOMBI ÄÄRES' }, { k: 'kuut', t: 'KOERAKUUDIS' }, { k: 'taru', t: 'MESITARUS' }, { k: 'urg', t: 'URUS' },
  ],
  mis: ['pall', 'vihmavari', 'kink', 'raamat', 'kohver', 'ohupall', 'tort', 'kell', 'telefon', 'redel', 'kelk', 'jalgratas', 'meepott', 'amber', 'kindas', 'rakett', 'kiri', 'trumm', 'helkur', 'kustuti'].map(k => ({ k })),
  millal: [
    { aa: 0, t: 'KEVADEL' }, { aa: 1, t: 'SUVEL' }, { aa: 2, t: 'SÜGISEL' }, { aa: 3, t: 'TALVEL' },
    { k: 'kuu', t: 'ÖÖSEL' }, { k: 'paike', t: 'PÄIKESEGA' }, { k: 'vihm', t: 'VIHMAGA' }, { k: 'lumesadu', t: 'LUMESAJUGA' },
    { k: 'tuul', t: 'TUULEGA' }, { k: 'aike', t: 'ÄIKESEGA' }, { k: 'udu', t: 'UDUGA' }, { k: 'tort', t: 'SÜNNIPÄEVAL' },
  ],
};
for (const kat of Object.keys(JUTT)) JUTT[kat] = JUTT[kat].filter(it => it.teg || it.aa !== undefined || PILDID[it.k]);
const juttSona = (it) => it.t || PILDID[it.k].sona;
function juttPilt(it, x, y, s, o) {
  if (it.teg) return tegelaneStiil(it.teg, 'ilma', x, y, s, o.stiil === 'varvi' ? 'varvi' : o.stiil === 'pastell' ? 'pastell' : 'varviline');
  if (it.aa !== undefined) return o.stiil === 'varvi' ? aastaajaPilt(it.aa, x, y, s).replace(/class="(p|w)" fill="[^"]*"/g, 'class="$1" fill="#fff"') : aastaajaPilt(it.aa, x, y, s);
  return stiilPilt(it.k, x, y, s, o.stiil);
}
/** Jutukaart: värviline raam, nurgas küsimus (KES? KUS? …), keskel pilt, all sõna. */
function jutuKaart(kat, it, x, y, w, h, o) {
  const c = JUTT_KAT[kat].varv, r = Math.min(w, h) * 0.08;
  let s = `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${f2(r)}" fill="${hele(c, 0.84)}" class="p cs" stroke="${c}" stroke-width="0.7"/>`;
  const m = Math.min(w, h) * 0.06, py = y + h * 0.17;
  s += `<rect x="${f2(x + m)}" y="${f2(py)}" width="${f2(w - 2 * m)}" height="${f2(h * 0.8 - m)}" rx="${f2(r * 0.6)}" fill="#fff"/>`;
  s += tekst(JUTT_KAT[kat].silt, x + m + 1, y + h * 0.125, h * 0.085, { bold: true, color: c, cls: 'c', spacing: 0.3 });
  const ps = Math.min(w - 2 * m, h * 0.58) * (it.teg ? 1.08 : 0.94);
  s += juttPilt(it, x + w / 2 - ps / 2, py + (it.teg ? -1.5 : 1), ps, o);
  const t = juttSona(it);
  s += mahuTekst(t, x + w / 2, y + h - m - h * 0.045, w - 2 * m - 3, h * 0.095, { bold: true });
  return s;
}
const JARJESTUSED = [
  { nimi: 'Lill kasvab', k: ['seeme', 'idu', 'lill'] },
  { nimi: 'Tibu tuleb munast', k: ['muna', 'tibu', 'kana'] },
  { nimi: 'Konna lugu', k: ['kudu', 'kulles', 'konn'] },
  { nimi: 'Liblika lugu', k: ['rovik', 'nukk', 'liblikas'] },
  { nimi: 'Rukkist saab leib', k: ['rukis', 'jahu', 'leib'] },
  { nimi: 'Piimast saab juust', k: ['lehm', 'piimapakk', 'juust'] },
  { nimi: 'Õun', k: ['puu', 'oun', 'ounasyda'] },
  { nimi: 'Vihm ja vikerkaar', k: ['pilv', 'vihm', 'vikerkaar'] },
  { nimi: 'Lumememm sulab', k: ['lumememm', 'paike', 'loik'] },
].filter(j => j.k.every(k => PILDID[k]));
const JARJ_VARVID = ['#E53935', '#1E88E5', '#43A047', '#FDD835', '#8E24AA', '#FB8C00', '#F48FB1', '#8D6E63', '#00ACC1'];

function jutt(o) {
  const sd = o.sd, r = rng(o.seed), lehed = [], kats = Object.keys(JUTT_KAT).filter(k => (sd.kat || []).includes(k));
  const osad = sd.osad || ['kaardid'];
  if (osad.includes('kaardid') && kats.length) {
    const kaardid = [];
    for (const kat of kats) for (const it of JUTT[kat].slice(0, sd.mitu || 8)) kaardid.push({ joonista: (x, y, w, h) => jutuKaart(kat, it, x, y, w, h, o) });
    const juh = 'Pange kaardid värvi järgi hunnikutesse. Laps võtab igast hunnikust ühe kaardi ja alustab lugu: „Ükskord …“. Teised jätkavad, igaüks ühe lausega.';
    loikeLehed(kaardid, 62, 60, 262).forEach(l => lehed.push({ svg: mLeht(o, { pealkiri: 'Jutukaardid', alam: kats.map(k => JUTT_KAT[k].nimi).join(' '), loika: true, juhend: l.nr === 0 ? juh : '' }, l.keha), silt: 'Jutukaardid' }));
  }
  if (osad.includes('kuubikud') && kats.length) {
    for (const kat of kats) {
      const valik = shuffle(r, JUTT[kat]).slice(0, 6);
      const s = 50, x0 = 105 - 1.5 * s, y0 = 44;
      const kk = loige((i, x, y, w, h) => {
        const it = valik[i], c = JUTT_KAT[kat].varv, ps = h * 0.64;
        return `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="2" fill="none" stroke="${c}" stroke-width="1.1" class="cs"/>` +
          juttPilt(it, x + w / 2 - ps / 2, y + h * 0.06, ps, o) + mahuTekst(juttSona(it), x + w / 2, y + h * 0.9, w * 0.88, h * 0.13, { bold: true });
      }, { ...o, kuj: 'puhas' }, x0, y0, s);
      lehed.push({ svg: mLeht(o, { pealkiri: 'Jutukuubik', alam: JUTT_KAT[kat].nimi, juhend: 'Lõika välja mööda pidevat joont, murra punktiiri kohalt ja liimi kokku. Veeretage kuubikuid ja mõelge koos lugu: kes, kus ja mis juhtus?' }, kk), silt: 'Jutukuubik · ' + JUTT_KAT[kat].nimi });
    }
  }
  if (osad.includes('jarjestus')) {
    const kaardid = [];
    JARJESTUSED.slice(0, sd.lugusid || 6).forEach((j, ji) => j.k.forEach((k, i) => kaardid.push({ joonista: (x, y, w, h) => {
      const c = JARJ_VARVID[ji % JARJ_VARVID.length], ka = kaart(x, y, w, h, o.kuj, ji);
      const viimane = i === j.k.length - 1 && sd.lopp === 'joonista';
      let s = ka.alla;
      if (viimane) {
        s += tekst('MIS EDASI?', x + w / 2, ka.sisu.y + ka.sisu.h * 0.2, Math.min(5, w * 0.08), { bold: true, anchor: 'middle', color: GREY });
        s += tekst('?', x + w / 2, ka.sisu.y + ka.sisu.h * 0.72, ka.sisu.h * 0.45, { bold: true, anchor: 'middle', color: LINE });
      } else {
        const ps = Math.min(ka.sisu.w, ka.sisu.h) * 0.84;
        s += stiilPilt(k, ka.sisu.x + ka.sisu.w / 2 - ps / 2, ka.sisu.y + ka.sisu.h / 2 - ps / 2, ps, o.stiil);
      }
      const tx = ka.sisu.x + ka.sisu.w - 5.5, ty = ka.sisu.y + 5.5;
      s += `<circle cx="${f2(tx)}" cy="${f2(ty)}" r="3" fill="${c}" class="p cs" stroke="${INK}" stroke-width="0.35"/>`;
      if (sd.numbrid) s += tekst(String(i + 1), tx, ty + 1.25, 3.6, { bold: true, anchor: 'middle' });
      return s + ka.peale;
    } })));
    const juh = 'Sega kaardid. Laps paneb need järjekorda ja räägib: „Alguses …, siis …, lõpuks …“. Sama värvi täpiga kaardid käivad kokku.' + (sd.lopp === 'joonista' ? ' Küsimärgiga kaardile joonistab laps ise, mis edasi juhtus.' : '');
    loikeLehed(kaardid, 63, 61, 262).forEach(l => lehed.push({ svg: mLeht(o, { pealkiri: 'Järjestuslood', alam: sd.lopp === 'joonista' ? 'mis edasi?' : '', loika: true, juhend: l.nr === 0 ? juh : '' }, l.keha), silt: 'Järjestuslood' }));
  }
  return { lehed, teade: kats.length || osad.includes('jarjestus') && osad.length === 1 ? '' : 'Vali vähemalt üks: kes, kus, mis või millal.' };
}

// --- Õue avastusjaht ---------------------------------------------------------------------------
const JAHT_LOODUS = {
  kevad: ['sinilill', 'ulane', 'voilill', 'urb', 'liblikas', 'mesilane', 'lind', 'pesa', 'loik', 'uss', 'lepatriinu', 'idu', 'kask', 'sipelgas', 'leht', 'kabi'],
  suvi: ['kullerkupp', 'voilill', 'lill', 'maasikas', 'mustikas', 'lepatriinu', 'sipelgas', 'rohutirts', 'liblikas', 'mesilane', 'amblik', 'seen', 'leht', 'lind', 'uss', 'puu'],
  sygis: ['vaher', 'kabi', 'seen', 'puravik', 'kukeseen', 'pihlakas', 'leht', 'kuusk', 'amblik', 'oks', 'tamm', 'kask', 'mand', 'sipelgas', 'lind', 'uss'],
  talv: ['lumehelves', 'lumememm', 'kuusk', 'kabi', 'oks', 'lind', 'kelk', 'kindas', 'mand', 'pihlakas', 'myts', 'kask', 'saabas', 'helkur', 'taht', 'kuu'],
};
const JAHT_VARVID = [['PUNANE', '#E53935'], ['KOLLANE', '#FDD835'], ['ROHELINE', '#43A047'], ['SININE', '#1E88E5'], ['PRUUN', '#8D6E63'], ['ORANŽ', '#FB8C00'], ['LILLA', '#8E24AA'], ['ROOSA', '#F48FB1'], ['VALGE', '#FFFFFF'], ['MUST', '#263633'], ['HALL', '#9E9E9E'], ['HELESININE', '#81D4FA']];
const JAHT_KUJUD = [
  ['RING', 'M50 14A36 36 0 1 1 49.9 14Z'], ['RUUT', 'M16 16H84V84H16Z'], ['KOLMNURK', 'M50 12L88 84H12Z'], ['RISTKÜLIK', 'M8 28H92V72H8Z'],
  ['OVAAL', 'M50 24C78 24 92 36 92 50C92 64 78 76 50 76C22 76 8 64 8 50C8 36 22 24 50 24Z'], ['SÜDA', 'M50 86L16 52C4 38 12 16 30 16C40 16 46 22 50 30C54 22 60 16 70 16C88 16 96 38 84 52Z'],
  ['SIRGE JOON', 'M10 50H90'], ['LAINELINE JOON', 'M8 50Q22 28 36 50T64 50T92 50'], ['SPIRAAL', 'M50 50C50 42 61 42 61 50C61 64 39 64 39 50C39 28 72 28 72 50C72 78 28 78 28 50C28 14 86 14 86 50'],
  ['TÄHT', null], ['RIST', 'M40 10H60V40H90V60H60V90H40V60H10V40H40Z'], ['TÄPP', 'M50 34A16 16 0 1 1 49.9 34Z'],
];
const AA_NIMI = { kevad: 'kevad', suvi: 'suvi', sygis: 'sügis', talv: 'talv' };

function jaht(o) {
  const sd = o.sd, n = sd.ruute || 9, lehed = [];
  let items;
  if (sd.tyyp === 'varvid') items = JAHT_VARVID.slice(0, n).map(([t, c]) => ({ t, c }));
  else if (sd.tyyp === 'kujundid') items = JAHT_KUJUD.slice(0, n).map(([t, d]) => ({ t, d }));
  else items = shuffle(rng(o.seed), JAHT_LOODUS[sd.aeg] || JAHT_LOODUS.sygis).filter(k => PILDID[k]).slice(0, n).map(k => ({ k, t: PILDID[k].sona }));
  const cols = n <= 6 ? 2 : 3, rows = Math.ceil(n / cols);
  const pealkiri = { loodus: 'Õue avastusjaht', varvid: 'Värvijaht', kujundid: 'Kujundijaht' }[sd.tyyp] || 'Õue avastusjaht';
  const alam = sd.tyyp === 'loodus' ? AA_NIMI[sd.aeg] || '' : sd.tyyp === 'varvid' ? 'leia midagi …' : 'leia õuest';
  const juh = sd.tyyp === 'loodus' ? 'Võtke leht ja pliiats õue kaasa. Kui leiad pildil oleva asja, tee ringi sisse linnuke. Lilli me ei korja: vaatame ja näitame teistele!'
    : sd.tyyp === 'varvid' ? 'Otsi õuest midagi igas värvis: leht, kivi, uks, auto … Kui leidsid, tee ringi sisse linnuke ja räägi, mis see oli.'
      : 'Otsi õuest asju, millel on see kuju: aken, ratas, katus, lomp … Leidsid? Tee ringi sisse linnuke.';
  const y0 = 42, h0 = (sd.joonista ? 192 : 216), gap = 4;
  const cw = (190 - gap * (cols - 1)) / cols, ch = Math.min(70, (h0 - gap * (rows - 1)) / rows);
  const tahvlid = o.nimed.length ? o.nimed : Array.from({ length: Math.min(40, o.mangijad) }, () => '');
  tahvlid.forEach((nimi, li) => {
    let k = '';
    items.forEach((it, i) => {
      const x = 10 + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
      const ka = kaart(x, y, cw, ch, o.kuj, i);
      k += ka.alla;
      const b = ka.sisu, ps = Math.min(b.h * 0.66, b.w * 0.62), cx = b.x + b.w / 2, py = b.y + b.h * 0.07;
      if (it.k) k += stiilPilt(it.k, cx - ps / 2, py, ps, o.stiil);
      else if (it.c) k += `<g transform="translate(${f2(cx - ps / 2)} ${f2(py)}) scale(${f2(ps / 100)})"><path class="p" fill="${it.c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" d="M50 8C66 8 70 20 82 22C96 25 94 44 88 54C82 64 92 78 80 88C68 98 56 86 46 90C32 96 18 92 14 78C10 66 2 58 8 44C14 30 24 34 30 20C34 12 40 8 50 8Z"/></g>`;
      else if (it.d) k += `<g transform="translate(${f2(cx - ps / 2)} ${f2(py)}) scale(${f2(ps / 100)})"><path ${it.d.includes('Z') ? 'class="p" fill="#FFE9A8"' : 'fill="none"'} stroke="${INK}" stroke-width="${it.d.includes('Z') ? 4 : 6}" stroke-linejoin="round" stroke-linecap="round" d="${it.d}"/></g>`;
      else k += `<g transform="translate(${f2(cx - ps / 2)} ${f2(py)}) scale(${f2(ps / 100)})"><polygon class="p" fill="#FFE9A8" stroke="${INK}" stroke-width="4" stroke-linejoin="round" points="${tahtKuju(50, 52, 42, 18)}"/></g>`;
      const rr = Math.min(4.6, b.h * 0.09), fs = Math.min(5.4, b.h * 0.115), ty = b.y + b.h * 0.9;
      const tw = Math.min(laius(it.t, fs, true), b.w - rr * 2 - 9), sz = Math.min(fs, fs * (b.w - rr * 2 - 9) / Math.max(0.1, laius(it.t, fs, true)));
      const x1 = cx - (tw + rr * 2 + 2.5) / 2;
      k += `<circle cx="${f2(x1 + rr)}" cy="${f2(ty - sz * 0.36)}" r="${f2(rr)}" fill="#fff" stroke="${INK}" stroke-width="0.6"/>`;
      k += tekst(it.t, x1 + rr * 2 + 2.5, ty, sz, { bold: true });
      k += ka.peale;
    });
    if (sd.joonista) {
      const y = y0 + rows * (ch + gap);
      k += `<rect x="10" y="${f2(y)}" width="190" height="${f2(261 - y)}" rx="4" fill="#fff" stroke="${LINE}" stroke-width="0.5" stroke-dasharray="2 1.4"/>`;
      k += tekst('MIDA VEEL LEIDSID? JOONISTA SIIA:', 15, y + 6.5, 3.6, { bold: true, color: GREY });
    }
    lehed.push({ svg: mLeht(o, { pealkiri, alam, nimi, juhend: juh }, k), silt: pealkiri + (nimi ? ' · ' + nimi : ` · ${li + 1}`) });
  });
  return { lehed, teade: '' };
}

const praeguneAeg = () => ['talv', 'talv', 'kevad', 'kevad', 'kevad', 'suvi', 'suvi', 'suvi', 'sygis', 'sygis', 'sygis', 'talv'][new Date().getMonth()];
Object.assign(MIK, {
  jutt: () => `<g transform="rotate(-10 14 22)">${ruut(3, 9, 18, 24, '#FFF0E2', '#E08A4F', 3)}${pilt('kass', 5, 14, 14, { joon: 5 })}</g><g transform="rotate(8 27 20)">${ruut(18, 7, 18, 24, '#E3EFFA', '#2F6DB8', 3)}${pilt('pall', 20, 12, 14, { joon: 5 })}</g><text x="12" y="12" font-size="7" font-weight="700" fill="#E08A4F" font-family="KK">?</text>`,
  jaht: () => `${ruut(4, 3, 28, 34, '#fff', '#47766F', 3)}${[0, 1, 2].map(i => `<circle cx="10" cy="${11 + i * 9.5}" r="2.6" fill="#fff" stroke="#263633" stroke-width=".9"/><line x1="15" y1="${11 + i * 9.5}" x2="27" y2="${11 + i * 9.5}" stroke="#B3BDB9" stroke-width="1.6" stroke-linecap="round"/>`).join('')}<path d="M8.6 11L9.8 12.4L12.2 9.4M8.6 20.5L9.8 21.9L12.2 18.9" fill="none" stroke="#2E8A4C" stroke-width="1.2" stroke-linecap="round"/>${pilt('vaher', 22, 22, 17, { joon: 5 })}`,
});
Object.assign(MANGUD, {
  jutt: { nimi: 'Jutustamine', kirj: 'Jutukaardid, jutukuubikud ja järjestuslood', ik: MIK.jutt, tee: jutt, pildid: false,
    alg: { osad: ['kaardid'], kat: ['kes', 'kus', 'mis'], mitu: 8, lugusid: 6, lopp: 'pilt', numbrid: false },
    valikud: [
      { k: 'osad', silt: 'Mida teha', multi: true, v: [['kaardid', 'Jutukaardid'], ['kuubikud', 'Jutukuubikud'], ['jarjestus', 'Järjestuslood']] },
      { k: 'kat', silt: 'Kaardid ja kuubikud', multi: true, v: Object.entries(JUTT_KAT).map(([k, v]) => [k, v.nimi]), nah: (sd) => (sd.osad || []).some(x => x !== 'jarjestus') },
      { k: 'mitu', silt: 'Kaarte igast värvist', v: [[4, '4'], [8, '8'], [12, '12']], nah: (sd) => (sd.osad || []).includes('kaardid') },
      { k: 'lugusid', silt: 'Järjestuslugusid', v: [[3, '3'], [6, '6'], [9, '9']], nah: (sd) => (sd.osad || []).includes('jarjestus') },
      { k: 'lopp', silt: 'Viimane kaart', v: [['pilt', 'Pildiga'], ['joonista', 'Mis edasi? Laps joonistab']], nah: (sd) => (sd.osad || []).includes('jarjestus') },
      { k: 'numbrid', silt: 'Järjekorra number täpis', v: [[false, 'Ei'], [true, 'Jah (saab ise kontrollida)']], nah: (sd) => (sd.osad || []).includes('jarjestus') },
    ] },
  jaht: { nimi: 'Õue avastusjaht', kirj: 'Leia õuest: loodus, värvid või kujundid', ik: MIK.jaht, tee: jaht, pildid: false, mangijad: true,
    nimed: { hint: 'Igaüks saab oma jahilehe.', arvSilt: 'lehte' },
    alg: { tyyp: 'loodus', aeg: praeguneAeg(), ruute: 9, joonista: true },
    valikud: [
      { k: 'tyyp', silt: 'Mida otsime', v: [['loodus', 'Loodus'], ['varvid', 'Värvid'], ['kujundid', 'Kujundid']] },
      { k: 'aeg', silt: 'Aastaaeg', v: [['kevad', 'Kevad'], ['suvi', 'Suvi'], ['sygis', 'Sügis'], ['talv', 'Talv']], nah: (sd) => sd.tyyp === 'loodus' },
      { k: 'ruute', silt: 'Mitu asja', v: [[6, '6'], [9, '9'], [12, '12']] },
      { k: 'joonista', silt: 'Ruum joonistamiseks', v: [[true, 'Jah'], [false, 'Ei']] },
    ] },
});
// Jutukaartidel ja jahil on oma pildid: kujunduse stiil kehtib, pildipakke ei ole vaja.
MANGUD.jutt.naide = 'kass';
MANGUD.jaht.naide = 'vaher';
