'use strict';
// Loodusõpetus: vooluring (patarei, lamp, lüliti, juhe). Pildid või skeemi tähised.

AINED.loodus = 'Loodusõpetus';

const JUHE = '#263633', VASK = '#C8793A', KLAAS = '#FFF6C9', PAT = '#E9B949', PAT2 = '#3C4A47';

// --- Osad (pildina) ------------------------------------------------------
/** Patarei pikali. Keskpunkt cx, cy; laius w. Tagastab { svg, m: [x,y] (−), p: [x,y] (+) }. */
function patarei(cx, cy, w = 20) {
  const h = w * 0.42, x = cx - w / 2, y = cy - h / 2, nupp = w * 0.08;
  const svg = `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w * 0.3)}" height="${f2(h)}" fill="${PAT2}" stroke="${INK}" stroke-width="0.4" class="p"/>`
    + `<rect x="${f2(x + w * 0.3)}" y="${f2(y)}" width="${f2(w * 0.7)}" height="${f2(h)}" fill="${PAT}" stroke="${INK}" stroke-width="0.4" class="p"/>`
    + `<rect x="${f2(x + w)}" y="${f2(cy - h * 0.18)}" width="${f2(nupp)}" height="${f2(h * 0.36)}" fill="#B9C2BF" stroke="${INK}" stroke-width="0.35"/>`
    + tekst('−', x + w * 0.15, cy + h * 0.2, h * 0.62, { bold: true, color: '#fff', anchor: 'middle' })
    + tekst('+', x + w * 0.86, cy + h * 0.22, h * 0.62, { bold: true, color: INK, anchor: 'middle' });
  return { svg, m: [x, cy], p: [x + w + nupp, cy] };
}
/** Lamp pesas. Pesa alumine keskkoht cx, y. Klemmid pesa külgedel. */
function lamp(cx, y, s = 1, poleb = false) {
  const r = 5.2 * s, py = y - 3.2 * s, gy = py - 3.4 * s - r * 0.85;
  let o = '';
  if (poleb) for (let i = 0; i < 7; i++) {
    const a = Math.PI + (i * Math.PI) / 6;
    o += joon(cx + Math.cos(a) * (r + 1.4), gy + Math.sin(a) * (r + 1.4), cx + Math.cos(a) * (r + 3.8), gy + Math.sin(a) * (r + 3.8), VAST, 0.6, ' class="v" stroke-linecap="round"');
  }
  o += `<circle cx="${f2(cx)}" cy="${f2(gy)}" r="${f2(r)}" fill="${poleb ? '#FFE27A' : KLAAS}" stroke="${INK}" stroke-width="0.4" class="p"/>`;
  o += `<path d="M${f2(cx - 1.4 * s)} ${f2(py - 3.4 * s)} L${f2(cx - 0.7 * s)} ${f2(gy)} l${f2(0.7 * s)} ${f2(1.2 * s)} l${f2(0.7 * s)} ${f2(-1.2 * s)} L${f2(cx + 1.4 * s)} ${f2(py - 3.4 * s)}" fill="none" stroke="${INK}" stroke-width="0.3"/>`;
  o += `<rect x="${f2(cx - 2.4 * s)}" y="${f2(py - 3.4 * s)}" width="${f2(4.8 * s)}" height="${f2(3.4 * s)}" fill="#B9C2BF" stroke="${INK}" stroke-width="0.35"/>`;
  o += `<rect x="${f2(cx - 6 * s)}" y="${f2(py)}" width="${f2(12 * s)}" height="${f2(3.2 * s)}" rx="0.6" fill="#7E8E8A" stroke="${INK}" stroke-width="0.35" class="p"/>`;
  const a = [cx - 6 * s, y - 1.6 * s], b = [cx + 6 * s, y - 1.6 * s];
  o += [a, b].map(([x, yy]) => `<circle cx="${f2(x)}" cy="${f2(yy)}" r="${f2(0.9 * s)}" fill="#E3C27A" stroke="${INK}" stroke-width="0.3"/>`).join('');
  return { svg: o, a, b };
}
/** Lüliti pikali: klemmid a (vasak) ja b (parem). kinni = ühendatud. */
function lyliti(x1, x2, y, kinni) {
  const a = [x1, y], b = [x2, y];
  let o = `<rect x="${f2(x1 - 1.6)}" y="${f2(y - 0.2)}" width="${f2(x2 - x1 + 3.2)}" height="2.6" rx="0.8" fill="#E8E2D6" stroke="${INK}" stroke-width="0.3" class="p"/>`;
  const L = x2 - x1;
  o += kinni ? joon(x1, y, x2 - 0.4, y - 0.2, INK, 0.9, ' stroke-linecap="round"')
    : joon(x1, y, x1 + L * 0.82 * Math.cos(0.55), y - L * 0.82 * Math.sin(0.55), INK, 0.9, ' stroke-linecap="round"');
  o += [a, b].map(([x, yy]) => `<circle cx="${f2(x)}" cy="${f2(yy)}" r="0.95" fill="#E3C27A" stroke="${INK}" stroke-width="0.3"/>`).join('');
  return { svg: o, a, b };
}
/** Juhe punktist punkti (murdjoon). */
const juhe = (pts, { varv = JUHE, w = 0.75, cls = '', kriips = false } = {}) =>
  `<polyline points="${pts.map(([x, y]) => f2(x) + ',' + f2(y)).join(' ')}" fill="none" stroke="${varv}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${kriips ? ' stroke-dasharray="1.6 1.2"' : ''}${cls ? ` class="${cls}"` : ''}/>`;

// --- Osad (skeemi tähisena) ---------------------------------------------------
function sPatarei(cx, cy, w = 20) {
  const o = joon(cx - 1.2, cy - 2.4, cx - 1.2, cy + 2.4, INK, 1.2) + joon(cx + 1.2, cy - 4.5, cx + 1.2, cy + 4.5, INK, 0.6)
    + tekst('−', cx - 3.6, cy - 3.4, 3, { anchor: 'middle' }) + tekst('+', cx + 3.6, cy - 3.4, 3, { anchor: 'middle' });
  return { svg: o, m: [cx - w / 2, cy], p: [cx + w / 2, cy], sees: [[cx - w / 2, cy, cx - 1.2, cy], [cx + 1.2, cy, cx + w / 2, cy]] };
}
function sLamp(cx, cy, r = 3.6, poleb = false) {
  const d = r * 0.7;
  let o = `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r)}" fill="${poleb ? '#FFE27A' : '#fff'}" stroke="${INK}" stroke-width="0.5"${poleb ? ' class="p"' : ''}/>`
    + joon(cx - d, cy - d, cx + d, cy + d, INK, 0.5) + joon(cx - d, cy + d, cx + d, cy - d, INK, 0.5);
  if (poleb) for (let i = 0; i < 5; i++) { const a = -Math.PI * 0.9 + i * Math.PI * 0.2; o += joon(cx + Math.cos(a) * (r + 1.2), cy + Math.sin(a) * (r + 1.2), cx + Math.cos(a) * (r + 3.4), cy + Math.sin(a) * (r + 3.4), VAST, 0.5, ' class="v"'); }
  return { svg: o, a: [cx - r, cy], b: [cx + r, cy] };
}
function sLyliti(x1, x2, y, kinni) {
  const L = x2 - x1;
  const o = (kinni ? joon(x1, y, x2 + 0.6, y - 1.1, INK, 0.7, ' stroke-linecap="round"') : joon(x1, y, x1 + L * Math.cos(0.5), y - L * Math.sin(0.5), INK, 0.7, ' stroke-linecap="round"'))
    + `<circle cx="${f2(x1)}" cy="${f2(y)}" r="0.95" fill="#fff" stroke="${INK}" stroke-width="0.45"/><circle cx="${f2(x2)}" cy="${f2(y)}" r="0.95" fill="#fff" stroke="${INK}" stroke-width="0.45"/>`;
  return { svg: o, a: [x1, y], b: [x2, y] };
}

// --- Kas lamp põleb? --------------------------------------------------------
const JUHTUMID = {
  suletud: { poleb: true, lyl: null },
  kinni: { poleb: true, lyl: 'kinni' },
  lahti: { poleb: false, lyl: 'lahti' },
  katki: { poleb: false, lyl: null, katki: true },
  samaots: { poleb: false, lyl: null, sama: true },
  kinniKatki: { poleb: false, lyl: 'kinni', katki: true },
};

/** Üks väike vooluring kastis x, y (w × h). */
function ring(x, y, w, h, j, skeem, v) {
  const L = x + 6, R = x + w - 6, T = y + 14, Bt = y + h - 11, cx = (L + R) / 2;
  let o = '';
  const P = skeem ? sPatarei(cx, Bt, 18) : patarei(cx, Bt, 17);
  const poleb = v && j.poleb;
  const Lm = skeem ? sLamp(cx, T, 3.6, poleb) : lamp(cx, T + 1.6, 0.82, poleb);
  const yT = skeem ? T : Lm.a[1];
  // ülemine juhe lambini
  if (j.katki) { const ym = (yT + Bt) / 2; o += juhe([[L, ym + 4], [L, Bt]]) + juhe([[L, ym - 4], [L, yT], Lm.a]); }
  else o += juhe([[L, Bt], [L, yT], Lm.a]);
  let parem = [[Lm.b[0], Lm.b[1]], [R, yT]];
  // parem serv: lülitiga või ilma
  if (j.lyl) {
    const ym = (yT + Bt) / 2;
    // lüliti on püsti parema serva peal: joonistame pikali ja pöörame
    o += juhe([...parem, [R, ym - 5]]);
    o += `<g transform="rotate(90 ${f2(R)} ${f2(ym)})">${(skeem ? sLyliti(R - 5, R + 5, ym, j.lyl === 'kinni') : lyliti(R - 5, R + 5, ym, j.lyl === 'kinni')).svg}</g>`;
    parem = [[R, ym + 5], [R, Bt]];
  } else parem.push([R, Bt]);
  o += juhe(parem);
  // alumine juhe patareini
  if (j.sama) {
    o += juhe([[R, Bt], P.p]);
    o += juhe([[L, Bt], [L, Bt + 6.5], [P.p[0] + 1.5, Bt + 6.5], [P.p[0] + 1.5, Bt + 0.9], [P.p[0], Bt + 0.9]]);
  } else {
    o += juhe([[R, Bt], P.p]);
    o += juhe([[L, Bt], P.m]);
  }
  if (skeem) o += P.sees.map(([a, b, c, d]) => joon(a, b, c, d, JUHE, 0.75)).join('');
  o += P.svg + Lm.svg;
  return o;
}

lisaLeht({
  id: 'vooluring', aine: 'loodus', ik: '💡', nimi: 'Vooluring', kirj: 'Patarei, lamp, lüliti ja juhe. Kas lamp põleb?', klassid: [2, 3, 4], seemneta: ['kuju'],
  valikud: [{ k: 'kuju', silt: 'Osad joonisel', v: [['pilt', 'Pildina'], ['skeem', 'Skeemi tähistena']] }],
  vaikimisi: (k) => ({ kuju: k >= 4 ? 'skeem' : 'pilt' }),
  tee(o, r, v, sd) {
    const skeem = sd.kuju === 'skeem';
    let k = '';
    // A. Osad
    k += osa('A. Vooluringi osad. Kirjuta iga osa nimi.', 12, 59);
    const NIMED = ['patarei', 'lamp', 'lüliti', 'juhe'];
    const jrk = shuffle(r, NIMED);
    k += tekst('Sõnad: ' + shuffle(r, NIMED).join(' · '), 198, 59, 3.2, { anchor: 'end', color: GREY });
    jrk.forEach((n, i) => {
      const x = 12 + i * 47, y = 63, w = 44;
      k += ruut(x, y, w, 30, { r: 2, stroke: LINE, sw: 0.35 });
      const cx = x + w / 2, cy = y + 12;
      if (n === 'patarei') k += skeem ? sPatarei(cx, cy, 24).sees.map(([a, b, c, d]) => joon(a, b, c, d, JUHE, 0.75)).join('') + sPatarei(cx, cy, 24).svg : patarei(cx, cy, 22).svg;
      if (n === 'lamp') k += skeem ? joon(cx - 11, cy, cx - 3.6, cy, JUHE, 0.75) + joon(cx + 3.6, cy, cx + 11, cy, JUHE, 0.75) + sLamp(cx, cy).svg : lamp(cx, cy + 7, 0.95).svg;
      if (n === 'lyliti' || n === 'lüliti') k += skeem ? joon(cx - 11, cy, cx - 5, cy, JUHE, 0.75) + joon(cx + 5, cy, cx + 11, cy, JUHE, 0.75) + sLyliti(cx - 5, cx + 5, cy, false).svg : lyliti(cx - 7, cx + 7, cy + 2, false).svg;
      if (n === 'juhe') k += skeem ? joon(cx - 14, cy, cx + 14, cy, JUHE, 0.75) : `<path d="M${f2(cx - 15)} ${f2(cy + 3)} C ${f2(cx - 8)} ${f2(cy - 9)}, ${f2(cx)} ${f2(cy + 9)}, ${f2(cx + 7)} ${f2(cy - 2)} S ${f2(cx + 13)} ${f2(cy - 1)}, ${f2(cx + 15)} ${f2(cy - 4)}" fill="none" stroke="${VASK}" stroke-width="1.1" stroke-linecap="round" class="c"/>`;
      k += joon(x + 5, y + 26.5, x + w - 5, y + 26.5, '#8FA19C', 0.35);
      if (v) k += vt(n, cx, y + 25.6, 4.4, { anchor: 'middle' });
    });

    // B. Kas lamp põleb?
    k += osa('B. Kas lamp põleb? Tõmba ring ümber: JAH või EI.', 12, 103);
    let valik;
    do { valik = shuffle(r, Object.keys(JUHTUMID)).slice(0, 4); }
    while (!valik.some(x => JUHTUMID[x].poleb) || valik.filter(x => !JUHTUMID[x].poleb).length < 2);
    valik.forEach((id, i) => {
      const j = JUHTUMID[id], x = 12 + i * 47, y = 107, w = 44, h = 64;
      k += ruut(x, y, w, h, { r: 2, stroke: LINE, sw: 0.35 });
      k += tekst(String(i + 1), x + 3, y + 5.5, 3.6, { bold: true, color: B, cls: 'c' });
      k += ring(x, y, w, h - 10, j, skeem, v);
      const yy = y + h - 5;
      k += tekst('JAH', x + w * 0.3, yy, 4.2, { bold: true, anchor: 'middle' }) + tekst('EI', x + w * 0.7, yy, 4.2, { bold: true, anchor: 'middle' });
      if (v) k += `<ellipse cx="${f2(x + w * (j.poleb ? 0.3 : 0.7))}" cy="${f2(yy - 1.5)}" rx="6" ry="3.8" fill="none" stroke="${VAST}" stroke-width="0.6" class="v"/>`;
    });
    if (v) k += vt('Lamp põleb ainult siis, kui ring on kinni: patarei + → lamp → patarei −.', 12, 178, 3.2, { bold: false });

    // C. Ühenda ise
    k += osa('C. Joonista juhtmed nii, et lamp põleks.', 12, 185);
    const cy0 = 189;
    k += ruut(12, cy0, 110, 50, { r: 2, stroke: LINE, sw: 0.35 });
    const Pc = skeem ? sPatarei(36, cy0 + 38, 18) : patarei(36, cy0 + 38, 22);
    const Lc = skeem ? sLamp(67, cy0 + 12) : lamp(67, cy0 + 16, 1);
    const Sc = skeem ? sLyliti(93, 105, cy0 + 36, true) : lyliti(94, 106, cy0 + 36, true);
    if (skeem) k += Pc.sees.map(([a, b, c, d]) => joon(a, b, c, d, JUHE, 0.75)).join('') + joon(Lc.a[0] - 4, Lc.a[1], Lc.a[0], Lc.a[1], JUHE, 0.75) + joon(Lc.b[0], Lc.b[1], Lc.b[0] + 4, Lc.b[1], JUHE, 0.75);
    k += Pc.svg + Lc.svg + Sc.svg;
    const lA = skeem ? [Lc.a[0] - 4, Lc.a[1]] : Lc.a, lB = skeem ? [Lc.b[0] + 4, Lc.b[1]] : Lc.b;
    [Pc.m, Pc.p, lA, lB].forEach(([x, y]) => { k += `<circle cx="${f2(x)}" cy="${f2(y)}" r="0.9" fill="${INK}"/>`; });
    if (v) {
      k += juhe([Pc.m, [20, Pc.m[1]], [20, lA[1]], lA], { varv: VAST, cls: 'v', kriips: true });
      k += juhe([lB, [Sc.a[0] - 4, lB[1]], [Sc.a[0] - 4, Sc.a[1]], Sc.a], { varv: VAST, cls: 'v', kriips: true });
      k += juhe([Sc.b, [114, Sc.b[1]], [114, Pc.p[1] + 7], [Pc.p[0] + 2, Pc.p[1] + 7], [Pc.p[0] + 2, Pc.p[1]], Pc.p], { varv: VAST, cls: 'v', kriips: true });
    }
    // Teadmiseks
    k += ruut(126, cy0, 72, 50, { r: 2, fill: SOFT, stroke: SOFT, cls: 'hdr' });
    k += tekst('PEA MEELES', 130, cy0 + 6.5, 3.2, { bold: true, color: BD, cls: 'c' });
    let yy = cy0 + 8;
    for (const lause of ['Vool liigub ringiga: patareist juhet mööda lambini ja tagasi patareisse.', 'Kui ring on kuskilt lahti, lamp ei põle.', 'NB! Katseta ainult patareiga. Pistikupesa vool on eluohtlik.']) {
      const l = loik(lause, 130, yy, 64, 3.3, { bold: lause.startsWith('NB'), rida: 1.3 });
      k += l.svg; yy += l.h + 1.6;
    }

    // D. Juhib või ei juhi?
    k += osa('D. Kas see juhib elektrit? Tee rist õigesse kasti.', 12, 247);
    const JUHID = ['raudnael', 'metallist lusikas', 'münt', 'kirjaklamber', 'võti', 'alumiiniumfoolium'];
    const EI = ['kustukumm', 'puupulk', 'plastjoonlaud', 'paberileht', 'klaaskuul', 'villane lõng'];
    const asjad = shuffle(r, [...shuffle(r, JUHID).slice(0, 3).map(n => [n, 1]), ...shuffle(r, EI).slice(0, 3).map(n => [n, 0])]);
    asjad.forEach(([n, j], i) => {
      const col = i % 2, row = Math.floor(i / 2), x = 12 + col * 98, y = 253 + row * 8;
      k += tekst(n, x, y + 4, 3.6);
      [['juhib', 48], ['ei juhi', 66]].forEach(([t, dx], q) => {
        k += ruut(x + dx, y, 4.6, 4.6, { r: 0.8, stroke: '#8FA19C', sw: 0.35 }) + tekst(t, x + dx + 6, y + 3.7, 3.1, { color: GREY });
        if (v && (q === 0) === !!j) k += vt('×', x + dx + 2.3, y + 4.1, 5, { anchor: 'middle' });
      });
    });
    return { pealkiri: 'Vooluring', juhend: 'Vaata jooniseid. Vasta küsimustele A, B, C ja D.', keha: k };
  },
});

// --- Loomarühmad ------------------------------------------------------------------
const LOOMARYHM = [
  ['kala', ['kala', 'haug', 'ahven', 'lest', 'raim']],
  ['kahepaikne', ['konn']],
  ['roomaja', ['uss']],
  ['lind', ['lind', 'kana', 'tibu']],
  ['imetaja', ['koer', 'kass', 'lehm', 'siga', 'lammas', 'karu', 'rebane', 'siil', 'janes', 'hiir', 'orav', 'poder', 'hunt', 'ilves']],
  ['putukas', ['mesilane', 'lepatriinu', 'liblikas', 'sipelgas', 'rohutirts']],
  ['ämblik', ['amblik']],
];
lisaLeht({
  id: 'loomad', aine: 'loodus', ik: '🐸', nimi: 'Loomarühmad', kirj: 'Kala, kahepaikne, roomaja, lind, imetaja, putukas, ämblik', klassid: [1, 2, 3, 4],
  valikud: [],
  vaikimisi: () => ({}),
  tee(o, r, v) {
    let k = '';
    // legend
    k += ruut(12, 52, 186, 17, { r: 2, fill: SOFT, stroke: SOFT, cls: 'hdr' });
    k += tekst('SELGROOGSED', 16, 58, 3, { bold: true, color: BD, cls: 'c' }) + tekst('SELGROOTUD', 150, 58, 3, { bold: true, color: BD, cls: 'c' });
    let lx = 16;
    LOOMARYHM.forEach(([n], i) => {
      if (i === 5) lx = 150;
      const x = lx; lx += 9.5 + laius(n, 3.8, false);
      k += `<circle cx="${f2(x + 2.4)}" cy="64.2" r="2.6" fill="${B}" class="c"/>` + tekst(String(i + 1), x + 2.4, 65.4, 3.4, { bold: true, color: '#fff', anchor: 'middle' }) + tekst(n, x + 6.2, 65.6, 3.8);
    });
    // kaardid
    const valik = LOOMARYHM.map(([, l], g) => [pick(r, l), g]);
    const muud = shuffle(r, LOOMARYHM.flatMap(([, l], g) => l.map(p => [p, g])).filter(([p]) => !valik.some(([q]) => q === p))).slice(0, 5);
    const kaardid = shuffle(r, [...valik, ...muud]);
    k += osa('A. Mis rühma loom kuulub? Kirjuta kasti rühma number.', 12, 77);
    kaardid.forEach(([p, g], i) => {
      const x = 12 + (i % 4) * 47, y = 81 + Math.floor(i / 4) * 44;
      k += ruut(x, y, 44, 41, { r: 2, stroke: LINE, sw: 0.35 });
      k += pilt(p, x + 4, y + 4, 24);
      k += tekst(PILDID[p].sona.toLocaleLowerCase('et'), x + 4, y + 36, 3.8, { bold: true });
      k += ruut(x + 32, y + 28, 9, 9, { r: 1.2, stroke: '#8FA19C', sw: 0.4 });
      if (v) k += vt(String(g + 1), x + 36.5, y + 35.2, 5.6, { anchor: 'middle' });
    });
    // B
    k += osa('B. Täida lüngad. Sõnad: suled, karvad, soomused, kahepaikne, 6, 8', 12, 219);
    const laused = [['Linnu keha katavad', 'suled'], ['Imetaja keha katavad', 'karvad'], ['Kala keha katavad', 'soomused'], ['Putukal on', '6', 'jalga'], ['Ämblikul on', '8', 'jalga'], ['Konn elab vees ja maal. Ta on', 'kahepaikne']];
    laused.forEach(([a, b, c], i) => {
      const x = 14 + (i % 2) * 96, y = 229 + Math.floor(i / 2) * 11;
      k += tekst(a, x, y, 3.8);
      const lx = x + laius(a, 3.8, false) + 1.5, lw = b.length > 2 ? 24 : 9;
      k += joon(lx, y + 0.8, lx + lw, y + 0.8, '#8FA19C', 0.35);
      if (v) k += vt(b, lx + lw / 2, y - 0.2, 3.8, { anchor: 'middle' });
      if (c) k += tekst(c + '.', lx + lw + 1.2, y, 3.8); else k += tekst('.', lx + lw + 0.6, y, 3.8);
    });
    return { pealkiri: 'Loomarühmad', juhend: 'Vaata, mis on loomal keha peal ja kus ta elab. Mõni loom võib olla sulle uus.', keha: k };
  },
});

// --- Toiduahel -----------------------------------------------------------------------
const AHELAD = [
  ['hein', 'janes', 'rebane'], ['hein', 'poder', 'hunt'], ['seeme', 'hiir', 'rebane'],
  ['leht', 'rovik', 'lind'], ['hein', 'rohutirts', 'konn', 'uss'], ['hein', 'janes', 'ilves'], ['mustikas', 'hiir', 'rebane'],
];
const TOIT = [['janes', 0], ['poder', 0], ['lehm', 0], ['lammas', 0], ['hunt', 1], ['ilves', 1], ['rebane', 1], ['konn', 1], ['haug', 1], ['orav', 0]];
lisaLeht({
  id: 'toiduahel', aine: 'loodus', ik: '🦊', nimi: 'Toiduahel', kirj: 'Kes keda sööb? Pane toiduahel järjekorda', klassid: [2, 3, 4],
  valikud: [],
  vaikimisi: () => ({}),
  tee(o, r, v) {
    let k = osa('A. Kes keda sööb? Kirjuta kastidesse 1, 2, 3 … toiduahela järjekorras.', 12, 59);
    const valik = [];
    for (const a of shuffle(r, AHELAD)) if (valik.length < 4 && !valik.some(b => b[1] === a[1])) valik.push(a);
    valik.forEach((ah, i) => {
      const y = 63 + i * 33;
      k += ruut(12, y, 186, 30, { r: 2, stroke: LINE, sw: 0.35 });
      const segi = shuffle(r, ah.map((p, j) => [p, j]));
      segi.forEach(([p, j], q) => {
        const x = 18 + q * 45;
        k += pilt(p, x, y + 2, 20) + tekst(PILDID[p].sona.toLocaleLowerCase('et'), x + 10, y + 26, 3.3, { anchor: 'middle' });
        k += ruut(x + 23, y + 10, 8, 8, { r: 1.2, stroke: '#8FA19C', sw: 0.4 });
        if (v) k += vt(String(j + 1), x + 27, y + 16.3, 5, { anchor: 'middle' });
      });
      if (v) k += vt(ah.map(p => PILDID[p].sona.toLocaleLowerCase('et')).join(' → '), 194, y + 5.5, 3, { anchor: 'end', bold: false });
    });
    // B
    k += osa('B. Joonista või kirjuta oma toiduahel.', 12, 203);
    for (let i = 0; i < 3; i++) {
      const x = 14 + i * 64;
      k += ruut(x, 207, 50, 26, { r: 2, stroke: '#8FA19C', sw: 0.35 });
      if (i < 2) k += tekst('→', x + 57, 223, 8, { bold: true, color: B, anchor: 'middle', cls: 'c' });
    }
    // C
    k += osa('C. Kes sööb ainult taimi? Kes sööb teisi loomi? Tee rist.', 12, 241);
    const loomad = shuffle(r, TOIT).slice(0, 6);
    loomad.forEach(([p, lt], i) => {
      const x = 12 + (i % 3) * 64, y = 246 + Math.floor(i / 3) * 13;
      k += pilt(p, x, y, 10) + tekst(PILDID[p].sona.toLocaleLowerCase('et'), x + 12, y + 6.4, 3.6);
      [['taimi', 32], ['loomi', 48]].forEach(([t, dx], q) => {
        k += ruut(x + dx, y + 2.4, 4.6, 4.6, { r: 0.8, stroke: '#8FA19C', sw: 0.35 }) + tekst(t, x + dx + 5.6, y + 6.2, 3, { color: GREY });
        if (v && q === lt) k += vt('×', x + dx + 2.3, y + 6.6, 5, { anchor: 'middle' });
      });
    });
    return { pealkiri: 'Toiduahel', juhend: 'Toiduahel algab taimest. Nool → näitab, kellele toit läheb: hein → jänes (jänes sööb heina).', keha: k };
  },
});
