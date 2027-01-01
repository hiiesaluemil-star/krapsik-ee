// SUOMENKIELINEN VERSIO – tehty automaattisesti tiedostosta ../tegija/lehed3.js (build_fi.js). Älä muokkaa käsin.
// Krapsiku töölehtede tegija, kolmas osa (30.12.2026): loodus, keha, järjestamine,
// prügi sorteerimine ja õpetaja mängukaardid. Laaditakse pärast lehed2.js.

/** Labürindi seinad. Sissepääs vasakul real [sisse], väljapääs paremal real [valja]. */
function labyrindiSeinad(r, x0, y0, cols, rows, c, sisse, valja) {
  const p = [...Array(rows)].map(() => Array(cols).fill(true)), l = [...Array(rows)].map(() => Array(cols).fill(true));
  const nahtud = [...Array(rows)].map(() => Array(cols).fill(false));
  const pinu = [[sisse, 0]];
  nahtud[sisse][0] = true;
  while (pinu.length) {
    const [rr, cc] = pinu[pinu.length - 1];
    const n = [[rr - 1, cc], [rr + 1, cc], [rr, cc - 1], [rr, cc + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < rows && b < cols && !nahtud[a][b]);
    if (!n.length) { pinu.pop(); continue; }
    const [a, b] = pick(r, n);
    if (a === rr) p[rr][Math.min(b, cc)] = false; else l[Math.min(a, rr)][cc] = false;
    nahtud[a][b] = true;
    pinu.push([a, b]);
  }
  const W = cols * c, H = rows * c;
  let d = `M${x0} ${y0}H${x0 + W}M${x0} ${y0 + H}H${x0 + W}`;
  d += `M${x0} ${y0}V${y0 + sisse * c}M${x0} ${y0 + (sisse + 1) * c}V${y0 + H}`;
  d += `M${x0 + W} ${y0}V${y0 + valja * c}M${x0 + W} ${y0 + (valja + 1) * c}V${y0 + H}`;
  for (let rr = 0; rr < rows; rr++) for (let cc = 0; cc < cols; cc++) {
    const x = x0 + cc * c, y = y0 + rr * c;
    if (p[rr][cc] && cc < cols - 1) d += `M${x + c} ${y}V${y + c}`;
    if (l[rr][cc] && rr < rows - 1) d += `M${x} ${y + c}H${x + c}`;
  }
  return d;
}

// --- Nädala ilm --------------------------------------------------------------------
function ilmaNadalLeht(o, r) {
  const vana = o.vanus >= 5;
  const paevad = ['MAANANTAI', 'TIISTAI', 'KESKIVIIKKO', 'TORSTAI', 'PERJANTAI'];
  const x0 = 12, lw = 30, cw = (186 - lw) / 5;
  let y = 56;
  let k = tekst('VIIKKO:', 12, y + 5, 4.2, { bold: true, color: GREEN, cls: 'c' }) + `<line x1="32" y1="${y + 5.5}" x2="96" y2="${y + 5.5}" stroke="${GREY}" stroke-width="0.4"/>`;
  k += tekst('KUUKAUSI:', 108, y + 5, 4.2, { bold: true, color: GREEN, cls: 'c' }) + `<line x1="122" y1="${y + 5.5}" x2="198" y2="${y + 5.5}" stroke="${GREY}" stroke-width="0.4"/>`;
  y += 11;
  const read = [['', 10, null], ['SÄÄ', 34, 'poolpilv'], ['TUULI', 20, 'tuul'], ['LÄMMIN VAI KYLMÄ?', 20, null]];
  if (vana) read.push(['ASTEET', 16, null]);
  const H = read.reduce((s, x) => s + x[1], 0);
  k += `<rect x="${x0}" y="${y}" width="186" height="${H}" rx="3" fill="#fff" stroke="${INK}" stroke-width="0.7"/>`;
  k += `<rect x="${x0}" y="${y}" width="186" height="10" rx="3" fill="${SOFT}" class="hdr"/>`;
  let yy = y;
  read.forEach(([nimi, h, ikoon], i) => {
    if (i > 0) k += `<line x1="${x0}" y1="${yy}" x2="${x0 + 186}" y2="${yy}" stroke="${GREY}" stroke-width="0.4"/>`;
    if (i === 0) paevad.forEach((p, j) => { k += tekst(p, x0 + lw + j * cw + cw / 2, yy + 6.6, 3.1, { bold: true, anchor: 'middle' }); });
    else {
      if (ikoon) k += pilt(ikoon, x0 + 4, yy + h / 2 - 9, 12) + tekst(nimi, x0 + 21, yy + h / 2 + 1.4, 3, { bold: true });
      else k += read[i][0].split(' ').reduce((acc, w, wi, arr) => acc, '') + murra(nimi, 8).map((t, ti, a) => tekst(t, x0 + 3, yy + h / 2 + 1.2 + (ti - (a.length - 1) / 2) * 4, 3, { bold: true })).join('');
      for (let j = 0; j < 5; j++) {
        const cx = x0 + lw + j * cw + cw / 2;
        if (nimi === 'TUULI') k += `<g class="o">${pilt('tuul', cx - 7, yy + 3, 14)}</g>`;
        if (nimi === 'LÄMMIN VAI KYLMÄ?') k += `<g class="o">${pilt('paike', cx - 14, yy + 3, 13)}</g><g class="o">${pilt('lumehelves', cx + 1, yy + 3, 13)}</g>`;
        if (nimi === 'ASTEET') k += tekst('°C', cx + 9, yy + 10.5, 4, { bold: true, color: GREY });
      }
    }
    yy += h;
  });
  for (let j = 0; j < 5; j++) k += `<line x1="${x0 + lw + j * cw}" y1="${y}" x2="${x0 + lw + j * cw}" y2="${y + H}" stroke="${GREY}" stroke-width="0.4"/>`;
  // Juhend
  let ty = y + H + 8;
  const juh = ['Katso joka päivä ikkunasta ulos.', 'Liimaa SÄÄ-riville oikea sääkuva.', 'Väritä tuuli, jos tuuli puhalsi.', 'Ympyröi aurinko, jos oli lämmintä, tai lumihiutale, jos oli kylmää.'];
  if (vana) juh.push('Katso lämpömittaria ja kirjoita asteet.');
  juh.forEach((t, i) => { k += tekst((i + 1) + '. ' + t, 14, ty + i * 5.4, 3.6); });
  // Väljalõigatavad ilmapildid
  const ILMAD = [['paike', 'AURINKO'], ['poolpilv', 'PUOLIPILVISTÄ'], ['pilv', 'PILVISTÄ'], ['vihm', 'SADE'], ['lumehelves', 'LUMI'], ['aike', 'UKKONEN']];
  const w = 31, kx = 105 - (6 * w) / 2, ky = 272 - 2 * w;
  k += tekst('LEIKKAA TÄSTÄ', 105, ky - 3.5, 3.4, { anchor: 'middle', bold: true, color: GREY });
  k += `<rect x="${kx}" y="${ky}" width="${6 * w}" height="${2 * w}" fill="#fff"/>`;
  for (let i = 0; i < 12; i++) {
    const [p, t] = ILMAD[i % 6], x = kx + (i % 6) * w, yk = ky + Math.floor(i / 6) * w;
    k += pilt(p, x + 6, yk + 2.5, w - 12) + tekst(t, x + w / 2, yk + w - 3, Math.min(3, 26 / (t.length * 0.62)), { anchor: 'middle', bold: true });
  }
  k += loikeJooned(kx, ky, 6, 2, w, w);
  return [leht(o, 'Viikon sää', 'Tarkkaile säätä joka päivä ja täytä taulukko.', k)];
}

// --- Prügi sorteerimine ---------------------------------------------------------------
const PRYGI = [
  { nimi: 'PAKKAUS', varv: '#f2c12e', pildid: ['pudel', 'purk', 'piimapakk'] },
  { nimi: 'PAPERI', varv: '#2f7fd8', pildid: ['ajaleht', 'karp', 'kiri', 'raamat'] },
  { nimi: 'BIO', varv: '#8d6e63', pildid: ['ounasyda', 'banaanikoor', 'munakoor', 'leht'] },
  { nimi: 'SEKAJÄTE', varv: '#6f7b78', pildid: ['mahe', 'taldrik', 'hambahari'] },
  { nimi: 'LASI', varv: '#43a047', pildid: ['klaaspurk', 'klaaspudel'] },
];
function prygiLeht(o, r) {
  const n = o.vanus <= 3 ? 3 : o.vanus <= 5 ? 4 : 5;
  const kastid = PRYGI.slice(0, n).map(b => ({ ...b, pildid: shuffle(r, b.pildid.filter(k => PILDID[k])) }));
  const mitu0 = n === 5 ? 2 : 3;
  const gap = 5, bw = (186 - gap * (n - 1)) / n, by = 58, bh = 142;
  let k = '';
  const kaardid = [];
  kastid.forEach((b, i) => {
    const x = 12 + i * (bw + gap);
    // Kast: kaas ja kere
    k += `<path class="p" fill="${b.varv}" d="M${x + 3} ${by + 12}H${x + bw - 3}L${x + bw - 7} ${by + bh - 3}Q${x + bw - 8} ${by + bh} ${x + bw - 11} ${by + bh}H${x + 11}Q${x + 8} ${by + bh} ${x + 7} ${by + bh - 3}Z" stroke="${INK}" stroke-width="0.7" stroke-linejoin="round"/>`;
    k += `<rect class="p" fill="${b.varv}" x="${x}" y="${by + 4}" width="${bw}" height="9" rx="2" stroke="${INK}" stroke-width="0.7"/>`;
    k += `<rect class="p" fill="${b.varv}" x="${x + bw / 2 - 8}" y="${by}" width="16" height="5" rx="1.5" stroke="${INK}" stroke-width="0.6"/>`;
    k += `<rect x="${x + 6}" y="${by + 17}" width="${bw - 12}" height="11" rx="2" fill="#fff" stroke="${INK}" stroke-width="0.4"/>`;
    k += tekst(b.nimi, x + bw / 2, by + 25, Math.min(5.4, (bw - 16) / (b.nimi.length * 0.66)), { anchor: 'middle', bold: true });
    // Näidis ja kleepimiskohad
    const mitu = Math.min(mitu0, b.pildid.length - 1), naide = b.pildid[0];
    k += `<circle cx="${x + bw / 2}" cy="${by + 44}" r="11" fill="#fff" stroke="${INK}" stroke-width="0.5"/>` + pilt(naide, x + bw / 2 - 8, by + 36, 16);
    for (let j = 0; j < mitu; j++) k += `<circle cx="${x + bw / 2}" cy="${by + 72 + j * 24}" r="10.5" fill="#fff" fill-opacity="0.8" stroke="${INK}" stroke-width="0.5" stroke-dasharray="1.6 1.2"/>`;
    b.pildid.slice(1, mitu + 1).forEach(p => kaardid.push(p));
  });
  const segatud = shuffle(r, kaardid);
  const d = 23, perRida = Math.min(segatud.length, 8), ky = by + bh + 18;
  k += tekst('LEIKKAA YMPYRÄT IRTI JA LIIMAA OIKEAAN ROSKA-ASTIAAN', 105, ky - 6, 3.4, { anchor: 'middle', bold: true, color: GREY });
  segatud.forEach((p, i) => {
    const rr = Math.floor(i / perRida), nR = Math.min(perRida, segatud.length - rr * perRida);
    const cx = 105 - (nR * d) / 2 + (i % perRida) * d + d / 2, cy = ky + rr * (d + 2) + d / 2;
    k += `<circle cx="${cx}" cy="${cy}" r="${d / 2 - 1}" fill="#fff" stroke="${GREY}" stroke-width="0.4" stroke-dasharray="1.6 1.2"/>` + pilt(p, cx - 7.5, cy - 7.5, 15);
  });
  k += tekst('✂', 12, ky - 1, 4, { color: GREY });
  return [leht(o, 'Jätteiden lajittelu', 'Mihin tämä roska kuuluu? Leikkaa ja liimaa oikeaan astiaan.', k)];
}

// --- Neli aastaaega ------------------------------------------------------------------
const AASTAAJAD = [
  { nimi: 'KEVÄT', pildid: ['tulp', 'sinilill', 'tibu', 'urb', 'ulane'] },
  { nimi: 'KESÄ', pildid: ['jaatis', 'maasikas', 'voilill', 'rukkilill', 'kullerkupp'] },
  { nimi: 'SYKSY', pildid: ['kukeseen', 'vihmavari', 'korvits', 'toru', 'puravik'] },
  { nimi: 'TALVI', pildid: ['lumememm', 'kelk', 'kindas', 'lumehelves'] },
];
/** Aastaaeg väikese stseenina (100 × 100 kast), joonis on failis pildid3.js. */
function aastaajaPuu(i, x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s / 100})" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${aastaajaStseen(i)}</g>`;
}
function aastaajadLeht(o, r) {
  const mitu = o.vanus <= 3 ? 1 : 2, sona = o.vanus >= 5;
  const valikud = AASTAAJAD.map(a => shuffle(r, a.pildid.filter(k => PILDID[k])).slice(0, mitu));
  let k = '';
  const qw = 91, qh = 76;
  AASTAAJAD.forEach((a, i) => {
    const x = 12 + (i % 2) * (qw + 4), y = 56 + Math.floor(i / 2) * (qh + 4);
    const varv = [TUMEROH, ORANGE, PUNANE, SININE][i];
    k += `<rect x="${x}" y="${y}" width="${qw}" height="${qh}" rx="5" fill="#fff" stroke="${varv}" stroke-width="1" class="cs"/>`;
    k += aastaajaPuu(i, x + 3, y + 10, 52);
    k += tekst(a.nimi, x + qw - 20, y + 11, 5.4, { anchor: 'middle', bold: true, color: varv, cls: 'c' });
    for (let j = 0; j < mitu; j++) k += `<rect x="${x + qw - 33}" y="${y + 18 + j * 28}" width="26" height="26" rx="2" fill="none" stroke="${LIGHT}" stroke-width="0.5" stroke-dasharray="1.6 1.2"/>`;
  });
  const kaardid = shuffle(r, valikud.flat());
  const w = 26, kx = 105 - (kaardid.length * w) / 2, ky = 56 + 2 * qh + 4 + 16;
  k += tekst('LEIKKAA TÄSTÄ', 105, ky - 4, 3.4, { anchor: 'middle', bold: true, color: GREY });
  k += `<rect x="${kx}" y="${ky}" width="${kaardid.length * w}" height="${w}" fill="#fff"/>`;
  kaardid.forEach((p, i) => { k += pilt(p, kx + i * w + 3, ky + 3, w - 6); });
  k += loikeJooned(kx, ky, kaardid.length, 1, w, w);
  if (sona) {
    const ty = ky + w + 10;
    k += tekst('MISTÄ VUODENAJASTA PIDÄT ENITEN? MIKSI?', 14, ty, 3.6, { bold: true, color: GREEN, cls: 'c' });
    k += abijooned(14, ty + 4, 182, 10);
  }
  return [leht(o, 'Neljä vuodenaikaa', 'Katso puuta. Leikkaa kuvat irti ja liimaa oikean vuodenajan kohdalle.', k)];
}

// --- Järjesta --------------------------------------------------------------------------
const JADAD = [
  ['muna', 'tibu', 'kana'], ['seeme', 'idu', 'lill'], ['rovik', 'nukk', 'liblikas'], ['kudu', 'kulles', 'konn'],
  ['lumehelves', 'lumememm', 'loik'], ['toru', 'idu', 'tamm'], ['rukis', 'jahu', 'leib'], ['oun', 'ounasyda', 'prygikast'],
];
function jarjestaLeht(o, r) {
  const m = { 2: 2, 3: 2, 4: 3, 5: 4, 6: 4 }[o.vanus];
  const abi = o.vanus <= 4;
  const ok = JADAD.filter(j => j.every(k => PILDID[k]));
  const skoor = (j) => TEEMA ? j.filter(teemas).length : 0;
  const jadad = [...shuffle(r, ok.filter(j => skoor(j) > 0)), ...shuffle(r, ok.filter(j => !skoor(j)))].slice(0, m);
  const sl = m <= 2 ? 40 : m === 3 ? 34 : 30, nool = 16;
  const rw = 3 * sl + 2 * nool + 14;
  const kaardid = [];
  const rowH = (m <= 2 ? 120 : 140) / m;
  let k = '';
  jadad.forEach((j, i) => {
    const y = 58 + i * rowH, x0 = 105 - rw / 2;
    k += `<rect x="${x0 - 6}" y="${y}" width="${rw + 12}" height="${sl + 6}" rx="4" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
    j.forEach((p, n) => {
      const x = x0 + 8 + n * (sl + nool);
      k += `<rect x="${x}" y="${y + 3}" width="${sl}" height="${sl}" rx="2" fill="#fff" stroke="${n === 0 && abi ? INK : GREY}" stroke-width="${n === 0 && abi ? 0.5 : 0.5}" stroke-dasharray="${n === 0 && abi ? 'none' : '1.6 1.2'}"/>`;
      k += tekst(String(n + 1), x + 3, y + 8.4, 4, { bold: true, color: GREEN, cls: 'c' });
      if (n === 0 && abi) k += pilt(p, x + 4, y + 6, sl - 8); else kaardid.push(p);
      if (n < 2) k += `<path d="M${x + sl + 3} ${y + 3 + sl / 2}h${nool - 6}m-3 -3l3 3l-3 3" fill="none" stroke="${ORANGE}" stroke-width="1" class="cs"/>`;
    });
  });
  const seg = shuffle(r, kaardid);
  const perRida = Math.min(seg.length, 6), w = Math.min(30, 186 / perRida), ky = 272 - Math.ceil(seg.length / perRida) * w;
  k += tekst('LEIKKAA TÄSTÄ JA LIIMAA OIKEAAN JÄRJESTYKSEEN', 105, ky - 4, 3.4, { anchor: 'middle', bold: true, color: GREY });
  for (let rr = 0; rr * perRida < seg.length; rr++) {
    const rida = seg.slice(rr * perRida, (rr + 1) * perRida), kx = 105 - (rida.length * w) / 2;
    k += `<rect x="${kx}" y="${ky + rr * w}" width="${rida.length * w}" height="${w}" fill="#fff"/>`;
    rida.forEach((p, i) => { k += pilt(p, kx + i * w + 3, ky + rr * w + 3, w - 6); });
    k += loikeJooned(kx, ky + rr * w, rida.length, 1, w, w);
  }
  return [leht(o, 'Järjestä', 'Mitä tulee ensin, mitä sitten? Liimaa kuvat oikeaan järjestykseen.', k)];
}

// --- Tutvu loomaga ---------------------------------------------------------------------
const LOOMAD = {
  karu: { faktid: ['KARHU NUKKUU TALVEN PESÄSSÄÄN.', 'KARHU PITÄÄ HUNAJASTA JA MARJOISTA.'], siht: 'koobas', silt: 'KOTI' },
  rebane: { faktid: ['KETULLA ON PITKÄ TUUHEA HÄNTÄ.', 'KETTU KUULEE HIIREN LUMEN ALTAKIN.'], siht: 'urg', silt: 'KOTI' },
  janes: { faktid: ['JÄNIKSEN TURKKI ON TALVELLA VALKOINEN.', 'JÄNIS JUOKSEE TOSI NOPEASTI.'], siht: 'porgand', silt: 'RUOKA' },
  siil: { faktid: ['SIILIN SELÄSSÄ ON TERÄVIÄ PIIKKEJÄ.', 'SIILI NUKKUU TALVEN LEHTIEN ALLA.'], siht: 'uss', silt: 'RUOKA' },
  orav: { faktid: ['ORAVA KERÄÄ SYKSYLLÄ RUOKAA TALVEKSI.', 'ORAVA HYPPII PUUSTA PUUHUN.'], siht: 'kabi', silt: 'RUOKA' },
  poder: { faktid: ['HIRVI ON SUOMEN METSIEN SUURIN ELÄIN.', 'UROSHIRVELLE KASVAA LEVEÄT SARVET.'], siht: 'oks', silt: 'RUOKA' },
  hunt: { faktid: ['SUDET ELÄVÄT LAUMASSA.', 'SUSI ULVOO JUTELLAKSEEN MUIDEN KANSSA.'], siht: 'urg', silt: 'KOTI' },
  ilves: { faktid: ['ILVES ON SUOMEN METSIEN SUURIN KISSA.', 'ILVEKSEN KORVISSA ON MUSTAT TUPSUT.'], siht: 'kuusk', silt: 'METSÄ' },
  hiir: { faktid: ['HIIRI ON PIENI JA VIKKELÄ.', 'HIIRI SYÖ SIEMENIÄ JA JYVIÄ.'], siht: 'rukis', silt: 'RUOKA' },
  kass: { faktid: ['KISSA NÄKEE HYVIN PIMEÄSSÄ.', 'KISSA KEHRÄÄ, KUN SILLÄ ON HYVÄ OLLA.'], siht: 'pall', silt: 'PALLO' },
  koer: { faktid: ['KOIRA HAISTAA HAJUT TOSI HYVIN.', 'ILOINEN KOIRA HEILUTTAA HÄNTÄÄ.'], siht: 'kuut', silt: 'KOTI' },
  lehm: { faktid: ['LEHMÄ ANTAA MEILLE MAITOA.', 'LEHMÄ SYÖ RUOHOA JA HEINÄÄ.'], siht: 'hein', silt: 'RUOKA' },
  siga: { faktid: ['POSSU KIERIÄÄ MIELELLÄÄN MUDASSA.', 'POSSUN POIKASIA KUTSUTAAN PORSAIKSI.'], siht: 'kartul', silt: 'RUOKA' },
  lammas: { faktid: ['LAMMAS SANOO MÄÄ.', 'LAMPAAN VILLASTA TEHDÄÄN LANKAA.'], siht: 'laut', silt: 'KOTI' },
  kana: { faktid: ['KANA MUNII MUNIA.', 'KANAN POIKASIA KUTSUTAAN TIPUIKSI.'], siht: 'pesa', silt: 'PESÄ' },
  lind: { nimi: 'PÄÄSKYNEN', faktid: ['PÄÄSKYNEN LENTÄÄ TOSI NOPEASTI.', 'SYKSYLLÄ SE LENTÄÄ LÄMPIMIIN MAIHIN.'], siht: 'pesa', silt: 'KOTI' },
  konn: { faktid: ['SAMMAKKO HYPPII PITKILLÄ JALOILLAAN.', 'SAMMAKON POIKASIA KUTSUTAAN NUIJAPÄIKSI.'], siht: 'vesi', silt: 'KOTI' },
  mesilane: { faktid: ['MEHILÄINEN LENTÄÄ KUKASTA KUKKAAN.', 'MEHILÄISILTÄ SAAMME HUNAJAA.'], siht: 'taru', silt: 'KOTI' },
  liblikas: { faktid: ['PERHONEN KUORIUTUU KOTELOSTA.', 'PERHONEN JUO KUKISTA MAKEAA MEHUA.'], siht: 'lill', silt: 'KUKKA' },
  lepatriinu: { faktid: ['LEPPÄKERTUN SELÄSSÄ ON MUSTIA PILKKUJA.', 'LEPPÄKERTTU SYÖ KIRVOJA.'], siht: 'leht', silt: 'LEHTI' },
  amblik: { faktid: ['HÄMÄHÄKILLÄ ON KAHDEKSAN JALKAA.', 'HÄMÄHÄKKI KUTOO VERKKOA.'], siht: 'vork', silt: 'VERKKO' },
  rohutirts: { faktid: ['HEINÄSIRKKA HYPPÄÄ TOSI KAUAS.', 'KESÄLLÄ HEINÄSIRKKA SIRITTÄÄ RUOHOSSA.'], siht: 'voilill', silt: 'NIITTY' },
};
function loomLeht(o, r) {
  const ids = Object.keys(LOOMAD).filter(k => PILDID[k] && PILDID[LOOMAD[k].siht]);
  const jarjekord = [...ids.filter(teemas), ...ids.filter(k => !teemas(k))];
  const start = Math.floor(rng(hash('loom|' + o.seeme))() * jarjekord.length);
  const id = jarjekord[TEEMA ? (((o.lapseNr || 0) + (o.vahetus || 0)) % jarjekord.length) : (start + (o.lapseNr || 0) + (o.vahetus || 0)) % jarjekord.length];
  const L = LOOMAD[id], nimi = L.nimi || PILDID[id].sona;
  let k = `<g class="o">${pilt(id, 16, 54, 96, { joon: 2.4 })}</g>`;
  k += `<rect x="146" y="56" width="46" height="46" rx="5" fill="#fff" stroke="${LIGHT}" stroke-width="0.6"/>` + pilt(id, 150, 58, 38);
  k += tekst('MALLI', 169, 100, 2.8, { anchor: 'middle', bold: true, color: GREY });
  k += tekst(nimi, 169, 124, Math.min(9, 54 / (nimi.length * 0.66)), { anchor: 'middle', bold: true, color: GREEN, cls: 'c' });
  const fy = 154;
  k += `<rect x="14" y="${fy}" width="182" height="30" rx="5" fill="${CREAM}" class="hdr" stroke="${ORANGE}" stroke-width="0.6"/>`;
  k += tekst('TIESITKÖ?', 20, fy + 8, 3.8, { bold: true, color: ORANGE, cls: 'c' });
  L.faktid.forEach((f, i) => { k += tekst(f, 20, fy + 16 + i * 7, Math.min(4.6, 170 / (f.length * 0.62)), { bold: true }); });
  // Labürint loomast sihini
  const [cols, rows] = { 2: [5, 3], 3: [6, 3], 4: [8, 4], 5: [10, 4], 6: [13, 5] }[o.vanus];
  const c = Math.min(132 / cols, 70 / rows), lw = cols * c, lh = rows * c;
  const x0 = 105 - lw / 2, y0 = 196 + (72 - lh) / 2;
  const sisse = rInt(r, 0, rows - 1), valja = rInt(r, 0, rows - 1);
  k += `<path d="${labyrindiSeinad(r, x0, y0, cols, rows, c, sisse, valja)}" fill="none" stroke="${INK}" stroke-width="${o.vanus >= 6 ? 0.9 : 1.2}" stroke-linecap="round"/>`;
  k += pilt(id, x0 - 26, y0 + sisse * c + c / 2 - 11, 22) + `<circle cx="${x0 + 1.5}" cy="${y0 + sisse * c + c / 2}" r="1.8" fill="${START}" class="start"/>`;
  k += tekst('ALKU', x0 - 15, y0 + sisse * c + c / 2 + 15, 2.8, { anchor: 'middle', bold: true, color: GREY });
  k += pilt(L.siht, x0 + lw + 4, y0 + valja * c + c / 2 - 11, 22);
  k += tekst(L.silt, x0 + lw + 15, y0 + valja * c + c / 2 + 15, 2.8, { anchor: 'middle', bold: true, color: GREY });
  return [leht(o, 'Tutustu eläimeen', 'Väritä eläin. Kuuntele, mitä siitä kerrotaan. Ohjaa se labyrintin läpi.', k)];
}

// --- Minu keha ---------------------------------------------------------------------------
function lapseKuju(x, y) {
  // Laps eest vaadates, (x, y) = pea keskpunkt.
  const T = (dx, dy) => `${x + dx} ${y + dy}`;
  return `<g stroke="${INK}" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round">
    <path class="p" fill="#f5c6a0" d="M${T(-30, 32)}L${T(-38, 74)}L${T(-33, 76)}L${T(-22, 36)}Z"/><path class="p" fill="#f5c6a0" d="M${T(30, 32)}L${T(38, 74)}L${T(33, 76)}L${T(22, 36)}Z"/>
    <circle class="p" fill="#f5c6a0" cx="${x - 36}" cy="${y + 78}" r="5"/><circle class="p" fill="#f5c6a0" cx="${x + 36}" cy="${y + 78}" r="5"/>
    <path class="p" fill="#3f6fb5" d="M${T(-15, 86)}L${T(-16, 150)}H${x - 3}L${T(-1, 96)}H${x + 1}L${T(3, 150)}H${x + 16}L${T(15, 86)}Z"/>
    <path class="p" fill="#ffffff" d="M${T(-20, 155)}Q${T(-20, 148)} ${T(-15, 148)}H${x - 3}V${y + 156}H${x - 20}Z"/><path class="p" fill="#ffffff" d="M${T(20, 155)}Q${T(20, 148)} ${T(15, 148)}H${x + 3}V${y + 156}H${x + 20}Z"/>
    <path class="p" fill="#ef6c00" d="M${T(-12, 22)}Q${T(-30, 24)} ${T(-32, 36)}L${T(-24, 40)}L${T(-18, 34)}L${T(-17, 88)}H${x + 17}L${T(18, 34)}L${T(24, 40)}L${T(32, 36)}Q${T(30, 24)} ${T(12, 22)}Z"/>
    <rect class="p" fill="#f5c6a0" x="${x - 5}" y="${y + 14}" width="10" height="9"/>
    <circle class="p" fill="#f5c6a0" cx="${x - 17}" cy="${y + 1}" r="4.4"/><circle class="p" fill="#f5c6a0" cx="${x + 17}" cy="${y + 1}" r="4.4"/>
    <ellipse class="p" fill="#f5c6a0" cx="${x}" cy="${y}" rx="17" ry="18"/>
    <path class="p" fill="#6d4c41" d="M${T(-17, -2)}C${T(-18, -22)} ${T(18, -22)} ${T(17, -2)}C${T(10, -10)} ${T(-6, -12)} ${T(-17, -2)}Z"/>
    <circle class="k" fill="#263633" cx="${x - 6}" cy="${y + 1}" r="1.6"/><circle class="k" fill="#263633" cx="${x + 6}" cy="${y + 1}" r="1.6"/>
    <path fill="none" d="M${T(0, 3)}L${T(-1.6, 7)}H${x + 1}"/><path fill="none" d="M${T(-5, 11)}Q${T(0, 14.5)} ${T(5, 11)}"/>
  </g>`;
}
function kehaLeht(o, r) {
  const x = 105, y = 82;
  const OSAD = { silm: [x + 6, y + 1], korv: [x + 18, y + 1], nina: [x, y + 6], suu: [x, y + 12], kasi: [x - 36, y + 78], jalg: [x + 12, y + 153], pea: [x, y - 14], koht: [x, y + 62] };
  const SONAD = { silm: 'SILMÄ', korv: 'KORVA', nina: 'NENÄ', suu: 'SUU', kasi: 'KÄSI', jalg: 'JALKA', pea: 'PÄÄ', koht: 'VATSA' };
  const sona = o.vanus >= 5, ainultSona = o.vanus >= 6;
  const osad = ainultSona ? ['silm', 'korv', 'nina', 'suu', 'kasi', 'jalg', 'pea', 'koht'] : ['silm', 'korv', 'nina', 'suu', 'kasi', 'jalg'];
  const seg = shuffle(r, osad), pool = seg.length / 2;
  let k = lapseKuju(x, y);
  const h = 206 / pool;
  seg.forEach((id, i) => {
    const vasak = i < pool, j = vasak ? i : i - pool;
    const cy = 58 + j * h + h / 2, bx = vasak ? 12 : 160, bw = 38;
    const kh = Math.min(38, h - 6);
    k += `<rect x="${bx}" y="${cy - kh / 2}" width="${bw}" height="${kh}" rx="4" fill="#fff" stroke="${vasak ? GREEN : ORANGE}" stroke-width="0.7" class="cs"/>`;
    if (ainultSona) k += tekst(SONAD[id], bx + bw / 2, cy + 2.6, Math.min(7, 30 / (SONAD[id].length * 0.66)), { anchor: 'middle', bold: true });
    else {
      const ps = kh - (sona ? 13 : 6);
      k += pilt(id, bx + bw / 2 - ps / 2, cy - kh / 2 + 3, ps);
      if (sona) k += tekst(SONAD[id], bx + bw / 2, cy + kh / 2 - 3.4, 4, { anchor: 'middle', bold: true });
    }
    k += `<circle cx="${vasak ? bx + bw + 4 : bx - 4}" cy="${cy}" r="1.8" fill="${INK}"/>`;
  });
  for (const id of osad) { const [a, b] = OSAD[id]; k += `<circle cx="${a}" cy="${b}" r="1.7" fill="${START}" stroke="#fff" stroke-width="0.4" class="start"/>`; }
  return [leht(o, 'Minun kehoni', ainultSona ? 'Lue sana. Yhdistä se oikeaan kehonosaan.' : 'Näytä itsestäsi. Yhdistä kuva oikeaan kehonosaan.', k)];
}

// --- Mängukaardid õpetajale --------------------------------------------------------------
const MANGUD = [
  { nimi: 'Eläinlääkäri', pilt: 'koer', tekst: 'Yksi lapsi on eläinlääkäri, muut tuovat pehmoleluja vastaanotolle. Lääkäri kysyy: mikä eläintä vaivaa? Miten sitä voi auttaa?', vaja: 'pehmolelut, side', harjutab: 'puhe, välittäminen', teemad: ['koduloomad', 'tervis', 'ametid'] },
  { nimi: 'Kauppa', pilt: 'oun', tekst: 'Laita pöydälle hedelmiä ja tavaroita. Jokaisella tavaralla on hinta 1–5 pistettä. Ostaja maksaa napeilla, myyjä laskee ne.', vaja: 'napit, hintalaput', harjutab: 'laskeminen, kohteliaat sanat', teemad: ['toit', 'puuviljad', 'aed'] },
  { nimi: 'Junamatka', pilt: 'rong', tekst: 'Tuolit riviin – se on juna. Veturi kuuluttaa pysäkin: metsä, meri tai maatila. Matkustajat jäävät pois ja matkivat siellä asuvan eläimen ääntä.', vaja: 'tuolit', harjutab: 'kuunteleminen, äänteleminen', teemad: ['transport', 'mets', 'koduloomad'] },
  { nimi: 'Mitä pussissa on?', pilt: 'kasi', tekst: 'Laita kangaspussiin yksi esine. Lapsi tunnustelee pussia katsomatta ja kertoo, mikä se on ja millainen: pehmeä, kova, sileä vai karhea.', vaja: 'pussi, erilaisia esineitä', harjutab: 'tunnusteleminen, adjektiivit', teemad: ['keha', 'mangud'] },
  { nimi: 'Kuka minä olen?', pilt: 'rebane', tekst: 'Yksi lapsi esittää eläintä pelkillä liikkeillä, ilman ääniä. Muut arvaavat. Oikein arvannut esittää seuraavaksi.', harjutab: 'liikkuminen, ajattelu', teemad: ['mets', 'koduloomad', 'linnud', 'putukad'] },
  { nimi: 'Missä pallo on?', pilt: 'pall', tekst: 'Piilota pallo huoneeseen. Lapsi etsii ja kertoo, missä pallo oli: pöydän alla, tuolin takana, kaapin päällä tai korin sisällä.', vaja: 'pallo', harjutab: 'paikkasanat', teemad: ['mangud', 'kodu'] },
  { nimi: 'Postitoimisto', pilt: 'kiri', tekst: 'Lapsi piirtää ystävälle kirjeen. Postinkantaja vie kirjeen oikealle lapselle – nimen tai ystävän kuvan mukaan.', vaja: 'paperia, kirjekuoria, laukku', harjutab: 'nimien tunnistaminen, ystävällisyys', teemad: ['sobrapaev', 'ametid', 'emakeel'] },
  { nimi: 'Värijahti', pilt: 'vikerkaar', tekst: 'Opettaja sanoo värin. Lapset etsivät huoneesta kolme sen väristä esinettä ja tuovat ne piirin keskelle.', harjutab: 'värit, laskeminen', teemad: ['mangud', 'kodu'] },
  { nimi: 'Sääennuste', pilt: 'poolpilv', tekst: 'Yksi lapsi on meteorologi. Hän katsoo ikkunasta ja kertoo, millainen sää tänään on ja mitä ulos lähtiessä pitää pukea päälle.', harjutab: 'havainnointi, puhe', teemad: ['ilm', 'aastaajad', 'sugis', 'talv', 'kevad', 'suvi', 'riided'] },
  { nimi: 'Pelastajat', pilt: 'paasteauto', tekst: 'Leikitään, että on sattunut onnettomuus. Lapsi soittaa lelupuhelimella numeroon 112 ja kertoo, mitä tapahtui, oman nimensä ja missä hän on.', vaja: 'lelupuhelin', harjutab: 'turvallisuus, selkeä puhe', teemad: ['paasteamet', 'ametid'] },
  { nimi: 'Liikennevalopeli', pilt: 'foor', tekst: 'Opettaja nostaa värin. Punainen – seis. Keltainen – valmistaudu. Vihreä – kävele paikallaan. Joka erehtyy, aloittaa alusta.', vaja: 'punainen, keltainen ja vihreä paperi', harjutab: 'liikenne, tarkkaavaisuus', teemad: ['liiklus'] },
  { nimi: 'Äännepiiri', pilt: 'pall', tekst: 'Lapset istuvat piirissä ja vierittävät palloa. Pallon saaja sanoo sanan, joka alkaa samalla äänteellä kuin hänen nimensä.', vaja: 'pallo', harjutab: 'äänteet, sanavarasto', teemad: ['emakeel', 'kool'] },
  { nimi: 'Kaiku', pilt: 'trumm', tekst: 'Opettaja taputtaa tai rummuttaa lyhyen rytmin. Lapset toistavat sen kuin kaiku. Myöhemmin rytmin antaa lapsi.', harjutab: 'rytmi, kuunteleminen', teemad: ['muusika'] },
  { nimi: 'Tanssi ja jähmety', pilt: 'noot', tekst: 'Kun musiikki soi, kaikki tanssivat. Kun musiikki lakkaa, kaikki jähmettyvät paikalleen kuin patsaat.', harjutab: 'liikkuminen, itsehillintä', teemad: ['muusika', 'mangud'] },
  { nimi: 'Aarteenetsintä', pilt: 'toru', tekst: 'Piilota huoneeseen viisi terhoa. Ohjaa etsijää sanoilla: kylmä, lämmin, kuuma. Montako terhoa löytyi? Lasketaan yhdessä.', harjutab: 'laskeminen, kuunteleminen', teemad: ['mets', 'sugis'] },
  { nimi: 'Mikä katosi?', pilt: 'kink', tekst: 'Laita tarjottimelle viisi esinettä. Lapset katsovat ja sulkevat silmänsä. Ota yksi esine pois. Mikä katosi?', vaja: 'tarjotin, 5 esinettä', harjutab: 'muisti, tarkkaavaisuus', teemad: ['mangud', 'joulud'] },
  { nimi: 'Kalastus', pilt: 'kala', tekst: 'Leikkaa paperista kaloja ja kirjoita jokaiseen numero 1–5. Lapsi kalastaa kalan ja hyppää niin monta kertaa kuin kalassa on numero.', vaja: 'paperikalat', harjutab: 'numerot, liikkuminen', teemad: ['vesi'] },
  { nimi: 'Tornin rakentajat', pilt: 'ehitaja', tekst: 'Rakenna palikoista torni. Montako palikkaa tarvittiin? Onko sinun tornisi korkeampi vai matalampi kuin kaverin?', vaja: 'palikat', harjutab: 'laskeminen, vertailu', teemad: ['ametid', 'mangud'] },
  { nimi: 'Pieni kokki', pilt: 'kokk', tekst: 'Valmista leikkikeitto. Lapsi kertoo, mitä hän laittaa kattilaan ja kuinka monta: kaksi porkkanaa, yksi peruna. Muut laskevat mukana.', vaja: 'kattila, leluvihannekset', harjutab: 'laskeminen, sanavarasto', teemad: ['aed', 'toit', 'ametid'] },
  { nimi: 'Lajittelijat', pilt: 'prygikast', tekst: 'Laita lattialle kolme koria: pakkaus, paperi ja bio. Lapset lajittelevat puhdasta leikkijätettä oikeaan koriin.', vaja: 'korit, puhtaat pakkaukset', harjutab: 'luonnonsuojelu, ryhmittely', teemad: ['keskkond'] },
  { nimi: 'Peili', pilt: 'roomus', tekst: 'Lapset ovat pareittain. Toinen tekee hitaita liikkeitä, toinen on hänen peilinsä ja matkii tarkasti. Sitten vaihdetaan.', harjutab: 'tarkkaavaisuus, yhteistyö', teemad: ['mina', 'tunded', 'keha'] },
  { nimi: 'Liiku kuin eläin', pilt: 'janes', tekst: 'Opettaja sanoo eläimen. Lapset liikkuvat kuin se eläin: hyppää kuin jänis, kävele kuin karhu, ryömi kuin mato.', harjutab: 'liikkuminen, eläinten tunteminen', teemad: ['mets', 'koduloomad'] },
  { nimi: 'Tunneteatteri', pilt: 'yllatunud', tekst: 'Opettaja näyttää tunnekuvan. Lapset tekevät samanlaisen ilmeen ja kertovat, milloin he itse tunsivat niin.', harjutab: 'tunteet, puhe', teemad: ['tunded', 'mina'] },
  { nimi: 'Arvaa ammatti', pilt: 'politseinik', tekst: 'Lapsi esittää liikkeillä jonkin ammatin: kokki, lääkäri, rakentaja, palomies. Muut arvaavat ja kertovat, mitä se ihminen tekee.', harjutab: 'ammatit, ajattelu', teemad: ['ametid'] },
  { nimi: 'Avaruuslento', pilt: 'rakett', tekst: 'Lasketaan yhdessä kymmenestä nollaan ja – lähtö! Raketit lentävät ympäri huonetta ja laskeutuvat planeetoille – tyynyille.', vaja: 'tyynyt', harjutab: 'laskeminen takaperin, liikkuminen', teemad: ['kosmos'] },
  { nimi: 'Pukeudu oikein', pilt: 'myts', tekst: 'Opettaja kertoo sään: kylmä ja luminen, lämmin ja aurinkoinen tai sateinen. Lapset valitsevat korista sopivat vaatteet.', vaja: 'kori ja vaatteita', harjutab: 'vaatteet, sää', teemad: ['riided', 'ilm', 'talv'] },
  { nimi: 'Siemenestä kukaksi', pilt: 'idu', tekst: 'Lapset kyykistyvät kuin pienet siemenet. Opettaja on sade ja aurinko. Siemenet kasvavat hitaasti isoiksi kukiksi.', harjutab: 'kasvien kasvu, liikkuminen', teemad: ['kevad', 'aed'] },
  { nimi: 'Munajahti', pilt: 'muna', tekst: 'Piilota huoneeseen värikkäitä munia. Lapset etsivät ne ja laittavat ne värin mukaan koreihin. Montako kutakin väriä löytyi?', vaja: 'leikkimunat, korit', harjutab: 'värit, laskeminen', teemad: ['lihavotted', 'kevad'] },
];
function mangukaardidLeht(o, r) {
  const t = TEEMA ? TEEMA.id : '';
  const omad = MANGUD.filter(m => m.teemad.includes(t)), muud = shuffle(rng(hash('mang|' + o.seeme)), MANGUD.filter(m => !m.teemad.includes(t)));
  const list = [...omad, ...muud].filter(m => PILDID[m.pilt]);
  const algus = (((o.lapseNr || 0) + (o.vahetus || 0)) * 4) % list.length;
  const neli = [0, 1, 2, 3].map(i => list[(algus + i) % list.length]);
  let k = '';
  neli.forEach((m, i) => {
    const x = 12 + (i % 2) * 95, y = 12 + Math.floor(i / 2) * 131, w = 91, h = 127;
    const varv = RAAMID[(algus + i) % RAAMID.length];
    k += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" stroke="${varv}" stroke-width="1.2" class="cs"/>`;
    k += `<path d="M${x} ${y + 6}Q${x} ${y} ${x + 6} ${y}H${x + w - 6}Q${x + w} ${y} ${x + w} ${y + 6}V${y + 34}H${x}Z" class="p" fill="${hele(varv, 0.22)}"/>`;
    k += `<circle cx="${x + 18}" cy="${y + 17}" r="13" fill="#fff" stroke="${varv}" stroke-width="0.6" class="cs"/>` + pilt(m.pilt, x + 8, y + 7, 20);
    const nr = murra(m.nimi.toLocaleUpperCase('fi'), 14);
    nr.forEach((tt, j) => { k += tekst(tt, x + 36, y + 17 + (j - (nr.length - 1) / 2) * 6.6 + 2, Math.min(6, 52 / (Math.max(...nr.map(z => z.length)) * 0.64)), { bold: true }); });
    let ty = y + 46;
    for (const rida of murra(m.tekst, 30)) { k += tekst(rida, x + 6, ty, 5); ty += 6.6; }
    ty += 3;
    if (m.vaja) { k += tekst('TARVITAAN:', x + 6, ty, 3.4, { bold: true, color: GREY }); for (const rida of murra(m.vaja, 26)) { k += tekst(rida, x + 28, ty, 3.8, { color: GREY }); ty += 5; } }
    k += `<line x1="${x + 6}" y1="${y + h - 13}" x2="${x + w - 6}" y2="${y + h - 13}" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += tekst('HARJOITTAA:', x + 6, y + h - 5.5, 3.4, { bold: true, color: varv, cls: 'c' }) + tekst(m.harjutab, x + 32, y + h - 5.5, Math.min(4, 54 / (m.harjutab.length * 0.52)), { color: INK, bold: true });
  });
  k += `<line x1="8" y1="141" x2="202" y2="141" stroke="${GREY}" stroke-width="0.3" stroke-dasharray="2.4 1.6"/><line x1="105" y1="8" x2="105" y2="274" stroke="${GREY}" stroke-width="0.3" stroke-dasharray="2.4 1.6"/>`;
  return [paljasLeht(o, k, 'Pelikortit opettajalle · leikkaa neljään osaan · krapsik.ee/toolehed/fi')];
}

// --- Kes mida tunneb? (meeled) ------------------------------------------------------------
SEOSED.meeled = { nimi: 'Millä minä aistin?', ul: 'Millä aistit sen? Yhdistä viivalla.', paarid: [['silm', 'vikerkaar'], ['korv', 'trumm'], ['nina', 'lill'], ['suu', 'jaatis'], ['kasi', 'siil']] };

// --- Kataloog ---------------------------------------------------------------------------
const LOODUS = 'Luonto, keho ja minä';
TOOLEHED.splice(TOOLEHED.findIndex(t => t.ryhm === 'Pelit (leikkaa irti)'), 0,
  { id: 'loom', nimi: 'Tutustu eläimeen', ryhm: LOODUS, kirjeldus: 'Väritä, kuuntele faktat, kulje labyrintti', vanus: [3, 6], teha: loomLeht, uus: true },
  { id: 'aastaajad', nimi: 'Neljä vuodenaikaa', ryhm: LOODUS, kirjeldus: 'Yksi puu neljänä vuodenaikana', vanus: [3, 6], teha: aastaajadLeht, uus: true },
  { id: 'ilmanadal', nimi: 'Viikon sää', ryhm: LOODUS, kirjeldus: 'Säähavaintotaulukko viikoksi', vanus: [3, 6], teha: ilmaNadalLeht, uus: true },
  { id: 'jarjesta', nimi: 'Järjestä', ryhm: LOODUS, kirjeldus: 'Muna → tipu → kana', vanus: [3, 6], teha: jarjestaLeht, uus: true },
  { id: 'prygi', nimi: 'Jätteiden lajittelu', ryhm: LOODUS, kirjeldus: 'Pakkaus, paperi, bio, seka, lasi', vanus: [3, 6], teha: prygiLeht, uus: true },
  { id: 'keha', nimi: 'Minun kehoni', ryhm: LOODUS, kirjeldus: 'Yhdistä kehonosa ja kuva', vanus: [3, 6], teha: kehaLeht, uus: true },
  { id: 'meeled', nimi: 'Millä minä aistin?', ryhm: LOODUS, kirjeldus: 'Silmä näkee, korva kuulee', vanus: [3, 6], teha: seosLeht('meeled'), uus: true });
// "Kes kus elab?" ja "Kes mida sööb?" sobivad samasse rühma.
for (const t of TOOLEHED) if (['kuselab', 'midasoob'].includes(t.id)) t.ryhm = LOODUS;
TOOLEHED.push({ id: 'mangukaardid', nimi: 'Pelikortit', ryhm: 'Opettajalle', kirjeldus: 'Ryhmäleikit: 4 korttia sivulla', vanus: [3, 6], teha: mangukaardidLeht, uus: true });

// --- Menüü abi: rühmade järjekord, ikoonid ja valmis komplektid ----------------------
const RYHMAD = ['Käden taidot ja värittäminen', 'Havainnointi ja ajattelu', 'Numerot ja matematiikka', 'Kirjaimet ja kieli', LOODUS, 'Pelit (leikkaa irti)', 'Kortit ja julisteet', 'Opettajalle'];
const IKOONID = {
  varvipilt: '🖍️', jooned: '〰️', kujundid: '🔺', ruudustik: '🟦', peegel: '🪞', tapid: '✏️', numbrivarv: '🎨', joonista: '🖼️',
  paarid: '🔗', suurvaike: '🐘', erinev: '🔍', hulk: '❓', vari: '👤', muster: '🔁', sudoku: '🧩', labyrint: '🌀',
  loenda: '🔢', varvimitu: '🖌️', numbrid: '1️⃣', uhenda: '➰', vordle: '⚖️', liida: '➕', lahuta: '➖', arvumaja: '🏠', arvuristik: '#️⃣', kell: '🕒',
  nimi: '📛', haalik: '🗣️', silbid: '👏', tahed: '🔤', jaht: '🔎', varvisona: '📝', sonad: '✍️', taidasona: '🔡', peidetud: '🗝️', rag: '🔠', lugemine: '📖', riigid: '🌍',
  loom: '🦊', aastaajad: '🌳', ilmanadal: '🌦️', jarjesta: '🐣', prygi: '♻️', keha: '🧒', meeled: '👂', kuselab: '🏡', midasoob: '🥕',
  malu: '🃏', bingo: '🎯', sort: '📦', sonakaardid: '🗂️', pusle: '🧩',
  kaart: '💌', diplom: '🏅', plakat: '🖼️', suurkaardid: '🪧', mangukaardid: '🎲',
};
for (const t of TOOLEHED) t.ikoon = IKOONID[t.id] || '📄';
// Komplekt: teema oma lehed + vanusele sobiv segu eri oskustest.
const KOMPLEKT_ALUS = {
  2: ['varvipilt', 'jooned', 'paarid', 'pusle', 'sort', 'suurvaike', 'plakat'],
  3: ['varvipilt', 'jooned', 'hulk', 'sort', 'pusle', 'loenda', 'bingo', 'malu'],
  4: ['hulk', 'loenda', 'labyrint', 'sudoku', 'numbrivarv', 'vari', 'bingo', 'malu'],
  5: ['taidasona', 'hulk', 'arvumaja', 'sudoku', 'haalik', 'loenda', 'bingo', 'labyrint'],
  6: ['taidasona', 'peidetud', 'rag', 'arvuristik', 'hulk', 'sudoku', 'bingo', 'kell'],
};
function komplekt(teemaId, vanus) {
  const t = TEEMAD.find(x => x.id === teemaId);
  const ids = [...((t && t.lehed) || []), ...(t && t.tervitus && t.liik === 'paev' ? ['kaart'] : []), ...KOMPLEKT_ALUS[vanus]];
  return [...new Set(ids)].filter(id => { const l = TOOLEHED.find(x => x.id === id); return l && vanus >= l.vanus[0] && vanus <= l.vanus[1]; }).slice(0, 8);
}
