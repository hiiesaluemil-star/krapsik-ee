'use strict';
// Krapsiku päevakava ja hommikuring (31.12.2026): päevakava kaardid ja riba, kapisildid,
// hommikuringi tahvel koos kaartidega, liisusalmid, sõrmemängud ja hommikuringi küsimused.
// Vajab: rm-joonis.js, rm-pildid.js, rm-mangud.js.

const PAEVA = {
  hommikuring: { pilt: 'hring', t: 'HOMMIKURING' },
  hommikusook: { pilt: 'kauss', t: 'HOMMIKUSÖÖK' },
  katepesu: { pilt: 'kraan', t: 'KÄTEPESU' },
  wc: { pilt: 'wc', t: 'WC' },
  oppimine: { pilt: 'pliiats', t: 'ÕPPIMINE' },
  manguaeg: { pilt: 'klotsid', t: 'MÄNGUAEG' },
  meisterdamine: { pilt: 'kaarid', t: 'MEISTERDAMINE' },
  kunst: { pilt: 'palett', t: 'KUNST' },
  muusika: { pilt: 'noot', t: 'MUUSIKA' },
  liikumine: { pilt: 'pall', t: 'LIIKUMINE' },
  riietumine: { pilt: 'jope', t: 'RIIETUMINE' },
  oue: { pilt: 'kiik', t: 'ÕUE' },
  louna: { pilt: 'louna', t: 'LÕUNASÖÖK' },
  hambad: { pilt: 'hambahari', t: 'HAMMASTE PESU' },
  ettelugemine: { pilt: 'raamat', t: 'ETTELUGEMINE' },
  uni: { pilt: 'voodi', t: 'UNEAEG' },
  oode: { pilt: 'tass', t: 'OODE' },
  koristamine: { pilt: 'kast', t: 'KORISTAMINE' },
  sunnipaev: { pilt: 'tort', t: 'SÜNNIPÄEV' },
  koju: { pilt: 'maja', t: 'KOJU' },
};
const PAEVA_ALG = ['hommikuring', 'hommikusook', 'oppimine', 'riietumine', 'oue', 'louna', 'uni', 'oode', 'manguaeg', 'koju'];

/** Pildikaart: kujunduse raam, pilt ja sõna all. */
/** Ühine kirja suurus: kõik sõnad mahuvad laiusesse [w], kõige suurem [max]. */
const uhineSuurus = (tekstid, w, max) => Math.min(max, ...tekstid.map(t => max * w / Math.max(0.1, laius(t, max, true))));
function pildiKaart(k, t, x, y, w, h, o, i, { sona = true, sz = 0 } = {}) {
  const ka = kaart(x, y, w, h, o.kuj, i), b = ka.sisu;
  const th = sona ? Math.min(b.h * 0.17, 9) : 0;
  const ps = Math.min(b.w * 0.8, (b.h - th * 1.5) * 0.9);
  let s = ka.alla + stiilPilt(k, b.x + b.w / 2 - ps / 2, b.y + (b.h - th * 1.45 - ps) / 2 + b.h * 0.02, ps, o.stiil);
  if (sona) s += sz ? tekst(t, b.x + b.w / 2, b.y + b.h - th * 0.45, Math.min(sz, th), { bold: true, anchor: 'middle' }) : mahuTekst(t, b.x + b.w / 2, b.y + b.h - th * 0.45, b.w * 0.74, th, { bold: true });
  return s + ka.peale;
}

// --- Päevakava ------------------------------------------------------------------------------
const PK_SUURUS = { suur: [95, 80], kesk: [63, 60], vaike: [47.5, 47] };
function kava(o) {
  const sd = o.sd, keys = (sd.tegevused || []).filter(k => PAEVA[k]), lehed = [];
  if (!keys.length) return { lehed, teade: 'Vali vähemalt üks tegevus.' };
  if (sd.vorm !== 'riba') {
    const [cw, ch] = PK_SUURUS[sd.suurus] || PK_SUURUS.kesk;
    const iw = (cw - 3) * (o.kuj === 'puhas' ? 1 : 0.82) * 0.74, sz = uhineSuurus(keys.map(k => PAEVA[k].t), iw, 9);
    const kaardid = keys.map((k, i) => ({ joonista: (x, y, w, h) => pildiKaart(PAEVA[k].pilt, PAEVA[k].t, x, y, w, h, o, i, { sz }) }));
    loikeLehed(kaardid, cw, ch, 262).forEach(l => lehed.push({ svg: mLeht(o, { pealkiri: 'Päevakava kaardid', loika: true, juhend: l.nr === 0 ? 'Lõika kaardid välja ja kinnita need seinale päeva järjekorras. Kui tegevus on tehtud, keera kaart ümber või tõsta „Valmis“ kasti. Kilega kaetud kaardid kestavad kaua.' : '' }, l.keha), silt: 'Päevakava kaardid' }));
  }
  if (sd.vorm !== 'kaardid') {
    const n = keys.length, y0 = 42, H = 218, rh = Math.min(30, H / n), ps = rh * 0.82;
    let k = '';
    keys.forEach((key, i) => {
      const y = y0 + i * rh, c = kujVarv(o.kuj, i);
      k += `<rect x="12" y="${f2(y + 1)}" width="186" height="${f2(rh - 2)}" rx="${f2(Math.min(4, rh * 0.18))}" fill="${o.kuj === 'puhas' ? '#fff' : kujHele(o.kuj, i)}" class="p cs" stroke="${c}" stroke-width="0.5"/>`;
      k += `<circle cx="${f2(21)}" cy="${f2(y + rh / 2)}" r="${f2(Math.min(5.2, rh * 0.3))}" fill="#fff" stroke="${c}" stroke-width="0.6" class="cs"/>` + tekst(String(i + 1), 21, y + rh / 2 + Math.min(5.2, rh * 0.3) * 0.45, Math.min(5.6, rh * 0.32), { bold: true, anchor: 'middle', color: c, cls: 'c' });
      k += `<rect x="31" y="${f2(y + (rh - ps) / 2)}" width="${f2(ps)}" height="${f2(ps)}" rx="2" fill="#fff"/>` + stiilPilt(PAEVA[key].pilt, 31 + ps * 0.06, y + (rh - ps) / 2 + ps * 0.06, ps * 0.88, o.stiil);
      k += tekst(PAEVA[key].t, 37 + ps, y + rh / 2 + Math.min(7, rh * 0.3) * 0.36, Math.min(7, rh * 0.3, 7 * 100 / Math.max(1, laius(PAEVA[key].t, 7, true))), { bold: true });
      if (sd.kell) {
        k += tekst('KELL', 150, y + rh / 2 + 1.3, 3.4, { bold: true, color: GREY });
        k += joon(160, y + rh / 2 + 2, 192, y + rh / 2 + 2, GREY, 0.4);
      }
    });
    lehed.push({ svg: mLeht(o, { pealkiri: sd.pealkiri ? sd.pealkiri : 'Meie päev', juhend: 'Riputa leht laste silmade kõrgusele. Hommikuringis vaadake koos, mis täna ees ootab. Kellaaja võib ise juurde kirjutada.' }, k), silt: 'Päevakava leht' });
  }
  return { lehed, teade: '' };
}

// --- Kapisildid -------------------------------------------------------------------------------
const SILT_SUURUS = { suur: [95, 60], kesk: [63, 42], vaike: [47.5, 32] };
function sildid(o) {
  const sd = o.sd, r = rng(o.seed), [cw, ch] = SILT_SUURUS[sd.suurus] || SILT_SUURUS.suur;
  const perLeht = Math.floor(190 / cw) * Math.floor(263 / ch);
  const nimed = o.nimed.length ? o.nimed : Array.from({ length: perLeht }, () => '');
  const pildid = shuffle(r, o.pool);
  let teade = '';
  if (sd.pilt && nimed.length > pildid.length) teade = `Pilte on ${pildid.length}, silte ${nimed.length}: mõni pilt kordub. Lisa pildipakke, et igal lapsel oleks oma pilt.`;
  const kaardid = nimed.map((nimi, i) => ({ joonista: (x, y, w, h) => {
    const ka = kaart(x, y, w, h, o.kuj, i), b = ka.sisu, nt = sd.tahed === 'suured' ? nimi.toLocaleUpperCase('et') : nimi;
    let s = ka.alla;
    const ps = sd.pilt ? Math.min(b.h * 0.86, b.w * 0.38) : 0;
    if (sd.pilt && pildid.length) s += stiilPilt(pildid[i % pildid.length], b.x + b.w * 0.04, b.y + (b.h - ps) / 2, ps, o.stiil);
    const tx = b.x + (sd.pilt ? b.w * 0.06 + ps : 0), tw = b.x + b.w - tx;
    if (nt) {
      const max = Math.min(b.h * 0.34, 16), yks = Math.min(max, max * tw * 0.88 / Math.max(0.1, laius(nt, max, true)));
      const osad = nt.split(/(?<=[ -])/);
      if (yks < max * 0.62 && osad.length > 1) {
        let best = 1, bd = 1e9; for (let q = 1; q < osad.length; q++) { const d = Math.abs(osad.slice(0, q).join('').length - osad.slice(q).join('').length); if (d < bd) { bd = d; best = q; } }
        const r1 = osad.slice(0, best).join('').trim(), r2 = osad.slice(best).join('').trim();
        const sz2 = Math.min(max * 0.8, ...[r1, r2].map(q => max * tw * 0.88 / Math.max(0.1, laius(q, max, true))));
        s += tekst(r1, tx + tw / 2, b.y + b.h / 2 - sz2 * 0.22, sz2, { bold: true, anchor: 'middle' }) + tekst(r2, tx + tw / 2, b.y + b.h / 2 + sz2 * 0.9, sz2, { bold: true, anchor: 'middle' });
      } else s += tekst(nt, tx + tw / 2, b.y + b.h / 2 + yks * 0.36, yks, { bold: true, anchor: 'middle' });
    }
    else s += joon(tx + tw * 0.08, b.y + b.h * 0.66, tx + tw * 0.92, b.y + b.h * 0.66, GREY, 0.4);
    return s + ka.peale;
  } }));
  const lehed = loikeLehed(kaardid, cw, ch, 280).map(l => ({ svg: mLeht(o, { pealkiri: 'Nimesildid', alam: { suur: 'kapile', kesk: 'riiulile', vaike: 'konksule' }[sd.suurus] || '', loika: true }, l.keha), silt: 'Nimesildid' }));
  return { lehed, teade };
}

// --- Hommikuringi tahvel ja kaardid -------------------------------------------------------------
const PAEVATAHT = ['E', 'T', 'K', 'N', 'R', 'L', 'P'];
function ribaKaart(x, y, w, h, c, sisu, o) {
  return `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="3.5" fill="${o.stiil === 'varvi' ? '#fff' : hele(c, 0.7)}" class="p cs" stroke="${c}" stroke-width="0.8"/>` + sisu;
}
function paevaKaart(i, x, y, w, h, o) {
  const c = NADAL_VARV[i];
  return ribaKaart(x, y, w, h, c, `<circle cx="${f2(x + h / 2)}" cy="${f2(y + h / 2)}" r="${f2(h * 0.36)}" fill="#fff" stroke="${INK}" stroke-width="0.5"/>` +
    tekst(PAEVATAHT[i], x + h / 2, y + h / 2 + h * 0.15, h * 0.42, { bold: true, anchor: 'middle' }) +
    mahuTekst(NADALAPAEVAD[i], x + h + (w - h) / 2 - 2, y + h / 2 + h * 0.13, w - h - 8, h * 0.36, { bold: true }), o);
}
function kuuKaart(i, x, y, w, h, o) {
  const c = ['#90CAF9', '#B3E5FC', '#A5D6A7', '#C5E1A5', '#FFF59D', '#FFE082', '#FFCC80', '#FFAB91', '#BCAAA4', '#FFB74D', '#B0BEC5', '#9FA8DA'][i];
  const ps = h * 0.84;
  return ribaKaart(x, y, w, h, c, `<rect x="${f2(x + 2)}" y="${f2(y + (h - ps) / 2)}" width="${f2(ps)}" height="${f2(ps)}" rx="2.5" fill="#fff"/>` + (PILDID[KUU_PILT[i]] ? stiilPilt(KUU_PILT[i], x + 2 + ps * 0.08, y + (h - ps) / 2 + ps * 0.08, ps * 0.84, o.stiil) : '') +
    mahuTekst(KUUNIMED[i], x + ps + 2 + (w - ps - 2) / 2, y + h / 2 + h * 0.13, w - ps - 10, h * 0.36, { bold: true }), o);
}
function kpKaart(n, x, y, w, h, o, i) {
  const ka = kaart(x, y, w, h, o.kuj, i);
  return ka.alla + tekst(String(n), x + w / 2, y + h / 2 + h * 0.2, h * 0.52, { bold: true, anchor: 'middle' }) + ka.peale;
}
function vaikeKaart(it, x, y, w, h, o, i) {
  if (it.aa !== undefined) {
    const ka = kaart(x, y, w, h, o.kuj, i), b = ka.sisu, th = Math.min(b.h * 0.17, it.sz || 99), ps = (b.h - Math.min(b.h * 0.17, 9) * 1.5) * 0.92;
    let pic = aastaajaPilt(it.aa, b.x + b.w / 2 - ps / 2, b.y + b.h * 0.03, ps);
    if (o.stiil === 'varvi') pic = pic.replace(/class="(p|w)" fill="[^"]*"/g, 'class="$1" fill="#fff"');
    return ka.alla + pic + mahuTekst(it.t, b.x + b.w / 2, b.y + b.h - Math.min(b.h * 0.17, 9) * 0.45, b.w * 0.74, th, { bold: true }) + ka.peale;
  }
  return pildiKaart(it.k, it.t, x, y, w, h, o, i, { sz: it.sz });
}
function ringiTahvel(o) {
  const c = kujVarv(o.kuj, 0), bg = o.kuj === 'puhas' ? '#F6F8F7' : kujHele(o.kuj, 0);
  const pesa = (x, y, w, h, silt) => `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="4" fill="#fff" stroke="${c}" stroke-width="0.6" stroke-dasharray="2 1.4" class="cs"/>` +
    tekst(silt, x + w / 2, y + h / 2 + 1.2, 3.2, { bold: true, anchor: 'middle', color: HALL2 });
  const pk = (t, x, y) => tekst(t, x, y, 4.4, { bold: true, color: c, cls: 'c', spacing: 0.4 });
  let k = `<rect x="10" y="40" width="190" height="222" rx="6" fill="${bg}" class="p" stroke="${c}" stroke-width="0.8"/>`;
  k += tegelane(o.teg, o.ri, 16, 45, 38) + tekst('TÄNA ON', 58, 71, 17, { bold: true });
  // Pesad on kaartidest 3–4 mm suuremad. Vasak veerg x 22, parem x 141.
  const L = 22, P = 141;
  k += pk('NÄDALAPÄEV', L, 97) + pesa(L, 100, 94, 32, 'nädalapäev');
  k += pk('KUUPÄEV', P, 97) + pesa(P, 99, 34, 34, '1–31');
  k += pk('KUU', L, 147) + pesa(L, 150, 94, 32, 'kuu');
  k += pk('AASTAAEG', P, 147) + pesa(P, 150, 48, 48, 'aastaaeg');
  k += pk('ILM', L, 203) + pesa(L, 206, 48, 48, 'ilm') + pesa(L + 52, 206, 48, 48, 'ilm');
  k += pk('MEIE TUJU', P, 203) + pesa(P, 206, 48, 48, 'tuju');
  return k;
}
function kohalTahvel(o) {
  const c = kujVarv(o.kuj, 0);
  let k = '';
  [['LASTEAIAS', 'hring', 10], ['KODUS', 'maja', 107]].forEach(([t, p, x], i) => {
    const cc = kujVarv(o.kuj, i);
    k += `<rect x="${x}" y="40" width="93" height="222" rx="6" fill="${o.kuj === 'puhas' ? '#F6F8F7' : kujHele(o.kuj, i)}" class="p cs" stroke="${cc}" stroke-width="0.8"/>`;
    k += `<rect x="${x + 6}" y="46" width="30" height="30" rx="4" fill="#fff"/>` + stiilPilt(p, x + 7.5, 47.5, 27, o.stiil);
    k += tekst(t, x + 41, 66, 8, { bold: true });
    for (let r = 0; r < 8; r++) k += `<rect x="${x + 6}" y="${f2(82 + r * 22)}" width="81" height="19" rx="3" fill="#fff" stroke="${cc}" stroke-width="0.4" stroke-dasharray="1.6 1.2" class="cs"/>`;
  });
  return k;
}
const RING_OSAD = [['tahvel', 'Tahvel „Täna on“'], ['nadal', 'Nädalapäevad'], ['kuud', 'Kuud'], ['kuupaevad', 'Kuupäevad 1–31'], ['ilm', 'Ilm'], ['aastaajad', 'Aastaajad'], ['tunded', 'Tunded'], ['kohal', 'Kes on täna lasteaias?']];
function ring(o) {
  const sd = o.sd, osad = sd.osad || [], lehed = [];
  const lisa = (svg, silt) => lehed.push({ svg, silt });
  if (osad.includes('tahvel')) lisa(mLeht(o, { pealkiri: 'Hommikuringi tahvel', juhend: 'Kinnita tahvel seinale (kilega kaetult kestab kauem). Igal hommikul paneb üks laps õige kaardi oma kohale: liimipunkt, takjas või teip. Kaardid on järgmistel lehtedel.' }, ringiTahvel(o)), 'Tahvel „Täna on“');
  if (osad.includes('nadal') || osad.includes('kuud')) {
    let k = '', y = 18;
    if (osad.includes('nadal')) {
      k += tekst('NÄDALAPÄEVAD', 12, y + 4, 3.4, { bold: true, color: GREY, spacing: 0.3 }); y += 8;
      for (let i = 0; i < 7; i++) { const x = 12 + (i % 2) * 95, yy = y + Math.floor(i / 2) * 32; k += paevaKaart(i, x, yy, 90, 28, o); }
      y += 4 * 32 + 6;
      k += tekst('EILE, TÄNA, HOMME', 12, y + 4, 3.4, { bold: true, color: GREY, spacing: 0.3 }); y += 8;
      ['EILE OLI', 'TÄNA ON', 'HOMME ON'].forEach((t, i) => { const x = 12 + (i % 2) * 95, yy = y + Math.floor(i / 2) * 32; k += ribaKaart(x, yy, 90, 28, ['#B0BEC5', '#81C784', '#90CAF9'][i], mahuTekst(t, x + 45, yy + 17.6, 80, 10, { bold: true }), o); });
      y += 2 * 32 + 6;
    }
    if (osad.includes('kuud')) {
      if (y + 6 * 32 + 8 > 280) { lisa(mLeht(o, { pealkiri: 'Hommikuringi kaardid', alam: 'nädalapäevad', loika: true }, k), 'Nädalapäevad'); k = ''; y = 18; }
      k += tekst('KUUD', 12, y + 4, 3.4, { bold: true, color: GREY, spacing: 0.3 }); y += 8;
      for (let i = 0; i < 12; i++) { const x = 12 + (i % 2) * 95, yy = y + Math.floor(i / 2) * 32; k += kuuKaart(i, x, yy, 90, 28, o); }
    }
    if (k) lisa(mLeht(o, { pealkiri: 'Hommikuringi kaardid', alam: osad.includes('kuud') ? 'kuud' : 'nädalapäevad', loika: true }, k), osad.includes('kuud') ? 'Kuud' : 'Nädalapäevad');
  }
  if (osad.includes('kuupaevad')) {
    const kaardid = Array.from({ length: 31 }, (_, i) => ({ joonista: (x, y, w, h) => kpKaart(i + 1, x, y, w, h, o, i) }));
    loikeLehed(kaardid, 31.6, 31.6, 280).forEach(l => lisa(mLeht(o, { pealkiri: 'Hommikuringi kaardid', alam: 'kuupäevad', loika: true }, l.keha), 'Kuupäevad 1–31'));
  }
  const vaiksed = [];
  if (osad.includes('ilm')) for (const k of ILMAD) if (PILDID[k]) vaiksed.push({ k, t: ILMA_NIMI[k], g: 'ilm' });
  if (osad.includes('aastaajad')) AASTAAJAD_RM.forEach((a, i) => vaiksed.push({ aa: i, t: a.nimi, g: 'aa' }));
  if (osad.includes('tunded')) for (const k of TUNDED_RM) vaiksed.push({ k, t: TUNDE_NIMI[k], g: 'tunne' });
  if (vaiksed.length) {
    const iw = 44.5 * (o.kuj === 'puhas' ? 1 : 0.82) * 0.74;
    { const sz = uhineSuurus(vaiksed.map(v => v.t), iw, 7); vaiksed.forEach(v => { v.sz = sz; }); }
    const kaardid = vaiksed.map((it, i) => ({ joonista: (x, y, w, h) => vaikeKaart(it, x, y, w, h, o, i) }));
    loikeLehed(kaardid, 47.5, 47.5, 280).forEach(l => lisa(mLeht(o, { pealkiri: 'Hommikuringi kaardid', alam: ['ilm', 'aastaajad', 'tunded'].filter(x => osad.includes(x)).join(', '), loika: true }, l.keha), 'Ilm, aastaajad, tunded'));
  }
  if (osad.includes('kohal')) {
    lisa(mLeht(o, { pealkiri: 'Kes on täna lasteaias?', juhend: 'Hommikul tõstab iga laps oma nimekaardi „Lasteaias“ poolele. Loendame koos: mitu last on täna siin, mitu kodus?' }, kohalTahvel(o)), 'Kes on täna lasteaias?');
    const nimed = o.nimed.length ? o.nimed : Array.from({ length: Math.min(40, o.mangijad) }, () => '');
    const pildid = shuffle(rng(o.seed), Object.values(PAKID).flatMap(p => p.pildid).filter((k, i, a) => a.indexOf(k) === i && !['vihm', 'lumehelves', 'pilv'].includes(k)));
    const kaardid = nimed.map((nimi, i) => ({ joonista: (x, y, w, h) => {
      const ka = kaart(x, y, w, h, o.kuj, i), b = ka.sisu, ps = b.h * 0.9;
      return ka.alla + stiilPilt(pildid[i % pildid.length], b.x + 1, b.y + (b.h - ps) / 2, ps, o.stiil) +
        (nimi ? mahuTekst(nimi.toLocaleUpperCase('et'), b.x + ps + 2 + (b.w - ps - 2) / 2, b.y + b.h / 2 + 2.2, b.w - ps - 6, 6.4, { bold: true }) : joon(b.x + ps + 4, b.y + b.h * 0.7, b.x + b.w - 3, b.y + b.h * 0.7, GREY, 0.4)) + ka.peale;
    } }));
    loikeLehed(kaardid, 81, 19, 280).forEach(l => lisa(mLeht(o, { pealkiri: 'Nimekaardid', alam: 'kes on täna lasteaias?', loika: true }, l.keha), 'Nimekaardid'));
  }
  return { lehed, teade: osad.length ? '' : 'Vali vähemalt üks osa.' };
}

// --- Liisusalmid, sõrmemängud ja küsimused --------------------------------------------------------
// Kõik salmid on Krapsiku omad (kirjutatud 31.12.2026). Sulgudes olev on tegevus.
const LIISUSALMID = [
  { pilt: 'karu', p: 'KARU JA MESI', r: ['Karu läks metsa,', 'leidis poti mett.', 'Kes selle ära sõi?', 'Sina sõid!'] },
  { pilt: 'orav', p: 'ORAVA KÄBI', r: ['Orav korjas käbisid,', 'peitis need kuuse alla.', 'Üks käbi on kadunud.', 'Kes selle leidis? Sina!'] },
  { pilt: 'hiir', p: 'KASS JA HIIR', r: ['Kass läks hiirt püüdma,', 'hiir pages urgu.', 'Kes on hiir?', 'Sina oled hiir!'] },
  { pilt: 'vihm', p: 'VIHMATILK', r: ['Pilv, pilv, vihmapilv,', 'tilk, tilk, tilk.', 'Kelle nina peale', 'kukkus viimane tilk? Sinu!'] },
  { pilt: 'lumehelves', p: 'LUMEHELVES', r: ['Lumehelves, lumehelves', 'keerles ja keerles.', 'Kelle mütsi peale jäi?', 'Sinu mütsi peale!'] },
  { pilt: 'konn', p: 'KONN', r: ['Konn hüppas kivile,', 'kivilt kõrkjasse,', 'kõrkjast vette – plärts!', 'Kes sai märjaks? Sina!'] },
  { pilt: 'mesilane', p: 'MESILANE', r: ['Summ, summ, mesilane', 'lendab õielt õiele.', 'Kelle juurde ta lendab?', 'Sinu juurde!'] },
  { pilt: 'rong', p: 'RONG', r: ['Tuut, tuut, rong sõidab,', 'vagunid on järel.', 'Kes on vedur?', 'Sina oled vedur!'] },
  { pilt: 'seen', p: 'SIIL LÄKS SEENELE', r: ['Siil läks seenele,', 'seeni oli palju:', 'üks, kaks, kolm, neli, viis.', 'Viies seen oled sina!'] },
  { pilt: 'paike', p: 'PÄIKE', r: ['Päike tõuseb, päike paistab,', 'kõik on rõõmsad, kõik on soojad.', 'Kes täna alustab?', 'Sina alustad!'] },
];
const SORMEMANGUD = [
  { pilt: 'orav', p: 'VIIS ORAVAT', r: [['Viis oravat istus oksal.', 'näita viit sõrme'], ['Üks hüppas kuuse otsa – hopp!', 'peida üks sõrm'], ['Neli oravat istus oksal …', 'korda, kuni sõrmi enam pole'], ['Nüüd on kõik oravad kuuse otsas!', 'käed selja taha']] },
  { pilt: 'kasi', p: 'SÕRMED LÄHEVAD METSA', r: [['Pöial ütleb: „Lähme metsa!“', 'pöial püsti'], ['Nimetissõrm: „Korjame seeni!“', 'nimetissõrm püsti'], ['Keskmine sõrm: „Ja mustikaid!“', 'keskmine sõrm püsti'], ['Sõrmusesõrm: „Ja maasikaid!“', 'sõrmusesõrm püsti'], ['Väike sõrm: „Mina olen väike, mina jään koju!“', 'väike sõrm peitu']] },
  { pilt: 'vihm', p: 'VIHM', r: [['Tip-tip, vihma sajab,', 'koputa sõrmeotstega'], ['sajab kõvemini – plõks, plõks, plõks!', 'koputa kõvemini'], ['Tuleb äike – müristab!', 'trummelda rusikatega'], ['Vihm jääb järele …', 'koputa vaikselt'], ['Päike tuleb välja!', 'tee kätega suur ring']] },
  { pilt: 'siil', p: 'SIIL', r: [['Siil, siil, okkaline,', 'sõrmed harali'], ['tõmbab end kerra – nii!', 'pigista käsi rusikasse'], ['Kui kõik on vaikne,', 'sosista'], ['teeb siil silmad lahti: „Tere!“', 'ava sõrmed']] },
  { pilt: 'lumememm', p: 'LUMEMEMM', r: [['Veereta, veereta suurt palli,', 'tee kätega suuri ringe'], ['veereta keskmist, veereta väikest,', 'tee väiksemaid ringe'], ['pane pallid kokku – üks, kaks, kolm!', 'rusikad üksteise peale'], ['Porgand ninaks – ongi lumememm!', 'näita oma nina']] },
  { pilt: 'mesilane', p: 'MESILANE TARUS', r: [['Kus on mesilane? Taru sees!', 'peida sõrm rusikasse'], ['Üks, kaks, kolm – lendab välja!', 'too sõrm välja'], ['Summ, summ, summ …', 'lenda sõrmega õhus'], ['… ja maandub ninale!', 'puuduta nina']] },
  { pilt: 'roomus', p: 'KÄED VALMIS', r: [['Käed üles, käed alla,', 'tee kaasa'], ['käed põlvedele, käed õlgadele,', 'tee kaasa'], ['käed pea peale, käed kokku – plaks!', 'plaksuta üks kord'], ['Nüüd oleme valmis kuulama.', 'käed sülle']] },
  { pilt: 'paike', p: 'TERE HOMMIKUST', r: [['Tere hommikust, päike!', 'käed üles'], ['Tere hommikust, maa!', 'puuduta maad'], ['Tere hommikust, sõber,', 'lehvita naabrile'], ['hea on sind näha!', 'naerata']] },
];
const KYSIMUSED = [
  'Mis on sinu lemmikloom?', 'Mida sa täna hommikul sõid?', 'Mis teeb sind rõõmsaks?', 'Mis on sinu lemmikvärv?',
  'Kellega sa täna mängida tahad?', 'Mida sulle õues kõige rohkem meeldib teha?', 'Milline ilm sulle meeldib?', 'Mis on sinu lemmiktoit?',
  'Kui sa oleksid loom, siis milline?', 'Mida sa nädalavahetusel tegid?', 'Mis on sinu lemmikmänguasi?', 'Mida sa tahaksid täna õppida?',
  'Mis teeb sind kurvaks? Mis aitab siis?', 'Kuidas saab sõpra aidata?', 'Milline on sinu lemmikraamat?', 'Mis aastaaeg sulle meeldib ja miks?',
  'Mida sa suureks saades teha tahaksid?', 'Mis heli sulle meeldib?', 'Kui sul oleks võlukepp, mida sa teeksid?', 'Kus sa tahaksid reisida?',
  'Mida sa oskad juba ise teha?', 'Mis on sinu kodus kõige toredam koht?', 'Mis puuvili sulle meeldib?', 'Kelle üle sa täna rõõmus oled?',
  'Mida sa unes nägid?', 'Mis on sinu lemmiklaul?', 'Mida sulle meeldib koos perega teha?', 'Mis on täna teisiti kui eile?',
  'Mida sa kardad? Mis aitab julgemaks saada?', 'Mille eest sa täna tänulik oled?',
];
function salmiKaart(it, x, y, w, h, o, i, sorm) {
  const c = kujVarv(o.kuj, i), ka = kaart(x, y, w, h, o.kuj, i, { suur: true }), b = ka.sisu;
  let s = ka.alla;
  const ps = Math.min(b.w * 0.3, 34);
  s += stiilPilt(it.pilt, b.x + b.w - ps - 3, b.y + 3, ps, o.stiil);
  s += tekst(sorm ? 'SÕRMEMÄNG' : 'LIISUSALM', b.x + 5, b.y + 9, 3, { bold: true, color: c, cls: 'c', spacing: 0.4 });
  s += tekst(it.p, b.x + 5, b.y + 17.5, Math.min(6.4, 6.4 * (b.w - ps - 12) / Math.max(1, laius(it.p, 6.4, true))), { bold: true });
  let yy = b.y + Math.max(ps + 8, 30);
  const sz = sorm ? 5 : 5.8, maxW = b.w - 10;
  for (const rida of it.r) {
    const [t, teg] = sorm ? rida : [rida, ''];
    for (const q of murra(t, maxW, sz)) { s += tekst(q, b.x + 5, yy, sz); yy += sz * 1.32; }
    if (teg) { for (const q of murra('(' + teg + ')', maxW, sz * 0.72)) { s += tekst(q, b.x + 5, yy - sz * 0.2, sz * 0.72, { color: GREY }); yy += sz * 0.95; } yy += sz * 0.25; }
  }
  return s + ka.peale;
}
function salmid(o) {
  const sd = o.sd, liik = sd.liik || [], lehed = [];
  if (liik.includes('liisu')) loikeLehed(LIISUSALMID.map((it, i) => ({ joonista: (x, y, w, h) => salmiKaart(it, x, y, w, h, o, i, false) })), 95, 87, 280)
    .forEach(l => lehed.push({ svg: mLeht(o, { pealkiri: 'Liisusalmid', loika: true }, l.keha), silt: 'Liisusalmid' }));
  if (liik.includes('sorme')) loikeLehed(SORMEMANGUD.map((it, i) => ({ joonista: (x, y, w, h) => salmiKaart(it, x, y, w, h, o, i + 3, true) })), 95, 130, 280)
    .forEach(l => lehed.push({ svg: mLeht(o, { pealkiri: 'Sõrmemängud', loika: true }, l.keha), silt: 'Sõrmemängud' }));
  if (liik.includes('kysimused')) {
    const kk = KYSIMUSED.map((q, i) => ({ joonista: (x, y, w, h) => {
      const ka = kaart(x, y, w, h, o.kuj, i), b = ka.sisu, sz = 4.4, rr = murra(q, b.w - 8, sz, true).slice(0, 3);
      let s = ka.alla;
      const y0 = b.y + b.h / 2 - (rr.length - 1) * sz * 0.65 + sz * 0.35;
      rr.forEach((r, j) => { s += tekst(r, b.x + b.w / 2, y0 + j * sz * 1.3, sz, { bold: true, anchor: 'middle' }); });
      return s + ka.peale;
    } }));
    loikeLehed(kk, 63, 42, 262).forEach(l => lehed.push({ svg: mLeht(o, { pealkiri: 'Hommikuringi küsimused', loika: true, juhend: l.nr === 0 ? 'Pane kaardid karpi. Igal hommikul tõmbab üks laps kaardi ja kõik, kes tahavad, vastavad. Vastata ei pea, kuulata võib ka.' : '' }, l.keha), silt: 'Hommikuringi küsimused' }));
  }
  return { lehed, teade: liik.length ? '' : 'Vali vähemalt üks.' };
}

const KAVA_MIK = {
  kava: () => `${ruut(4, 2, 32, 36, '#fff', '#47766F', 3)}${[0, 1, 2].map(i => `<circle cx="10" cy="${10 + i * 10}" r="2.6" fill="#E6F1EA" stroke="#47766F" stroke-width=".8"/>`).join('')}${pilt('kauss', 15, 4, 11, { joon: 5 })}${pilt('kiik', 15, 14, 11, { joon: 5 })}${pilt('voodi', 15, 24, 11, { joon: 5 })}`,
  sildid: () => `${ruut(2, 10, 36, 21, '#FFF0E2', '#E08A4F', 3)}${pilt('lepatriinu', 4.5, 12.5, 16, { joon: 5 })}<line x1="22" y1="22" x2="35" y2="22" stroke="#263633" stroke-width="2.2" stroke-linecap="round"/>`,
  ring: () => `${ruut(2, 3, 36, 34, '#E6F1EA', '#47766F', 4)}<text x="20" y="13" font-size="6.4" font-weight="700" fill="#263633" text-anchor="middle" font-family="KK">TÄNA</text>${ruut(6, 17, 13, 16, '#fff', '#47766F', 2)}<text x="12.5" y="29" font-size="9" font-weight="700" fill="#263633" text-anchor="middle" font-family="KK">5</text>${pilt('paike', 21, 16, 17, { joon: 5 })}`,
  salmid: () => `${ruut(4, 4, 32, 32, '#F3ECFA', '#8E5BB5', 3)}<path d="M10 14H30M10 20H26M10 26H28" stroke="#8E5BB5" stroke-width="1.8" stroke-linecap="round"/>${pilt('kasi', 22, 20, 16, { joon: 5 })}`,
};
const KAVA = {
  kava: { silt: 'KRAPSIKU PÄEVAKAVA', nimi: 'Päevakava', kirj: 'Pildikaardid seinale või leht järjekorraga', ik: KAVA_MIK.kava, tee: kava, pildid: false,
    korjaja: { k: 'tegevused', silt: 'Päeva tegevused (järjekorras)', max: 16, min: 1, nupud: true, kirjed: () => Object.entries(PAEVA).map(([k, t]) => [k, pilt(t.pilt, 4, 4, 92), lauseks(t.t)]),
      info: (n) => `Valitud ${n}. Number näitab järjekorda: vajuta uuesti, et ära võtta, ja vali siis uuesti õigesse kohta.` },
    osad: ['stiil', 'kuj'], komplektid: false, sega: false, naide: 'kiik',
    paber: 'Seinale minevad kaardid kestavad kaua, kui need kilega katta. Paber: A4, suurus 100 %.',
    alg: { tegevused: PAEVA_ALG, vorm: 'kaardid', suurus: 'kesk', kell: true, pealkiri: '' },
    valikud: [
      { k: 'vorm', silt: 'Mida teha', v: [['kaardid', 'Kaardid'], ['riba', 'Üks leht järjekorraga'], ['molemad', 'Mõlemad']] },
      { k: 'suurus', silt: 'Kaardi suurus', v: [['suur', 'Suur'], ['kesk', 'Keskmine'], ['vaike', 'Väike']], nah: (sd) => sd.vorm !== 'riba' },
      { k: 'kell', silt: 'Kellaaja rida', v: [[true, 'Jah'], [false, 'Ei']], nah: (sd) => sd.vorm !== 'kaardid' },
      { k: 'pealkiri', silt: 'Lehe pealkiri (ei pea)', tekst: true, max: 30, ph: 'Meie päev', nah: (sd) => sd.vorm !== 'kaardid' },
    ] },
  sildid: { nimi: 'Nimesildid', kirj: 'Kapile, riiulile ja konksule, igal lapsel oma pilt', ik: KAVA_MIK.sildid, tee: sildid, mangijad: true, nimedetaArv: false,
    pildid: (sd) => !!sd.pilt, osad: ['stiil', 'kuj'], naide: 'lepatriinu',
    nimed: { pealkiri: 'Laste nimed', hint: 'Igaüks saab oma sildi ja oma pildi. Ilma nimedeta tuleb terve leht tühjade siltidega, kuhu saab nime ise kirjutada.', ph: 'Laste nimed, üks nimi reale\nMia\nKarl\nSofia' },
    pildidNote: () => 'Igale lapsele tuleb eri pilt. Pilte peab olema vähemalt nii palju kui lapsi.',
    paber: 'Kilega kaetud sildid kestavad terve aasta. Paber: A4, suurus 100 %.',
    alg: { suurus: 'suur', tahed: 'suured', pilt: true },
    valikud: [
      { k: 'suurus', silt: 'Sildi suurus', v: [['suur', 'Suur (kapp)'], ['kesk', 'Keskmine (riiul)'], ['vaike', 'Väike (konks)']] },
      { k: 'tahed', silt: 'Nimi', v: [['suured', 'TRÜKITÄHTEDEGA'], ['nagu', 'Nagu kirjutasin']] },
      { k: 'pilt', silt: 'Pilt sildil', v: [[true, 'Jah'], [false, 'Ei']] },
    ] },
  ring: { silt: 'KRAPSIKU HOMMIKURING', nimi: 'Hommikuringi tahvel', kirj: 'Täna on: päev, kuupäev, ilm, tuju, kes on siin', ik: KAVA_MIK.ring, tee: ring, pildid: false, mangijad: true,
    tegSilt: '(tahvli nurgas)', naide: 'paike', sega: false,
    nimed: { pealkiri: 'Laste nimed', hint: 'Nimed lähevad kaartidele „Kes on täna lasteaias?“.', arvSilt: 'tühja kaarti', arvEes: 'Nimedeta:', ph: 'Laste nimed, üks nimi reale (ei pea)\nMia\nKarl' },
    paber: 'Tahvel ja kaardid kestavad kaua, kui need kilega katta. Kinnitamiseks sobivad takjapunktid. Paber: A4, suurus 100 %.',
    alg: { osad: ['tahvel', 'nadal', 'kuud', 'kuupaevad', 'ilm', 'aastaajad', 'tunded'] },
    valikud: [{ k: 'osad', silt: 'Mida teha', multi: true, v: RING_OSAD }] },
  salmid: { silt: 'KRAPSIKU HOMMIKURING', nimi: 'Salmid ja küsimused', kirj: 'Liisusalmid, sõrmemängud, päeva küsimused', ik: KAVA_MIK.salmid, tee: salmid, pildid: false,
    osad: ['stiil', 'kuj'], komplektid: false, sega: false, naide: 'orav',
    paber: 'Paber: A4, suurus 100 %.',
    alg: { liik: ['liisu', 'sorme'] },
    valikud: [
      { k: 'liik', silt: 'Mida teha', multi: true, v: [['liisu', 'Liisusalmid (10)'], ['sorme', 'Sõrmemängud (8)'], ['kysimused', 'Hommikuringi küsimused (30)']] },
    ] },
};
