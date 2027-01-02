// Kelle jäljed? – Eesti metsloomad ja nende jäljed (2027-01-02).
// Jäljed on meie oma joonistused (lihtsustatud, nagu jäljemääraja). Loomad: joonistus või vaba litsentsiga foto.
// Ainult eestikeelsel lehel.

Object.assign(PILDID, {
  metskits: { sona: 'METSKITS', svg: `
    <path fill="none" d="M40 24L36 8M37 14L30 10M60 24L64 8M63 14L70 10"/>
    <path class="p" fill="#a1887f" d="M31 38L12 26C12 38 20 46 32 46ZM69 38L88 26C88 38 80 46 68 46Z"/>
    <path class="p" fill="#a1887f" d="M32 30C40 22 60 22 68 30C72 44 64 74 56 84C52 88 48 88 44 84C36 74 28 44 32 30Z"/>
    <path class="p" fill="#fff3e0" d="M42 74C44 70 56 70 58 74C58 82 54 88 50 88C46 88 42 82 42 74Z"/>
    <ellipse class="k" fill="#263633" cx="50" cy="79" rx="5" ry="3.6"/>
    <circle class="k" fill="#263633" cx="40" cy="47" r="3"/><circle class="k" fill="#263633" cx="60" cy="47" r="3"/>` },
  metssiga: { sona: 'METSSIGA', svg: `
    <path class="p" fill="#5d4037" d="M26 36L18 12L42 26ZM74 36L82 12L58 26Z"/>
    <path class="p" fill="#795548" d="M24 42C24 22 76 22 76 42C80 58 70 70 66 74H34C30 70 20 58 24 42Z"/>
    <path fill="none" d="M40 24L42 17M50 22V14M60 24L58 17"/>
    <path class="w" fill="#fff" d="M34 76L27 63L38 70ZM66 76L73 63L62 70Z"/>
    <ellipse class="p" fill="#bcaaa4" cx="50" cy="78" rx="18" ry="12"/>
    <ellipse class="k" fill="#263633" cx="44" cy="78" rx="3" ry="4"/><ellipse class="k" fill="#263633" cx="56" cy="78" rx="3" ry="4"/>
    <circle class="k" fill="#263633" cx="38" cy="47" r="3"/><circle class="k" fill="#263633" cx="62" cy="47" r="3"/>` },
});

const JALG_V = '#3e2c23';
const jEl = (cx, cy, rx, ry, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;
const jSorad = (cx, cy, r, n, a0, a1, rx, ry) => Array.from({ length: n }, (_, i) => {
  const a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180;
  return jEl(+(cx + r * Math.cos(a)).toFixed(1), +(cy - r * Math.sin(a)).toFixed(1), rx, ry, +(90 - a * 180 / Math.PI).toFixed(0));
}).join('');
const jKabi = (y0, y1, w, tipp) => `<path d="M${50 - 2} ${y0 + 4}C${50 - w * 0.2} ${y0 - 2} ${50 - w * 0.9} ${y0 + tipp} ${50 - w} ${(y0 + y1) / 2}C${50 - w} ${y1 - 4} ${50 - w * 0.4} ${y1 + 2} ${50 - 2} ${y1 - 4}Z"/>` +
  `<path d="M${50 + 2} ${y0 + 4}C${50 + w * 0.2} ${y0 - 2} ${50 + w * 0.9} ${y0 + tipp} ${50 + w} ${(y0 + y1) / 2}C${50 + w} ${y1 - 4} ${50 + w * 0.4} ${y1 + 2} ${50 + 2} ${y1 - 4}Z"/>`;

// suurus: kui suur jälg kaardil on (päris jäljed on eri suurusega), fakt: üks lause lapsele.
const JALJED = {
  poder: { suurus: 1, fakt: 'Põdra jälg on suur – umbes nagu täiskasvanu peopesa.', svg: jKabi(10, 74, 20, 12) + jEl(34, 88, 5, 3.5, -20) + jEl(66, 88, 5, 3.5, 20) },
  metskits: { suurus: 0.62, fakt: 'Metskitse jälg on väike ja kitsas, kaks teravat sõrga.', svg: jKabi(18, 82, 13, 14) },
  metssiga: { suurus: 0.85, fakt: 'Metsseal jäävad sõrgade taha ka kaks väikest täppi.', svg: jKabi(12, 66, 17, 8) + jEl(25, 82, 6, 4, -35) + jEl(75, 82, 6, 4, 35) },
  karu: { suurus: 1, fakt: 'Karu jälg on lai, viis varvast ja pikad küüned.', svg: '<path d="M16 64C16 52 84 52 84 64C84 82 68 94 50 88C32 94 16 82 16 64Z"/>' + jSorad(50, 62, 30, 5, 160, 20, 6.5, 8) + jSorad(50, 62, 43, 5, 152, 28, 2, 3.5) },
  hunt: { suurus: 0.85, fakt: 'Hundi jälg on nagu suure koera jälg: neli varvast ja küüned.', svg: '<path d="M34 62C34 52 66 52 66 62C68 74 60 84 50 80C40 84 32 74 34 62Z"/>' + jEl(31, 44, 7, 9, -15) + jEl(69, 44, 7, 9, 15) + jEl(43, 24, 7, 10, -5) + jEl(57, 24, 7, 10, 5) + jEl(28, 31, 2, 3) + jEl(72, 31, 2, 3) + jEl(42, 10, 2, 3) + jEl(58, 10, 2, 3) },
  rebane: { suurus: 0.62, fakt: 'Rebase jäljed on väikesed ja lähevad ühes reas nagu nööril.', svg: '<path d="M38 64C38 54 62 54 62 64C63 74 56 82 50 78C44 82 37 74 38 64Z"/>' + jEl(34, 46, 6, 8.5, -10) + jEl(66, 46, 6, 8.5, 10) + jEl(44, 25, 6, 9) + jEl(56, 25, 6, 9) + jEl(43, 11, 1.8, 3) + jEl(57, 11, 1.8, 3) },
  ilves: { suurus: 0.8, fakt: 'Ilvese jälg on ümar ja küünteta – ilves peidab küüned.', svg: '<path d="M30 66C30 52 70 52 70 66C70 78 63 84 58 79C55 86 45 86 42 79C37 84 30 78 30 66Z"/>' + jEl(25, 44, 8, 9, -20) + jEl(42, 29, 8, 9.5, -5) + jEl(59, 29, 8, 9.5, 5) + jEl(76, 44, 8, 9, 20) },
  janes: { suurus: 0.9, fakt: 'Jänes hüppab: pikad tagajalad jäävad lumes ette.', svg: jEl(34, 24, 8, 18, -6) + jEl(66, 24, 8, 18, 6) + jEl(50, 62, 6, 8) + jEl(50, 86, 6, 8) },
  orav: { suurus: 0.7, fakt: 'Orava jäljed on paaris – ta hüppab puult puule.', svg: jEl(32, 34, 7, 8) + jSorad(32, 34, 12, 5, 170, 10, 2.2, 5) + jEl(68, 34, 7, 8) + jSorad(68, 34, 12, 5, 170, 10, 2.2, 5) + jEl(36, 78, 5, 6) + jSorad(36, 78, 9, 4, 160, 20, 1.8, 3.6) + jEl(64, 78, 5, 6) + jSorad(64, 78, 9, 4, 160, 20, 1.8, 3.6) },
  siil: { suurus: 0.5, fakt: 'Siili jälg on pisike, viie varbaga nagu väike käsi.', svg: '<path d="M34 64C34 52 66 52 66 64C66 78 57 86 50 82C43 86 34 78 34 64Z"/>' + jSorad(50, 62, 22, 5, 165, 15, 4.5, 7) },
};

// Vaba litsentsiga fotod Wikimedia Commonsist (vt ka fotod.html).
const JALG_FOTOD = {
  poder: ['poder.jpg', 'USDA Forest Service', 'avalik omand'],
  metskits: ['metskits.jpg', 'Hans Markus Antson', 'CC BY-SA 4.0'],
  metssiga: ['metssiga.jpg', 'Evelyn Simak', 'CC BY-SA 2.0'],
  karu: ['karu.jpg', 'Lisa Hupp / USFWS', 'avalik omand'],
  hunt: ['hunt.jpg', 'Gary Kramer / USFWS', 'avalik omand'],
  rebane: ['rebane.jpg', 'John Sarvis / USFWS', 'avalik omand'],
  ilves: ['ilves.jpg', 'David Castor', 'avalik omand'],
  janes: ['janes.jpg', 'Jean-Jacques Boujot', 'CC BY-SA 2.0'],
  orav: ['orav.jpg', 'Weeredfurries', 'CC BY-SA 4.0'],
  siil: ['siil.jpg', 'Jörg Hempel', 'CC BY-SA 2.0 de'],
};

function jalgSvg(liik, x, y, s) {
  const j = JALJED[liik], k = s * (0.62 + 0.38 * j.suurus), dx = x + (s - k) / 2, dy = y + (s - k) / 2;
  return `<g transform="translate(${dx.toFixed(2)} ${dy.toFixed(2)}) scale(${(k / 100).toFixed(4)})" fill="${JALG_V}" class="c">${j.svg}</g>`;
}
let JALG_ID = 0;
function loomaFoto(liik, x, y, w, h) {
  const f = JALG_FOTOD[liik], id = 'jf' + (++JALG_ID);
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/></clipPath>` +
    `<image href="tegija/fotod/${f[0]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`;
}

function jaljedLeht(o, r) {
  const foto = !!o.foto;
  const liigid = Object.keys(JALJED).filter(l => PILDID[l] && (!foto || JALG_FOTOD[l][1]));
  const m = { 2: 3, 3: 3, 4: 4, 5: 4, 6: 5 }[o.vanus];
  const valik = shuffle(r, liigid).slice(0, m);
  let parem;
  for (let i = 0; i < 30; i++) { parem = shuffle(r, valik); if (parem.every((b, j) => b !== valik[j])) break; }
  const sona = o.vanus >= 5, top = 54, alaH = foto ? 166 : 168, h = alaH / m;
  let k = '';
  valik.forEach((a, i) => {
    const y = top + i * h, ch = h - 5;
    k += `<rect x="14" y="${y}" width="66" height="${ch}" rx="5" fill="#fff" stroke="${GREEN}" stroke-width="0.7" class="cs"/>`;
    if (foto) {
      const fw = Math.min(ch - 4, 44);
      k += loomaFoto(a, 16, y + 2, fw, ch - 4);
      if (sona) k += tekst(PILDID[a].sona, 18 + fw + (62 - fw) / 2, y + ch / 2 + 1.5, Math.min(4.2, (60 - fw) / (PILDID[a].sona.length * 0.66)), { anchor: 'middle', bold: true });
    } else {
      const ph = ch - (sona ? 10 : 4), s = Math.min(ph, 50);
      k += pilt(a, 47 - s / 2, y + 2 + (ph - s) / 2, s);
      if (sona) k += tekst(PILDID[a].sona, 47, y + ch - 2.6, Math.min(4.2, 56 / (PILDID[a].sona.length * 0.62)), { anchor: 'middle', bold: true });
    }
    k += `<circle cx="86" cy="${y + ch / 2}" r="2.2" fill="${INK}"/>`;
  });
  parem.forEach((b, i) => {
    const y = top + i * h, ch = h - 5, s = Math.min(ch - 4, 52);
    k += `<circle cx="124" cy="${y + ch / 2}" r="2.2" fill="${INK}"/>`;
    k += `<rect x="130" y="${y}" width="66" height="${ch}" rx="5" fill="#F3EEE6" stroke="${ORANGE}" stroke-width="0.7" class="cs hdr"/>`;
    k += jalgSvg(b, 163 - s / 2, y + (ch - s) / 2, s);
  });
  // Jäljejaht õues: linnuke, kui leidsid.
  const jy = top + alaH + 3;
  k += `<rect x="14" y="${jy}" width="182" height="${foto ? 40 : 46}" rx="5" fill="${CREAM}" class="hdr"/>`;
  k += tekst('JÄLJEJAHT ÕUES', 20, jy + 7, 3.6, { bold: true, color: GREEN, cls: 'c' });
  k += tekst(o.vanus >= 5 ? 'Otsi lumelt või mudalt. Tee linnuke, kelle jälje leidsid.' : 'Otsi õues jälgi. Tee linnuke, kui leidsid.', 64, jy + 7, 3, {});
  const jaht = shuffle(r, liigid).slice(0, 6);
  jaht.forEach((l, i) => {
    const x = 20 + i * 29.5;
    k += jalgSvg(l, x, jy + 11, 18);
    k += `<rect x="${x + 19.5}" y="${jy + 21}" width="6" height="6" rx="1" fill="#fff" stroke="${INK}" stroke-width="0.5"/>`;
  });
  k += tekst('Tea: ' + JALJED[valik[0]].fakt, 20, jy + 37, 2.9, { color: INK });
  if (foto) {
    const au = valik.map(l => { const f = JALG_FOTOD[l]; return `${PILDID[l].sona.charAt(0) + PILDID[l].sona.slice(1).toLowerCase()}: ${f[1]} (${f[2]})`; }).join(' · ');
    const t = 'Fotod Wikimedia Commonsist: ' + au, i = t.length > 120 ? t.lastIndexOf(' · ', 120) : -1;
    if (i > 0) { k += tekst(t.slice(0, i), 14, 271.4, 1.9, { color: GREY }) + tekst(t.slice(i + 3), 14, 274, 1.9, { color: GREY }); }
    else k += tekst(t, 14, 273.4, 1.9, { color: GREY });
  }
  return [leht(o, 'Kelle jäljed?', o.vanus >= 5 ? 'Ühenda loom joonega tema jäljega. Loe looma nime.' : 'Ühenda loom joonega tema jäljega.', k)];
}

TOOLEHED.splice(TOOLEHED.findIndex(t => t.id === 'loom') + 1, 0,
  { id: 'jaljed', nimi: 'Kelle jäljed?', ryhm: LOODUS, kirjeldus: 'Metsloom ja tema jälg, foto või joonistus', vanus: [3, 6], teha: jaljedLeht, uus: true, ikoon: '🐾' });
if (typeof ARK !== 'undefined') ARK.jaljed = { y3: ['T3_7'], y6: ['MK12', 'T6_6'] };
{ const t = (typeof TEEMAD !== 'undefined') && TEEMAD.find(x => x.id === 'mets'); if (t && !t.lehed.includes('jaljed')) t.lehed.unshift('jaljed'); }
{ const t = (typeof TEEMAD !== 'undefined') && TEEMAD.find(x => x.id === 'talv'); if (t && !t.lehed.includes('jaljed')) t.lehed.push('jaljed'); }
