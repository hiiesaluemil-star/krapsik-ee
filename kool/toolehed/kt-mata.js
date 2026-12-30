'use strict';
// Matemaatika töölehed 1.–4. klassile.

const PIIRID = [[10, '10'], [20, '20'], [100, '100'], [1000, '1000'], [10000, '10 000']];
const KLASSI_PIIR = { 1: 20, 2: 100, 3: 1000, 4: 10000 };
const MIINUS = '−', KORDA = '·', JAGA = ':';
const kohtiArv = (n) => String(n).length;

/** Liitmise või lahutamise paar: [a, b, tulemus]. */
function liitPaar(r, piir, op, yle = 'ka') {
  for (let t = 0; t < 500; t++) {
    let a, b;
    if (piir <= 100) {
      const lo = piir <= 10 ? 2 : piir <= 20 ? 5 : 15;
      if (op === '+') { const c = rInt(r, lo, piir); a = rInt(r, 1, c - 1); b = c - a; }
      else { a = rInt(r, lo, piir); b = rInt(r, 1, a - 1); }
      if (piir > 10 && yle === 'ei') {
        const yl = op === '+' ? (a % 10) + (b % 10) >= 10 : (a % 10) < (b % 10);
        if (yl) continue;
      }
      if (piir === 100 && op === '+' && a + b < 20 && r() < 0.8) continue;
    } else {
      const gr = piir === 1000 ? [1, 10, 100] : [10, 100, 1000];
      const gb = pick(r, gr), ga = Math.min(pick(r, [gb, gb, gb * 10]), piir / 10);
      if (op === '+') {
        a = ga * rInt(r, 1, Math.floor((piir - gb) / ga));
        if (piir - a < gb) continue;
        b = gb * rInt(r, 1, Math.floor((piir - a) / gb));
      } else {
        a = ga * rInt(r, 2, Math.floor(piir / ga));
        if (a <= gb) continue;
        b = gb * rInt(r, 1, Math.floor((a - 1) / gb));
      }
      if (a < piir / 10 && r() < 0.8) continue;
    }
    if (!(a > 0 && b > 0)) continue;
    return [a, b, op === '+' ? a + b : a - b];
  }
  return [1, 1, op === '+' ? 2 : 0];
}

/** Tehe lüngaga. koht: 0 = tulemus, 1 = esimene arv, 2 = teine arv. */
function teheOsad(a, sym, b, c, koht) {
  const A = koht === 1 ? { l: arv(a) } : arv(a), Bv = koht === 2 ? { l: arv(b) } : arv(b), C = koht === 0 ? { l: arv(c) } : arv(c);
  return [A, sym, Bv, '=', C];
}
const lungaKoht = (r, viis) => viis === 'tava' ? 0 : viis === 'lunk' ? (r() < 0.5 ? 1 : 2) : (r() < 0.5 ? 0 : r() < 0.5 ? 1 : 2);

/** Ülesanded veergudes. */
function veergudes(list, { cols, x0 = 18, y0 = Y0 + 10, dy, colW, size, v, kastW }) {
  return list.map((osad, i) => avaldis(osad, x0 + (i % cols) * colW, y0 + Math.floor(i / cols) * dy, size, v, { kastW }).svg).join('');
}
function unikaalsed(r, n, gen) {
  const out = [], seen = new Set();
  for (let t = 0; out.length < n && t < n * 60; t++) {
    const x = gen(t); const k = JSON.stringify(x.k ?? x);
    if (seen.has(k) && t < n * 40) continue;
    seen.add(k); out.push(x);
  }
  return out;
}

// --- 1. Liitmine ja lahutamine ------------------------------------------------
lisaLeht({
  id: 'tehted', aine: 'mata', ik: '➕', nimi: 'Liitmine ja lahutamine', kirj: 'Peast arvutamine, ka lüngaga', klassid: [1, 2, 3, 4],
  valikud: [
    { k: 'piir', silt: 'Arvud kuni', v: PIIRID },
    { k: 'tehe', silt: 'Tehted', v: [['+', 'Liitmine'], ['-', 'Lahutamine'], ['+-', 'Mõlemad']] },
    { k: 'viis', silt: 'Lünk', v: [['tava', 'Vastus lõpus'], ['lunk', 'Lünk tehtes'], ['mix', 'Segamini']] },
    { k: 'yle', silt: 'Üleminek', v: [['ka', 'Üleminekuga'], ['ei', 'Ilma üleminekuta']], nah: (sd) => sd.piir === 20 || sd.piir === 100 },
  ],
  vaikimisi: (k) => ({ piir: KLASSI_PIIR[k], tehe: '+-', viis: k === 1 ? 'tava' : 'mix', yle: 'ka' }),
  tee(o, r, v, sd) {
    const suur = sd.piir >= 1000, size = suur ? 5.4 : 6.2;
    const list = unikaalsed(r, 24, (i) => {
      const op = sd.tehe === '+-' ? (i % 2 ? '-' : '+') : sd.tehe;
      const [a, b, c] = liitPaar(r, sd.piir, op, sd.yle);
      return { k: [a, op, b], osad: teheOsad(a, op === '+' ? '+' : MIINUS, b, c, lungaKoht(r, sd.viis)) };
    }).map(x => x.osad);
    const kastW = laius('0'.repeat(kohtiArv(sd.piir)) + (suur ? '0' : ''), size, true) + size * 1.1;
    const keha = veergudes(list, { cols: 2, x0: 20, dy: 18.2, colW: 94, size, v, kastW });
    const nimi = sd.tehe === '+' ? 'Liitmine' : sd.tehe === '-' ? 'Lahutamine' : 'Liitmine ja lahutamine';
    return { pealkiri: `${nimi} ${arv(sd.piir)} piires`, juhend: sd.viis === 'tava' ? 'Arvuta ja kirjuta vastus kasti.' : 'Arvuta. Kirjuta kasti puuduv arv.', keha };
  },
});

// --- 2. Korrutustabel ja jagamine -------------------------------------------
lisaLeht({
  id: 'korrutamine', aine: 'mata', ik: '✖️', nimi: 'Korrutamine ja jagamine', kirj: 'Korrutustabel, vali tabelid', klassid: [2, 3, 4],
  valikud: [
    { k: 'tabelid', silt: 'Tabelid', multi: true, v: [2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => [n, String(n)]) },
    { k: 'tehe', silt: 'Tehted', v: [['x', 'Korrutamine'], ['/', 'Jagamine'], ['x/', 'Mõlemad']] },
    { k: 'viis', silt: 'Lünk', v: [['tava', 'Vastus lõpus'], ['lunk', 'Lünk tehtes'], ['mix', 'Segamini']] },
  ],
  vaikimisi: (k) => k === 2 ? { tabelid: [2, 3, 4, 5, 10], tehe: 'x', viis: 'tava' } : { tabelid: [2, 3, 4, 5, 6, 7, 8, 9, 10], tehe: 'x/', viis: k === 3 ? 'tava' : 'mix' },
  tee(o, r, v, sd) {
    const tab = sd.tabelid && sd.tabelid.length ? sd.tabelid : [2];
    const list = unikaalsed(r, 36, (i) => {
      const t = pick(r, tab), m = r() < 0.08 ? 1 : rInt(r, 2, 10);
      const op = sd.tehe === 'x/' ? (i % 2 ? '/' : 'x') : sd.tehe;
      const koht = lungaKoht(r, sd.viis);
      if (op === 'x') { const [a, b] = r() < 0.5 ? [t, m] : [m, t]; return { k: [a, b, op], osad: teheOsad(a, KORDA, b, a * b, koht) }; }
      return { k: [t, m, op], osad: teheOsad(t * m, JAGA, t, m, koht) };
    }).map(x => x.osad);
    const keha = veergudes(list, { cols: 3, x0: 16, dy: 18.2, colW: 63, size: 5.6, v, kastW: laius('100', 5.6, true) + 6 });
    const nimi = sd.tehe === 'x' ? 'Korrutamine' : sd.tehe === '/' ? 'Jagamine' : 'Korrutamine ja jagamine';
    return { pealkiri: `${nimi}: ${tab.length > 6 ? 'kogu tabel' : tab.join(', ')}`, juhend: 'Arvuta. Kirjuta kasti puuduv arv.', keha };
  },
});

// --- 3. Kirjalik liitmine ja lahutamine ----------------------------------------
lisaLeht({
  id: 'kirjalik', aine: 'mata', ik: '🧮', nimi: 'Kirjalik arvutamine', kirj: 'Liitmine ja lahutamine üksteise all', klassid: [2, 3, 4],
  valikud: [
    { k: 'kohti', silt: 'Arvud', v: [[2, 'Kahekohalised'], [3, 'Kolmekohalised'], [4, 'Neljakohalised']] },
    { k: 'tehe', silt: 'Tehted', v: [['+', 'Liitmine'], ['-', 'Lahutamine'], ['+-', 'Mõlemad']] },
    { k: 'yle', silt: 'Üleminek', v: [['ka', 'Üleminekuga'], ['ei', 'Ilma üleminekuta']] },
  ],
  vaikimisi: (k) => ({ kohti: k === 2 ? 2 : k === 3 ? 3 : 4, tehe: '+-', yle: 'ka' }),
  tee(o, r, v, sd) {
    const n = sd.kohti, s = 6;
    const lo = 10 ** (n - 1), hi = 10 ** n - 1;
    const digs = (x) => String(x).split('').map(Number);
    const list = unikaalsed(r, 20, (i) => {
      const op = sd.tehe === '+-' ? (i % 2 ? '-' : '+') : sd.tehe;
      for (let t = 0; t < 400; t++) {
        const a = rInt(r, lo, hi), b = rInt(r, r() < 0.25 && n > 2 ? 10 ** (n - 2) : lo, hi);
        const da = digs(a).reverse(), db = digs(b).reverse();
        let yle = 0;
        if (op === '+') { let c = 0; for (let j = 0; j < n; j++) { const sm = (da[j] || 0) + (db[j] || 0) + c; c = sm >= 10 ? 1 : 0; yle += c; } }
        else { if (b >= a) continue; let c = 0; for (let j = 0; j < n; j++) { const d = (da[j] || 0) - (db[j] || 0) - c; c = d < 0 ? 1 : 0; yle += c; } }
        if (sd.yle === 'ei' ? yle > 0 : yle === 0) continue;
        if (op === '+' && a + b > hi) continue;
        return { k: [a, op, b], a, b, op };
      }
      return { k: [lo, '+', lo], a: lo, b: lo, op: '+' };
    });
    const W = 186, H = YMAX - Y0 - 4;
    let k = ruudustik(12, Y0, Math.floor(W / s) * s, Math.floor(H / s) * s, s);
    list.forEach((u, i) => {
      const x0 = 12 + (i % 4) * 8 * s + s, y0 = Y0 + Math.floor(i / 4) * 7 * s;
      const res = u.op === '+' ? u.a + u.b : u.a - u.b;
      const D = n + 1; // veerud numbritele (tulemusel võib olla üks rohkem)
      const cx = (j) => x0 + s + (D - 1 - j) * s + s / 2; // j = koht paremalt
      const kirj = (num, rida, varv) => digs(num).reverse().map((d, j) => varv ? vt(d, cx(j), y0 + rida * s + s * 0.78, 4.6, { anchor: 'middle' }) : tekst(d, cx(j), y0 + rida * s + s * 0.78, 4.6, { anchor: 'middle', bold: true })).join('');
      k += kirj(u.a, 1) + kirj(u.b, 2);
      k += tekst(u.op === '+' ? '+' : MIINUS, x0 + s / 2, y0 + 1.5 * s + s * 0.78, 4.6, { anchor: 'middle', bold: true });
      k += joon(x0, y0 + 3 * s, x0 + (D + 1) * s, y0 + 3 * s, INK, 0.5);
      if (v) {
        k += kirj(res, 3, true);
        const da = digs(u.a).reverse(), db = digs(u.b).reverse(); let c = 0;
        for (let j = 0; j < n; j++) {
          if (u.op === '+') { const sm = (da[j] || 0) + (db[j] || 0) + c; c = sm >= 10 ? 1 : 0; if (c) k += vt('1', cx(j + 1), y0 + s * 0.72, 2.8, { anchor: 'middle' }); }
          else { const d = (da[j] || 0) - (db[j] || 0) - c; c = d < 0 ? 1 : 0; if (c) k += `<circle class="v" cx="${f2(cx(j + 1))}" cy="${f2(y0 + s * 0.6)}" r="0.7" fill="${VAST}"/>`; }
        }
      }
    });
    return { pealkiri: `Kirjalik ${sd.tehe === '+' ? 'liitmine' : sd.tehe === '-' ? 'lahutamine' : 'liitmine ja lahutamine'}`, juhend: 'Arvuta üksteise all. Kirjuta vastus joone alla.', keha: k };
  },
});

// --- 4. Arvu koostis ---------------------------------------------------------
function plokidLaius(n, k) { const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10; return (h * 13.5 + t * 2.6 + (t ? 1 : 0) + (u ? Math.min(u, 5) * 2.4 : 0)) * k; }
function plokid(n, x, y, k = 1) {
  const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10;
  let o = `<g transform="translate(${f2(x)} ${f2(y)}) scale(${k})">`, cx = 0; x = 0; y = 0;
  for (let i = 0; i < h; i++) {
    o += `<rect class="p" x="${f2(cx)}" y="${f2(y)}" width="12" height="12" fill="#FFE08A" stroke="${INK}" stroke-width="0.35"/>`;
    for (let j = 1; j < 10; j++) o += joon(cx + j * 1.2, y, cx + j * 1.2, y + 12, '#C9A84A', 0.15) + joon(cx, y + j * 1.2, cx + 12, y + j * 1.2, '#C9A84A', 0.15);
    cx += 13.5;
  }
  for (let i = 0; i < t; i++) {
    o += `<rect class="p" x="${f2(cx)}" y="${f2(y)}" width="1.6" height="12" fill="#8EC5F0" stroke="${INK}" stroke-width="0.3"/>`;
    for (let j = 1; j < 10; j++) o += joon(cx, y + j * 1.2, cx + 1.6, y + j * 1.2, INK, 0.12);
    cx += 2.6;
  }
  if (t) cx += 1;
  for (let i = 0; i < u; i++) o += `<rect class="p" x="${f2(cx + (i % 5) * 2.4)}" y="${f2(y + 12 - 1.6 - Math.floor(i / 5) * 2.4)}" width="1.6" height="1.6" fill="#F4A6A0" stroke="${INK}" stroke-width="0.3"/>`;
  return o + '</g>';
}
lisaLeht({
  id: 'kohad', aine: 'mata', ik: '🔢', nimi: 'Arvu koostis', kirj: 'Ühelised, kümned, sajad, tuhanded', klassid: [1, 2, 3, 4],
  valikud: [{ k: 'piir', silt: 'Arvud', v: [[100, 'Kuni 100'], [1000, 'Kuni 1000'], [10000, 'Kuni 10 000']] }],
  vaikimisi: (k) => ({ piir: k <= 2 ? 100 : k === 3 ? 1000 : 10000 }),
  tee(o, r, v, sd) {
    const p = sd.piir, kohad = p === 100 ? ['K', 'Ü'] : p === 1000 ? ['S', 'K', 'Ü'] : ['T', 'S', 'K', 'Ü'];
    const nr = () => p === 100 ? rInt(r, 11, 99) : p === 1000 ? rInt(r, 101, 999) : rInt(r, 1001, 9999);
    let k = '', y = Y0 + 2;
    if (p <= 1000) {
      k += osa('A. Mitu on? Kirjuta arv.', 14, y + 4); y += 8;
      for (let i = 0; i < 6; i++) {
        const x = 12 + (i % 3) * 63, yy = y + Math.floor(i / 3) * 34;
        const kk = p === 100 ? 1.45 : 1;
        let n; do { n = p === 100 ? rInt(r, 12, 89) : rInt(r, 1, 3) * 100 + rInt(r, 0, 9) * 10 + rInt(r, 0, 9); } while (plokidLaius(n, kk) > 55);
        k += ruut(x, yy, 60, 31, { r: 2.5, stroke: LINE });
        k += plokid(n, x + 3, yy + 2.5, kk);
        k += avaldis([{ l: arv(n) }], x + 35, yy + 26.5, 4.8, v, { kastW: 20 }).svg;
      }
      y += 71;
    }
    // B. tabel
    const ridu = p <= 1000 ? 6 : 9;
    k += osa('B. Täida tabel.', 14, y + 4); y += 8;
    const cw = 22, ax = 14, aw = 40;
    k += ruut(ax, y, aw + cw * kohad.length, 9, { r: 0, fill: SOFT, stroke: LINE, cls: 'hdr' });
    k += tekst('ARV', ax + aw / 2, y + 6.3, 3.4, { bold: true, anchor: 'middle' });
    kohad.forEach((kk, j) => k += tekst(kk, ax + aw + j * cw + cw / 2, y + 6.3, 3.8, { bold: true, anchor: 'middle' }));
    for (let i = 0; i < ridu; i++) {
      const yy = y + 9 + i * 10, n = nr(), d = String(n).padStart(kohad.length, '0').split('');
      k += ruut(ax, yy, aw + cw * kohad.length, 10, { r: 0, stroke: LINE });
      for (let j = 0; j <= kohad.length; j++) k += joon(ax + aw + j * cw, y, ax + aw + j * cw, yy + 10, LINE, 0.35);
      const antud = i % 2 === 0;
      if (antud) { k += tekst(arv(n), ax + aw / 2, yy + 7, 4.6, { bold: true, anchor: 'middle' }); if (v) d.forEach((x, j) => k += vt(x, ax + aw + j * cw + cw / 2, yy + 7, 4.6, { anchor: 'middle' })); }
      else { d.forEach((x, j) => k += tekst(x, ax + aw + j * cw + cw / 2, yy + 7, 4.6, { bold: true, anchor: 'middle' })); if (v) k += vt(arv(n), ax + aw / 2, yy + 7, 4.6, { anchor: 'middle' }); }
    }
    const lx = ax + aw + cw * kohad.length + 8;
    k += tekst({ T: 'T – tuhanded', S: 'S – sajad', K: 'K – kümned', Ü: 'Ü – ühelised' }[kohad[0]], lx, y + 6, 3, { color: GREY });
    kohad.slice(1).forEach((kk, j) => k += tekst({ S: 'S – sajad', K: 'K – kümned', Ü: 'Ü – ühelised' }[kk], lx, y + 11 + j * 5, 3, { color: GREY }));
    y += 9 + ridu * 10 + 8;
    // C. summana
    k += osa('C. Kirjuta arv järkude summana.', 14, y + 4); y += 13;
    const cRid = Math.min(8, Math.floor((YMAX - y + 4) / 12));
    for (let i = 0; i < cRid; i++) {
      const n = nr(), d = String(n).split('').map(Number);
      const osad = [arv(n), '='];
      d.forEach((x, j) => { if (j) osad.push('+'); osad.push({ l: arv(x * 10 ** (d.length - 1 - j)) }); });
      k += avaldis(osad, 20, y + i * 12, 5, v, { kastW: laius('0'.repeat(d.length), 5, true) + 5 }).svg;
    }
    return { pealkiri: `Arvu koostis ${arv(p)} piires`, juhend: { 100: 'Ühelised ja kümned. Lahenda ülesanded A, B ja C.', 1000: 'Ühelised, kümned ja sajad. Lahenda ülesanded A, B ja C.', 10000: 'Ühelised, kümned, sajad ja tuhanded. Lahenda ülesanded B ja C.' }[p], keha: k };
  },
});

// --- 5. Võrdle -----------------------------------------------------------------
lisaLeht({
  id: 'vordle', aine: 'mata', ik: '⚖️', nimi: 'Võrdle: <, >, =', kirj: 'Arvud või tehted', klassid: [1, 2, 3, 4],
  valikud: [{ k: 'piir', silt: 'Arvud kuni', v: PIIRID.slice(1) }, { k: 'viis', silt: 'Võrdle', v: [['arvud', 'Arve'], ['tehted', 'Tehteid ja arve']] }],
  vaikimisi: (k) => ({ piir: KLASSI_PIIR[k], viis: k === 1 ? 'arvud' : 'tehted' }),
  tee(o, r, v, sd) {
    const p = sd.piir, size = p >= 1000 ? 5.2 : 6;
    let k = '';
    const list = unikaalsed(r, 24, (i) => {
      let L, Rv, lv;
      if (sd.viis === 'arvud' || i % 3 === 2) {
        const a = rInt(r, p <= 20 ? 0 : Math.round(p / 10), p);
        let b;
        if (r() < 0.18) b = a;
        else if (p >= 100 && r() < 0.5) { const s = String(a).split(''); const ii = rInt(r, 0, s.length - 2); [s[ii], s[ii + 1]] = [s[ii + 1], s[ii]]; b = +s.join(''); if (b === a || b > p) b = Math.max(0, a - rInt(r, 1, Math.max(1, Math.round(p / 50)))); }
        else b = Math.min(p, Math.max(0, a + (r() < 0.5 ? -1 : 1) * rInt(r, 1, Math.max(2, Math.round(p / 20)))));
        L = [arv(a)]; lv = a; Rv = b;
      } else {
        const op = r() < 0.5 ? '+' : '-';
        let a, b, c;
        if (o.klass >= 3 && r() < 0.35) { a = rInt(r, 2, 10); b = rInt(r, 2, 10); c = a * b; L = [arv(a), KORDA, arv(b)]; }
        else { [a, b, c] = liitPaar(r, p, op); L = [arv(a), op === '+' ? '+' : MIINUS, arv(b)]; }
        lv = c;
        const d = Math.max(1, Math.round(c * 0.08));
        Rv = r() < 0.25 ? c : Math.max(0, c + (r() < 0.5 ? -1 : 1) * rInt(r, 1, d));
      }
      return { k: [L, Rv], L, Rv, m: lv < Rv ? '<' : lv > Rv ? '>' : '=' };
    });
    list.forEach((u, i) => {
      const x = 22 + (i % 2) * 94, y = Y0 + 10 + Math.floor(i / 2) * 18.2;
      const left = avaldis(u.L, x, y, size, false);
      const lw = Math.max(left.w, laius(p >= 1000 ? '8 888 + 888' : '88 + 88', size, false));
      k += avaldis(u.L, x + lw - left.w, y, size, false).svg;
      const cx = x + lw + 7;
      k += `<circle cx="${f2(cx)}" cy="${f2(y - size * 0.35)}" r="4.2" fill="#fff" stroke="#8FA19C" stroke-width="0.4"/>`;
      if (v) k += vt(u.m, cx, y + size * 0.0, size, { anchor: 'middle' });
      k += tekst(arv(u.Rv), cx + 7, y, size);
    });
    return { pealkiri: `Võrdle ${arv(p)} piires`, juhend: 'Kirjuta ringi märk <, > või =.', keha: k };
  },
});

// --- 6. Arvurida -----------------------------------------------------------------
lisaLeht({
  id: 'arvurida', aine: 'mata', ik: '🔜', nimi: 'Arvude järjekord', kirj: 'Naabrid, arvurida, järjestamine', klassid: [1, 2, 3, 4],
  valikud: [{ k: 'piir', silt: 'Arvud kuni', v: PIIRID.slice(1) }],
  vaikimisi: (k) => ({ piir: KLASSI_PIIR[k] }),
  tee(o, r, v, sd) {
    const p = sd.piir, size = p >= 1000 ? 4.8 : 5.6, kw = laius('0'.repeat(kohtiArv(p)), size, true) + 5;
    let k = '', y = Y0 + 2;
    k += osa('A. Kirjuta arvu naabrid.', 14, y + 4); y += 15;
    for (let i = 0; i < 9; i++) {
      const n = rInt(r, 1, p - 1), x = 16 + (i % 3) * 62, yy = y + Math.floor(i / 3) * 14;
      const mid = arv(n);
      const a = avaldis([{ l: arv(n - 1) }], x, yy, size, v, { kastW: kw });
      k += a.svg + tekst(mid, x + kw + 3.5 + (laius('0'.repeat(kohtiArv(p)), size, true) - laius(mid, size, true)) / 2, yy, size, { bold: true });
      k += avaldis([{ l: arv(n + 1) }], x + kw + 7 + laius('0'.repeat(kohtiArv(p)), size, true), yy, size, v, { kastW: kw }).svg;
    }
    y += 3 * 14 + 2;
    k += osa('B. Jätka arvurida. Leia, kui palju arv iga kord muutub.', 14, y + 4); y += 10;
    const sammud = p <= 20 ? [1, 2, 3, 2, 1] : p <= 100 ? [2, 5, 10, 3, 4] : p <= 1000 ? [10, 50, 100, 25, 5] : [100, 500, 1000, 250, 50];
    const bw = 21.5;
    shuffle(r, sammud).forEach((st, i) => {
      const alla = i >= 3 ? true : r() < 0.3, len = 8;
      const span = st * (len - 1);
      let start = rInt(r, 0, Math.max(0, Math.floor((p - span) / st))) * st + (st >= 10 && p >= 100 && r() < 0.4 ? rInt(r, 1, Math.min(9, st - 1)) : 0);
      if (start + span > p) start = p - span;
      const read = Array.from({ length: len }, (_, j) => start + j * st);
      if (alla) read.reverse();
      const naha = new Set([0, 1, rInt(r, 3, 6)]);
      read.forEach((n, j) => {
        const x = 14 + j * (bw + 1.8), yy = y + i * 15;
        k += ruut(x, yy, bw, 11, { stroke: naha.has(j) ? INK : '#8FA19C', sw: 0.35, fill: naha.has(j) ? SOFT : '#fff', cls: naha.has(j) ? 'hdr' : '' });
        if (naha.has(j)) k += tekst(arv(n), x + bw / 2, yy + 7.6, size * 0.92, { bold: true, anchor: 'middle' });
        else if (v) k += vt(arv(n), x + bw / 2, yy + 7.6, size * 0.92, { anchor: 'middle' });
      });
    });
    y += 5 * 15 + 3;
    k += osa('C. Kirjuta arvud järjekorda väiksemast suuremani.', 14, y + 4); y += 9;
    for (let i = 0; i < 3; i++) {
      const nums = []; while (nums.length < 5) { const n = p >= 100 && i === 2 ? rInt(r, Math.round(p / 10), p) : rInt(r, 0, p); if (!nums.includes(n)) nums.push(n); }
      const yy = y + i * 22;
      nums.forEach((n, j) => k += tekst(arv(n), 31 + j * 36, yy + 6, size * 0.95, { bold: true, anchor: 'middle' }));
      [...nums].sort((a, b) => a - b).forEach((n, j) => {
        const x = 16 + j * 36;
        k += ruut(x, yy + 9, 30, 10, { stroke: '#8FA19C', sw: 0.35 });
        if (j < 4) k += tekst('<', x + 33, yy + 16.5, 4.4, { color: GREY, anchor: 'middle' });
        if (v) k += vt(arv(n), x + 15, yy + 16.8, size * 0.9, { anchor: 'middle' });
      });
    }
    return { pealkiri: `Arvude järjekord ${arv(p)} piires`, juhend: 'Lahenda ülesanded A, B ja C.', keha: k };
  },
});

// --- 7. Kell ---------------------------------------------------------------------
function kell(x, y, R, h, m, { osutid = true, varv = INK, cls = '' } = {}) {
  let o = `<circle cx="${x}" cy="${y}" r="${R}" fill="#fff" stroke="${INK}" stroke-width="0.7"/>`;
  for (let i = 0; i < 60; i++) {
    const a = i * Math.PI / 30, s = Math.sin(a), c = -Math.cos(a), suur = i % 5 === 0;
    o += joon(x + s * R * (suur ? 0.86 : 0.92), y + c * R * (suur ? 0.86 : 0.92), x + s * R * 0.97, y + c * R * 0.97, INK, suur ? 0.5 : 0.22);
  }
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; o += tekst(i, x + Math.sin(a) * R * 0.72, y - Math.cos(a) * R * 0.72 + R * 0.065, R * 0.16, { bold: true, anchor: 'middle' }); }
  if (osutid) {
    const ah = ((h % 12) + m / 60) * Math.PI / 6, am = m * Math.PI / 30;
    o += `<g class="${cls}" stroke="${varv}" stroke-linecap="round">` + joon(x, y, x + Math.sin(ah) * R * 0.36, y - Math.cos(ah) * R * 0.36, varv, 2) + joon(x, y, x + Math.sin(am) * R * 0.63, y - Math.cos(am) * R * 0.63, varv, 0.75) + '</g>';
  }
  return o + `<circle cx="${x}" cy="${y}" r="1" fill="${INK}"/>`;
}
const kellaAeg = (h, m) => `${h}.${String(m).padStart(2, '0')}`;
lisaLeht({
  id: 'kell', aine: 'mata', ik: '🕒', nimi: 'Kell', kirj: 'Loe kella ja joonista osutid', klassid: [1, 2, 3, 4],
  valikud: [
    { k: 'tapsus', silt: 'Aeg', v: [['tais', 'Täistunnid'], ['pool', 'Pooltunnid'], ['veerand', 'Veerandid'], ['5min', '5 minutit'], ['min', 'Minutid']] },
    { k: 'viis', silt: 'Ülesanne', v: [['loe', 'Loe kella'], ['joonista', 'Joonista osutid'], ['mõlemad', 'Mõlemad']] },
  ],
  vaikimisi: (k) => ({ tapsus: { 1: 'pool', 2: 'veerand', 3: '5min', 4: 'min' }[k], viis: 'mõlemad' }),
  tee(o, r, v, sd) {
    const minutid = { tais: [0], pool: [0, 30], veerand: [0, 15, 30, 45], '5min': Array.from({ length: 12 }, (_, i) => i * 5), min: Array.from({ length: 60 }, (_, i) => i) }[sd.tapsus];
    const ajad = unikaalsed(r, 9, () => { const h = rInt(r, 1, 12), m = pick(r, minutid); return { k: [h, m], h, m }; });
    const loeb = ajad.map((_, i) => sd.viis === 'loe' ? true : sd.viis === 'joonista' ? false : i % 2 === 0);
    let k = '';
    ajad.forEach((a, i) => {
      const cx = 12 + (i % 3) * 62 + 31, cy = Y0 + 8 + Math.floor(i / 3) * 72 + 26, R = 24;
      if (loeb[i]) {
        k += kell(cx, cy, R, a.h, a.m);
        k += avaldis([{ l: String(a.h) }, '.', { l: String(a.m).padStart(2, '0') }], cx - 15, cy + R + 13, 6, v, { kastW: 12 }).svg;
      } else {
        k += kell(cx, cy, R, a.h, a.m, { osutid: v, varv: VAST, cls: 'v' });
        k += tekst(kellaAeg(a.h, a.m), cx, cy + R + 13, 7, { bold: true, anchor: 'middle' });
      }
    });
    const j = sd.viis === 'loe' ? 'Mis kell on? Kirjuta kastidesse.' : sd.viis === 'joonista' ? 'Joonista kellale osutid: lühike tunniosuti, pikk minutiosuti.' : 'Mis kell on? Kirjuta. Kus aeg on antud, joonista osutid.';
    return { pealkiri: 'Kell', juhend: j, keha: k };
  },
});

// --- 8. Raha ---------------------------------------------------------------------
const RAHA = {
  1: { r: 4.1, t: '1 s', c: '#D49A6A' }, 2: { r: 4.7, t: '2 s', c: '#D49A6A' }, 5: { r: 5.3, t: '5 s', c: '#D49A6A' },
  10: { r: 5.0, t: '10 s', c: '#E8C35A' }, 20: { r: 5.6, t: '20 s', c: '#E8C35A' }, 50: { r: 6.1, t: '50 s', c: '#E8C35A' },
  100: { r: 5.9, t: '1 €', c: '#E8C35A', s: '#CFD8DC' }, 200: { r: 6.5, t: '2 €', c: '#CFD8DC', s: '#E8C35A' },
  500: { w: 30, t: '5 €', c: '#B8BCC2' }, 1000: { w: 30, t: '10 €', c: '#EFA3A0' }, 2000: { w: 30, t: '20 €', c: '#8EC5F0' }, 5000: { w: 30, t: '50 €', c: '#FFC17A' },
};
function rahaPilt(sent, x, y, k = 1.45) {
  const m0 = RAHA[sent], m = { ...m0, r: m0.r && m0.r * k, w: m0.w && m0.w * 1.15 };
  if (m.w) return { w: m.w, svg: `<rect class="p" x="${f2(x)}" y="${f2(y - 9.5)}" width="${f2(m.w)}" height="19" rx="1.5" fill="${m.c}" stroke="${INK}" stroke-width="0.4"/><rect x="${f2(x + 2)}" y="${f2(y - 7.5)}" width="${f2(m.w - 4)}" height="15" rx="1" fill="none" stroke="${INK}" stroke-width="0.2"/>` + tekst(m.t, x + m.w / 2, y + 2.2, 6, { bold: true, anchor: 'middle' }) };
  let s = `<circle class="p" cx="${f2(x + m.r)}" cy="${f2(y)}" r="${m.r}" fill="${m.c}" stroke="${INK}" stroke-width="0.4"/>`;
  if (m.s) s += `<circle class="p" cx="${f2(x + m.r)}" cy="${f2(y)}" r="${f2(m.r * 0.68)}" fill="${m.s}" stroke="${INK}" stroke-width="0.25"/>`;
  return { w: m.r * 2, svg: s + tekst(m.t, x + m.r, y + m.r * 0.3, m.r * (m.t.length > 3 ? 0.62 : 0.72), { bold: true, anchor: 'middle' }) };
}
lisaLeht({
  id: 'raha', aine: 'mata', ik: '💶', nimi: 'Raha', kirj: 'Kui palju raha on? Eurod ja sendid', klassid: [1, 2, 3, 4],
  valikud: [{ k: 'summa', silt: 'Raha', v: [['eur20', 'Eurod kuni 20'], ['eur100', 'Eurod kuni 100'], ['sent', 'Sendid'], ['eursent', 'Eurod ja sendid']] }],
  vaikimisi: (k) => ({ summa: { 1: 'eur20', 2: 'sent', 3: 'eursent', 4: 'eursent' }[k] }),
  tee(o, r, v, sd) {
    const valik = { eur20: [100, 200, 500, 1000], eur100: [100, 200, 500, 1000, 2000, 5000], sent: [1, 2, 5, 10, 20, 50], eursent: [100, 200, 500, 1000, 10, 20, 50, 5, 2, 1] }[sd.summa];
    const max = { eur20: 2000, eur100: 10000, sent: 100, eursent: 3000 }[sd.summa];
    let k = '';
    const tood = unikaalsed(r, 8, () => {
      for (let t = 0; t < 200; t++) {
        const n = rInt(r, 3, sd.summa === 'eur20' ? 5 : 6), it = [];
        for (let j = 0; j < n; j++) it.push(pick(r, valik));
        if (sd.summa === 'eursent' && (!it.some(x => x >= 100) || !it.some(x => x < 100))) continue;
        const sum = it.reduce((a, b) => a + b, 0);
        if (sum > max) continue;
        it.sort((a, b) => b - a);
        return { k: it, it, sum };
      }
      return { k: [100], it: [100], sum: 100 };
    });
    tood.forEach((u, i) => {
      const x = 12 + (i % 2) * 94, y = Y0 + 2 + Math.floor(i / 2) * 54;
      k += ruut(x, y, 92, 51, { r: 3, stroke: LINE });
      let cx = x + 4, cy = y + 13;
      for (const s of u.it) {
        const w = RAHA[s].w ? RAHA[s].w * 1.15 : RAHA[s].r * 2.9;
        if (cx + w > x + 89) { cx = x + 4; cy += 20; }
        const p = rahaPilt(s, cx, cy); k += p.svg; cx += p.w + 2.2;
      }
      const e = Math.floor(u.sum / 100), c = u.sum % 100;
      const osad = sd.summa === 'sent' ? [{ l: String(u.sum) }, 'senti'] : sd.summa === 'eursent' ? [{ l: String(e) }, '€', { l: String(c) }, 'senti'] : [{ l: String(e) }, '€'];
      const a = avaldis(osad, 0, 0, 5, false, { kastW: 12 });
      k += avaldis(osad, x + 88 - a.w, y + 46, 5, v, { kastW: 12 }).svg;
    });
    return { pealkiri: 'Raha', juhend: 'Kui palju raha on? Kirjuta summa kasti.', keha: k };
  },
});

// --- 9. Mõõtmine -------------------------------------------------------------------
lisaLeht({
  id: 'mootmine', aine: 'mata', ik: '📏', nimi: 'Mõõtmine', kirj: 'Joonlauaga mõõtmine ja ühikud', klassid: [1, 2, 3, 4],
  valikud: [
    { k: 'tapsus', silt: 'Mõõda', v: [['cm', 'Täis sentimeetrid'], ['mm', 'Sentimeetrid ja millimeetrid']] },
    { k: 'yhikud', silt: 'Ühikud', v: [['ei', 'Ainult mõõtmine'], ['jah', 'Ka ühikute teisendamine']] },
  ],
  vaikimisi: (k) => ({ tapsus: k <= 2 ? 'cm' : 'mm', yhikud: k === 1 ? 'ei' : 'jah' }),
  tee(o, r, v, sd) {
    const mm = sd.tapsus === 'mm', ridu = sd.yhikud === 'jah' ? 6 : 8;
    let k = '', y = Y0 + 2;
    const pikkus = () => mm ? rInt(r, 20, 125) : rInt(r, 2, 12) * 10;
    const tahed = ['AB', 'CD', 'EF', 'KL', 'MN', 'OP', 'RS', 'TU'];
    k += osa('A. Mõõda lõigud joonlauaga.', 14, y + 4); y += 13;
    const pikk = unikaalsed(r, ridu, () => pikkus());
    pikk.forEach((L, i) => {
      const yy = y + i * 12, x = 26;
      k += tekst(tahed[i], 14, yy + 1.4, 4, { bold: true });
      k += joon(x, yy, x + L, yy, INK, 0.6) + joon(x, yy - 2.2, x, yy + 2.2, INK, 0.5) + joon(x + L, yy - 2.2, x + L, yy + 2.2, INK, 0.5);
      const osad = mm ? [{ l: String(Math.floor(L / 10)) }, 'cm', { l: String(L % 10) }, 'mm'] : [{ l: String(L / 10) }, 'cm'];
      k += avaldis(osad, 158, yy + 2, 4.6, v, { kastW: 8 }).svg;
    });
    y += ridu * 12 + 3;
    k += osa('B. Joonesta lõigud. Alusta täpist.', 14, y + 4); y += 13;
    const jl = unikaalsed(r, 3, () => pikkus());
    jl.forEach((L, i) => {
      const yy = y + i * 12, x = 26;
      k += tekst(mm ? `${Math.floor(L / 10)} cm ${L % 10} mm` : `${L / 10} cm`, 158, yy + 1.6, 4.4, { bold: true });
      k += `<circle cx="${x}" cy="${yy}" r="0.9" fill="${INK}"/>`;
      if (v) k += joon(x, yy, x + L, yy, VAST, 0.6, ' class="vs"');
    });
    y += 3 * 12 + 3;
    if (sd.yhikud === 'jah') {
      k += osa('C. Teisenda.', 14, y + 4); y += 13;
      const gens = [
        () => { const a = rInt(r, 2, 9); return [`${a} dm`, '=', { l: String(a * 10) }, 'cm']; },
        () => { const a = rInt(r, 2, 9); return [`${a} m`, '=', { l: String(a * 100) }, 'cm']; },
        () => { const a = rInt(r, 2, 9); return [`${a} m`, '=', { l: String(a * 10) }, 'dm']; },
        () => { const a = rInt(r, 2, 9); return [`${a * 10} cm`, '=', { l: String(a) }, 'dm']; },
        () => { const a = rInt(r, 1, 4), b = rInt(r, 5, 95); return [`${a} m ${b} cm`, '=', { l: String(a * 100 + b) }, 'cm']; },
        () => { const n = rInt(r, 105, 480); return [`${n} cm`, '=', { l: String(Math.floor(n / 100)) }, 'm', { l: String(n % 100) }, 'cm']; },
      ];
      if (o.klass >= 3) gens.push(
        () => { const a = rInt(r, 2, 9); return [`${a} cm`, '=', { l: String(a * 10) }, 'mm']; },
        () => { const a = rInt(r, 2, 9); return [`${a} km`, '=', { l: arv(a * 1000) }, 'm']; },
        () => { const a = rInt(r, 2, 9); return [`${a} kg`, '=', { l: arv(a * 1000) }, 'g']; },
        () => { const a = rInt(r, 2, 9); return [`${arv(a * 1000)} g`, '=', { l: String(a) }, 'kg']; },
      );
      if (o.klass >= 4) gens.push(() => { const a = rInt(r, 2, 9); return [`${a} t`, '=', { l: arv(a * 1000) }, 'kg']; }, () => { const a = rInt(r, 1, 3), b = rInt(r, 100, 900); return [`${a} km ${b} m`, '=', { l: arv(a * 1000 + b) }, 'm']; });
      const vv = shuffle(r, gens).slice(0, 8);
      vv.forEach((g, i) => { k += avaldis(g(), 18 + (i % 2) * 94, y + Math.floor(i / 2) * 13, 4.8, v, { kastW: 13 }).svg; });
    }
    k += tekst('Prindi tegelikus suuruses (100 %), siis on lõigud täpselt õige pikkusega.', 198, YMAX + 3, 2.6, { color: GREY, anchor: 'end' });
    return { pealkiri: 'Mõõtmine', juhend: 'Kasuta joonlauda. Lahenda ülesanded.', keha: k };
  },
});

// --- 10. Tekstülesanded ------------------------------------------------------------
const NIMED = ['Mia', 'Karl', 'Sofia', 'Oliver', 'Emma', 'Robin', 'Hanna', 'Rasmus', 'Laura', 'Markus', 'Kertu', 'Jakob', 'Liisa', 'Sander', 'Eliise', 'Martin'];
/** Ühe tehtega ülesanded: (r, p, A, B) => { t, lah, vas }. p = arvude ülempiir. */
const TU1 = [
  (r, p, A, B) => { const [a, b, c] = liitPaar(r, Math.min(p, 100), '+'); const [o1, o2] = pick(r, [['seen', 'seent'], ['mustikas', 'mustikat'], ['käbi', 'käbi'], ['kivi', 'kivi']]); return { t: `${A} korjas ${a} ${o2}. ${B} korjas ${b} ${o2}. Mitu ${o2} korjasid nad kokku?`, lah: `${a} + ${b} = ${c}`, vas: `${c} ${o2}` }; },
  (r, p, A) => { const [a, b, c] = liitPaar(r, Math.min(p, 100), '-'); return { t: `Korvis oli ${a} õuna. ${A} võttis korvist ${b} õuna. Mitu õuna jäi korvi?`, lah: `${a} − ${b} = ${c}`, vas: `${c} õuna` }; },
  (r, p, A, B) => { const [a, b, c] = liitPaar(r, Math.min(p, 1000), '+'); return { t: `${A} luges ${a} lehekülge. ${B} luges ${b} lehekülge rohkem. Mitu lehekülge luges ${B}?`, lah: `${a} + ${b} = ${c}`, vas: `${c} lehekülge` }; },
  (r, p, A, B) => { const [c, b, a] = liitPaar(r, Math.min(p, 1000), '+'); return { t: `${A} kogus ${a} kleepsu. ${B} kogus ${b} kleepsu. Mitu kleepsu rohkem kogus ${A}?`, lah: `${a} − ${b} = ${c}`, vas: `${c} kleepsu` }; },
  (r, p) => { const [a, b, c] = liitPaar(r, Math.min(p, 100), '+'); return { t: `Bussis oli ${a} sõitjat. Peatuses tuli peale ${b} sõitjat. Mitu sõitjat on nüüd bussis?`, lah: `${a} + ${b} = ${c}`, vas: `${c} sõitjat` }; },
  (r, p, A) => { const [a, b, c] = liitPaar(r, Math.min(p, 100), '+'); return { t: `${A} ostis palli ${a} euro eest ja raamatu ${b} euro eest. Mitu eurot ${A} kokku maksis?`, lah: `${a} + ${b} = ${c}`, vas: `${c} eurot` }; },
  (r, p) => { const [a, b, c] = liitPaar(r, Math.min(p, 100), '-'); return { t: `Klassis on ${a} õpilast. ${b} õpilast läks õue. Mitu õpilast jäi klassi?`, lah: `${a} − ${b} = ${c}`, vas: `${c} õpilast` }; },
  (r, p, A) => { const [a, b, c] = liitPaar(r, Math.min(p, 1000), '-'); return { t: `Raamatus on ${arv(a)} lehekülge. ${A} on lugenud ${arv(b)} lehekülge. Mitu lehekülge on veel lugeda?`, lah: `${arv(a)} − ${arv(b)} = ${arv(c)}`, vas: `${arv(c)} lehekülge` }; },
];
const TU1_KORRUT = [
  (r) => { const a = rInt(r, 2, 10), b = rInt(r, 2, 10); return { t: `Igas karbis on ${a} pliiatsit. Mitu pliiatsit on ${b} karbis?`, lah: `${b} · ${a} = ${a * b}`, vas: `${a * b} pliiatsit` }; },
  (r) => { const a = rInt(r, 2, 10), b = rInt(r, 2, 10); return { t: `${a * b} kommi jagati võrdselt ${b} lapse vahel. Mitu kommi sai iga laps?`, lah: `${a * b} : ${b} = ${a}`, vas: `${a} kommi` }; },
  (r) => { const a = rInt(r, 2, 6), b = rInt(r, 3, 10); return { t: `Ühe jäätise hind on ${a} eurot. Mitu eurot maksab ${b} jäätist?`, lah: `${b} · ${a} = ${a * b}`, vas: `${a * b} eurot` }; },
  (r) => { const a = rInt(r, 2, 9), b = rInt(r, 2, 9); return { t: `Õpetaja paneb ${a * b} tooli ritta, igasse ritta ${a} tooli. Mitu rida tuleb?`, lah: `${a * b} : ${a} = ${b}`, vas: `${b} rida` }; },
];
const TU2 = [
  (r, p) => { for (;;) { const a = rInt(r, 10, Math.min(p, 90)), b = rInt(r, 2, 20), c = rInt(r, 2, a + b - 1); if (a + b <= Math.min(p, 100)) return { t: `Bussis oli ${a} sõitjat. Esimeses peatuses tuli peale ${b} sõitjat ja teises peatuses läks maha ${c} sõitjat. Mitu sõitjat jäi bussi?`, lah: `${a} + ${b} − ${c} = ${a + b - c}`, vas: `${a + b - c} sõitjat` }; } },
  (r, p, A) => { const n = rInt(r, 2, 6), h = rInt(r, 2, 5), m = n * h + rInt(r, 1, 15); return { t: `${A} ostis ${n} vihikut, iga vihik maksis ${h} eurot. Enne ostmist oli tal ${m} eurot. Mitu eurot jäi alles?`, lah: `${m} − ${n} · ${h} = ${m - n * h}`, vas: `${m - n * h} eurot` }; },
  (r, p) => { const a = rInt(r, 12, Math.min(60, p / 3)), b = rInt(r, 5, 30), c = rInt(r, 2, a - 2); return { t: `Aias kasvab ${a} õunapuud ja ${b} pirnipuud. Ploomipuid on ${c} võrra vähem kui õunapuid. Mitu puud on aias kokku?`, lah: `${a} + ${b} + (${a} − ${c}) = ${a + b + a - c}`, vas: `${a + b + a - c} puud` }; },
  (r, p, A) => { const a = rInt(r, Math.min(80, p / 4), Math.min(p, 900)), b = rInt(r, 5, Math.floor(a / 3)), c = rInt(r, 5, Math.floor(a / 3)); return { t: `Raamatus on ${arv(a)} lehekülge. ${A} luges esimesel päeval ${b} ja teisel päeval ${c} lehekülge. Mitu lehekülge on veel lugeda?`, lah: `${arv(a)} − ${b} − ${c} = ${arv(a - b - c)}`, vas: `${arv(a - b - c)} lehekülge` }; },
  (r) => { const n = rInt(r, 2, 5), g = rInt(r, 3, 6), a = rInt(r, 1, n * g - 1); return { t: `Klassis on ${a} poissi ja ${n * g - a} tüdrukut. Õpetaja jagab nad ${n} võrdsesse rühma. Mitu õpilast on igas rühmas?`, lah: `(${a} + ${n * g - a}) : ${n} = ${g}`, vas: `${g} õpilast` }; },
  (r, p) => { const a = rInt(r, 6, 12), n = rInt(r, 3, Math.min(9, Math.floor(Math.min(p, 1000) / a))), b = rInt(r, 3, a * n - 1); return { t: `Ühes karbis on ${a} muna. Poes on ${n} sellist karpi. Täna müüdi ${b} muna. Mitu muna jäi alles?`, lah: `${n} · ${a} − ${b} = ${n * a - b}`, vas: `${n * a - b} muna` }; },
  (r, p) => { const a = rInt(r, 1, 9) * (p >= 10000 ? 1000 : 100) + rInt(r, 0, 9) * 10, b = rInt(r, 1, Math.floor(a / 20)) * 10, c = rInt(r, 1, Math.floor(a / 20)) * 10; return { t: `Kontserdile müüdi esimesel päeval ${arv(a)} piletit, teisel päeval ${arv(b)} piletit vähem. Mitu piletit müüdi kahe päevaga?`, lah: `${arv(a)} + (${arv(a)} − ${arv(b)}) = ${arv(a + a - b)}`, vas: `${arv(a + a - b)} piletit`, _c: c }; },
];
lisaLeht({
  id: 'tekst', aine: 'mata', ik: '📖', nimi: 'Tekstülesanded', kirj: 'Lahendus ja vastus, nimed ja arvud muutuvad', klassid: [1, 2, 3, 4],
  valikud: [{ k: 'piir', silt: 'Arvud kuni', v: PIIRID.slice(1) }, { k: 'tyyp', silt: 'Ülesanne', v: [['yks', 'Üks tehe'], ['kaks', 'Kaks tehet'], ['mix', 'Segamini']] }],
  vaikimisi: (k) => ({ piir: KLASSI_PIIR[k], tyyp: k <= 2 ? 'yks' : 'mix' }),
  tee(o, r, v, sd) {
    const p = sd.piir;
    const yks = [...TU1.filter((_, i) => p > 20 || ![2, 7].includes(i)), ...(p >= 100 && o.klass >= 2 ? TU1_KORRUT : [])];
    const kaks = p >= 1000 ? TU2 : p >= 100 ? TU2.slice(0, 6) : [TU2[0]];
    const nimed = shuffle(r, NIMED);
    const yS = shuffle(r, yks), kS = shuffle(r, kaks);
    const list = unikaalsed(r, 4, (i) => {
      const kas2 = sd.tyyp === 'kaks' || (sd.tyyp === 'mix' && i % 2 === 1);
      const g = kas2 ? kS[i % kS.length] : yS[i % yS.length];
      const u = g(r, p, nimed[i * 2], nimed[i * 2 + 1]);
      return { k: u.t.slice(0, 30), ...u };
    });
    let k = '', y = Y0 + 1;
    const blokk = (YMAX - Y0) / 4;
    list.forEach((u, i) => {
      const yy = y + i * blokk;
      k += tekst(`${i + 1}.`, 14, yy + 4.6, 4.6, { bold: true, color: B, cls: 'c' });
      const l = loik(u.t, 21, yy, 176, 4.6);
      k += l.svg;
      const gy = yy + l.h + 3, gh = blokk - l.h - 15;
      k += tekst('Lahendus:', 21, gy + 4, 3.4, { color: GREY });
      k += ruudustik(45, gy, 150, Math.max(10, Math.floor(gh / 5) * 5), 5);
      if (v) k += vt(u.lah, 47, gy + 7.6, 4.6);
      const vy = yy + blokk - 6;
      k += tekst('Vastus:', 21, vy, 3.4, { color: GREY }) + joon(45, vy + 0.8, 195, vy + 0.8, '#8FA19C', 0.35);
      if (v) k += vt(u.vas, 47, vy - 0.5, 4.6);
    });
    return { pealkiri: `Tekstülesanded ${arv(p)} piires`, juhend: 'Loe ülesanne. Kirjuta lahendus ja vastus.', keha: k };
  },
});

// --- 11. Värvi vastuse järgi ---------------------------------------------------------
const VARVID = { p: ['punane', '#E5534B'], r: ['roheline', '#4CAF50'], s: ['helesinine', '#8EC9F0'], k: ['kollane', '#FFD54F'], u: ['pruun', '#9C6B48'], o: ['oranž', '#FF9A3D'], t: ['tumesinine', '#2F5FA8'], v: ['valge', '#FFFFFF'] };
const MOSAIIGID = {
  süda: ['ssssssssss', 'sppsssspps', 'ppppsspppp', 'pppppppppp', 'pppppppppp', 'spppppppps', 'ssppppppss', 'sssppppsss', 'ssssppssss', 'ssssssssss'],
  kuusk: ['sssskkssss', 'ssssrrssss', 'sssrrrrsss', 'ssrrrrrrss', 'sssrrrrsss', 'ssrrrrrrss', 'srrrrrrrrs', 'rrrrrrrrrr', 'ssssuussss', 'ssssuussss'],
  maja: ['ssssppssss', 'sssppppsss', 'ssppppppss', 'spppppppps', 'skkkkkkkks', 'sttkkkuuks', 'sttkkkuuks', 'skkkkkuuks', 'rrrrrrrrrr', 'rrrrrrrrrr'],
  kala: ['ssssssssss', 'ssoooossso', 'soooooosoo', 'otoooooooo', 'oooooooooo', 'soooooosoo', 'ssoooossso', 'ssssssssss', 'kkkkkkkkkk', 'kkkkkkkkkk'],
};
lisaLeht({
  id: 'varvi', aine: 'mata', ik: '🎨', nimi: 'Värvi vastuse järgi', kirj: 'Arvuta ja värvi – tuleb pilt', klassid: [1, 2, 3, 4],
  valikud: [{ k: 'tehe', silt: 'Tehted', v: [['liit20', 'Liitmine ja lahutamine 20 piires'], ['liit100', '… 100 piires'], ['korrut', 'Korrutamine'], ['jag', 'Korrutamine ja jagamine']] }],
  vaikimisi: (k) => ({ tehe: { 1: 'liit20', 2: 'liit100', 3: 'korrut', 4: 'jag' }[k] }),
  tee(o, r, v, sd) {
    const nimi = pick(r, Object.keys(MOSAIIGID)), art = MOSAIIGID[nimi];
    const varvid = [...new Set(art.join(''))];
    // Iga värv saab kaks vastust.
    const pool = sd.tehe === 'liit20' ? Array.from({ length: 17 }, (_, i) => i + 3) : sd.tehe === 'liit100' ? Array.from({ length: 80 }, (_, i) => i + 15) : sd.tehe === 'korrut' ? [12, 14, 15, 16, 18, 20, 21, 24, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48, 54, 56, 63, 64, 72, 81] : [2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 18, 24, 28, 32, 36, 42, 45, 48, 54, 56, 63, 72];
    const seg = shuffle(r, pool);
    const vastus = {}; varvid.forEach((c, i) => vastus[c] = [seg[i * 2], seg[i * 2 + 1]]);
    const tehe = (n) => {
      if (sd.tehe === 'liit20' || sd.tehe === 'liit100') {
        const P = sd.tehe === 'liit20' ? 20 : 100;
        if (r() < 0.5 && n >= 2) { const a = rInt(r, 1, n - 1); return `${a} + ${n - a}`; }
        const a = rInt(r, n + 1, P); return `${a} − ${a - n}`;
      }
      const paarid = []; for (let a = 2; a <= 10; a++) if (n % a === 0 && n / a >= 2 && n / a <= 10) paarid.push(a);
      if (sd.tehe === 'jag' && (n <= 10 ? true : r() < 0.3 || !paarid.length)) { if (n <= 10) { const d = rInt(r, 2, 9); return `${n * d} : ${d}`; } }
      if (!paarid.length) { const d = rInt(r, 2, 9); return `${n * d} : ${d}`; }
      const a = pick(r, paarid); return `${a} · ${n / a}`;
    };
    const rows = art.length, cols = art[0].length;
    const cell = Math.min(186 / cols, (YMAX - Y0 - 30) / rows), gx = 12 + (186 - cell * cols) / 2, gy = Y0 + 28;
    let k = '';
    // võti
    varvid.forEach((c, i) => {
      const x = 14 + (i % 3) * 62, y = Y0 + 2 + Math.floor(i / 3) * 11;
      k += `<rect x="${x}" y="${y}" width="8" height="8" rx="1.5" fill="${VARVID[c][1]}" stroke="${INK}" stroke-width="0.35"/>`;
      k += tekst(`${vastus[c].join(' ja ')} – ${VARVID[c][0]}`, x + 11, y + 6, 4, { bold: true });
    });
    art.forEach((row, j) => [...row].forEach((c, i) => {
      const x = gx + i * cell, y = gy + j * cell;
      k += `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(cell)}" height="${f2(cell)}" fill="${v ? VARVID[c][1] : '#fff'}" stroke="#8FA19C" stroke-width="0.35"${v ? ' class="vf"' : ''}/>`;
      const t = tehe(pick(r, vastus[c]));
      k += tekst(t, x + cell / 2, y + cell / 2 + 1.3, Math.min(3.9, cell * 0.95 / Math.max(1, laius(t, 1, false))), { anchor: 'middle' });
    }));
    return { pealkiri: 'Värvi vastuse järgi', juhend: 'Arvuta iga ruudu tehe. Värvi ruut vastuse värviga. Mis pilt tuleb?', keha: k };
  },
});

// --- 12. Arvupüramiid ----------------------------------------------------------------
lisaLeht({
  id: 'puramiid', aine: 'mata', ik: '🔺', nimi: 'Arvupüramiidid', kirj: 'Iga kivi = kahe alumise summa', klassid: [1, 2, 3, 4],
  valikud: [{ k: 'piir', silt: 'Tipus kuni', v: [[20, '20'], [100, '100'], [1000, '1000']] }, { k: 'korrused', silt: 'Korrused', v: [[3, '3 korrust'], [4, '4 korrust']] }],
  vaikimisi: (k) => ({ piir: { 1: 20, 2: 100, 3: 100, 4: 1000 }[k], korrused: k === 1 ? 3 : 4 }),
  tee(o, r, v, sd) {
    const L = sd.korrused, P = sd.piir;
    let k = '';
    for (let n = 0; n < 6; n++) {
      // alumine rida, nii et tipp jääb piiri sisse
      let rid;
      for (let t = 0; t < 400; t++) {
        const alt = Array.from({ length: L }, () => rInt(r, P <= 20 ? 0 : 1, Math.max(2, Math.floor(P / (L === 3 ? 4 : 8)))));
        rid = [alt];
        for (let i = 1; i < L; i++) rid.push(rid[i - 1].slice(1).map((x, j) => x + rid[i - 1][j]));
        if (rid[L - 1][0] <= P && rid[L - 1][0] >= P / 3) break;
      }
      // millised kivid on antud: lahenduv valik
      const koik = []; rid.forEach((rr, i) => rr.forEach((_, j) => koik.push([i, j])));
      let antud;
      for (let t = 0; t < 300; t++) {
        antud = n < 2 ? rid[0].map((_, j) => [0, j]) : shuffle(r, koik).slice(0, L);
        const tead = new Set(antud.map(([i, j]) => i + ',' + j));
        let muut = true;
        while (muut) {
          muut = false;
          for (let i = 1; i < L; i++) for (let j = 0; j < L - i; j++) {
            const a = tead.has(i + ',' + j), b = tead.has(i - 1 + ',' + j), c = tead.has(i - 1 + ',' + (j + 1));
            if (a + b + c === 2) { tead.add(i + ',' + j); tead.add(i - 1 + ',' + j); tead.add(i - 1 + ',' + (j + 1)); muut = true; }
          }
        }
        if (tead.size === koik.length) break;
      }
      const set = new Set(antud.map(([i, j]) => i + ',' + j));
      const bw = L === 3 ? 22 : 19, bh = 11;
      const cx = 12 + (n % 2) * 94 + 47, by = Y0 + 8 + Math.floor(n / 2) * 72 + L * bh;
      rid.forEach((rr, i) => rr.forEach((x, j) => {
        const X = cx - (rr.length * bw) / 2 + j * bw, Y = by - (i + 1) * bh;
        const on = set.has(i + ',' + j);
        k += ruut(X, Y, bw, bh, { r: 0.8, fill: on ? SOFT : '#fff', stroke: INK, sw: 0.4, cls: on ? 'hdr' : '' });
        if (on) k += tekst(arv(x), X + bw / 2, Y + 7.8, 5, { bold: true, anchor: 'middle' });
        else if (v) k += vt(arv(x), X + bw / 2, Y + 7.8, 5, { anchor: 'middle' });
      }));
    }
    return { pealkiri: 'Arvupüramiidid', juhend: 'Iga kivi arv on kahe all oleva kivi summa. Täida tühjad kivid.', keha: k };
  },
});
