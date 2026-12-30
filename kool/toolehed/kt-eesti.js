'use strict';
// Eesti keel: „Nädala sõnad“ – õpetaja sõnadest mitu lehte korraga.

const SONA_NAITED = {
  Talv: ['lumi = valge ja külm, sajab taevast', 'kelk = sellega lastakse mäest alla', 'suusad = nendega sõidetakse lumel', 'jää = külmunud vesi', 'kindad = hoiavad käed soojas', 'müts = käib talvel pähe', 'lumememm = lumest tehtud kuju', 'külm = soe on selle vastand', 'uisud = nendega sõidetakse jääl'],
  Kool: ['pinal = selles on pliiatsid', 'vihik = sinna kirjutad', 'tund = koolis kestab 45 minutit', 'õpetaja = õpetab klassi', 'tahvel = sellele kirjutab õpetaja', 'kott = selles kannad raamatuid', 'pliiats = sellega kirjutad', 'kustukumm = sellega kustutad', 'klass = siin on tunnid'],
  Kodu: ['ema = lapse vanem', 'isa = lapse vanem', 'vend = poiss samas peres', 'õde = tüdruk samas peres', 'köök = siin tehakse süüa', 'aken = sellest näeb õue', 'uks = selle kaudu tullakse tuppa', 'tool = selle peal istutakse', 'voodi = selles magatakse'],
  Loomad: ['karu = suur pruun metsaloom', 'jänes = pikkade kõrvadega', 'rebane = punase karvaga ja kaval', 'siil = okkaline loom', 'orav = elab puu otsas', 'põder = suurte sarvedega', 'hunt = ulub öösel', 'ilves = suur metsakass', 'mäger = elab urus'],
  Toit: ['leib = tume ja pätsis', 'piim = valge jook', 'juust = kollane, tehakse piimast', 'õun = kasvab puu otsas', 'porgand = oranž juurvili', 'supp = seda süüakse lusikaga', 'kartul = kasvab maa sees', 'muna = selle muneb kana', 'mesi = selle teevad mesilased'],
  Aastaajad: ['kevad = lumi sulab', 'suvi = kõige soojem aeg', 'sügis = lehed langevad', 'talv = sajab lund', 'päike = paistab taevas', 'vihm = sajab pilvest', 'tuul = puhub', 'vikerkaar = värviline kaar taevas', 'äike = müristab ja välgub'],
};
const TAHESTIK_ET = 'A B C D E F G H I J K L M N O P Q R S Š Z Ž T U V W Õ Ä Ö Ü X Y';

/** Tekstist sõnade nimekiri: [{ w, vihje }]. */
function loeSonad(t) {
  const out = [], seen = new Set();
  const read = String(t || '').split(/\n+/).flatMap(r => r.includes('=') ? [r] : r.split(/[,;]+/));
  for (const rida of read) {
    const [s, ...v] = rida.split('=');
    const w = s.trim().toLocaleLowerCase('et').replace(/[^a-zšžõäöüüa-z-]/gi, '');
    if (w.length < 2 || w.length > 14 || seen.has(w)) continue;
    seen.add(w); out.push({ w, vihje: v.join('=').trim() });
    if (out.length >= 12) break;
  }
  return out;
}
const kirjas = (o, w) => o.suur ? w.toLocaleUpperCase('et') : w;
const UPP = (w) => w.toLocaleUpperCase('et');
const TAISH = 'aeiouõäöü';

/** Kolme joonega kirjutamisrida (alus y). */
function kirjarida(x1, x2, y, k = 9) {
  return joon(x1, y - k, x2, y - k, LINE, 0.3) + joon(x1, y - k * 0.5, x2, y - k * 0.5, '#C9D0CD', 0.25, ' stroke-dasharray="1.2 1.2"') + joon(x1, y, x2, y, '#8FA19C', 0.45);
}
function eiSonu(o) {
  return { pealkiri: 'Nädala sõnad', juhend: 'Kirjuta vasakul nädala sõnad.', keha: tekst('Kirjuta vasakul vähemalt 3 sõna (üks sõna reale).', 105, 130, 5, { anchor: 'middle', color: GREY }) };
}

// --- 1. Puuduvad tähed -----------------------------------------------------
lisaLeht({
  id: 'lunk', aine: 'eesti', ik: '🔤', nimi: 'Puuduvad tähed', kirj: 'Täida tähed ja kirjuta sõna', klassid: [1, 2, 3, 4], sonad: true,
  valikud: [{ k: 'puudu', silt: 'Puudu on', v: [['yks', 'Üks täht'], ['taish', 'Täishäälikud'], ['pool', 'Pooled tähed']] }],
  vaikimisi: (k) => ({ puudu: k === 1 ? 'yks' : k === 2 ? 'taish' : 'pool' }),
  tee(o, r, v, sd) {
    const S = o.sonad; if (S.length < 3) return eiSonu(o);
    const list = shuffle(r, S);
    const dy = Math.min(19, (YMAX - Y0 - 6) / list.length);
    let k = '';
    list.forEach((s, i) => {
      const t = [...kirjas(o, s.w)], y = Y0 + 4 + i * dy;
      let peida;
      if (sd.puudu === 'taish') { peida = new Set(t.map((c, j) => TAISH.includes(c.toLocaleLowerCase('et')) ? j : -1).filter(j => j >= 0)); if (!peida.size) peida.add(rInt(r, 0, t.length - 1)); }
      else if (sd.puudu === 'yks') peida = new Set([rInt(r, t.length > 2 ? 1 : 0, t.length - 1)]);
      else peida = new Set(shuffle(r, t.map((_, j) => j)).slice(0, Math.max(1, Math.floor(t.length / 2))));
      const b = Math.min(9, 100 / t.length);
      t.forEach((c, j) => {
        const x = 14 + j * b;
        k += ruut(x, y, b - 0.8, 11, { r: 1, stroke: peida.has(j) ? INK : LINE, sw: 0.4 });
        if (!peida.has(j)) k += tekst(c, x + (b - 0.8) / 2, y + 8.2, Math.min(6, b * 0.72), { bold: true, anchor: 'middle' });
        else if (v) k += vt(c, x + (b - 0.8) / 2, y + 8.2, Math.min(6, b * 0.72), { anchor: 'middle' });
      });
      k += kirjarida(122, 198, y + 10);
      if (v) k += vt(kirjas(o, s.w), 124, y + 9.2, 5.6, { bold: false });
    });
    return { pealkiri: 'Nädala sõnad: puuduvad tähed', juhend: 'Kirjuta puuduvad tähed kasti. Siis kirjuta kogu sõna joonele.', keha: k };
  },
});

// --- 2. Segatud tähed --------------------------------------------------------
lisaLeht({
  id: 'segatud', aine: 'eesti', ik: '🔀', nimi: 'Segatud tähed', kirj: 'Pane tähed õigesse järjekorda', klassid: [1, 2, 3, 4], sonad: true,
  valikud: [{ k: 'vihje', silt: 'Abi', v: [['algus', 'Esimene täht antud'], ['ei', 'Ilma abita']] }],
  vaikimisi: (k) => ({ vihje: k <= 2 ? 'algus' : 'ei' }),
  tee(o, r, v, sd) {
    const S = o.sonad; if (S.length < 3) return eiSonu(o);
    const list = shuffle(r, S);
    const dy = Math.min(19, (YMAX - Y0 - 6) / list.length);
    let k = '';
    list.forEach((s, i) => {
      const t = [...kirjas(o, s.w)], y = Y0 + 4 + i * dy;
      let seg = t;
      for (let n = 0; n < 30 && seg.join('') === t.join(''); n++) seg = shuffle(r, t);
      const b = Math.min(9.5, 100 / t.length);
      seg.forEach((c, j) => {
        const cx = 14 + j * b + b / 2;
        k += `<circle class="p" cx="${f2(cx)}" cy="${f2(y + 5.5)}" r="${f2(b * 0.45)}" fill="${SOFT}" stroke="#8FA19C" stroke-width="0.35"/>`;
        k += tekst(c, cx, y + 7.6, Math.min(5.6, b * 0.62), { bold: true, anchor: 'middle' });
      });
      k += kirjarida(122, 198, y + 10);
      if (sd.vihje === 'algus') k += tekst(t[0], 124, y + 9.2, 5.6, { bold: true, color: GREY });
      if (v) k += vt(t.join('').slice(sd.vihje === 'algus' ? 1 : 0), 124 + (sd.vihje === 'algus' ? laius(t[0], 5.6, true) + 0.3 : 0), y + 9.2, 5.6, { bold: false });
    });
    return { pealkiri: 'Nädala sõnad: segatud tähed', juhend: 'Tähed on segamini. Pane need õigesse järjekorda ja kirjuta sõna joonele.', keha: k };
  },
});

// --- 3. Tähestiku järjekord -----------------------------------------------------
lisaLeht({
  id: 'abc', aine: 'eesti', ik: '🔠', nimi: 'Tähestiku järjekord', kirj: 'Sõnad ABC järjekorda', klassid: [1, 2, 3, 4], sonad: true,
  valikud: [],
  vaikimisi: () => ({}),
  tee(o, r, v) {
    const S = o.sonad; if (S.length < 3) return eiSonu(o);
    const list = shuffle(r, S).map(s => kirjas(o, s.w));
    const jarj = [...list].sort((a, b) => a.localeCompare(b, 'et'));
    let k = '', y = Y0 + 2;
    k += ruut(12, y, 186, 12, { r: 2.5, fill: SOFT, stroke: 'none', cls: 'hdr' });
    k += tekst(o.suur ? TAHESTIK_ET : TAHESTIK_ET.toLocaleLowerCase('et'), 105, y + 8.2, Math.min(4.6, 178 / laius(TAHESTIK_ET, 1, true)), { bold: true, anchor: 'middle', spacing: 0.2 });
    y += 18;
    const cols = 3, rid = Math.ceil(list.length / cols);
    k += ruut(12, y, 186, rid * 11 + 6, { r: 3, stroke: LINE });
    list.forEach((w, i) => k += tekst(w, 22 + (i % cols) * 62, y + 10 + Math.floor(i / cols) * 11, 5.6, { bold: true }));
    y += rid * 11 + 16;
    const n = list.length, pool = Math.ceil(n / 2), dy = Math.min(17, (YMAX - y) / pool);
    for (let i = 0; i < n; i++) {
      const x = 14 + Math.floor(i / pool) * 94, yy = y + (i % pool) * dy + 10;
      k += tekst(`${i + 1}.`, x, yy, 4.6, { bold: true, color: B, cls: 'c' });
      k += kirjarida(x + 8, x + 88, yy);
      if (v) k += vt(jarj[i], x + 10, yy - 0.8, 5.4, { bold: false });
    }
    return { pealkiri: 'Nädala sõnad: tähestiku järjekord', juhend: 'Kirjuta sõnad tähestiku järjekorras. Kui algustäht on sama, vaata teist tähte.', keha: k };
  },
});

// --- 4. Sõnarägastik -------------------------------------------------------------
const SUUNAD = { lihtne: [[1, 0], [0, 1]], raske: [[1, 0], [0, 1], [1, 1], [-1, 0]] };
lisaLeht({
  id: 'ragastik', aine: 'eesti', ik: '🔍', nimi: 'Sõnarägastik', kirj: 'Leia sõnad tähtede seast', klassid: [1, 2, 3, 4], sonad: true,
  valikud: [{ k: 'suunad', silt: 'Suunad', v: [['lihtne', 'Paremale ja alla'], ['raske', 'Ka viltu ja tagurpidi']] }],
  vaikimisi: (k) => ({ suunad: k <= 2 ? 'lihtne' : 'raske' }),
  tee(o, r, v, sd) {
    const S = o.sonad; if (S.length < 3) return eiSonu(o);
    const sonad = S.map(s => UPP(s.w)).sort((a, b) => b.length - a.length);
    const N = Math.min(14, Math.max(10, [...sonad[0]].length + 1));
    let best = null;
    for (let t = 0; t < 30; t++) {
      const g = Array.from({ length: N }, () => Array(N).fill('')), pandud = [];
      for (const w of sonad) {
        const ch = [...w];
        for (let n = 0; n < 200; n++) {
          const [dx, dy] = pick(r, SUUNAD[sd.suunad]);
          const x = rInt(r, 0, N - 1), y = rInt(r, 0, N - 1);
          const ex = x + dx * (ch.length - 1), ey = y + dy * (ch.length - 1);
          if (ex < 0 || ex >= N || ey >= N) continue;
          if (ch.some((c, i) => { const q = g[y + dy * i][x + dx * i]; return q && q !== c; })) continue;
          ch.forEach((c, i) => g[y + dy * i][x + dx * i] = c);
          pandud.push({ w, x, y, dx, dy, n: ch.length }); break;
        }
      }
      if (!best || pandud.length > best.pandud.length) best = { g, pandud };
      if (pandud.length === sonad.length) break;
    }
    const taide = [...'AAAEEEIIIUUOOSSSTTTLLLKKKMMNNNRRDDVVPHGJÕÄÜÖB'];
    const { g, pandud } = best;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!g[y][x]) g[y][x] = pick(r, taide);
    const c = Math.min(12, 168 / N), gx = 12 + (186 - c * N) / 2, gy = Y0 + 4;
    let k = ruut(gx - 2, gy - 2, c * N + 4, c * N + 4, { r: 3, stroke: LINE });
    if (v) for (const p of pandud) {
      const x1 = gx + p.x * c + c / 2, y1 = gy + p.y * c + c / 2, x2 = x1 + p.dx * (p.n - 1) * c, y2 = y1 + p.dy * (p.n - 1) * c;
      k += `<line class="vs" x1="${f2(x1)}" y1="${f2(y1)}" x2="${f2(x2)}" y2="${f2(y2)}" stroke="${VAST}" stroke-opacity="0.35" stroke-width="${f2(c * 0.78)}" stroke-linecap="round"/>`;
    }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) k += tekst(g[y][x], gx + x * c + c / 2, gy + y * c + c * 0.72, c * 0.58, { bold: true, anchor: 'middle' });
    const ly = gy + c * N + 10;
    k += osa('Leia need sõnad:', 14, ly);
    const nahtavad = pandud.map(p => p.w).sort((a, b) => a.localeCompare(b, 'et'));
    nahtavad.forEach((w, i) => {
      const x = 14 + (i % 3) * 62, y = ly + 9 + Math.floor(i / 3) * 9;
      k += ruut(x, y - 4.2, 4.2, 4.2, { r: 0.8, stroke: '#8FA19C', sw: 0.35 }) + tekst(w, x + 6.5, y, 4.6, { bold: true });
    });
    return { pealkiri: 'Nädala sõnad: sõnarägastik', juhend: sd.suunad === 'lihtne' ? 'Leia sõnad. Need on paremale või alla. Tõmba ring ümber.' : 'Leia sõnad: paremale, alla, viltu või tagurpidi. Tõmba ring ümber.', keha: k };
  },
});

// --- 5. Ristsõna ------------------------------------------------------------------
function ristsonaPaigutus(r, sonad) {
  let best = null;
  for (let t = 0; t < 60; t++) {
    const jarj = [sonad[0], ...shuffle(r, sonad.slice(1))];
    const g = new Map(), pandud = [];
    const at = (x, y) => g.get(x + ',' + y);
    const sobib = (ch, x, y, dx, dy) => {
      if (at(x - dx, y - dy) || at(x + dx * ch.length, y + dy * ch.length)) return -1;
      let ris = 0;
      for (let i = 0; i < ch.length; i++) {
        const cx = x + dx * i, cy = y + dy * i, q = at(cx, cy);
        if (q) { if (q !== ch[i]) return -1; ris++; continue; }
        if (at(cx + dy, cy + dx) || at(cx - dy, cy - dx)) return -1;
      }
      return ris;
    };
    const pane = (w, ch, x, y, dx, dy) => { ch.forEach((c, i) => g.set((x + dx * i) + ',' + (y + dy * i), c)); pandud.push({ ...w, ch, x, y, dx, dy }); };
    pane(jarj[0], [...jarj[0].t], 0, 0, 1, 0);
    for (const w of jarj.slice(1)) {
      const ch = [...w.t]; let kand = [];
      for (const p of pandud) for (let i = 0; i < p.ch.length; i++) for (let j = 0; j < ch.length; j++) {
        if (p.ch[i] !== ch[j]) continue;
        const [dx, dy] = p.dx ? [0, 1] : [1, 0];
        const x = p.x + p.dx * i - dx * j, y = p.y + p.dy * i - dy * j;
        const s = sobib(ch, x, y, dx, dy);
        if (s > 0) kand.push({ x, y, dx, dy, s });
      }
      if (!kand.length) continue;
      const m = Math.max(...kand.map(c => c.s)); kand = kand.filter(c => c.s === m);
      const c = pick(r, kand); pane(w, ch, c.x, c.y, c.dx, c.dy);
    }
    const xs = [...g.keys()].map(k => +k.split(',')[0]), ys = [...g.keys()].map(k => +k.split(',')[1]);
    const w = Math.max(...xs) - Math.min(...xs) + 1, h = Math.max(...ys) - Math.min(...ys) + 1;
    const skoor = pandud.length * 1000 - Math.max(w, h * 1.3) * 10 - w * h * 0.1;
    if (!best || skoor > best.skoor) best = { skoor, pandud, g, x0: Math.min(...xs), y0: Math.min(...ys), w, h };
    if (pandud.length === sonad.length && t > 25) break;
  }
  return best;
}
lisaLeht({
  id: 'ristsona', aine: 'eesti', ik: '✏️', nimi: 'Ristsõna', kirj: 'Sõnadest ristsõna, vihjetega või ilma', klassid: [1, 2, 3, 4], sonad: true,
  valikud: [{ k: 'viis', silt: 'Ülesanne', v: [['vihjed', 'Vihjetega (kui on)'], ['sonad', 'Sõnad antud']] }],
  vaikimisi: (k) => ({ viis: k === 1 ? 'sonad' : 'vihjed' }),
  tee(o, r, v, sd) {
    const S = o.sonad; if (S.length < 3) return eiSonu(o);
    const sonad = S.map(s => ({ ...s, t: UPP(s.w) })).sort((a, b) => [...b.t].length - [...a.t].length);
    const P = ristsonaPaigutus(r, sonad);
    const vihjetega = sd.viis === 'vihjed' && P.pandud.every(p => p.vihje);
    // numbrid
    const algused = [...new Set(P.pandud.map(p => p.x + ',' + p.y))].map(s => s.split(',').map(Number)).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const nr = new Map(algused.map((a, i) => [a.join(','), i + 1]));
    const vihjeH = vihjetega ? 16 + P.pandud.length * 6.4 : 14 + Math.ceil(P.pandud.length / 3) * 8;
    const c = Math.min(11, 182 / P.w, (YMAX - Y0 - vihjeH - 8) / P.h);
    const gx = 12 + (186 - c * P.w) / 2, gy = Y0 + 4;
    let k = '';
    for (const [key, ch] of P.g) {
      const [x, y] = key.split(',').map(Number), X = gx + (x - P.x0) * c, Y = gy + (y - P.y0) * c;
      k += `<rect x="${f2(X)}" y="${f2(Y)}" width="${f2(c)}" height="${f2(c)}" fill="#fff" stroke="${INK}" stroke-width="0.4"/>`;
      if (nr.has(key)) k += tekst(nr.get(key), X + 0.8, Y + c * 0.3, c * 0.26, { bold: true, color: B, cls: 'c' });
      if (v) k += vt(ch, X + c / 2, Y + c * 0.76, c * 0.6, { anchor: 'middle' });
    }
    let y = gy + P.h * c + 10;
    if (vihjetega) {
      for (const [silt, dx] of [['Paremale', 1], ['Alla', 0]]) {
        const pp = P.pandud.filter(p => p.dx === dx).sort((a, b) => nr.get(a.x + ',' + a.y) - nr.get(b.x + ',' + b.y));
        if (!pp.length) continue;
        k += osa(silt, 14, y); y += 6.5;
        for (const p of pp) { k += tekst(`${nr.get(p.x + ',' + p.y)}. ${p.vihje} (${p.ch.length} tähte)`, 18, y, 4.2); y += 6.2; }
        y += 2.5;
      }
    } else {
      k += osa('Need sõnad lähevad ristsõnasse:', 14, y); y += 8;
      P.pandud.map(p => p.t).sort((a, b) => [...a].length - [...b].length || a.localeCompare(b, 'et')).forEach((w, i) => {
        k += tekst(w, 18 + (i % 3) * 62, y + Math.floor(i / 3) * 8, 4.6, { bold: true });
      });
    }
    const valja = sonad.filter(w => !P.pandud.some(p => p.t === w.t)).map(w => w.t);
    if (v && valja.length) k += tekst(`Ristsõnasse ei mahtunud: ${valja.join(', ')}`, 14, YMAX, 3.2, { color: GREY });
    const j = vihjetega ? 'Loe vihjeid ja kirjuta sõnad ruutudesse. Number näitab, kust sõna algab.' : 'Paiguta sõnad ruutudesse. Vaata, mitu tähte sõnas on.';
    return { pealkiri: 'Nädala sõnad: ristsõna', juhend: j, keha: k };
  },
});
