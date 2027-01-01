'use strict';
// Matemaatika lisalehed õppekava järgi: murrud, tehete järjekord, ümbermõõt, täht võrduses.

const VARV_M = '#8DB8E0', VARV_V = '#F4B9B3';

/** Murd püstiselt: lugeja, joon, nimetaja. Keskkoht x, joon y. */
function murdT(k, n, x, y, size, o = {}) {
  const w = laius(String(Math.max(k, n)), size, true) + size * 0.5;
  const f = o.vast ? vt : (t, xx, yy, s, oo) => tekst(t, xx, yy, s, { bold: true, ...oo });
  return f(String(k), x, y - size * 0.25, size, { anchor: 'middle' }) + joon(x - w / 2, y, x + w / 2, y, o.vast ? VAST : INK, 0.45, o.vast ? ' class="v"' : '')
    + f(String(n), x, y + size * 0.95, size, { anchor: 'middle' });
}
/** Tühi murru kast (lugeja ja nimetaja kastid). */
function murdKast(x, y, s = 6) {
  return ruut(x - s / 2, y - s - 0.8, s, s, { r: 0.8, stroke: '#8FA19C', sw: 0.35 }) + joon(x - s * 0.75, y, x + s * 0.75, y, INK, 0.45)
    + ruut(x - s / 2, y + 0.8, s, s, { r: 0.8, stroke: '#8FA19C', sw: 0.35 });
}
/** Kujund, mis on jagatud n võrdseks osaks. varv: Set osadest, mis on värvitud. */
function osaKujund(tyyp, n, varv, x, y, s, fill = VARV_M, cls = '') {
  let o = '';
  const f = (i) => varv.has(i) ? `fill="${fill}"${cls ? ` class="${cls}"` : ''}` : 'fill="#fff"';
  if (tyyp === 'ring') {
    const cx = x + s / 2, cy = y + s / 2, r = s / 2;
    for (let i = 0; i < n; i++) {
      const a1 = -Math.PI / 2 + (i * 2 * Math.PI) / n, a2 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / n;
      o += `<path d="M${f2(cx)} ${f2(cy)} L${f2(cx + r * Math.cos(a1))} ${f2(cy + r * Math.sin(a1))} A${f2(r)} ${f2(r)} 0 ${a2 - a1 > Math.PI ? 1 : 0} 1 ${f2(cx + r * Math.cos(a2))} ${f2(cy + r * Math.sin(a2))} Z" ${f(i)} stroke="${INK}" stroke-width="0.45"/>`;
    }
    if (n === 1) o = `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r)}" ${f(0)} stroke="${INK}" stroke-width="0.45"/>`;
  } else {
    const w = tyyp === 'rist' ? s : s, h = tyyp === 'rist' ? s * 0.55 : s, yy = tyyp === 'rist' ? y + s * 0.22 : y;
    const vert = tyyp === 'rist' || n !== 4;
    if (!vert) { // ruut 2 × 2
      for (let i = 0; i < 4; i++) o += `<rect x="${f2(x + (i % 2) * w / 2)}" y="${f2(yy + Math.floor(i / 2) * h / 2)}" width="${f2(w / 2)}" height="${f2(h / 2)}" ${f(i)} stroke="${INK}" stroke-width="0.45"/>`;
    } else for (let i = 0; i < n; i++) o += `<rect x="${f2(x + (i * w) / n)}" y="${f2(yy)}" width="${f2(w / n)}" height="${f2(h)}" ${f(i)} stroke="${INK}" stroke-width="0.45"/>`;
  }
  return o;
}

// --- Murrud ---------------------------------------------------------------------
lisaLeht({
  id: 'murrud', aine: 'mata', ik: '🍕', nimi: 'Murrud', kirj: 'Pool, kolmandik, neljandik, viiendik', klassid: [2, 3, 4],
  valikud: [{ k: 'osad', silt: 'Murrud', v: [['yks', '1/2 … 1/5'], ['mitu', 'ka 2/3, 3/4 …']] }],
  vaikimisi: (k) => ({ osad: k >= 4 ? 'mitu' : 'yks' }),
  tee(o, r, v, sd) {
    let k = '';
    const lugeja = (n) => sd.osad === 'mitu' ? rInt(r, 1, n - 1) : 1;
    // A
    k += osa('A. Mis osa on värvitud? Kirjuta murd.', 12, 59);
    const tyybid = ['ring', 'ruut', 'rist'];
    for (let i = 0; i < 6; i++) {
      const n = pick(r, [2, 3, 4, 5]), kk = lugeja(n), t = pick(r, tyybid), x = 14 + i * 31;
      const osad = new Set(shuffle(r, [...Array(n).keys()]).slice(0, kk));
      k += osaKujund(t, n, osad, x, 64, 22);
      if (v) k += murdT(kk, n, x + 11, 97, 4.6, { vast: true });
      else k += murdKast(x + 11, 97, 5.4);
    }
    // B
    k += osa('B. Värvi nii suur osa, nagu murd näitab.', 12, 113);
    for (let i = 0; i < 4; i++) {
      const n = pick(r, [2, 3, 4, 5]), kk = lugeja(n), t = pick(r, tyybid), x = 16 + i * 47;
      k += murdT(kk, n, x + 6, 124, 5.2);
      const osad = v ? new Set([...Array(kk).keys()]) : new Set();
      k += osaKujund(t, n, osad, x + 14, 117, 24, VARV_V, 'v');
    }
    // C
    k += osa('C. Arvuta.', 12, 152);
    const piir = o.klass <= 2 ? 10 : o.klass === 3 ? 20 : 50;
    const yl = [];
    while (yl.length < 8) {
      const n = pick(r, [2, 3, 4, 5]), kk = lugeja(n), m = rInt(r, 2, Math.max(3, Math.floor(piir * (o.klass >= 4 ? 2 : 1) / n))), a = n * m;
      if (a > (o.klass <= 2 ? 50 : o.klass === 3 ? 100 : 500) || yl.some(q => q.a === a && q.n === n)) continue;
      yl.push({ n, kk, a, vas: kk * m });
    }
    yl.forEach((q, i) => {
      const x = 16 + (i % 2) * 96, y = 162 + Math.floor(i / 2) * 14;
      k += murdT(q.kk, q.n, x + 3, y, 4.4);
      const t = `arvust ${arv(q.a)} =`;
      k += tekst(t, x + 9, y + 1.6, 5);
      const bx = x + 11 + laius(t, 5, false);
      k += ruut(bx, y - 4.2, 16, 8, { stroke: '#8FA19C', sw: 0.35 });
      if (v) k += vt(arv(q.vas), bx + 8, y + 1.6, 5, { anchor: 'middle' });
    });
    // D
    k += osa('D. Tõmba ring ümber õigele hulgale.', 12, 222);
    for (let i = 0; i < 2; i++) {
      const n = pick(r, [2, 3, 4]), m = rInt(r, 2, 4), kk = 1, x = 14 + i * 96;
      const p = pick(r, ['oun', 'pirn', 'toru', 'tibu', 'kala', 'taht']);
      k += murdT(kk, n, x + 3, 232, 4.4) + tekst({ oun: 'õuntest', pirn: 'pirnidest', toru: 'tõrudest', tibu: 'tibudest', kala: 'kaladest', taht: 'tähtedest' }[p], x + 8, 233.6, 4.2);
      const koik = n * m;
      for (let j = 0; j < koik; j++) {
        const px = x + (j % 6) * 14.5, py = 238 + Math.floor(j / 6) * 14;
        k += pilt(p, px, py, 11);
      }
      if (v) {
        const yRead = Math.ceil(m / 6), xx = x - 1, ww = Math.min(m, 6) * 14.5 - 1;
        k += `<rect x="${f2(xx)}" y="237" width="${f2(ww)}" height="${f2(yRead * 14)}" rx="4" fill="none" stroke="${VAST}" stroke-width="0.6" class="v"/>`;
        k += vt(`= ${m}`, x + 80, 233.6, 4.4);
      }
    }
    return { pealkiri: 'Murrud', juhend: 'Murru nimetaja näitab, mitmeks võrdseks osaks jagatakse. Lugeja näitab, mitu osa võetakse.', keha: k };
  },
});

// --- Tehete järjekord -----------------------------------------------------------------
function avaldisJarjekord(r, piir, sulud) {
  // tagastab { tok: [...], ord: [...], vas }
  for (let katse = 0; katse < 400; katse++) {
    const mall = pick(r, sulud ? ['(a+b)*c', '(a-b)*c', 'a*(b+c)', '(a+b):c', 'a-(b+c)', 'a+b*c', 'a-b:c'] : ['a+b*c', 'a-b*c', 'a*b+c', 'a*b-c', 'a+b:c', 'a:b+c', 'a-b:c', 'a*b+c*d']);
    const v = { a: rInt(r, 2, piir >= 1000 ? 90 : 30), b: rInt(r, 2, 10), c: rInt(r, 2, 10), d: rInt(r, 2, 9) };
    if (mall.includes(':')) { // jagamine täpselt
      if (mall === 'a:b+c') v.a = v.b * rInt(r, 2, 10);
      if (mall === 'a+b:c' || mall === 'a-b:c') v.b = v.c * rInt(r, 2, 10);
      if (mall === '(a+b):c') { const s = v.c * rInt(r, 2, 10); v.b = rInt(r, 1, s - 1); v.a = s - v.b; }
    }
    if (mall === 'a*b+c*d' || mall === 'a*b+c' || mall === 'a*b-c') v.a = rInt(r, 2, 10);
    if (mall === 'a*(b+c)') v.a = rInt(r, 2, 9);
    const js = mall.replace(/[abcd]/g, (m) => v[m]).replace(/:/g, '/');
    const vas = Function(`return ${js}`)();
    if (!Number.isInteger(vas) || vas < 0 || vas > piir) continue;
    if (/-\(|\)-|-/.test(mall)) { // vahetulemused ei tohi olla negatiivsed
      const s = mall.match(/\(([^)]+)\)/);
      if (s && Function(`return ${s[1].replace(/[abcd]/g, (m) => v[m])}`)() < 0) continue;
    }
    const tok = mall.split('').map(c => v[c] !== undefined ? String(v[c]) : c === '*' ? KORDA : c === '-' ? MIINUS : c);
    // tehete järjekord
    const ops = tok.map((t, i) => [t, i]).filter(([t]) => [KORDA, MIINUS, '+', ':'].includes(t));
    const sees = (i) => { const a = tok.lastIndexOf('(', i), b = tok.indexOf(')', i); return a >= 0 && b > i && a < i; };
    const prio = ([t, i]) => (sees(i) ? 0 : 2) + ([KORDA, ':'].includes(t) ? 0 : 1);
    const jrk = [...ops].sort((p, q) => prio(p) - prio(q) || p[1] - q[1]).map(([, i]) => i);
    const ord = {}; jrk.forEach((i, n) => { ord[i] = n + 1; });
    return { tok, ord, vas, mall, v };
  }
  return null;
}
lisaLeht({
  id: 'jarjekord', aine: 'mata', ik: '🔢', nimi: 'Tehete järjekord', kirj: 'Sulud, korrutamine ja jagamine enne', klassid: [3, 4],
  valikud: [{ k: 'sulud', silt: 'Sulud', v: [['jah', 'Sulgudega'], ['ei', 'Sulgudeta']] }],
  vaikimisi: () => ({ sulud: 'jah' }),
  tee(o, r, v, sd) {
    const piir = o.klass >= 4 ? 1000 : 100;
    let k = osa('A. Kirjuta ringi, mitmes tehe see on. Siis arvuta.', 12, 59);
    const list = [], nahtud = new Set();
    while (list.length < 10) {
      const a = avaldisJarjekord(r, piir, sd.sulud === 'jah' && list.length % 2 === 0);
      if (a && !nahtud.has(a.tok.join(''))) { nahtud.add(a.tok.join('')); list.push(a); }
    }
    list.forEach((a, i) => {
      const x0 = 16 + (i % 2) * 96, y = 74 + Math.floor(i / 2) * 20, size = 5.6;
      let x = x0;
      a.tok.forEach((t, j) => {
        const op = a.ord[j] !== undefined;
        const w = laius(t, size, false) + (op ? size * 0.5 : t === '(' || t === ')' ? 0.4 : 0.6);
        const cx = x + w / 2;
        k += tekst(t, cx, y, size, { anchor: 'middle' });
        if (op) {
          k += `<circle cx="${f2(cx)}" cy="${f2(y - size - 2.6)}" r="2.3" fill="#fff" stroke="#8FA19C" stroke-width="0.35"/>`;
          if (v) k += vt(String(a.ord[j]), cx, y - size - 1.4, 3.4, { anchor: 'middle' });
        }
        x += w;
      });
      k += tekst('=', x + 1.5, y, size);
      k += ruut(x + 6.5, y - 5.6, 18, 7.6, { stroke: '#8FA19C', sw: 0.35 });
      if (v) k += vt(arv(a.vas), x + 15.5, y, size, { anchor: 'middle' });
    });
    // B
    k += osa('B. Pane sulud nii, et võrdus oleks õige.', 12, 183);
    const B = [];
    while (B.length < 6) {
      const mall = pick(r, ['a+b*c', 'a*b+c', 'a-b*c', 'a*b-c', 'a+b:c']);
      const vv = { a: rInt(r, 2, 10), b: rInt(r, 2, 10), c: rInt(r, 2, 10) };
      if (mall === 'a+b:c') { vv.c = pick(r, [2, 3, 4, 5]); vv.a = vv.c * rInt(r, 1, 6) - vv.b; if (vv.a < 1) continue; }
      const ilma = Function(`return ${mall.replace(/[abc]/g, m => vv[m]).replace(':', '/')}`)();
      const sulg = mall[1] === '*' ? `${vv.a}*(${vv.b}${mall[3]}${vv.c})` : `(${vv.a}${mall[1]}${vv.b})${mall[3] === ':' ? '/' : mall[3]}${vv.c}`;
      const vas = Function(`return ${sulg}`)();
      if (!Number.isInteger(vas) || vas < 0 || vas === ilma || vas > piir) continue;
      const tk = (s) => s.replace(/\*/g, ` ${KORDA} `).replace(/\//g, ' : ').replace(/-/g, ` ${MIINUS} `).replace(/\+/g, ' + ');
      const naita = tk(mall.replace(/[abc]/g, m => vv[m]).replace(':', '/'));
      if (B.some(q => q.naita === naita)) continue;
      B.push({ naita, vas, sulg: tk(sulg) });
    }
    B.forEach((q, i) => {
      const x = 16 + (i % 2) * 96, y = 196 + Math.floor(i / 2) * 15;
      k += tekst(`${v ? q.sulg : q.naita} = ${arv(q.vas)}`, x, y, 5.6, { color: v ? VAST : INK, bold: v, cls: v ? 'v' : '' });
    });
    k += ruut(12, 240, 186, 30, { r: 2, fill: SOFT, stroke: SOFT, cls: 'hdr' });
    k += tekst('PEA MEELES', 17, 247, 3.3, { bold: true, color: BD, cls: 'c' });
    k += tekst('1. Kõigepealt arvuta sulgudes.', 17, 254, 4);
    k += tekst(`2. Siis korrutamine ${KORDA} ja jagamine : (vasakult paremale).`, 17, 260, 4);
    k += tekst('3. Lõpuks liitmine + ja lahutamine − (vasakult paremale).', 17, 266, 4);
    return { pealkiri: 'Tehete järjekord', juhend: 'Enne mõtle, millise tehte teed esimesena.', keha: k };
  },
});

// --- Ümbermõõt ----------------------------------------------------------------------
lisaLeht({
  id: 'ymbermoot', aine: 'mata', ik: '📐', nimi: 'Ümbermõõt', kirj: 'Mõõda joonlauaga, arvuta ümbermõõt ja murdjoone pikkus', klassid: [2, 3, 4],
  valikud: [],
  vaikimisi: () => ({}),
  tee(o, r, v) {
    let k = osa('A. Mõõda küljed joonlauaga. Kirjuta pikkused ja arvuta ümbermõõt.', 12, 59);
    const lbl = (t, x, y, anchor = 'middle') => v ? vt(t, x, y, 3.8, { anchor }) : joon(x - 5, y + 0.6, x + 5, y + 0.6, '#8FA19C', 0.35);
    // ristkülik
    const a = rInt(r, 4, 6), b = rInt(r, 2, 3);
    k += `<rect x="16" y="68" width="${a * 10}" height="${b * 10}" fill="none" stroke="${INK}" stroke-width="0.5"/>`;
    k += lbl(`${a} cm`, 16 + a * 5, 66) + lbl(`${b} cm`, 18 + a * 10 + 6, 68 + b * 5 + 1, 'start');
    const pR = 2 * (a + b);
    // kolmnurk 3-4-5
    const tx = 108, ty = 68;
    k += `<polygon points="${tx},${ty} ${tx},${ty + 30} ${tx + 40},${ty + 30}" fill="none" stroke="${INK}" stroke-width="0.5"/>`;
    k += lbl('3 cm', tx - 7, ty + 16) + lbl('4 cm', tx + 20, ty + 35) + lbl('5 cm', tx + 24, ty + 13);
    // ruut
    const c = rInt(r, 2, 3);
    k += `<rect x="166" y="70" width="${c * 10}" height="${c * 10}" fill="none" stroke="${INK}" stroke-width="0.5"/>`;
    k += lbl(`${c} cm`, 166 + c * 5, 68);
    const P = (x, y, tulem) => tekst('Ümbermõõt', x, y, 3.6) + ruut(x + 20, y - 4.6, 14, 6.6, { stroke: '#8FA19C', sw: 0.35 }) + tekst('cm', x + 35.5, y, 3.6) + (v ? vt(String(tulem), x + 27, y, 4.2, { anchor: 'middle' }) : '');
    k += P(16, 110, pR) + P(100, 110, 12) + P(158, 110, 4 * c);

    // B. Arvuta (mõõtmed antud)
    k += osa('B. Arvuta ümbermõõt.', 12, 124);
    const yh = o.klass >= 3 ? 'dm' : 'cm';
    const kuj = [
      () => { const s = [rInt(r, 3, 9), rInt(r, 3, 9), rInt(r, 3, 9)]; if (s[0] + s[1] <= s[2] || s[0] + s[2] <= s[1] || s[1] + s[2] <= s[0]) s[2] = s[0]; return { nimi: 'kolmnurk', s, pts: [[15, 2], [28, 26], [2, 26]] }; },
      () => { const q = rInt(r, 4, 12), w = rInt(r, 2, 8); return { nimi: 'ristkülik', s: [q, w, q, w], pts: [[2, 6], [30, 6], [30, 24], [2, 24]] }; },
      () => { const s = [rInt(r, 3, 9), rInt(r, 3, 9), rInt(r, 3, 9), rInt(r, 3, 9)]; return { nimi: 'nelinurk', s, pts: [[4, 4], [26, 2], [30, 24], [2, 27]] }; },
      () => { const q = rInt(r, 3, 8); return { nimi: 'viisnurk', s: [q, q, q, q, q], pts: [[16, 1], [30, 11], [25, 27], [7, 27], [2, 11]] }; },
    ];
    kuj.forEach((g, i) => {
      const f = g(), x = 14 + i * 47, y = 130;
      const pts = f.pts.map(([px, py]) => [x + 6 + px, y + py]);
      k += `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${SOFT}" stroke="${INK}" stroke-width="0.5" class="hdr"/>`;
      pts.forEach((p, j) => {
        const q = pts[(j + 1) % pts.length], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
        const cx = x + 22, cy = y + 14, dx = mx - cx, dy = my - cy, L = Math.hypot(dx, dy) || 1;
        k += tekst(String(f.s[j]), mx + dx / L * 4, my + dy / L * 4 + 1.2, 3.4, { anchor: 'middle' });
      });
      const sum = f.s.reduce((p, q) => p + q, 0);
      k += tekst(`P =`, x + 2, y + 41, 3.8);
      k += joon(x + 9, y + 41.6, x + 42, y + 41.6, '#8FA19C', 0.35);
      if (v) k += vt(`${f.s.join(' + ')} = ${sum} ${yh}`, x + 9.5, y + 40.6, f.s.length > 4 ? 2.9 : 3.3, { bold: false });
    });
    k += tekst(`Pikkused on ${yh === 'dm' ? 'detsimeetrites (dm)' : 'sentimeetrites (cm)'}.`, 198, 124, 2.8, { anchor: 'end', color: GREY });

    // C. Murdjoon
    k += osa('C. Mõõda murdjoone lõigud ja arvuta murdjoone pikkus.', 12, 186);
    for (let i = 0; i < 2; i++) {
      const x0 = 16 + i * 92, y0 = 204;
      const osad = i ? [rInt(r, 2, 3), rInt(r, 2, 3), rInt(r, 1, 2), rInt(r, 2, 3)] : [rInt(r, 2, 4), rInt(r, 2, 4), rInt(r, 1, 3)];
      let px = x0, py = y0 + 14, pts = [[px, py]], dir = -1;
      osad.forEach((L) => {
        const ang = dir < 0 ? -0.75 : 0.75; dir = -dir;
        px += L * 10 * Math.cos(ang * 0.9); py += L * 10 * Math.sin(ang * 0.9);
        pts.push([px, py]);
      });
      k += juheM(pts);
      pts.forEach(([x, y]) => { k += `<circle cx="${f2(x)}" cy="${f2(y)}" r="0.8" fill="${INK}"/>`; });
      k += tekst('Pikkus', x0, 242, 3.6) + ruut(x0 + 13, 237.4, 14, 6.6, { stroke: '#8FA19C', sw: 0.35 }) + tekst('cm', x0 + 28.5, 242, 3.6);
      if (v) k += vt(`${osad.join(' + ')} = ${osad.reduce((p, q) => p + q, 0)}`, x0 + 35, 242, 3.6, { bold: false }) + vt(String(osad.reduce((p, q) => p + q, 0)), x0 + 20, 242, 4.2, { anchor: 'middle' });
    }
    k += ruut(12, 250, 186, 22, { r: 2, fill: SOFT, stroke: SOFT, cls: 'hdr' });
    k += tekst('PEA MEELES', 17, 256.5, 3.3, { bold: true, color: BD, cls: 'c' });
    k += tekst('Ümbermõõt on kõigi külgede pikkuste summa.', 17, 262.5, 4);
    k += tekst('Murdjoone pikkus on kõigi lõikude pikkuste summa.', 17, 268, 4);
    return { pealkiri: 'Ümbermõõt', juhend: 'Kasuta joonlauda. Kirjuta ka mõõtühik. Prindi 100 % suuruses, siis on joonised õige suurusega.', keha: k };
  },
});
const juheM = (pts) => `<polyline points="${pts.map(([x, y]) => f2(x) + ',' + f2(y)).join(' ')}" fill="none" stroke="${INK}" stroke-width="0.5"/>`;

// --- Täht võrduses ------------------------------------------------------------------------
lisaLeht({
  id: 'taht', aine: 'mata', ik: '🔤', nimi: 'Täht võrduses', kirj: 'Leia tähe väärtus proovimise teel', klassid: [2, 3, 4],
  valikud: [],
  vaikimisi: () => ({}),
  tee(o, r, v) {
    const piir = KLASSI_PIIR[o.klass] >= 1000 && o.klass >= 4 ? 1000 : 100;
    const TAHED = ['a', 'b', 'c', 'x', 'y', 'k', 'm', 'n'];
    const teeV = (i) => {
      const t = TAHED[i % TAHED.length];
      const liigid = o.klass >= 3 ? ['+', '-a', '-b', '*', ':'] : ['+', '-a', '-b'];
      const l = pick(r, liigid);
      const x = l === '*' || l === ':' ? rInt(r, 2, 10) : rInt(r, 2, piir / 2);
      const b = l === '*' || l === ':' ? rInt(r, 2, 10) : rInt(r, 2, piir / 2);
      if (l === '+') return { s: `${t} + ${arv(b)} = ${arv(x + b)}`, t, x };
      if (l === '-a') return { s: `${t} ${MIINUS} ${arv(b)} = ${arv(x)}`, t, x: x + b };
      if (l === '-b') return { s: `${arv(x + b)} ${MIINUS} ${t} = ${arv(b)}`, t, x };
      if (l === '*') return { s: `${arv(b)} ${KORDA} ${t} = ${arv(x * b)}`, t, x };
      return { s: `${t} : ${arv(b)} = ${arv(x)}`, t, x: x * b };
    };
    let k = osa('A. Leia tähe väärtus. Proovi ja kontrolli!', 12, 59);
    for (let i = 0; i < 12; i++) {
      const q = teeV(i), x = 16 + (i % 2) * 96, y = 72 + Math.floor(i / 2) * 17;
      k += tekst(q.s, x, y, 5.8);
      k += tekst(`${q.t} =`, x + 58, y, 5.8, { bold: true, color: B, cls: 'c' });
      k += ruut(x + 66, y - 5.8, 18, 7.8, { stroke: '#8FA19C', sw: 0.35 });
      if (v) k += vt(arv(q.x), x + 75, y, 5.8, { anchor: 'middle' });
    }
    k += osa('B. Milline arv sobib tähe asemele? Tõmba sellele ring ümber.', 12, 182);
    for (let i = 0; i < 4; i++) {
      const q = teeV(i + 3), x = 16, y = 196 + i * 18;
      k += tekst(q.s, x, y, 5.8);
      const valed = new Set();
      while (valed.size < 3) { const d = q.x + pick(r, [-3, -2, -1, 1, 2, 3, 10, -10]); if (d > 0 && d !== q.x) valed.add(d); }
      const val = shuffle(r, [q.x, ...valed]);
      val.forEach((n, j) => {
        const cx = 100 + j * 25;
        k += tekst(arv(n), cx, y, 5.8, { anchor: 'middle' });
        if (v && n === q.x) k += `<ellipse cx="${f2(cx)}" cy="${f2(y - 2)}" rx="8" ry="5" fill="none" stroke="${VAST}" stroke-width="0.6" class="v"/>`;
      });
    }
    return { pealkiri: 'Täht võrduses', juhend: 'Täht tähistab tundmatut arvu. Leia arv, mille korral võrdus on õige.', keha: k };
  },
});
