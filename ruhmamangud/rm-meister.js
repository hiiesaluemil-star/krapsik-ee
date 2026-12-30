'use strict';
// Krapsiku meisterdamine (31.12.2026): maskid, peavõrud, sünnipäevakroonid, sõrme- ja pulganukud.
// Vajab: rm-joonis.js, rm-pildid.js, rm-mangud.js (mLeht, loikeLehed).

// Tegelase laius 100-kastis (x0…x1, kõrvad ja vurrud kaasa) ja pea raadius külgaukude jaoks.
const MASK_KAST = { krapsik: [24, 99, 27], janes: [24, 76, 26], karu: [17, 83, 28], rebane: [22, 78, 28], konn: [16, 84, 34], kass: [16, 84, 27], siil: [9, 91, 24], hiir: [9, 91, 25] };
const MEISTER_STIILID = ['varviline', 'pastell', 'varvi'];
const tegStiil = (o) => MEISTER_STIILID.includes(o.stiil) ? o.stiil : 'varviline';

/** Tegelase hall ääris (lõikejoon): sama kuju paksu heleda joonega. [paks] mm. */
function aaris(k, ri, x, y, s, paks = 6) {
  return tegelane(k, ri, x, y, s)
    .replace(/class="[^"]*"/g, '')
    .replace(/fill="#[0-9a-fA-F]{3,6}"/g, 'fill="#fff"')
    .replace(/stroke="none"/g, '')
    .replace(/stroke-width="[^"]*"/g, '')
    .replace(/<g transform="([^"]*)" stroke="[^"]*"/, `<g transform="$1" stroke="#C9D2CE" stroke-width="${f2(paks * 100 / s)}"`)
    .replace(/fill="none"/g, 'fill="none" stroke-width="0"')
    .replace(/fill-opacity="[^"]*"/g, '');
}
const tegelasteKorjaja = (silt) => ({
  k: 'tegelased', silt, max: 8, min: 1,
  kirjed: (s) => Object.entries(TEGELASED).map(([k, t]) => [k, tegelane(k, s.ri, 4, 4, 92), t.nimi]),
  info: (n) => n === 1 ? 'Valitud 1 tegelane.' : `Valitud ${n} tegelast.`,
});
const tegelasedValitud = (sd) => (sd.tegelased || []).filter(k => TEGELASED[k]);

// --- Mask --------------------------------------------------------------------------------
function mask(o) {
  const sd = o.sd, lehed = [], ri = o.ri === 'prillid' ? 'ilma' : o.ri, st = tegStiil(o);
  for (const k of tegelasedValitud(sd)) {
    const t = TEGELASED[k], [bx0, bx1, pr] = MASK_KAST[k];
    const S = Math.min(2.1, 30 / t.a.dx), s = 100 * S;
    const x0 = 105 - (bx0 + bx1) / 2 * S, y0 = 150 - 58 * S;
    const ex = 105 + (50 - (bx0 + bx1) / 2) * S, ey = y0 + t.a.eye * S, hx = Math.max(21, Math.min(27, t.a.dx * S));
    let g = aaris(k, ri, x0, y0, s, 9) + tegelaneStiil(k, ri, x0, y0, s, st, { ilmaSilmadeta: true, joon: 1.5 });
    for (const sg of [-1, 1]) {
      g += `<circle cx="${f2(ex + sg * hx)}" cy="${f2(ey)}" r="9.5" fill="#fff" stroke="${INK}" stroke-width="1"/>`;
      g += tekst('LÕIKA', ex + sg * hx, ey + 1, 2.4, { bold: true, anchor: 'middle', color: HALL2 });
    }
    if (sd.kinnitus === 'kumm') {
      for (const sg of [-1, 1]) g += `<circle cx="${f2(ex + sg * (pr - 4.5) * S)}" cy="${f2(ey)}" r="2.2" fill="#fff" stroke="${INK}" stroke-width="0.7"/>`;
    } else {
      const hx0 = ex + pr * S * 0.42, hy0 = y0 + 80 * S;
      g = `<rect x="${f2(hx0 - 8)}" y="${f2(hy0)}" width="16" height="66" rx="3" fill="#F1F4F3" stroke="#C9D2CE" stroke-width="7"/>` + g;
      g += `<rect x="${f2(hx0 - 8)}" y="${f2(hy0 + 12)}" width="16" height="54" rx="3" fill="#F1F4F3" stroke="${GREY}" stroke-width="0.4"/>`;
      g += `<text x="${f2(hx0 + 1.2)}" y="${f2(hy0 + 39)}" font-size="3" font-weight="700" fill="${GREY}" text-anchor="middle" transform="rotate(-90 ${f2(hx0 + 1.2)} ${f2(hy0 + 39)})">KLEEBI PULK SIIA</text>`;
    }
    const juh = sd.kinnitus === 'kumm'
      ? 'Lõika mask välja mööda halli ääre välisserva ja lõika silmaaugud. Tee külgedele väikesed augud ja seo kummipael. Paksem paber on parem.'
      : 'Lõika mask välja mööda halli ääre välisserva ja lõika silmaaugud. Kleebi pulk (nt jäätisepulk või puupulk) teibiga varre taha.';
    for (let n = 0; n < o.komplekte; n++) lehed.push({ svg: mLeht(o, { pealkiri: 'Mask', alam: t.nimi, loika: true, juhend: juh }, g), silt: 'Mask · ' + t.nimi });
  }
  return { lehed, teade: '' };
}

// --- Peavõru -------------------------------------------------------------------------------
function voruRiba(x, y, w, h, o, i, { tekst: t = '', otsad = false, ylal = false } = {}) {
  const c = kujVarv(o.kuj, i), bg = o.kuj === 'puhas' || o.stiil === 'varvi' ? '#fff' : kujHele(o.kuj, i);
  let s = `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="3" fill="${o.kuj === 'tapid' ? 'url(#rmTapid)' : bg}" class="p cs" stroke="${c}" stroke-width="0.7"/>`;
  if (otsad) for (const xx of [x, x + w - 14]) s += `<rect x="${f2(xx)}" y="${f2(y)}" width="14" height="${f2(h)}" rx="3" fill="#F1F4F3" stroke="${GREY}" stroke-width="0.4"/>` + `<text x="${f2(xx + 7)}" y="${f2(y + h / 2 + 1)}" font-size="3.2" font-weight="700" fill="${GREY}" text-anchor="middle">LIIMI</text>`;
  const n = Math.floor((w - (otsad ? 34 : 10)) / 16), x1 = x + (otsad ? 17 : 5) + ((w - (otsad ? 34 : 10)) - n * 16) / 2;
  for (let k = 0; k < n; k++) {
    const cx = x1 + 8 + k * 16, cy = y + h / 2;
    if ((t || ylal) && Math.abs(cx - (x + w / 2)) < Math.max(ylal ? 30 : 0, t ? Math.min(90, laius(t, h * 0.42, true)) / 2 + 10 : 0)) continue;
    if (o.kuj === 'mets') s += leheke(cx, cy, 6.5, k % 2 ? 30 : -30, c);
    else if (o.kuj === 'talv') s += helves(cx, cy, 6, c);
    else if (o.kuj === 'muinasjutt') s += tahekene(cx, cy, 6.6, c);
    else if (o.kuj === 'kevad') s += lill2(cx, cy, 7, c);
    else if (o.kuj === 'meri') s += `<path d="M${f2(cx - 6)} ${f2(cy)}q1.5 -2.4 3 0t3 0t3 0t3 0" fill="none" stroke="${c}" stroke-width="0.8" class="cs" stroke-linecap="round"/>`;
    else if (o.kuj === 'vikerkaar') s += `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="2.6" fill="${RAAMID[k % RAAMID.length]}" class="p cs" stroke="${INK}" stroke-width="0.3"/>`;
    else if (o.kuj !== 'tapid') s += `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="1.4" fill="${c}" class="c"/>`;
  }
  if (t) s += mahuTekst(t, x + w / 2, y + h * 0.72, 90, h * 0.4, { bold: true });
  return s;
}
/** Tükid lõikelehtedele: [{ h, joonista(x, y) }] üksteise alla, nii mitu kui lehele mahub. */
function tykiLehed(o, tykid, pealkiri, juh) {
  const lehed = []; let i = 0, nr = 0;
  while (i < tykid.length) {
    const y1 = nr === 0 ? 260 : 280; let y = 18, k = '';
    while (i < tykid.length && (y + tykid[i].h <= y1 || y === 18)) {
      k += tykid[i].joonista(10, y);
      y += tykid[i].h + 5;
      if (i < tykid.length - 1 && y + tykid[i + 1].h <= y1) k += joon(8, y - 2.5, 202, y - 2.5, LINE, 0.25, ' stroke-dasharray="2 1.5"');
      i++;
    }
    lehed.push({ svg: mLeht(o, { pealkiri, loika: true, juhend: nr === 0 ? juh : '' }, k), silt: pealkiri + (nr ? ` · ${nr + 1}` : '') });
    nr++;
  }
  return lehed;
}
const nimekiri = (o, yhik) => o.nimed.length ? o.nimed : Array.from({ length: Math.min(40, o.mangijad) }, () => '');
function voru(o) {
  const sd = o.sd, tegs = tegelasedValitud(sd), st = tegStiil(o), tykid = [];
  nimekiri(o).forEach((nimi, i) => {
    const k = tegs[i % tegs.length];
    tykid.push({ h: 88, joonista: (x, y) => {
      const hs = 70, hx = 105 - hs / 2, hy = y - 1;
      return aaris(k, o.ri, hx, hy, hs, 4) + voruRiba(x, y + 60, 190, 27, o, i, { tekst: nimi.toLocaleUpperCase('et'), ylal: true }) + tegelaneStiil(k, o.ri, hx, hy, hs, st, { joon: 1 });
    } });
    for (let j = 0; j < 2; j++) tykid.push({ h: 24, joonista: (x, y) => voruRiba(x, y, 190, 24, o, i, { otsad: true }) });
  });
  return { lehed: tykiLehed(o, tykid, 'Peavõru', 'Lõika tükid välja. Liimi ribad esiosa külge ja mõõda lapse pea järgi: üleliigse osa võib ära lõigata. Kinnita klambri või teibiga.'), teade: '' };
}

// --- Sünnipäevakroon -----------------------------------------------------------------------
const KROONI_VARVID = { kuld: ['#FFC83D', '#B8891F'], roosa: ['#F8A5C2', '#C2497A'], sinine: ['#90C4F0', '#2F6DB8'], roheline: ['#A5D6A7', '#2E8A4C'], lilla: ['#CDB4E8', '#8E5BB5'] };
function kroon(o) {
  const sd = o.sd, [vf, vt] = KROONI_VARVID[sd.varv] || KROONI_VARVID.kuld, tykid = [], st = tegStiil(o);
  const vanus = String(sd.vanus || '').trim().slice(0, 3);
  nimekiri(o).forEach((nimi, i) => {
    tykid.push({ h: 96, joonista: (x, y) => {
      const yb = y + 66, w = 190, n = 5, pw = w / n;
      let d = `M${x} ${yb + 28}V${yb}`;
      for (let k = 0; k < n; k++) { if (k === 2) d += `L${f2(x + pw * 3)} ${yb}`; else d += `L${f2(x + pw * k + pw / 2)} ${f2(y + 24)}L${f2(x + pw * (k + 1))} ${yb}`; }
      d += `V${yb + 28}Z`;
      let s = `<path d="${d}" fill="${st === 'varvi' ? '#fff' : vf}" class="p" stroke="${vt}" stroke-width="0.9" stroke-linejoin="round"/>`;
      s += `<rect x="${x}" y="${yb}" width="${w}" height="28" fill="${st === 'varvi' ? '#fff' : hele(vf, 0.45)}" class="p" stroke="${vt}" stroke-width="0.9"/>`;
      for (let k = 0; k < n; k++) {
        if (k === 2) continue;
        const cx = x + pw * k + pw / 2;
        s += `<circle cx="${f2(cx)}" cy="${f2(y + 22)}" r="4" fill="${st === 'varvi' ? '#fff' : vf}" class="p" stroke="${vt}" stroke-width="0.9"/>`;
        s += `<circle cx="${f2(cx)}" cy="${f2(yb - 13)}" r="5.5" fill="${st === 'varvi' ? '#fff' : RAAMID[(k + 2) % RAAMID.length]}" class="p" stroke="${INK}" stroke-width="0.5"/>`;
      }
      const cx = x + w / 2, cy = y + 47;
      s += `<polygon points="${tahtKuju(cx, cy, 27, 12.5)}" fill="#fff" stroke="${vt}" stroke-width="1.1" stroke-linejoin="round"/>`;
      if (sd.keskel === 'vanus' && vanus) s += tekst(vanus, cx, cy + 7, vanus.length > 1 ? 15 : 20, { bold: true, anchor: 'middle', color: vt, cls: 'c' });
      else s += tegelaneStiil(o.teg, o.ri === 'kroon' ? 'ilma' : o.ri, cx - 15, cy - 15, 30, st);
      const nt = nimi ? nimi.toLocaleUpperCase('et') : '';
      if (nt) s += mahuTekst(nt, cx, yb + 19.5, 150, 13, { bold: true });
      else s += joon(cx - 55, yb + 20, cx + 55, yb + 20, GREY, 0.4);
      return s;
    } });
    for (let j = 0; j < 2; j++) tykid.push({ h: 26, joonista: (x, y) => {
      let s = `<rect x="${x}" y="${y}" width="190" height="26" rx="3" fill="${st === 'varvi' ? '#fff' : hele(vf, 0.45)}" class="p" stroke="${vt}" stroke-width="0.8"/>`;
      for (const xx of [x, x + 176]) s += `<rect x="${xx}" y="${y}" width="14" height="26" rx="3" fill="#F1F4F3" stroke="${GREY}" stroke-width="0.4"/><text x="${xx + 7}" y="${f2(y + 14)}" font-size="3.2" font-weight="700" fill="${GREY}" text-anchor="middle">LIIMI</text>`;
      s += mahuTekst('PALJU ÕNNE!', x + 95, y + 16.5, 120, 11, { bold: true, color: vt, cls: 'c' });
      for (const xx of [x + 26, x + 164]) s += `<polygon points="${tahtKuju(xx, y + 13, 6, 2.7)}" fill="${st === 'varvi' ? '#fff' : vf}" class="p" stroke="${vt}" stroke-width="0.6" stroke-linejoin="round"/>`;
      return s;
    } });
  });
  return { lehed: tykiLehed(o, tykid, 'Sünnipäevakroon', 'Lõika kroon ja ribad välja. Liimi ribad krooni otstesse ja mõõda sünnipäevalapse pea järgi. Lapsed võivad krooni ise kaunistada.'), teade: '' };
}

// --- Sõrme- ja pulganukud -----------------------------------------------------------------
function nukud(o) {
  const sd = o.sd, tegs = tegelasedValitud(sd), st = tegStiil(o), kaardid = [];
  for (let n = 0; n < o.komplekte; n++) for (const k of tegs) kaardid.push(k);
  const lehed = [];
  if (sd.tyyp === 'sormed') {
    const items = kaardid.map((k, i) => ({ joonista: (x, y, w, h) => {
      const hs = 34, hx = x + w / 2 - hs / 2, by = y + h - 17;
      const c = kujVarv(o.kuj, i), bg = o.kuj === 'puhas' || st === 'varvi' ? '#fff' : kujHele(o.kuj, i);
      let s = `<rect x="${f2(x + 1)}" y="${f2(by)}" width="${f2(w - 2)}" height="15" rx="2" fill="${bg}" class="p cs" stroke="${c}" stroke-width="0.6"/>`;
      s += `<rect x="${f2(x + w - 11)}" y="${f2(by)}" width="10" height="15" rx="2" fill="#F1F4F3" stroke="${GREY}" stroke-width="0.35"/><text x="${f2(x + w - 6)}" y="${f2(by + 8.6)}" font-size="2" font-weight="700" fill="${GREY}" text-anchor="middle">LIIMI</text>`;
      return s + aaris(k, o.ri, hx, by - hs * 0.8, hs, 3) + tegelaneStiil(k, o.ri, hx, by - hs * 0.8, hs, st);
    } }));
    loikeLehed(items, 63, 50, 262).forEach(l => lehed.push({ svg: mLeht(o, { pealkiri: 'Sõrmenukud', loika: true, juhend: l.nr === 0 ? 'Lõika nukk välja koos ribaga. Keera riba ümber lapse sõrme ja liimi otsad kokku. Nukud sobivad jutustamiseks ja laulumängudeks.' : '' }, l.keha), silt: 'Sõrmenukud' }));
  } else {
    const items = kaardid.map((k) => ({ joonista: (x, y, w, h) => {
      const hs = Math.min(w, h - 34) * 0.98, hx = x + w / 2 - hs / 2, hy = y + 2, py = hy + hs * 0.84;
      let s = `<rect x="${f2(x + w / 2 - 8)}" y="${f2(py)}" width="16" height="${f2(y + h - py - 2)}" rx="3" fill="#F1F4F3" stroke="#C9D2CE" stroke-width="6"/>`;
      s += aaris(k, o.ri, hx, hy, hs, 6) + `<rect x="${f2(x + w / 2 - 8)}" y="${f2(py + 6)}" width="16" height="${f2(y + h - py - 8)}" rx="3" fill="#F1F4F3" stroke="${GREY}" stroke-width="0.4"/>`;
      s += `<text x="${f2(x + w / 2 + 1)}" y="${f2(py + (y + h - py) / 2 + 2)}" font-size="2.8" font-weight="700" fill="${GREY}" text-anchor="middle" transform="rotate(-90 ${f2(x + w / 2 + 1)} ${f2(py + (y + h - py) / 2 + 2)})">KLEEBI PULK</text>`;
      return s + tegelaneStiil(k, o.ri, hx, hy, hs, st, { joon: 1.2 });
    } }));
    loikeLehed(items, 95, 122, 262).forEach(l => lehed.push({ svg: mLeht(o, { pealkiri: 'Pulganukud', loika: true, juhend: l.nr === 0 ? 'Lõika nukk välja mööda halli ääre välisserva. Kleebi pulk teibiga varre taha. Paksem paber või papp teeb nuku tugevamaks.' : '' }, l.keha), silt: 'Pulganukud' }));
  }
  return { lehed, teade: '' };
}

const MEISTER_MIK = {
  mask: () => `<path d="M6 16C6 8 14 6 20 10C26 6 34 8 34 16C34 26 28 32 20 32C12 32 6 26 6 16Z" fill="#e8833a" stroke="#263633" stroke-width="1.1"/><circle cx="14" cy="18" r="3.6" fill="#fff" stroke="#263633" stroke-width="1"/><circle cx="26" cy="18" r="3.6" fill="#fff" stroke="#263633" stroke-width="1"/><path d="M6 16L2 10M34 16L38 10" stroke="#B3BDB9" stroke-width="1.2"/>`,
  voru: () => `<rect x="2" y="22" width="36" height="9" rx="2" fill="#E6F1EA" stroke="#47766F" stroke-width="1.1"/>${tegelane('janes', 'ilma', 10, 2, 22)}`,
  kroon: () => `<path d="M3 32V16L10 22L20 6L30 22L37 16V32Z" fill="#FFC83D" stroke="#B8891F" stroke-width="1.1" stroke-linejoin="round"/><text x="20" y="29" font-size="9" font-weight="700" fill="#B8891F" text-anchor="middle" font-family="KK">5</text>`,
  nukud: () => `<rect x="17" y="24" width="6" height="14" rx="1.5" fill="#F1F4F3" stroke="#9AA5A0" stroke-width="1"/>${tegelane('karu', 'ilma', 6, 0, 28)}`,
};
const MEISTER = {
  mask: { nimi: 'Maskid', kirj: 'Silmaaukudega, kummi või pulgaga', ik: MEISTER_MIK.mask, tee: mask, pildid: false,
    korjaja: tegelasteKorjaja('Tegelased'), osad: ['stiil', 'ri'], stiilid: MEISTER_STIILID, ilmaRiieteta: ['prillid'], naide: 'kass',
    riNaide: (sd) => tegelasedValitud(sd)[0] || 'krapsik', komplekteSilt: 'Igast maskist:', sega: false,
    paber: 'Maskid ja nukud peavad kauem vastu paksemal paberil (160–250 g). Paber: A4, suurus 100 %.',
    alg: { tegelased: ['krapsik', 'janes', 'karu', 'rebane'], kinnitus: 'kumm' },
    valikud: [{ k: 'kinnitus', silt: 'Kuidas mask peas püsib', v: [['kumm', 'Kummipael'], ['pulk', 'Pulk käes']] }] },
  voru: { nimi: 'Peavõrud', kirj: 'Tegelane laubal, ribad ümber pea', ik: MEISTER_MIK.voru, tee: voru, pildid: false, mangijad: true,
    korjaja: tegelasteKorjaja('Tegelased (vahelduvad)'), osad: ['stiil', 'kuj', 'ri'], stiilid: MEISTER_STIILID, naide: 'kass',
    riNaide: (sd) => tegelasedValitud(sd)[0] || 'krapsik', sega: false,
    nimed: { pealkiri: 'Kellele', hint: 'Igaüks saab oma peavõru, nimi on esiküljel.', arvSilt: 'võru', ph: 'Laste nimed, üks nimi reale (ei pea)\nMia\nKarl' },
    paber: 'Peavõru peab kauem vastu paksemal paberil (160–200 g). Paber: A4, suurus 100 %.',
    alg: { tegelased: ['janes'] }, valikud: [] },
  kroon: { nimi: 'Sünnipäevakroon', kirj: 'Nimi ja vanus, „Palju õnne!“', ik: MEISTER_MIK.kroon, tee: kroon, pildid: false, mangijad: true,
    osad: ['stiil', 'teg', 'ri'], stiilid: ['varviline', 'varvi'], tegSilt: '(krooni keskel, kui vanust ei näidata)', naide: 'tort', sega: false,
    nimed: { pealkiri: 'Sünnipäevalaps', hint: 'Igale nimele oma kroon.', arvSilt: 'krooni', arvEes: 'Ilma nimeta:', ph: 'Sünnipäevalapse nimi\nMia' },
    paber: 'Kroon peab kauem vastu paksemal paberil (160–200 g). Paber: A4, suurus 100 %.',
    alg: { keskel: 'vanus', vanus: '5', varv: 'kuld' },
    valikud: [
      { k: 'keskel', silt: 'Tähe sees', v: [['vanus', 'Vanus'], ['tegelane', 'Tegelane']] },
      { k: 'vanus', silt: 'Mitu aastat', tekst: true, max: 3, ph: 'nt 5', nah: (sd) => sd.keskel === 'vanus' },
      { k: 'varv', silt: 'Krooni värv', v: [['kuld', 'Kuld'], ['roosa', 'Roosa'], ['sinine', 'Sinine'], ['roheline', 'Roheline'], ['lilla', 'Lilla']] },
    ] },
  nukud: { nimi: 'Nukud', kirj: 'Sõrmenukud ja pulganukud jutustamiseks', ik: MEISTER_MIK.nukud, tee: nukud, pildid: false,
    korjaja: tegelasteKorjaja('Tegelased'), osad: ['stiil', 'kuj', 'ri'], stiilid: MEISTER_STIILID, naide: 'kass', sega: false,
    riNaide: (sd) => tegelasedValitud(sd)[0] || 'krapsik', komplekteSilt: 'Igast nukust:',
    paber: 'Nukud peavad kauem vastu paksemal paberil (160–250 g). Paber: A4, suurus 100 %.',
    alg: { tegelased: Object.keys(TEGELASED), tyyp: 'sormed' },
    valikud: [{ k: 'tyyp', silt: 'Nuku liik', v: [['sormed', 'Sõrmenukud'], ['pulk', 'Pulganukud']] }] },
};
