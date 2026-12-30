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
  const paevad = ['ESMASPÄEV', 'TEISIPÄEV', 'KOLMAPÄEV', 'NELJAPÄEV', 'REEDE'];
  const x0 = 12, lw = 30, cw = (186 - lw) / 5;
  let y = 56;
  let k = tekst('NÄDAL:', 12, y + 5, 4.2, { bold: true, color: GREEN, cls: 'c' }) + `<line x1="32" y1="${y + 5.5}" x2="96" y2="${y + 5.5}" stroke="${GREY}" stroke-width="0.4"/>`;
  k += tekst('KUU:', 108, y + 5, 4.2, { bold: true, color: GREEN, cls: 'c' }) + `<line x1="122" y1="${y + 5.5}" x2="198" y2="${y + 5.5}" stroke="${GREY}" stroke-width="0.4"/>`;
  y += 11;
  const read = [['', 10, null], ['ILM', 34, 'poolpilv'], ['TUUL', 20, 'tuul'], ['SOE VÕI KÜLM?', 20, null]];
  if (vana) read.push(['KRAADID', 16, null]);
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
        if (nimi === 'TUUL') k += `<g class="o">${pilt('tuul', cx - 7, yy + 3, 14)}</g>`;
        if (nimi === 'SOE VÕI KÜLM?') k += `<g class="o">${pilt('paike', cx - 14, yy + 3, 13)}</g><g class="o">${pilt('lumehelves', cx + 1, yy + 3, 13)}</g>`;
        if (nimi === 'KRAADID') k += tekst('°C', cx + 9, yy + 10.5, 4, { bold: true, color: GREY });
      }
    }
    yy += h;
  });
  for (let j = 0; j < 5; j++) k += `<line x1="${x0 + lw + j * cw}" y1="${y}" x2="${x0 + lw + j * cw}" y2="${y + H}" stroke="${GREY}" stroke-width="0.4"/>`;
  // Juhend
  let ty = y + H + 8;
  const juh = ['Iga päev vaata aknast välja.', 'Kleebi ILM-reale õige ilmapilt.', 'Värvi tuul, kui puhus tuul.', 'Tee ring ümber päikese, kui oli soe, või lumehelbe, kui oli külm.'];
  if (vana) juh.push('Vaata kraadiklaasi ja kirjuta kraadid.');
  juh.forEach((t, i) => { k += tekst((i + 1) + '. ' + t, 14, ty + i * 5.4, 3.6); });
  // Väljalõigatavad ilmapildid
  const ILMAD = [['paike', 'PÄIKE'], ['poolpilv', 'POOLPILVES'], ['pilv', 'PILVES'], ['vihm', 'VIHM'], ['lumehelves', 'LUMI'], ['aike', 'ÄIKE']];
  const w = 31, kx = 105 - (6 * w) / 2, ky = 272 - 2 * w;
  k += tekst('LÕIKA SIIT VÄLJA', 105, ky - 3.5, 3.4, { anchor: 'middle', bold: true, color: GREY });
  k += `<rect x="${kx}" y="${ky}" width="${6 * w}" height="${2 * w}" fill="#fff"/>`;
  for (let i = 0; i < 12; i++) {
    const [p, t] = ILMAD[i % 6], x = kx + (i % 6) * w, yk = ky + Math.floor(i / 6) * w;
    k += pilt(p, x + 6, yk + 2.5, w - 12) + tekst(t, x + w / 2, yk + w - 3, Math.min(3, 26 / (t.length * 0.62)), { anchor: 'middle', bold: true });
  }
  k += loikeJooned(kx, ky, 6, 2, w, w);
  return [leht(o, 'Nädala ilm', 'Vaatle iga päev ilma ja täida tabel.', k)];
}

// --- Prügi sorteerimine ---------------------------------------------------------------
const PRYGI = [
  { nimi: 'PAKEND', varv: '#f2c12e', pildid: ['pudel', 'purk', 'piimapakk'] },
  { nimi: 'PABER', varv: '#2f7fd8', pildid: ['ajaleht', 'karp', 'kiri', 'raamat'] },
  { nimi: 'BIO', varv: '#8d6e63', pildid: ['ounasyda', 'banaanikoor', 'munakoor', 'leht'] },
  { nimi: 'OLME', varv: '#6f7b78', pildid: ['mahe', 'taldrik', 'hambahari'] },
  { nimi: 'KLAAS', varv: '#43a047', pildid: ['klaaspurk', 'klaaspudel'] },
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
  k += tekst('LÕIKA RINGID VÄLJA JA KLEEBI ÕIGESSE PRÜGIKASTI', 105, ky - 6, 3.4, { anchor: 'middle', bold: true, color: GREY });
  segatud.forEach((p, i) => {
    const rr = Math.floor(i / perRida), nR = Math.min(perRida, segatud.length - rr * perRida);
    const cx = 105 - (nR * d) / 2 + (i % perRida) * d + d / 2, cy = ky + rr * (d + 2) + d / 2;
    k += `<circle cx="${cx}" cy="${cy}" r="${d / 2 - 1}" fill="#fff" stroke="${GREY}" stroke-width="0.4" stroke-dasharray="1.6 1.2"/>` + pilt(p, cx - 7.5, cy - 7.5, 15);
  });
  k += tekst('✂', 12, ky - 1, 4, { color: GREY });
  return [leht(o, 'Prügi sorteerimine', 'Kuhu see prügi läheb? Lõika ja kleebi õigesse kasti.', k)];
}

// --- Neli aastaaega ------------------------------------------------------------------
const AASTAAJAD = [
  { nimi: 'KEVAD', pildid: ['tulp', 'sinilill', 'tibu', 'urb', 'ulane'] },
  { nimi: 'SUVI', pildid: ['jaatis', 'maasikas', 'voilill', 'rukkilill', 'kullerkupp'] },
  { nimi: 'SÜGIS', pildid: ['kukeseen', 'vihmavari', 'korvits', 'toru', 'puravik'] },
  { nimi: 'TALV', pildid: ['lumememm', 'kelk', 'kindas', 'lumehelves'] },
];
/** Sama puu eri aastaaegadel (100 × 100 kast). */
function aastaajaPuu(i, x, y, s) {
  const tyvi = '<path class="p" fill="#8d6e63" d="M44 96L47 66L35 54L38 51L48 60L49 48L52 48L52 60L62 49L65 52L54 66L56 96Z"/>';
  const vov = 'M20 56C10 46 18 28 32 30C34 16 54 12 62 22C74 14 90 26 84 40C96 48 88 66 74 62C68 72 50 72 44 64C32 70 18 66 20 56Z';
  let g = '';
  if (i === 0) g = tyvi + `<path class="p" fill="#c5e1a5" d="${vov}"/>` + [[34, 36], [52, 28], [68, 36], [40, 52], [60, 50], [76, 50], [28, 50]].map(([a, b]) => `<circle class="p" fill="#f8bbd0" cx="${a}" cy="${b}" r="4"/>`).join('');
  if (i === 1) g = tyvi + `<path class="p" fill="#43a047" d="${vov}"/>` + [[36, 44], [56, 34], [66, 52], [46, 56]].map(([a, b]) => `<circle class="p" fill="#e53935" cx="${a}" cy="${b}" r="4"/>`).join('');
  if (i === 2) g = tyvi + `<path class="p" fill="#ffa726" d="${vov}"/>` + [[16, 80, 20], [80, 84, -30], [70, 92, 40], [26, 92, 70]].map(([a, b, rot]) => `<ellipse class="p" fill="#e65100" cx="${a}" cy="${b}" rx="5" ry="2.6" transform="rotate(${rot} ${a} ${b})"/>`).join('') + [[38, 40], [62, 30], [70, 50], [44, 58]].map(([a, b]) => `<circle class="p" fill="#fdd835" cx="${a}" cy="${b}" r="4"/>`).join('');
  if (i === 3) g = `<path fill="none" stroke-width="5" d="M48 62L30 40M30 40L22 32M30 40L28 26M52 60L70 36M70 36L80 30M70 36L68 22M50 60L50 20M50 34L40 22M50 30L60 18"/>` + tyvi +
    `<path class="w" fill="#fff" d="M20 30Q26 26 32 32M64 20Q70 16 76 24M42 18Q48 14 56 18" stroke-width="4"/>` + `<path class="p" fill="#e3f2fd" d="M4 90Q50 80 96 90V96H4Z"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s / 100})" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${g}</g>`;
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
  k += tekst('LÕIKA SIIT VÄLJA', 105, ky - 4, 3.4, { anchor: 'middle', bold: true, color: GREY });
  k += `<rect x="${kx}" y="${ky}" width="${kaardid.length * w}" height="${w}" fill="#fff"/>`;
  kaardid.forEach((p, i) => { k += pilt(p, kx + i * w + 3, ky + 3, w - 6); });
  k += loikeJooned(kx, ky, kaardid.length, 1, w, w);
  if (sona) {
    const ty = ky + w + 10;
    k += tekst('MIS AASTAAEG SULLE KÕIGE ROHKEM MEELDIB? MIKS?', 14, ty, 3.6, { bold: true, color: GREEN, cls: 'c' });
    k += abijooned(14, ty + 4, 182, 10);
  }
  return [leht(o, 'Neli aastaaega', 'Vaata puud. Lõika pildid välja ja kleebi õige aastaaja juurde.', k)];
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
  k += tekst('LÕIKA SIIT VÄLJA JA KLEEBI ÕIGESSE JÄRJEKORDA', 105, ky - 4, 3.4, { anchor: 'middle', bold: true, color: GREY });
  for (let rr = 0; rr * perRida < seg.length; rr++) {
    const rida = seg.slice(rr * perRida, (rr + 1) * perRida), kx = 105 - (rida.length * w) / 2;
    k += `<rect x="${kx}" y="${ky + rr * w}" width="${rida.length * w}" height="${w}" fill="#fff"/>`;
    rida.forEach((p, i) => { k += pilt(p, kx + i * w + 3, ky + rr * w + 3, w - 6); });
    k += loikeJooned(kx, ky + rr * w, rida.length, 1, w, w);
  }
  return [leht(o, 'Järjesta', 'Mis tuleb enne, mis pärast? Kleebi pildid õigesse järjekorda.', k)];
}

// --- Tutvu loomaga ---------------------------------------------------------------------
const LOOMAD = {
  karu: { faktid: ['KARU MAGAB TALVEL KOOPAS.', 'KARULE MAITSEVAD MESI JA MARJAD.'], siht: 'koobas', silt: 'KODU' },
  rebane: { faktid: ['REBASEL ON PIKK KOHEV SABA.', 'REBANE KUULEB HIIRT KA LUME ALL.'], siht: 'urg', silt: 'KODU' },
  janes: { faktid: ['JÄNESE KASUK ON TALVEL VALGE.', 'JÄNES JOOKSEB VÄGA KIIRESTI.'], siht: 'porgand', silt: 'TOIT' },
  siil: { faktid: ['SIILI SELJAS ON TERAVAD OKKAD.', 'SIIL MAGAB TALVEL LEHTEDE ALL.'], siht: 'uss', silt: 'TOIT' },
  orav: { faktid: ['ORAV KORJAB SÜGISEL TALVEVARUD.', 'ORAV HÜPPAB PUULT PUULE.'], siht: 'kabi', silt: 'TOIT' },
  poder: { faktid: ['PÕDER ON EESTI METSA SUURIM LOOM.', 'ISAPÕDRAL KASVAVAD LAIAD SARVED.'], siht: 'oks', silt: 'TOIT' },
  hunt: { faktid: ['HUNDID ELAVAD KARJAS.', 'HUNT ULUB, ET TEISTEGA RÄÄKIDA.'], siht: 'urg', silt: 'KODU' },
  ilves: { faktid: ['ILVES ON EESTI METSA SUURIM KASS.', 'ILVESE KÕRVADEL ON MUSTAD TUTID.'], siht: 'kuusk', silt: 'METS' },
  hiir: { faktid: ['HIIR ON VÄIKE JA VÄLE.', 'HIIR SÖÖB SEEMNEID JA TERI.'], siht: 'rukis', silt: 'TOIT' },
  kass: { faktid: ['KASS NÄEB PIMEDAS HÄSTI.', 'KASS NURRUB, KUI TAL ON HEA OLLA.'], siht: 'pall', silt: 'PALL' },
  koer: { faktid: ['KOER TUNNEB LÕHNU VÄGA HÄSTI.', 'RÕÕMUS KOER LIPUTAB SABA.'], siht: 'kuut', silt: 'KODU' },
  lehm: { faktid: ['LEHM ANNAB MEILE PIIMA.', 'LEHM SÖÖB ROHTU JA HEINA.'], siht: 'hein', silt: 'TOIT' },
  siga: { faktid: ['SIGA MÜTAB MEELSASTI PORIS.', 'SEA POEGI NIMETATAKSE PÕRSASTEKS.'], siht: 'kartul', silt: 'TOIT' },
  lammas: { faktid: ['LAMMAS ÜTLEB MÄÄ.', 'LAMBA VILLAST TEHAKSE LÕNGA.'], siht: 'laut', silt: 'KODU' },
  kana: { faktid: ['KANA MUNEB MUNE.', 'KANA POEGI NIMETATAKSE TIBUDEKS.'], siht: 'pesa', silt: 'PESA' },
  lind: { nimi: 'SUITSUPÄÄSUKE', faktid: ['SUITSUPÄÄSUKE ON EESTI RAHVUSLIND.', 'SÜGISEL LENDAB TA SOOJALE MAALE.'], siht: 'pesa', silt: 'KODU' },
  konn: { faktid: ['KONN HÜPPAB PIKKADE JALGADEGA.', 'KONNA POEGI KUTSUTAKSE KULLESTEKS.'], siht: 'vesi', silt: 'KODU' },
  mesilane: { faktid: ['MESILANE LENDAB ÕIELT ÕIELE.', 'MESILASTELT SAAME MEE.'], siht: 'taru', silt: 'KODU' },
  liblikas: { faktid: ['LIBLIKAS KOORUB NUKUST.', 'LIBLIKAS JOOB LILLEDELT MAGUSAT MAHLA.'], siht: 'lill', silt: 'LILL' },
  lepatriinu: { faktid: ['LEPATRIINU SELJAL ON MUSTAD TÄPID.', 'LEPATRIINU SÖÖB LEHETÄISID.'], siht: 'leht', silt: 'LEHT' },
  amblik: { faktid: ['ÄMBLIKUL ON KAHEKSA JALGA.', 'ÄMBLIK KOOB VÕRKU.'], siht: 'vork', silt: 'VÕRK' },
  rohutirts: { faktid: ['ROHUTIRTS HÜPPAB VÄGA KAUGELE.', 'SUVEL SIRISEB ROHUTIRTS ROHUS.'], siht: 'voilill', silt: 'NIIT' },
};
function loomLeht(o, r) {
  const ids = Object.keys(LOOMAD).filter(k => PILDID[k] && PILDID[LOOMAD[k].siht]);
  const jarjekord = [...ids.filter(teemas), ...ids.filter(k => !teemas(k))];
  const start = Math.floor(rng(hash('loom|' + o.seeme))() * jarjekord.length);
  const id = jarjekord[TEEMA ? (((o.lapseNr || 0) + (o.vahetus || 0)) % jarjekord.length) : (start + (o.lapseNr || 0) + (o.vahetus || 0)) % jarjekord.length];
  const L = LOOMAD[id], nimi = L.nimi || PILDID[id].sona;
  let k = `<g class="o">${pilt(id, 16, 54, 96, { joon: 2.4 })}</g>`;
  k += `<rect x="146" y="56" width="46" height="46" rx="5" fill="#fff" stroke="${LIGHT}" stroke-width="0.6"/>` + pilt(id, 150, 58, 38);
  k += tekst('NÄIDIS', 169, 100, 2.8, { anchor: 'middle', bold: true, color: GREY });
  k += tekst(nimi, 169, 124, Math.min(9, 54 / (nimi.length * 0.66)), { anchor: 'middle', bold: true, color: GREEN, cls: 'c' });
  const fy = 154;
  k += `<rect x="14" y="${fy}" width="182" height="30" rx="5" fill="${CREAM}" class="hdr" stroke="${ORANGE}" stroke-width="0.6"/>`;
  k += tekst('KAS TEADSID?', 20, fy + 8, 3.8, { bold: true, color: ORANGE, cls: 'c' });
  L.faktid.forEach((f, i) => { k += tekst(f, 20, fy + 16 + i * 7, Math.min(4.6, 170 / (f.length * 0.62)), { bold: true }); });
  // Labürint loomast sihini
  const [cols, rows] = { 2: [5, 3], 3: [6, 3], 4: [8, 4], 5: [10, 4], 6: [13, 5] }[o.vanus];
  const c = Math.min(132 / cols, 70 / rows), lw = cols * c, lh = rows * c;
  const x0 = 105 - lw / 2, y0 = 196 + (72 - lh) / 2;
  const sisse = rInt(r, 0, rows - 1), valja = rInt(r, 0, rows - 1);
  k += `<path d="${labyrindiSeinad(r, x0, y0, cols, rows, c, sisse, valja)}" fill="none" stroke="${INK}" stroke-width="${o.vanus >= 6 ? 0.9 : 1.2}" stroke-linecap="round"/>`;
  k += pilt(id, x0 - 26, y0 + sisse * c + c / 2 - 11, 22) + `<circle cx="${x0 + 1.5}" cy="${y0 + sisse * c + c / 2}" r="1.8" fill="${START}" class="start"/>`;
  k += tekst('ALGUS', x0 - 15, y0 + sisse * c + c / 2 + 15, 2.8, { anchor: 'middle', bold: true, color: GREY });
  k += pilt(L.siht, x0 + lw + 4, y0 + valja * c + c / 2 - 11, 22);
  k += tekst(L.silt, x0 + lw + 15, y0 + valja * c + c / 2 + 15, 2.8, { anchor: 'middle', bold: true, color: GREY });
  return [leht(o, 'Tutvu loomaga', 'Värvi loom. Kuula, mida temast teada saad. Juhata ta labürindist läbi.', k)];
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
  const SONAD = { silm: 'SILM', korv: 'KÕRV', nina: 'NINA', suu: 'SUU', kasi: 'KÄSI', jalg: 'JALG', pea: 'PEA', koht: 'KÕHT' };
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
  return [leht(o, 'Minu keha', ainultSona ? 'Loe sõna. Ühenda see õige kehaosaga.' : 'Näita endal. Ühenda pilt õige kehaosaga.', k)];
}

// --- Mängukaardid õpetajale --------------------------------------------------------------
const MANGUD = [
  { nimi: 'Loomaarst', pilt: 'koer', tekst: 'Üks laps on loomaarst, teised toovad oma mänguloomad vastuvõtule. Arst küsib: mis loomal viga on? Kuidas teda aidata?', vaja: 'mänguloomad, side', harjutab: 'kõne, hoolivus', teemad: ['koduloomad', 'tervis', 'ametid'] },
  { nimi: 'Pood', pilt: 'oun', tekst: 'Pane lauale puuviljad ja asjad. Igal asjal on hind 1–5 täppi. Ostja maksab nööpidega, müüja loeb need üle.', vaja: 'nööbid, hinnasildid', harjutab: 'loendamine, viisakad sõnad', teemad: ['toit', 'puuviljad', 'aed'] },
  { nimi: 'Rongisõit', pilt: 'rong', tekst: 'Toolid ritta – see on rong. Vedur ütleb peatuse: mets, meri või talu. Sõitjad tulevad maha ja teevad seal elava looma häält.', vaja: 'toolid', harjutab: 'kuulamine, häälitsused', teemad: ['transport', 'mets', 'koduloomad'] },
  { nimi: 'Mis kotis on?', pilt: 'kasi', tekst: 'Pane riidest kotti üks asi. Laps katsub kotti vaatamata ja ütleb, mis see on ja milline: pehme, kõva, sile või kare.', vaja: 'kott, erinevad asjad', harjutab: 'kompimine, omadussõnad', teemad: ['keha', 'mangud'] },
  { nimi: 'Kes ma olen?', pilt: 'rebane', tekst: 'Üks laps näitab looma ainult liigutustega, ilma häälteta. Teised arvavad. Kes ära arvas, näitab järgmisena.', harjutab: 'liikumine, mõtlemine', teemad: ['mets', 'koduloomad', 'linnud', 'putukad'] },
  { nimi: 'Kus pall on?', pilt: 'pall', tekst: 'Peida pall toas ära. Laps otsib ja ütleb, kus pall oli: laua all, tooli taga, kapi peal või korvi sees.', vaja: 'pall', harjutab: 'kohasõnad', teemad: ['mangud', 'kodu'] },
  { nimi: 'Postkontor', pilt: 'kiri', tekst: 'Laps joonistab sõbrale kirja. Postiljon viib kirja õigele lapsele – nime või sõbra pildi järgi.', vaja: 'paber, ümbrikud, kott', harjutab: 'nimede tundmine, sõbralikkus', teemad: ['sobrapaev', 'ametid', 'emakeel'] },
  { nimi: 'Värvijaht', pilt: 'vikerkaar', tekst: 'Õpetaja ütleb värvi. Lapsed leiavad toast kolm selle värviga asja ja toovad need ringi keskele.', harjutab: 'värvid, loendamine', teemad: ['mangud', 'kodu'] },
  { nimi: 'Ilmateade', pilt: 'poolpilv', tekst: 'Üks laps on ilmateadustaja. Ta vaatab aknast välja ja räägib, mis ilm täna on ja mida õue minnes selga panna.', harjutab: 'vaatlemine, kõne', teemad: ['ilm', 'aastaajad', 'sugis', 'talv', 'kevad', 'suvi', 'riided'] },
  { nimi: 'Päästjad', pilt: 'paasteauto', tekst: 'Mängime, et juhtus õnnetus. Laps helistab mängutelefonist numbrile 112 ja ütleb, mis juhtus, oma nime ja kus ta on.', vaja: 'mängutelefon', harjutab: 'ohutus, selge kõne', teemad: ['paasteamet', 'ametid'] },
  { nimi: 'Foorimäng', pilt: 'foor', tekst: 'Õpetaja tõstab värvi. Punane – seisa. Kollane – valmistu. Roheline – kõnni paigal. Kes eksib, alustab uuesti.', vaja: 'punane, kollane ja roheline paber', harjutab: 'liiklus, tähelepanu', teemad: ['liiklus'] },
  { nimi: 'Häälikuring', pilt: 'pall', tekst: 'Lapsed istuvad ringis ja veeretavad palli. Kes palli saab, ütleb sõna, mis algab sama häälikuga nagu tema nimi.', vaja: 'pall', harjutab: 'häälikud, sõnavara', teemad: ['emakeel', 'kool'] },
  { nimi: 'Kaja', pilt: 'trumm', tekst: 'Õpetaja plaksutab või trummeldab lühikese rütmi. Lapsed kordavad seda nagu kaja. Hiljem on rütmi andjaks laps.', harjutab: 'rütm, kuulamine', teemad: ['muusika'] },
  { nimi: 'Tantsi ja tardu', pilt: 'noot', tekst: 'Kui muusika mängib, tantsivad kõik. Kui muusika vaikib, jäävad kõik paigale nagu kujud.', harjutab: 'liikumine, enesevalitsus', teemad: ['muusika', 'mangud'] },
  { nimi: 'Aardejaht', pilt: 'toru', tekst: 'Peida toas viis tõru. Juhata otsijat sõnadega: külm, soe, kuum. Mitu tõru leiti? Loeme koos üle.', harjutab: 'loendamine, kuulamine', teemad: ['mets', 'sugis'] },
  { nimi: 'Mis kadus?', pilt: 'kink', tekst: 'Pane kandikule viis asja. Lapsed vaatavad ja panevad silmad kinni. Võta üks asi ära. Mis kadus?', vaja: 'kandik, 5 asja', harjutab: 'mälu, tähelepanu', teemad: ['mangud', 'joulud'] },
  { nimi: 'Kalapüük', pilt: 'kala', tekst: 'Lõika paberist kalad ja kirjuta igale number 1–5. Laps püüab kala ja hüppab nii mitu korda, kui kalal on number.', vaja: 'paberkalad', harjutab: 'numbrid, liikumine', teemad: ['vesi'] },
  { nimi: 'Torniehitajad', pilt: 'ehitaja', tekst: 'Ehita klotsidest torn. Mitu klotsi läks? Kas sinu torn on kõrgem või madalam kui sõbra oma?', vaja: 'klotsid', harjutab: 'loendamine, võrdlemine', teemad: ['ametid', 'mangud'] },
  { nimi: 'Väike kokk', pilt: 'kokk', tekst: 'Valmista mängusupp. Laps ütleb, mida ta potti paneb ja mitu: kaks porgandit, üks kartul. Teised loevad kaasa.', vaja: 'pott, mänguköögiviljad', harjutab: 'loendamine, sõnavara', teemad: ['aed', 'toit', 'ametid'] },
  { nimi: 'Sorteerijad', pilt: 'prygikast', tekst: 'Pane põrandale kolm korvi: pakend, paber ja bio. Lapsed sorteerivad puhast mänguprügi õigesse korvi.', vaja: 'korvid, puhtad pakendid', harjutab: 'loodushoid, rühmitamine', teemad: ['keskkond'] },
  { nimi: 'Peegel', pilt: 'roomus', tekst: 'Lapsed on paaris. Üks teeb aeglaselt liigutusi, teine on tema peegel ja teeb täpselt järele. Siis vahetatakse.', harjutab: 'tähelepanu, koostöö', teemad: ['mina', 'tunded', 'keha'] },
  { nimi: 'Liigu nagu loom', pilt: 'janes', tekst: 'Õpetaja ütleb looma. Lapsed liiguvad nagu see loom: hüppa nagu jänes, kõnni nagu karu, rooma nagu uss.', harjutab: 'liikumine, loomade tundmine', teemad: ['mets', 'koduloomad'] },
  { nimi: 'Tunnete teater', pilt: 'yllatunud', tekst: 'Õpetaja näitab tunde pilti. Lapsed teevad sama näo ja räägivad, millal nad ise nii tundsid.', harjutab: 'tunded, kõne', teemad: ['tunded', 'mina'] },
  { nimi: 'Arva ametit', pilt: 'politseinik', tekst: 'Laps näitab liigutustega ühte ametit: kokk, arst, ehitaja, päästja. Teised arvavad ja räägivad, mida see inimene teeb.', harjutab: 'ametid, mõtlemine', teemad: ['ametid'] },
  { nimi: 'Kosmoselend', pilt: 'rakett', tekst: 'Loeme koos kümnest nullini ja – start! Raketid lendavad toas ringi ja maanduvad planeetidel – patjadel.', vaja: 'padjad', harjutab: 'loendamine tagurpidi, liikumine', teemad: ['kosmos'] },
  { nimi: 'Riietu õigesti', pilt: 'myts', tekst: 'Õpetaja ütleb ilma: külm ja lumine, soe ja päikeseline või vihmane. Lapsed valivad korvist sobivad riided.', vaja: 'korv riietega', harjutab: 'riided, ilm', teemad: ['riided', 'ilm', 'talv'] },
  { nimi: 'Seemnest lilleks', pilt: 'idu', tekst: 'Lapsed kükitavad nagu väikesed seemned. Õpetaja on vihm ja päike. Seemned kasvavad aeglaselt suureks lilleks.', harjutab: 'taimede kasv, liikumine', teemad: ['kevad', 'aed'] },
  { nimi: 'Munajaht', pilt: 'muna', tekst: 'Peida toas värvilised munad. Lapsed otsivad need üles ja panevad värvi järgi korvidesse. Mitu igat värvi leiti?', vaja: 'mängumunad, korvid', harjutab: 'värvid, loendamine', teemad: ['lihavotted', 'kevad'] },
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
    const nr = murra(m.nimi.toLocaleUpperCase('et'), 14);
    nr.forEach((tt, j) => { k += tekst(tt, x + 36, y + 17 + (j - (nr.length - 1) / 2) * 6.6 + 2, Math.min(6, 52 / (Math.max(...nr.map(z => z.length)) * 0.64)), { bold: true }); });
    let ty = y + 46;
    for (const rida of murra(m.tekst, 30)) { k += tekst(rida, x + 6, ty, 5); ty += 6.6; }
    ty += 3;
    if (m.vaja) { k += tekst('VAJA:', x + 6, ty, 3.4, { bold: true, color: GREY }); for (const rida of murra(m.vaja, 30)) { k += tekst(rida, x + 18, ty, 3.8, { color: GREY }); ty += 5; } }
    k += `<line x1="${x + 6}" y1="${y + h - 13}" x2="${x + w - 6}" y2="${y + h - 13}" stroke="${LIGHT}" stroke-width="0.4"/>`;
    k += tekst('HARJUTAB:', x + 6, y + h - 5.5, 3.4, { bold: true, color: varv, cls: 'c' }) + tekst(m.harjutab, x + 28, y + h - 5.5, Math.min(4, 58 / (m.harjutab.length * 0.52)), { color: INK, bold: true });
  });
  k += `<line x1="8" y1="141" x2="202" y2="141" stroke="${GREY}" stroke-width="0.3" stroke-dasharray="2.4 1.6"/><line x1="105" y1="8" x2="105" y2="274" stroke="${GREY}" stroke-width="0.3" stroke-dasharray="2.4 1.6"/>`;
  return [paljasLeht(o, k, 'Mängukaardid õpetajale · lõika neljaks · krapsik.ee/toolehed')];
}

// --- Kes mida tunneb? (meeled) ------------------------------------------------------------
SEOSED.meeled = { nimi: 'Millega ma tunnen?', ul: 'Millega sa seda tunned? Ühenda joonega.', paarid: [['silm', 'vikerkaar'], ['korv', 'trumm'], ['nina', 'lill'], ['suu', 'jaatis'], ['kasi', 'siil']] };

// --- Kataloog ---------------------------------------------------------------------------
const LOODUS = 'Loodus, keha ja mina';
TOOLEHED.splice(TOOLEHED.findIndex(t => t.ryhm === 'Mängud (lõika välja)'), 0,
  { id: 'loom', nimi: 'Tutvu loomaga', ryhm: LOODUS, kirjeldus: 'Värvi, kuula fakte, läbi labürint', vanus: [3, 6], teha: loomLeht, uus: true },
  { id: 'aastaajad', nimi: 'Neli aastaaega', ryhm: LOODUS, kirjeldus: 'Üks puu neljal aastaajal', vanus: [3, 6], teha: aastaajadLeht, uus: true },
  { id: 'ilmanadal', nimi: 'Nädala ilm', ryhm: LOODUS, kirjeldus: 'Ilmavaatluse tabel nädalaks', vanus: [3, 6], teha: ilmaNadalLeht, uus: true },
  { id: 'jarjesta', nimi: 'Järjesta', ryhm: LOODUS, kirjeldus: 'Muna → tibu → kana', vanus: [3, 6], teha: jarjestaLeht, uus: true },
  { id: 'prygi', nimi: 'Prügi sorteerimine', ryhm: LOODUS, kirjeldus: 'Pakend, paber, bio, olme, klaas', vanus: [3, 6], teha: prygiLeht, uus: true },
  { id: 'keha', nimi: 'Minu keha', ryhm: LOODUS, kirjeldus: 'Ühenda kehaosa ja pilt', vanus: [3, 6], teha: kehaLeht, uus: true },
  { id: 'meeled', nimi: 'Millega ma tunnen?', ryhm: LOODUS, kirjeldus: 'Silm näeb, kõrv kuuleb', vanus: [3, 6], teha: seosLeht('meeled'), uus: true });
// "Kes kus elab?" ja "Kes mida sööb?" sobivad samasse rühma.
for (const t of TOOLEHED) if (['kuselab', 'midasoob'].includes(t.id)) t.ryhm = LOODUS;
TOOLEHED.push({ id: 'mangukaardid', nimi: 'Mängukaardid', ryhm: 'Õpetajale', kirjeldus: 'Rühmamängud: 4 kaarti lehel', vanus: [3, 6], teha: mangukaardidLeht, uus: true });

// --- Menüü abi: rühmade järjekord, ikoonid ja valmis komplektid ----------------------
const RYHMAD = ['Käeosavus ja värvimine', 'Vaatlemine ja mõtlemine', 'Numbrid ja matemaatika', 'Tähed ja keel', LOODUS, 'Mängud (lõika välja)', 'Kaardid ja plakatid', 'Õpetajale'];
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
