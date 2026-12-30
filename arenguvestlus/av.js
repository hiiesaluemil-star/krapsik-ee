'use strict';
// Arenguvestluse koostaja. Kasutab töölehtede tegija pilte ja abifunktsioone (pildid*.js, lehed.js).
(() => {
  const $ = (id) => document.getElementById(id);
  const IK = '/toolehed/tegija/';

  // --- Lisapildid --------------------------------------------------------
  const pea = (x, y, r, varv) => `<circle class="p" fill="${varv}" cx="${x}" cy="${y}" r="${r}"/><circle class="k" fill="#263633" stroke="none" cx="${x - r * 0.35}" cy="${y - r * 0.05}" r="${r * 0.13}"/><circle class="k" fill="#263633" stroke="none" cx="${x + r * 0.35}" cy="${y - r * 0.05}" r="${r * 0.13}"/>`;
  const hiuksed = '<path class="p" fill="#8d6e63" d="M32 40C30 20 70 20 68 40C62 30 38 30 32 40Z"/>';
  Object.assign(PILDID, {
    klotsid: { sona: 'KLOTSID', svg: `<rect class="p" fill="#e57373" x="12" y="56" width="36" height="34" rx="3"/><rect class="p" fill="#64b5f6" x="52" y="56" width="36" height="34" rx="3"/><rect class="p" fill="#ffd54f" x="32" y="18" width="36" height="36" rx="3"/>
      <text class="k" x="50" y="46" font-size="22" font-weight="700" text-anchor="middle" fill="#263633" stroke="none">A</text>` },
    kaarid: { sona: 'KÄÄRID', svg: `<path class="p" fill="#cfd8dc" d="M46 58L86 10L92 15L56 62Z"/><path class="p" fill="#cfd8dc" d="M44 50L92 30L94 37L52 60Z"/>
      <path fill="none" d="M34 64L48 56M48 76L52 62"/>
      <circle class="p" fill="#ef5350" cx="26" cy="70" r="13"/><circle fill="#fff" cx="26" cy="70" r="6"/>
      <circle class="p" fill="#ef5350" cx="46" cy="86" r="11"/><circle fill="#fff" cx="46" cy="86" r="5"/>` },
    yksi: { sona: 'ÜKSI', svg: inimene('#64b5f6', '', hiuksed) },
    koos: { sona: 'KOOS', svg: `<g transform="translate(-6 20) scale(0.7)">${inimene('#ef9a9a', '', hiuksed)}</g><g transform="translate(36 20) scale(0.7)">${inimene('#81c784', '', '<path class="p" fill="#ffca28" d="M32 40C30 20 70 20 68 40C62 30 38 30 32 40Z"/>')}</g><path fill="none" d="M44 78L56 78"/>` },
    ringis: { sona: 'RINGIS', svg: `<circle fill="none" cx="50" cy="52" r="30" stroke-dasharray="5 5"/>${[0, 72, 144, 216, 288].map((a, i) => { const r = a * Math.PI / 180; return pea(50 + 30 * Math.sin(r), 52 - 30 * Math.cos(r), 11, ['#f5c6a0', '#e8b48a', '#f5c6a0', '#d9a074', '#f5c6a0'][i]); }).join('')}` },
    mnukk: { sona: 'NUKK', svg: `<path fill="none" d="M40 60L28 74M60 60L72 74"/><path class="p" fill="#f48fb1" d="M30 94L39 54H61L70 94Z"/>
      <circle class="p" fill="#ffb74d" cx="31" cy="30" r="7"/><circle class="p" fill="#ffb74d" cx="69" cy="30" r="7"/>
      <circle class="p" fill="#f5c6a0" cx="50" cy="35" r="16"/><path class="p" fill="#ffb74d" d="M34 33C33 15 67 15 66 33C60 25 40 25 34 33Z"/>
      <circle class="k" fill="#263633" stroke="none" cx="44" cy="37" r="2"/><circle class="k" fill="#263633" stroke="none" cx="56" cy="37" r="2"/><path fill="none" d="M45 43Q50 46 55 43"/>` },
    numbrid: { sona: '123', svg: `<rect class="p" fill="#fff8e1" x="8" y="22" width="84" height="56" rx="8"/><text class="c" x="50" y="64" font-size="34" font-weight="700" text-anchor="middle" fill="#47766F" stroke="none">123</text>` },
  });

  // --- Mõõtmine ja tekst ----------------------------------------------------
  const cv = document.createElement('canvas').getContext('2d');
  const laius = (t, size, bold) => { cv.font = `${bold ? 700 : 400} 100px KK`; return cv.measureText(t).width * size / 100; };
  function murra(t, w, size, bold) {
    const read = []; let r = '';
    for (const s of String(t).split(/\s+/).filter(Boolean)) {
      const k = r ? r + ' ' + s : s;
      if (r && laius(k, size, bold) > w) { read.push(r); r = s; } else r = k;
    }
    if (r) read.push(r);
    return read.length ? read : [''];
  }
  /** Mitmerealine tekst. Tagastab { svg, h }. y = esimese rea ülaserv. */
  function loik(t, x, y, w, size, { bold = false, color = INK, rida = 1.38, cls = '' } = {}) {
    const read = murra(t, w, size, bold);
    const svg = read.map((r, i) => tekst(r, x, (y + size * 0.82 + i * size * rida).toFixed(2), size, { bold, color, cls })).join('');
    return { svg, h: size * (0.82 + (read.length - 1) * rida) + size * 0.4 };
  }
  const joon = (x1, y, x2) => `<line x1="${x1}" y1="${y.toFixed(2)}" x2="${x2}" y2="${y.toFixed(2)}" stroke="${LIGHT}" stroke-width="0.4"/>`;
  const read = (x, y, w, n, vahe = 8.5) => { let o = ''; for (let i = 1; i <= n; i++) o += joon(x, y + i * vahe, x + w); return o; };
  const ruut = (x, y, a = 3.6) => `<rect x="${x}" y="${y}" width="${a}" height="${a}" rx="0.6" fill="#fff" stroke="${INK}" stroke-width="0.4"/>`;
  function nagu(tyyp, x, y, s) {
    const k = s / 100;
    const suu = { 0: 'M32 58Q50 78 68 58', 1: 'M34 64H66', 2: 'M32 72Q50 54 68 72' }[tyyp];
    return `<g transform="translate(${x} ${y}) scale(${k})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"><circle class="p" fill="#FFD54F" cx="50" cy="50" r="44"/><circle class="k" fill="${INK}" stroke="none" cx="36" cy="40" r="5"/><circle class="k" fill="${INK}" stroke="none" cx="64" cy="40" r="5"/><path fill="none" d="${suu}"/></g>`;
  }

  // --- Leht ------------------------------------------------------------------
  const kool = (o) => o.vanus >= 7;
  const HALL2 = '#B3BDB9'; // diskreetne jalus ilma logota
  const klass = (o) => o.vanus - 6;
  const Y0 = 56, YMAX = 270;
  function avLeht(o, { pealkiri, kellele, alam, kastSilt = kool(o) ? 'ÕPILANE' : 'LAPS', kastTekst = '', lk = 1, kokku = 1 }, keha) {
    const L = o.logo !== false && !kool(o), tx = L ? 38 : 15, tw = L ? 86 : 109;
    const asutus = ['LAPS', 'ÕPILANE'].includes(kastSilt) ? (o.lasteaed || (kool(o) ? `${klass(o)}. klass` : '')) : '';
    const yla = ['ARENGUVESTLUS', kellele, asutus].filter(Boolean).join(' · ').toLocaleUpperCase('et');
    const ylaS = Math.min(3.4, (tw - 2 - 0.3 * yla.length) / Math.max(1, laius(yla, 1, true)));
    const p = pealkiri.toLocaleUpperCase('et'), pS = Math.min(7.4, tw / Math.max(1, laius(p, 1, true)));
    const kS = kastTekst ? Math.min(6.5, 62 / Math.max(1, laius(kastTekst, 1, true))) : 0;
    return `<svg class="leht${o.mv ? ' bw' : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">
  <rect width="210" height="297" fill="#fff"/>
  <rect class="hdr" x="10" y="10" width="190" height="26" rx="5" fill="${CREAM}"/>
  ${L ? `<image href="${IK}ikoon.png" x="14" y="13" width="20" height="20"/>` : kool(o) ? '' : `<image class="wm" href="${IK}krapsik.png" x="152" y="214" width="46" height="46" opacity="0.07"/>`}
  ${tekst(yla, tx, 19.5, ylaS.toFixed(2), { bold: true, color: GREEN, cls: 'c', spacing: 0.3 })}
  ${tekst(p, tx, 30, pS.toFixed(2), { bold: true })}
  ${tekst(kastSilt, 129, 17.2, 2.8, { bold: true, color: GREEN, cls: 'c', spacing: 0.4 })}
  <rect x="128" y="19" width="68" height="13" rx="2.5" fill="#fff" stroke="${LIGHT}" stroke-width="0.4"/>
  ${kastTekst ? tekst(kastTekst, 131, 28.4, kS.toFixed(2), { bold: true }) : ''}
  <rect class="hdr" x="10" y="39" width="190" height="10" rx="3" fill="${SOFT}"/>
  ${tekst(alam, 15, 45.6, Math.min(3.8, 180 / Math.max(1, laius(alam, 1, true))).toFixed(2), { bold: true })}
  ${keha}
  <line x1="10" y1="276" x2="200" y2="276" stroke="${LIGHT}" stroke-width="0.3"/>
  ${L ? `<image href="${IK}ikoon.png" x="10" y="279" width="9" height="9"/>` + tekst('Krapsik', 21, 285.4, 4.2, { bold: true, color: GREEN, cls: 'c' }) + tekst('Arenguvestluse koostaja · krapsik.ee/arenguvestlus', 39, 285.2, 3, { color: GREY })
    : tekst('Krapsik – mängi ja õpi', 10, 285.2, 2.6, { color: HALL2 }) + tekst('krapsik.ee', 200, 285.2, 2.6, { color: HALL2, anchor: 'end' })}
  ${kokku > 1 ? tekst(`${lk}/${kokku}`, L ? 200 : 105, 285.2, L ? 3.2 : 2.8, { bold: L, color: L ? GREY : HALL2, anchor: L ? 'end' : 'middle' }) : ''}
</svg>`;
  }
  /** Osad lehtedele: [{ h, svg(y), koos }]. koos = ära jäta üksi lehe lõppu. */
  function paiguta(osad) {
    const lk = []; let cur = '', y = Y0, tyhi = true;
    osad.forEach((o, i) => {
      const vaja = o.h + (o.koos && osad[i + 1] ? osad[i + 1].h : 0);
      if (!tyhi && y + vaja > YMAX) { lk.push(cur); cur = ''; y = Y0; }
      cur += o.svg(y); y += o.h; tyhi = false;
    });
    if (cur || !lk.length) lk.push(cur);
    return lk;
  }
  const valmis = (o, info, osad) => { const lk = paiguta(osad); return lk.map((k, i) => avLeht(o, { ...info, lk: i + 1, kokku: lk.length }, k)); };

  // --- Valikud --------------------------------------------------------------
  const sobibV = (x, v) => !x.vanus || (v >= x.vanus[0] && v <= x.vanus[1]);
  const koikPlokid = (v) => v >= 7 ? AV_KOOL_PLOKID : AV_PLOKID;
  const plokidV = (v) => koikPlokid(v).filter(p => sobibV(p, v));
  const plokkId = (id) => AV_PLOKID.find(p => p.id === id) || AV_KOOL_PLOKID.find(p => p.id === id);
  const lehedV = (v) => v >= 7 ? AV_LEHED.map(l => ({ ...l, ...(AV_KOOL_LEHED[l.id] || {}) })) : AV_LEHED;
  const AV_KOOL_LEHED = {
    kutse: { kirjeldus: 'Vanemale ja õpilasele. 2 kutset ühel A4-l.' },
    laps: { nimi: 'Õpilase leht', kellele: 'Õpilasele', kirjeldus: 'Õpilane mõtleb enne vestlust: väited, oma sõnad.' },
    kava: { kirjeldus: 'Vestluse käik ja meelespea klassijuhatajale.' },
    kokkulepe: { nimi: 'Meie eesmärgid', kirjeldus: 'Eesmärgid, mille seate vestlusel koos.' },
  };
  const valitudPlokid = (o) => plokidV(o.vanus).filter(p => o.plokid.includes(p.id));
  const kysimused = (o, p, kes) => p[kes].filter(q => sobibV(q, o.vanus) && o.kys.includes(`${p.id}.${q.id}`));

  // --- Lehed ----------------------------------------------------------------
  function vanemaLeht(o, nimi) {
    const osad = [];
    const ruum = o.ruum === 'suur' ? 4 : 3;
    const sissejuhatus = 'Hea lapsevanem! Teie vastused aitavad meil vestluseks valmistuda, et räägiksime just teie lapsest.' + (kool(o) ? ' Võite vastata üksi või koos lapsega.' : '') + ' Kirjutage nii palju või vähe, kui soovite. Kui mõni küsimus ei sobi, jätke see vahele.';
    const l = loik(sissejuhatus, 14, 0, 182, 3.7, { color: INK });
    osad.push({ h: l.h + 5, svg: (y) => loik(sissejuhatus, 14, y, 182, 3.7).svg });
    let nr = 0;
    const kysimus = (t, valik) => {
      nr += 1; const n = nr;
      const kl = loik(t, 22, 0, 174, 3.9, { bold: true });
      let h = kl.h + 1.5, vast;
      if (valik) {
        let x = 22, rida = 0; const pos = [];
        for (const v of valik) { const w = 6 + laius(v, 3.7) + 8; if (x + w > 196) { x = 22; rida++; } pos.push([x, rida, v]); x += w; }
        vast = (y) => pos.map(([px, r, v]) => ruut(px, y + r * 7 + 1.2) + tekst(v, px + 5.6, (y + r * 7 + 4.4).toFixed(2), 3.7)).join('');
        h += (pos[pos.length - 1][1] + 1) * 7 + 4;
      } else {
        vast = (y) => read(22, y - 2, 174, ruum, 7.2);
        h += ruum * 7.2 + 3;
      }
      osad.push({ h, svg: (y) => tekst(`${n}.`, 14, (y + 3.2).toFixed(2), 3.9, { bold: true, color: GREEN, cls: 'c' }) + loik(t, 22, y, 174, 3.9, { bold: true }).svg + vast(y + kl.h + 1.5) });
    };
    const pealkiri = (t, varv) => osad.push({ h: 10, koos: true, svg: (y) => `<rect class="c" x="14" y="${(y + 1.6).toFixed(2)}" width="3" height="5.4" rx="1" fill="${varv}"/>` + tekst(t.toLocaleUpperCase('et'), 20, (y + 6.3).toFixed(2), 4.2, { bold: true, color: varv, cls: 'c', spacing: 0.3 }) });
    for (const p of valitudPlokid(o)) {
      const k = kysimused(o, p, 'vanem');
      if (!k.length) continue;
      pealkiri(p.nimi, p.varv);
      k.forEach(q => kysimus(q.t, q.valik));
    }
    if (o.oma.vanem.length) { pealkiri('Lisaküsimused', GREEN); o.oma.vanem.forEach(t => kysimus(t)); }
    if (!nr) osad.push({ h: 12, svg: (y) => tekst('Vali vasakul teemad ja küsimused.', 105, y + 8, 4.5, { anchor: 'middle', color: GREY }) });
    osad.push({ h: 10, svg: (y) => tekst('Aitäh! Palun võtke leht vestlusele kaasa.', 105, (y + 6).toFixed(2), 4, { bold: true, color: GREEN, cls: 'c', anchor: 'middle' }) });
    return valmis(o, { pealkiri: 'Vanema eelküsimused', kellele: 'vanemale', alam: 'Palun täitke enne vestlust ja võtke kaasa.', kastTekst: nimi }, osad);
  }

  function lapseLeht(o, nimi) {
    const osad = [];
    const suur = o.ruum === 'suur';
    const K = kool(o), noor = !K || klass(o) <= 3;
    const juhis = !K ? 'Täiskasvanule: täitke leht koos lapsega rahulikus kohas, mitte korraga. Laps teeb ringi ümber pildile või joonistab. Kirjutage lapse sõnad üles nii, nagu laps need ütleb.'
      : noor ? 'Täiskasvanule: täitke leht koos lapsega. Laps teeb ringi ümber või kirjutab ise. Vajadusel kirjutage lapse sõnad üles.'
        : 'See leht aitab sul vestluseks valmistuda. Õigeid ja valesid vastuseid ei ole. Vasta nii, nagu sa ise arvad, ja võta leht vestlusele kaasa.';
    const jv = noor ? GREY : INK, js = noor ? 3.3 : 3.7;
    const jl = loik(juhis, 14, 0, 182, js);
    osad.push({ h: jl.h + 4, svg: (y) => loik(juhis, 14, y, 182, js, { color: jv, cls: noor ? 'g' : '' }).svg });
    const nimeKoht = (x, y, w) => nimi ? tekst(nimi, x, y + 13, Math.min(10, w / Math.max(1, laius(nimi, 1, true))).toFixed(2), { bold: true }) : joon(x, y + 14, x + w);
    // Mina
    if (K && !noor) osad.push({ h: 40, svg: (y) => {
      let k = tekst('MINU NIMI', 14, y + 5, 3.6, { bold: true, color: GREEN, cls: 'c', spacing: 0.3 }) + nimeKoht(14, y + 1, 90);
      k += tekst('KLASS', 118, y + 5, 3.6, { bold: true, color: GREEN, cls: 'c', spacing: 0.3 }) + tekst(`${klass(o)}.`, 118, y + 14, 7, { bold: true }) + joon(128, y + 15, 150);
      k += tekst('KOLM SÕNA, MIS MIND KIRJELDAVAD', 14, y + 26, 3.6, { bold: true, color: GREEN, cls: 'c', spacing: 0.3 }) + [0, 1, 2].map(i => joon(14 + i * 62, y + 35, 70 + i * 62)).join('');
      return k;
    } });
    else osad.push({ h: 72, svg: (y) => {
      let k = `<rect x="14" y="${y}" width="96" height="66" rx="4" fill="#fff" stroke="${INK}" stroke-width="0.5"/>` + tekst('JOONISTA ENNAST', 18, y + 6.5, 3.6, { bold: true, color: GREEN, cls: 'c', spacing: 0.3 });
      k += tekst('MINU NIMI ON', 118, y + 7, 3.6, { bold: true, color: GREEN, cls: 'c', spacing: 0.3 });
      if (nimi) k += tekst(nimi, 118, y + 20, Math.min(10, 76 / Math.max(1, laius(nimi, 1, true))).toFixed(2), { bold: true });
      else k += joon(118, y + 21, 196);
      if (K) {
        k += tekst('MA KÄIN', 118, y + 34, 3.4, { bold: true, color: GREEN, cls: 'c', spacing: 0.2 }) + tekst(`${klass(o)}. KLASSIS`, 118, y + 46, 7, { bold: true });
      } else if (o.vanus >= 3) {
        k += tekst('MA OLEN NII MITU AASTAT VANA', 118, y + 34, 3.4, { bold: true, color: GREEN, cls: 'c', spacing: 0.2 });
        [2, 3, 4, 5, 6, 7].forEach((n, i) => { const cx = 123 + i * 12.6; k += `<circle cx="${cx}" cy="${y + 44}" r="5.2" fill="#fff" stroke="${LIGHT}" stroke-width="0.5"/>` + tekst(String(n), cx, y + 46.4, 6, { bold: true, anchor: 'middle' }); });
        k += tekst('(tee ring ümber)', 118, y + 56, 3, { color: GREY, cls: 'g' });
      }
      return k;
    } });
    let nr = 0;
    // Lasteaias loeb laps ise: lapse loetav tekst trükitähtedega (suured tähed).
    const U = (t) => K ? t : String(t).toLocaleUpperCase('et');
    const qs = K ? 5 : 4.7;
    const kys = (q, varv) => {
      nr += 1; const n = nr;
      const pl = loik(U(q.t), 24, 0, 172, qs, { bold: true });
      const algus = (y) => `<circle class="c" cx="17.5" cy="${(y + 3.4).toFixed(2)}" r="3.6" fill="${varv}"/>` + tekst(String(n), 17.5, (y + 5).toFixed(2), 4.4, { bold: true, color: '#fff', anchor: 'middle', cls: 'w' }) + loik(U(q.t), 24, y, 172, qs, { bold: true }).svg;
      let h = pl.h + 2, sisu;
      if (q.tyyp === 'pildid') {
        const p = q.pildid, n2 = p.length, rea = n2 <= 6 ? n2 : Math.ceil(n2 / 2), w = 182 / rea, s = Math.min(24, w - 8), ridu = Math.ceil(n2 / rea);
        sisu = (y) => tekst('Tee ring ümber, võib mitu.', 24, y + 1, 3, { color: GREY, cls: 'g' }) + p.map(([pp, silt], i) => {
          const cx = 14 + w * (i % rea) + w / 2, yy = y + 4 + Math.floor(i / rea) * (s + 11);
          return (PILDID[pp] ? pilt(pp, cx - s / 2, yy, s) : '') + tekst(U(silt), cx, (yy + s + 5).toFixed(2), K ? 3.4 : 3.2, { anchor: 'middle', bold: !K });
        }).join('');
        h += 4 + ridu * (s + 11) + 2;
      } else if (q.tyyp === 'naod') {
        const sildid = q.sildid || ['hästi', 'nii ja naa', 'kurvalt'];
        sisu = (y) => [0, 1, 2].map(i => { const cx = 50 + i * 55; return nagu(i, cx - 12, y + 2, 24) + tekst(U(sildid[i]), cx, y + 32, 3.6, { anchor: 'middle', bold: !K }); }).join('');
        h += 37;
      } else if (q.tyyp === 'joonista') {
        const bh = suur ? 80 : 60;
        sisu = (y) => `<rect x="14" y="${y + 1}" width="182" height="${bh}" rx="4" fill="#fff" stroke="${INK}" stroke-width="0.5"/>`;
        h += bh + 5;
      } else if (q.tyyp === 'skaala') {
        const sildid = noor ? ['jah', 'vahel', 'ei'] : ['ei', 'pigem ei', 'pigem jah', 'jah'];
        const cx = noor ? [146, 164, 182] : [134, 150, 166, 182];
        const read2 = q.read.map(t => loik(t, 0, 0, noor ? 116 : 104, 3.9));
        sisu = (y) => {
          let k = noor ? cx.map((x, i) => nagu(i, x - 4.5, y - 1, 9)).join('') : sildid.map((t, i) => tekst(t, cx[i], y + 4, 3, { bold: true, anchor: 'middle', color: GREEN, cls: 'c' })).join('');
          let yy = y + (noor ? 9 : 7);
          q.read.forEach((t, i) => { const rh = Math.max(read2[i].h, 6) + 2.5; k += (i % 2 ? '' : `<rect class="hdr" x="20" y="${(yy - 1).toFixed(2)}" width="174" height="${rh.toFixed(2)}" rx="1.5" fill="#F6F9F7"/>`) + loik(t, 24, yy, noor ? 116 : 104, 3.9).svg + cx.map(x => ruut(x - 2.2, yy + 0.6, 4.4)).join(''); yy += rh; });
          return k;
        };
        h += (noor ? 9 : 7) + read2.reduce((s2, x) => s2 + Math.max(x.h, 6) + 2.5, 0) + 3;
      } else if (q.tyyp === 'kirjuta') {
        sisu = (y) => abijooned(14, y + 4, 182, 16);
        h += 26;
      } else if (K && !noor) {
        const nn = suur ? 4 : 3;
        sisu = (y) => read(24, y - 3, 172, nn, 8);
        h += nn * 8 + 2;
      } else {
        const nn = suur ? 3 : 2;
        const silt = K ? 'Kirjuta või räägi (täiskasvanu aitab):' : o.vanus >= 5 ? 'Lapse sõnad (kirjutab täiskasvanu või laps ise):' : 'Lapse sõnad (kirjutab täiskasvanu):';
        sisu = (y) => tekst(silt, 24, y + 1.5, 3, { color: GREY, cls: 'g' }) + read(24, y + 0.5, 172, nn, 9);
        h += nn * 9 + 5;
      }
      osad.push({ h, svg: (y) => algus(y) + sisu(y + pl.h + 2) });
    };
    for (const p of valitudPlokid(o)) kysimused(o, p, 'laps').forEach(q => kys(q, p.varv));
    o.oma.laps.forEach(t => kys({ t, tyyp: 'raagi' }, GREEN));
    return valmis(o, K ? { pealkiri: 'Mina ja kool', kellele: 'õpilasele', alam: noor ? 'Mida mulle meeldib ja mida ma oskan' : 'Mõtle enne vestlust', kastTekst: nimi } : { pealkiri: 'Mina ja lasteaed', kellele: 'lapsele', alam: 'Mida mulle meeldib ja mida ma oskan', kastTekst: nimi }, osad);
  }

  function kokkuleppeLeht(o, nimi) {
    const osad = [], suur = o.ruum === 'suur';
    const pealk = (t) => osad.push({ h: 10, koos: true, svg: (y) => tekst(t.toLocaleUpperCase('et'), 14, (y + 6.3).toFixed(2), 4.2, { bold: true, color: GREEN, cls: 'c', spacing: 0.3 }) });
    const K = kool(o);
    pealk(K ? 'Mis õpilasel praegu hästi läheb' : 'Mis lapsel praegu hästi läheb');
    osad.push({ h: 3 * 8.5 + 4, svg: (y) => read(14, y - 3, 182, 3) });
    pealk(K ? 'Meie eesmärgid sel aastal' : 'Meie kokkulepped');
    const rh = suur ? 30 : 24, ridu = K ? 3 : suur ? 3 : 2, cw = [52, 65, 65];
    osad.push({ h: 9 + ridu * rh + 5, svg: (y) => {
      let k = `<rect class="hdr" x="14" y="${y}" width="182" height="9" rx="2" fill="${SOFT}"/>`;
      let x = 14;
      (K ? ['Eesmärk', 'Mida teeb õpilane?', 'Mida teevad kool ja kodu?'] : ['Mida harjutame?', 'Mida teeb lasteaed?', 'Mida teeme kodus?']).forEach((t, i) => { k += tekst(t, x + 3, y + 6.2, 3.6, { bold: true }); x += cw[i]; });
      for (let r = 0; r < ridu; r++) {
        const yy = y + 9 + r * rh;
        k += `<rect x="14" y="${yy}" width="182" height="${rh}" fill="none" stroke="${LIGHT}" stroke-width="0.4"/>`;
        k += `<line x1="66" y1="${yy}" x2="66" y2="${yy + rh}" stroke="${LIGHT}" stroke-width="0.4"/><line x1="131" y1="${yy}" x2="131" y2="${yy + rh}" stroke="${LIGHT}" stroke-width="0.4"/>`;
        k += tekst(String(r + 1), 17, yy + 6, 3.6, { bold: true, color: GREEN, cls: 'c' });
      }
      return k;
    } });
    const ideed = [];
    const VP = valitudPlokid(o);
    for (const [kus, i] of [['kodus', 0], ['krapsik', 0], ['kodus', 1]]) for (const p of VP) if (p[kus][i] && ideed.length < 8) ideed.push(p[kus][i]);
    if (ideed.length) {
      pealk(K ? 'Mõtteid koju' : 'Mänguideed koju');
      osad.push({ h: 7, koos: true, svg: (y) => tekst('Märkige koos, mida proovite. Valige 2–3, mitte kõik.', 14, y + 3.5, 3.4, { color: GREY, cls: 'g' }) });
      for (let i = 0; i < ideed.length; i += 2) {
        const paar = ideed.slice(i, i + 2);
        const hh = Math.max(...paar.map(t => loik(t, 0, 0, 80, 3.6).h)) + 3.5;
        osad.push({ h: hh, svg: (y) => paar.map((t, j) => { const x = 14 + j * 93; return ruut(x, y + 0.2) + loik(t, x + 5.6, y, 80, 3.6).svg; }).join('') });
      }
    }
    osad.push({ h: 16, svg: (y) => tekst('JÄRGMINE KORD RÄÄGIME', 14, y + 9, 4.2, { bold: true, color: GREEN, cls: 'c', spacing: 0.3 }) + joon(78, y + 9.5, 196) });
    if (!K && o.logo !== false) osad.push({ h: 8, svg: (y) => tekst('Tasuta töölehed ja mänguideed: krapsik.ee/toolehed', 105, y + 5, 3.3, { color: GREY, anchor: 'middle' }) });
    return valmis(o, { pealkiri: K ? 'Meie eesmärgid' : 'Meie kokkulepped', kellele: 'perele', alam: 'Täidame koos vestluse lõpus. Leht jääb perele.', kastTekst: nimi }, osad);
  }

  function kavaLeht(o) {
    const osad = [];
    const P = valitudPlokid(o), K = kool(o), NIPID = K ? AV_KOOL_NIPID : AV_NIPID;
    const sammud = K ? [['Hea algus', '3 min', 'Tervita õpilast ja vanemat. Ütle lühidalt vestluse eesmärk: rääkida õpilase arengust ja seada koos eesmärgid.'],
      ['Õpilase vaade', '10 min', (o.lehed.includes('laps') ? 'Õpilane räägib esimesena oma lehe põhjal' : 'Õpilane räägib esimesena') + ': mis läheb hästi, mis on raske, mida ta soovib.']]
      : [['Hea algus', '3 min', 'Tervita ja täna tulemast. Räägi üks konkreetne lugu sellest, mis lapsel hästi läheb.']];
    if (!K && o.lehed.includes('laps')) sammud.push(['Lapse hääl', '5 min', 'Vaadake koos lapse lehte. Mida laps ise ütles ja joonistas?']);
    sammud.push(['Vanema vaade', '10 min', o.lehed.includes('vanem') ? 'Lähtu vanema eelküsimustest. Küsi: mis teid rõõmustab, mis teeb muret, millest soovite rääkida?' : 'Küsi: mis teid rõõmustab, mis teeb muret, millest soovite rääkida?']);
    sammud.push(['Teemad', '10 min', P.length ? 'Valitud teemad ja küsimused, mida endalt ja vanemalt küsida:' : (K ? 'Räägi õpilase õppimisest ja enesetundest.' : 'Räägi lapse arengust ja päevast rühmas.'), P]);
    if (K) sammud.push(['Eesmärgid', '7 min', 'Sõnastage koos 1–3 konkreetset eesmärki: mida teeb õpilane, mida kool, mida kodu.' + (o.lehed.includes('kokkulepe') ? ' Kirjutage need eesmärkide lehele.' : '')]);
    else if (o.lehed.includes('kokkulepe')) sammud.push(['Kokkulepped', '5 min', 'Leppige kokku 1–2 asja: mida teeb lasteaed, mida kodu. Valige koos mänguideed koju.']);
    sammud.push(['Lõpp', '2 min', K ? 'Võta kokku ja lepi kokku, millal ja kuidas eesmärke koos üle vaatate.' : 'Võta kokku, mida kokku leppisite. Lepi kokku, kuidas ja millal edasi suhtlete.']);
    sammud.forEach(([nimi, aeg, t, plokid], i) => {
      const l = loik(t, 40, 0, 156, 3.7);
      osad.push({ h: 7 + l.h + 3, koos: !!plokid, svg: (y) => `<circle class="c" cx="19" cy="${y + 4}" r="4.3" fill="${GREEN}"/>` + tekst(String(i + 1), 19, y + 5.8, 4.8, { bold: true, color: '#fff', anchor: 'middle', cls: 'w' }) +
        tekst(nimi.toLocaleUpperCase('et'), 26, y + 5.6, 4.2, { bold: true, spacing: 0.3 }) + `<rect x="${28 + laius(nimi.toLocaleUpperCase('et'), 4.2, true) + 2}" y="${y + 1.2}" width="15" height="5.8" rx="2.9" fill="${SOFT}" class="hdr"/>` + tekst(aeg, 28 + laius(nimi.toLocaleUpperCase('et'), 4.2, true) + 9.5, y + 5.3, 3.2, { bold: true, anchor: 'middle', color: GREEN, cls: 'c' }) +
        loik(t, 26, y + 8, 170, 3.7).svg });
      if (plokid) for (const p of plokid) {
        const kv = plokid.length > 4 ? p.kava.slice(0, 1) : p.kava;
        const ll = kv.map(k => loik('• ' + k, 0, 0, 160, 3.5));
        const h = 6 + ll.reduce((a, b) => a + b.h, 0) + 2;
        osad.push({ h, svg: (y) => { let k = `<rect class="c" x="26" y="${y + 0.6}" width="2.4" height="4.4" rx="0.8" fill="${p.varv}"/>` + tekst(p.nimi, 31, y + 4.6, 3.8, { bold: true, color: p.varv, cls: 'c' }); let yy = y + 6; kv.forEach(t => { const r = loik('• ' + t, 31, yy, 160, 3.5); k += r.svg; yy += r.h; }); return k; } });
      }
    });
    const nl = NIPID.map(t => loik(t, 0, 0, 80, 3.5));
    const ridu = Math.ceil(NIPID.length / 2), rh = Math.max(...nl.map(x => x.h)) + 2;
    osad.push({ h: 14 + ridu * rh + 6, svg: (y) => {
      let k = `<rect class="hdr" x="14" y="${y + 2}" width="182" height="${12 + ridu * rh}" rx="4" fill="${CREAM}"/>` + tekst('HEA VESTLUSE MEELESPEA', 20, y + 9.5, 4, { bold: true, color: GREEN, cls: 'c', spacing: 0.3 });
      NIPID.forEach((t, i) => { const x = 20 + (i % 2) * 89, yy = y + 12 + Math.floor(i / 2) * rh; k += tekst('✓', x, yy + 3, 3.6, { bold: true, color: GREEN, cls: 'c' }) + loik(t, x + 4.5, yy, 80, 3.5).svg; });
      return k;
    } });
    return valmis(o, { pealkiri: 'Vestluse kava', kellele: 'õpetajale', alam: `Vestluse käik${o.kestus ? ' · umbes ' + o.kestus : ''} · ajad on soovituslikud`, kastSilt: K ? 'KLASS' : 'RÜHM', kastTekst: o.lasteaed || (K ? `${klass(o)}. klass` : '') }, osad);
  }

  function kutsePool(o, nimi, oy) {
    let k = `<rect x="10" y="${oy + 9}" width="190" height="130" rx="6" fill="#fff" stroke="${LIGHT}" stroke-width="0.5"/>`;
    k += `<rect class="hdr" x="10" y="${oy + 9}" width="190" height="26" rx="6" fill="${CREAM}"/>`;
    const K = kool(o), L = o.logo !== false && !K, kx = L ? 39 : 16;
    if (L) k += `<image href="${IK}ikoon.png" x="15" y="${oy + 12}" width="20" height="20"/>`;
    k += tekst('KUTSE', kx, oy + 19, 3.4, { bold: true, color: GREEN, cls: 'c', spacing: 0.8 });
    k += tekst('ARENGUVESTLUSELE', kx, oy + 29.5, 7.4, { bold: true });
    k += L ? `<image href="${IK}krapsik.png" x="166" y="${oy + 98}" width="30" height="30"/>` : (K ? '' : `<image class="wm" href="${IK}krapsik.png" x="162" y="${oy + 92}" width="34" height="34" opacity="0.07"/>`) + tekst('Krapsik – mängi ja õpi · krapsik.ee', 196, oy + 135, 2.4, { color: HALL2, anchor: 'end' });
    let y = oy + 44;
    k += tekst('Hea lapsevanem!', 16, y, 4.6, { bold: true }); y += 3;
    const t = K ? 'Kutsume teid koos lapsega arenguvestlusele, et rääkida, kuidas tal koolis läheb: mis hästi välja tuleb, mis vajab tuge ja milliseid eesmärke koos seame.' : 'Kutsume teid vestlusele, et rääkida koos, kuidas teie lapsel lasteaias läheb: mis talle rõõmu teeb, mis hästi välja tuleb ja kuidas teda koos toetada.';
    const l = loik(t, 16, y, 178, 3.8); k += l.svg; y += l.h + 4;
    const rida = (silt, vaartus) => {
      k += tekst(silt, 16, y + 4, 3.8, { bold: true, color: GREEN, cls: 'c' });
      if (vaartus) k += tekst(vaartus, 42, y + 4, 4, { bold: true }); else k += joon(42, y + 4.8, 150);
      y += 8.2;
    };
    rida(K ? 'Õpilane' : 'Laps', nimi); rida('Aeg', ''); rida('Koht', o.koht); rida('Kestus', o.kestus);
    y += 1;
    const ette = [o.lehed.includes('vanem') && 'eelküsimuste leht', K && o.lehed.includes('laps') && 'õpilase leht'].filter(Boolean);
    if (ette.length) { const ll = loik(`Palun täitke enne vestlust ${ette.join(' ja ')} ning võtke kaasa.`, 16, y, 146, 3.6); k += ll.svg; y += ll.h + 1; }
    const kt = 'Kui aeg ei sobi, andke palun teada' + (o.kontakt ? ': ' + o.kontakt : '.');
    const lk = loik(kt, 16, y, 146, 3.6); k += lk.svg; y += lk.h + 2;
    const allk = [o.opetaja, o.lasteaed].filter(Boolean).join(', ');
    k += tekst(allk ? 'Ootame teid! ' + allk : 'Ootame teid!', 16, Math.max(y + 4, oy + 132), 3.8, { bold: true, color: GREEN, cls: 'c' });
    return k;
  }
  function kutseLehed(o, nimed) {
    const lehed = [];
    for (let i = 0; i < nimed.length; i += 2) {
      const a = nimed[i], b = nimed[i + 1];
      const keha = kutsePool(o, a, 0) + `<line x1="4" y1="148.5" x2="206" y2="148.5" stroke="${GREY}" stroke-width="0.3" stroke-dasharray="2 1.5"/>` + tekst('✂', 6, 147.4, 4, { color: GREY }) + kutsePool(o, b || '', 148.5);
      lehed.push({ svg: `<svg class="leht${o.mv ? ' bw' : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm"><rect width="210" height="297" fill="#fff"/>${keha}</svg>`, silt: 'Kutse' + [a, b].filter(x => x).map(x => ' – ' + x).join('') });
    }
    return lehed;
  }

  const lasteNimed = (o) => { const nimed = o.nimed.split('\n').map(x => x.trim()).filter(Boolean); return nimed.length ? nimed : Array(Math.max(1, Math.min(40, o.koopiad | 0))).fill(''); };
  const lapsi = (o) => lasteNimed(o).length;
  function koosta(o) {
    const lapsed = lasteNimed(o);
    const v = [];
    const lisa = (lehed, silt, liik) => lehed.forEach((svg, i) => v.push({ svg, liik, silt: silt + (lehed.length > 1 ? ` (${i + 1}/${lehed.length})` : '') }));
    const on = (id) => o.lehed.includes(id);
    if (on('kava')) lisa(kavaLeht(o), 'Vestluse kava – õpetajale', 'kava');
    if (on('kutse')) v.push(...kutseLehed(o, lapsed).map(x => ({ ...x, liik: 'kutse' })));
    if (on('vanem')) lapsed.forEach(n => lisa(vanemaLeht(o, n), 'Vanema eelküsimused' + (n ? ' – ' + n : ''), 'vanem'));
    if (on('laps')) lapsed.forEach(n => lisa(lapseLeht(o, n), (kool(o) ? 'Õpilase leht' : 'Lapse leht') + (n ? ' – ' + n : ''), 'laps'));
    if (on('kokkulepe')) lapsed.forEach(n => lisa(kokkuleppeLeht(o, n), (kool(o) ? 'Meie eesmärgid' : 'Meie kokkulepped') + (n ? ' – ' + n : ''), 'kokkulepe'));
    return v;
  }

  // --- Menüü ----------------------------------------------------------------
  const VOTI = 'krapsik-arenguvestlus';
  const vaikimisiKys = (p, v, lyhike) => ['vanem', 'laps'].flatMap(kes => p[kes].filter(q => q.v && sobibV(q, v)).slice(0, lyhike && kes === 'vanem' ? 2 : 99).map(q => `${p.id}.${q.id}`));
  function eel(id, s0) {
    const e = AV_EEL.find(x => x.id === id) || AV_KOOL_EEL.find(x => x.id === id);
    const v = e.vanus && s0.vanus < e.min ? e.vanus : s0.vanus;
    const plokid = e.plokid.filter(pid => sobibV(plokkId(pid), v));
    return { ...s0, eel: id, vanus: v, lehed: [...e.lehed], plokid, kys: plokid.flatMap(pid => vaikimisiKys(plokkId(pid), v, e.lyhike)) };
  }
  const ALG = { vanus: 4, mv: 0, logo: true, ruum: 'tava', lasteaed: '', opetaja: '', koht: '', kestus: '30 minutit', kontakt: '', nimed: '', koopiad: 1, oma: { vanem: [], laps: [] } };
  let s = eel('aasta', ALG);
  try { const m = JSON.parse(localStorage.getItem(VOTI) || 'null'); if (m) s = { ...s, ...m, nimed: '', oma: { vanem: [], laps: [], ...(m.oma || {}) } }; } catch (e) { /* */ }
  if (location.hash === '#kool' && !kool(s)) s = eel('kaasta', { ...s, vanus: 7 });
  else if (location.hash === '#lasteaed' && kool(s)) s = eel('aasta', { ...s, vanus: 4 });
  const avatud = new Set();
  const hoia = () => { try { const { nimed, ...m } = s; localStorage.setItem(VOTI, JSON.stringify(m)); } catch (e) { /* */ } };

  function joonistaMenuu() {
    const nupp = (v, t) => `<button type="button" data-v="${v}" class="${+v === s.vanus ? 'on' : ''}">${t}</button>`;
    $('vanus').innerHTML = `<div class="vgrupp">Lasteaed</div><div class="seg">${Object.entries(VANUSED).map(([v, t]) => nupp(v, t)).join('')}</div><div class="vgrupp">Kool · klass</div><div class="seg klassid">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => nupp(k + 6, k + '.')).join('')}</div>`;
    $('eel').innerHTML = (kool(s) ? AV_KOOL_EEL : AV_EEL).map(e => `<button type="button" data-eel="${e.id}" class="${s.eel === e.id ? 'on' : ''}"><b>${e.nimi}</b><span>${e.kirjeldus}</span></button>`).join('');
    $('lehedValik').innerHTML = lehedV(s.vanus).map(l => `<label class="lv${s.lehed.includes(l.id) ? ' on' : ''}"><input type="checkbox" data-leht="${l.id}" ${s.lehed.includes(l.id) ? 'checked' : ''}><span><b>${l.nimi}</b> <em>${l.kellele}</em><small>${l.kirjeldus}<span class="lkarv" data-lk="${l.id}"></span></small></span></label>`).join('');
    $('plokid').innerHTML = plokidV(s.vanus).map(p => {
      const on = s.plokid.includes(p.id), lahti = avatud.has(p.id);
      const kv = p.vanem.filter(q => sobibV(q, s.vanus)), kl = p.laps.filter(q => sobibV(q, s.vanus));
      const nv = kv.filter(q => s.kys.includes(`${p.id}.${q.id}`)).length, nl = kl.filter(q => s.kys.includes(`${p.id}.${q.id}`)).length;
      const kb = (q, kes) => `<label class="kq"><input type="checkbox" data-k="${p.id}.${q.id}" ${s.kys.includes(`${p.id}.${q.id}`) ? 'checked' : ''}><span>${esc(q.t)}${q.valik ? ` <small>(${q.valik.join(' / ')})</small>` : ''}${kes === 'laps' && q.tyyp ? ` <small>${{ pildid: 'pildid', naod: 'näod', joonista: 'joonistab', raagi: kool(s) && klass(s) > 3 ? 'kirjutab' : 'räägib', kirjuta: 'kirjutab', skaala: q.read ? q.read.length + ' väidet' : '' }[q.tyyp]}</small>` : ''}</span></label>`;
      return `<div class="plokk${on ? ' on' : ''}">
        <div class="prida"><label><input type="checkbox" data-plokk="${p.id}" ${on ? 'checked' : ''}><i style="background:${p.varv}"></i><span>${p.nimi}<small>${on ? `${nv} küsimust vanemale · ${nl} ${kool(s) ? 'õpilasele' : 'lapsele'}` : `${kv.length + kl.length} küsimust`}</small></span></label>
        <button type="button" class="pava" data-ava="${p.id}" aria-expanded="${lahti}">${lahti ? 'Sulge' : '✏️ Küsimused'} <span class="nool${lahti ? ' lahti' : ''}">▸</span></button></div>
        ${lahti ? `<div class="kys"><div class="kpeal">Vanemale</div>${kv.map(q => kb(q, 'vanem')).join('')}${kl.length ? `<div class="kpeal">${kool(s) ? 'Õpilasele' : 'Lapsele'}</div>${kl.map(q => kb(q, 'laps')).join('')}` : ''}</div>` : ''}
      </div>`;
    }).join('');
    $('omaList').innerHTML = ['vanem', 'laps'].flatMap(kes => s.oma[kes].map((t, i) => `<button type="button" data-oma="${kes}|${i}" title="Eemalda">${kes === 'vanem' ? 'Vanemale' : kool(s) ? 'Õpilasele' : 'Lapsele'}: ${esc(t)} <i>✕</i></button>`)).join('');
    $('varv').querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.v === s.mv));
    $('ruum').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === s.ruum));
    $('logoValik').hidden = kool(s); $('koolHint').hidden = !kool(s); document.body.classList.toggle('koolis', kool(s));
    $('logo').querySelectorAll('button').forEach(b => b.classList.toggle('on', (b.dataset.v === '1') === (s.logo !== false)));
    $('lasteaed').placeholder = kool(s) ? 'Kool ja klass, nt Tamme Kool, 5.b' : 'Lasteaed ja rühm, nt Mesimummu rühm';
    $('opetaja').placeholder = kool(s) ? 'Klassijuhataja nimi' : 'Õpetaja(d) nimi';
    $('lasteKpeal').textContent = kool(s) ? 'Õpilased' : 'Lapsed';
    $('omaKes').querySelector('[data-k=laps]').textContent = kool(s) ? 'Õpilasele' : 'Lapsele';
    $('kutseVali').hidden = !s.lehed.includes('kutse');
    for (const id of ['lasteaed', 'opetaja', 'koht', 'kestus', 'kontakt', 'koopiad']) if (document.activeElement !== $(id)) $(id).value = s[id];
    $('koopiadRida').hidden = !!s.nimed.trim();
  }

  let taimer = 0;
  function eelvaade() {
    hoia();
    const v = s.lehed.length ? koosta(s) : [];
    $('count').textContent = v.length === 1 ? '1 leht' : `${v.length} lehte`;
    $('prindi').disabled = !v.length;
    $('mobiil').textContent = v.length ? `${v.length} lehte · vaata ja prindi ↓` : 'Vali vähemalt üks leht';
    for (const el of document.querySelectorAll('[data-lk]')) { const n = v.filter(x => x.liik === el.dataset.lk).length / (el.dataset.lk === 'kava' ? 1 : el.dataset.lk === 'kutse' ? 1 : lapsi(s)); el.textContent = s.lehed.includes(el.dataset.lk) && n ? (el.dataset.lk === 'kutse' ? ` · kokku ${n} A4` : ` · ${n === 1 ? '1 lehekülg' : Math.round(n) + ' lehekülge'}${el.dataset.lk === 'kava' ? '' : (kool(s) ? ' õpilase kohta' : ' lapse kohta')}`) : ''; }
    $('lehed').innerHTML = v.length ? v.map(l => `<figure>${l.svg}<figcaption>${esc(l.silt)}</figcaption></figure>`).join('') : '<div class="empty">Vali vasakul, milliseid lehti teha.</div>';
  }
  function uuenda(kohe) { joonistaMenuu(); clearTimeout(taimer); if (kohe) eelvaade(); else taimer = setTimeout(eelvaade, 150); }

  document.querySelector('.panel').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.v && b.closest('#vanus')) {
      const oli = kool(s); s.vanus = +b.dataset.v;
      if (oli !== kool(s)) { s = eel(kool(s) ? 'kaasta' : 'aasta', s); avatud.clear(); }
      else s.plokid = s.plokid.filter(id => sobibV(plokkId(id), s.vanus));
      uuenda();
    }
    else if (b.dataset.v && b.parentElement.id === 'logo') { s.logo = b.dataset.v === '1'; uuenda(); }
    else if (b.dataset.v && b.parentElement.id === 'varv') { s.mv = +b.dataset.v; uuenda(); }
    else if (b.dataset.v && b.parentElement.id === 'ruum') { s.ruum = b.dataset.v; uuenda(); }
    else if (b.dataset.eel) { s = eel(b.dataset.eel, s); uuenda(); }
    else if (b.dataset.ava) { avatud.has(b.dataset.ava) ? avatud.delete(b.dataset.ava) : avatud.add(b.dataset.ava); joonistaMenuu(); }
    else if (b.dataset.oma) { const [kes, i] = b.dataset.oma.split('|'); s.oma[kes].splice(+i, 1); uuenda(); }
    else if (b.id === 'omaLisa') lisaOma();
    else if (b.id === 'lahtesta') { s = eel('aasta', { ...ALG, lasteaed: s.lasteaed, opetaja: s.opetaja, kontakt: s.kontakt }); $('nimed').value = ''; avatud.clear(); uuenda(); }
  });
  document.querySelector('.panel').addEventListener('change', (e) => {
    const c = e.target;
    if (c.dataset.leht) { s.lehed = c.checked ? AV_LEHED.map(l => l.id).filter(id => id === c.dataset.leht || s.lehed.includes(id)) : s.lehed.filter(x => x !== c.dataset.leht); s.eel = ''; uuenda(); }
    else if (c.dataset.plokk) {
      const p = plokkId(c.dataset.plokk);
      if (c.checked) { s.plokid = koikPlokid(s.vanus).map(x => x.id).filter(id => id === p.id || s.plokid.includes(id)); if (!s.kys.some(k => k.startsWith(p.id + '.'))) s.kys = [...s.kys, ...vaikimisiKys(p, s.vanus)]; }
      else s.plokid = s.plokid.filter(x => x !== p.id);
      s.eel = ''; uuenda();
    } else if (c.dataset.k) {
      const pid = c.dataset.k.split('.')[0];
      s.kys = c.checked ? [...s.kys, c.dataset.k] : s.kys.filter(x => x !== c.dataset.k);
      if (c.checked && !s.plokid.includes(pid)) s.plokid = koikPlokid(s.vanus).map(x => x.id).filter(id => id === pid || s.plokid.includes(id));
      s.eel = ''; uuenda();
    }
  });
  for (const id of ['lasteaed', 'opetaja', 'koht', 'kestus', 'kontakt', 'nimed', 'koopiad']) $(id).addEventListener('input', () => { s[id] = id === 'koopiad' ? Math.max(1, Math.min(40, +$(id).value || 1)) : $(id).value; uuenda(); });
  function lisaOma() {
    const t = $('omaT').value.trim();
    if (!t) return;
    const kes = $('omaKes').querySelector('.on').dataset.k;
    s.oma[kes] = [...s.oma[kes], t]; $('omaT').value = ''; uuenda();
  }
  $('omaT').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); lisaOma(); } });
  $('omaKes').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $('omaKes').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); });
  $('prindi').onclick = () => window.print();

  Promise.all([document.fonts.load('400 10px KK'), document.fonts.load('700 10px KK')]).finally(() => uuenda(true));
})();
