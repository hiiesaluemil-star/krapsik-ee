'use strict';
// Krapsiku mürafoor (31.12.2026). Kui rühm on vaikne, kasvab pilt: õunapuu, tibud, küünlad, lilled jne.
// Mikrofoni heli mõõdetakse ainult selles seadmes, seda ei salvestata ega saadeta kuhugi.
// Kasutavad nii krapsik.ee/murafoor kui ka hommikuringi ekraan: Murafoor.mount(el) ja Murafoor.unmount().
// Vajab: pildid*.js (pilt, kiired, PILDID) ja rm-joonis.js (esc, tegelane).
(() => {
  const VOTI = 'krapsik-murafoor';
  const tana = new Date();
  const PAEV = `${tana.getFullYear()}-${tana.getMonth() + 1}-${tana.getDate()}`;
  const INKC = '#263633';
  let s;
  try { s = JSON.parse(localStorage.getItem(VOTI) || 'null'); } catch (e) { s = null; }
  if (!s) { // varem hoiti mürafoori seadeid hommikuringi ekraani juures
    s = {};
    try {
      const v = JSON.parse(localStorage.getItem('krapsik-hommikuring') || '{}');
      for (const k of ['tundlikkus', 'mrg', 'mrgHeli', 'mrgTekst']) if (v[k] !== undefined) s[k] = v[k];
      if (v.puuSees !== undefined) s.sees = v.puuSees;
      if (v.puuEesmark) s.eesmark = v.puuEesmark;
      if (v.puu) s.kogud = { puu: { n: (v.puu.viljad || []).length, korvid: v.puu.korvid || 0 } };
      if (v.paev === PAEV && v.puuEdu) { s.edu = v.puuEdu; s.paev = PAEV; }
    } catch (e) { /* */ }
  }
  if (s.eesmark && !s.aeg) { s.aeg = s.eesmark; s.arv = 1; } // varem oli ainult üks aeg ühe asja kohta
  delete s.eesmark;
  s = { tundlikkus: 50, mrg: true, mrgHeli: 'kell', mrgTekst: '', sees: true, stseen: 'puu', aeg: 20, arv: 4, tana: 0, edu: 0, paev: PAEV, kogud: {}, ...s };
  if (s.paev !== PAEV) { s.paev = PAEV; s.edu = 0; s.tana = 0; }
  // Õpetaja valib kogu aja ja mitu asja selle ajaga kasvab: üks asi kasvab aeg / arv minutiga.
  const ees = () => s.aeg * 60 / s.arv;
  const kestus = (sek) => { const m = Math.floor(sek / 60), sk = Math.round(sek % 60); return sk ? `${m} min ${sk} s` : `${m} minuti`; };
  const mmss = (sek) => `${Math.floor(sek / 60)}:${String(Math.floor(sek % 60)).padStart(2, '0')}`;
  const hoia = () => { try { localStorage.setItem(VOTI, JSON.stringify(s)); } catch (e) { /* */ } };
  const $ = (id) => document.getElementById(id);
  const r1 = (v) => Math.round(v * 10) / 10;
  const vahe = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));

  // --- Joonistamise abid (kast 400 × 330) ------------------------------------------------------
  const maa = (c, y = 302) => `<path fill="${c}" stroke-width="4" d="M6 ${y}Q200 ${y - 18} 394 ${y}V326H6Z"/>`;
  const paike = (x = 56, y = 52) => `<g class="paike" stroke-width="4">${kiired(x, y, 31, 44, 10)}<circle fill="#ffd54f" cx="${x}" cy="${y}" r="24"/></g>`;
  const PILV = `<g class="pilv" stroke-width="4"><path fill="#cfd8dc" d="M314 76c-16 0-18-22-2-24c2-18 28-22 36-6c14-6 30 6 24 20c14 2 13 22-2 22z"/><path fill="none" stroke="#1e88e5" d="M322 92l-4 9M340 92l-4 9M358 92l-4 9"/></g>`;
  const nihuta = (sisu, x0, y0, k) => `<g transform="translate(50 52) scale(${k}) translate(${-x0} ${-y0})">${sisu}</g>`;
  const taheKuju = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + r1(x + rr * Math.cos(a)) + ' ' + r1(y + rr * Math.sin(a)); } return d + 'Z'; };
  const segaVarv = (a, b, q) => '#' + [0, 2, 4].map(i => Math.round(parseInt(a.substr(1 + i, 2), 16) * (1 - q) + parseInt(b.substr(1 + i, 2), 16) * q).toString(16).padStart(2, '0')).join('');
  const krapsik = (x, y, k, ri = 'ilma') => typeof tegelane === 'function' ? tegelane('krapsik', ri, x, y, k) : '';

  // --- 1. Õunapuu ---
  const PUU_ERI = ['liblikas', 'lind', 'lepatriinu', 'mesilane', 'lill'].filter(k => PILDID[k]);
  const PUU_TEATED = { oun: 'Puule kasvas õun!', liblikas: 'Puule lendas liblikas!', lind: 'Puule lendas lind!', lepatriinu: 'Puule ronis lepatriinu!', mesilane: 'Puule lendas mesilane!', lill: 'Puule puhkes lill!' };
  const VOOV = [[200, 118, 92], [122, 150, 62], [278, 150, 62], [152, 88, 58], [248, 88, 58], [200, 178, 62]];
  const PESAD = (() => {
    const out = [];
    for (let r = 0, y = 54; y <= 226; y += 38, r++) for (let x = 86 + (r % 2) * 21; x <= 316; x += 42) if (VOOV.some(([cx, cy, rr]) => Math.hypot(x - cx, y - cy) < rr - 20)) out.push([x, y]);
    return out.map((p, i) => [p, (i * 37 + 11) % 97]).sort((a, b) => a[1] - b[1]).map(a => a[0]);
  })();
  const viliTyyp = (n) => (n % 6 === 5 && PUU_ERI.length) ? PUU_ERI[Math.floor(n / 6) % PUU_ERI.length] : 'oun';
  const oun = (x, y, r, c = '#e53935') => `<circle fill="${c}" stroke-width="3" cx="${x}" cy="${y}" r="${r1(r)}"/><path fill="none" stroke-width="3" d="M${x} ${r1(y - r + 2)}q1 -6 4 -8"/><path fill="#66bb6a" stroke-width="2.2" d="M${x + 3} ${r1(y - r - 4)}q7 -7 13 -2q-7 6 -13 2z"/><path fill="none" stroke="#fff" stroke-width="2.6" d="M${r1(x - r * 0.55)} ${r1(y - r * 0.1)}q1 -5 5 -6"/>`;
  const vili = (t, x, y, k = 1) => t === 'oun' ? oun(x, y, 13 * k) : pilt(t, x - 18 * k, y - 18 * k, 36 * k, { joon: 3.5 });
  function viliKasvab(t, p, x, y) {
    if (t !== 'oun') return p < 0.5 ? `<circle fill="#fff59d" stroke-width="2" cx="${x}" cy="${y}" r="${r1(3 + p * 12)}"/>` : `<g opacity="${r1(0.4 + 1.2 * (p - 0.5))}">${vili(t, x, y, 0.4 + 1.2 * (p - 0.5))}</g>`;
    if (p < 0.25) return `<circle fill="#7cb342" stroke-width="2.4" cx="${x}" cy="${y}" r="${r1(3 + p * 24)}"/>`;
    if (p < 0.55) { const q = (p - 0.25) / 0.3, d = 4 + 4 * q, r = 3.5 + 3.5 * q; return [0, 72, 144, 216, 288].map(a => `<circle fill="#f8bbd0" stroke-width="2" cx="${r1(x + d * Math.sin(a * Math.PI / 180))}" cy="${r1(y - d * Math.cos(a * Math.PI / 180))}" r="${r1(r)}"/>`).join('') + `<circle fill="#fdd835" stroke-width="2" cx="${x}" cy="${y}" r="${r1(2.5 + q)}"/>`; }
    if (p < 0.85) return oun(x, y, 7 + 5 * (p - 0.55) / 0.3, '#9ccc65');
    const q = (p - 0.85) / 0.15; return oun(x, y, 12 + q, segaVarv('#9ccc65', '#e53935', q));
  }
  const PUU = {
    nimi: 'Õunapuu', max: PESAD.length, voov: true,
    kasvab: 'Puu kasvab.', ootab: 'Puu ootab vaikust.', tais: 'Puu on täis, korjame saagi korvi!',
    teade: (n) => PUU_TEATED[viliTyyp(n)] || PUU_TEATED.oun,
    bg: () => `${paike()}${maa('#9ccc65')}
      <path fill="#8d6e63" stroke-width="4" d="M184 306C190 272 190 238 186 204L168 182L178 175L196 194L199 164L211 164L213 194L231 175L241 183L222 205C218 240 216 274 222 306Z"/>
      <g class="voov">${VOOV.map(([x, y, r]) => `<circle fill="#5cae4f" stroke-width="8" cx="${x}" cy="${y}" r="${r}"/>`).join('')}${VOOV.map(([x, y, r]) => `<circle fill="#5cae4f" stroke="none" cx="${x}" cy="${y}" r="${r}"/>`).join('')}
      <path fill="none" stroke="#3e8e41" stroke-width="4" d="M150 70q12 -8 24 0M238 64q12 -8 24 0M104 150q10 -8 20 0M280 140q10 -8 20 0M196 200q12 -8 24 0"/></g>
      ${krapsik(262, 216, 80)}`,
    ese: (i, n) => vili(viliTyyp(n), ...PESAD[i]),
    kasvav: (p, i, n) => viliKasvab(viliTyyp(n), p, ...PESAD[i]),
    pidu: (n) => viliTyyp(n) === 'oun' ? oun(50, 54, 34) : vili(viliTyyp(n), 50, 50, 2.4),
    korv: (k) => `<g stroke-width="4"><circle fill="#e53935" cx="44" cy="270" r="9"/><circle fill="#e53935" cx="62" cy="266" r="9"/><circle fill="#e53935" cx="80" cy="270" r="9"/><path fill="none" d="M34 276q28 -36 56 0"/><path fill="#c58b4b" d="M26 276h72l-9 28h-54z"/><text x="62" y="297" stroke="none" fill="#fff" font-size="17" font-weight="700" text-anchor="middle" font-family="KK, sans-serif">${k}</text></g>`,
  };

  // --- 2. Tibud: muna koorub ---
  function tibu(x, y, k = 1, d = 1) { // y = keha keskpunkt
    const r = 16 * k, hr = 11 * k, hx = x + 9 * k * d, hy = y - 15 * k, w = r1(2.6 * Math.max(k, 0.75));
    return `<g stroke-width="${w}"><path fill="none" stroke="#f57c00" d="M${r1(x - 5 * k)} ${r1(y + r - 3 * k)}l${r1(-2 * k)} ${r1(9 * k)}M${r1(x + 5 * k)} ${r1(y + r - 3 * k)}l${r1(2 * k)} ${r1(9 * k)}"/>
      <circle fill="#ffd54f" cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"/><ellipse fill="#ffca28" cx="${r1(x - 4 * k * d)}" cy="${r1(y + 3 * k)}" rx="${r1(8 * k)}" ry="${r1(5 * k)}" transform="rotate(${-20 * d} ${r1(x - 4 * k * d)} ${r1(y + 3 * k)})"/>
      <circle fill="#ffd54f" cx="${r1(hx)}" cy="${r1(hy)}" r="${r1(hr)}"/><path fill="#ff8f00" d="M${r1(hx + 9 * k * d)} ${r1(hy - 2 * k)}l${r1(7 * k * d)} ${r1(3 * k)}l${r1(-7 * k * d)} ${r1(3 * k)}z"/>
      <circle fill="${INKC}" stroke="none" cx="${r1(hx + 3 * k * d)}" cy="${r1(hy - 2 * k)}" r="${r1(2 * k)}"/></g>`;
  }
  const MUNA_KOHAD = [[44, 304], [86, 296], [128, 306], [272, 306], [314, 296], [356, 304], [64, 276], [336, 276], [108, 282], [292, 282]];
  const sakid = (x1, x2, y, up) => { let d = '', n = 8; for (let i = 0; i <= n; i++) d += `L${r1(x1 + (x2 - x1) * i / n)} ${y + (i % 2 ? -up : 0)}`; return d; };
  const KOORE_ALL = `M168 246${sakid(168, 232, 246, 9).replace('L168 246', '')} A32 40 0 0 1 168 246Z`;
  const KOORE_YLA = `M168 222 A32 40 0 0 1 232 222${sakid(232, 168, 222, -8).replace('L232 222', '')}Z`;
  function muna(p) {
    const q = vahe(p, 0.3, 0.6);
    let pr = '';
    if (q > 0) { const L = Math.max(1, Math.round(q * 6)); const pts = [[176, 226], [184, 236], [192, 224], [200, 238], [208, 224], [216, 236], [224, 226]].slice(0, L + 1); pr = `<path fill="none" stroke-width="3" d="M${pts.map(a => a.join(' ')).join('L')}"/>`; }
    if (p < 0.6) return `<g class="kiik-muna"><ellipse fill="#fff8e1" stroke-width="4" cx="200" cy="246" rx="32" ry="42"/><circle fill="#ffe0b2" stroke="none" cx="186" cy="262" r="5"/><circle fill="#ffe0b2" stroke="none" cx="214" cy="240" r="4"/>${pr}</g>`;
    if (p < 0.85) { const t = vahe(p, 0.6, 0.85); return `<g transform="rotate(${r1(-14 * t)} 232 222)"><path fill="#fff8e1" stroke-width="4" d="${KOORE_YLA}" transform="translate(0 ${r1(-4 - 8 * t)})"/></g>` + `<circle fill="#ffd54f" stroke-width="3" cx="200" cy="${r1(244 - 10 * t)}" r="15"/><circle fill="${INKC}" stroke="none" cx="194" cy="${r1(240 - 10 * t)}" r="2.4"/><circle fill="${INKC}" stroke="none" cx="206" cy="${r1(240 - 10 * t)}" r="2.4"/><path fill="#ff8f00" stroke-width="2.4" d="M195 ${r1(246 - 10 * t)}l5 6l5 -6z"/>` + `<path fill="#fff8e1" stroke-width="4" d="${KOORE_ALL}"/>`; }
    const t = vahe(p, 0.85, 1);
    return `<path fill="#fff8e1" stroke-width="4" d="${KOORE_YLA}" transform="translate(70 70) rotate(150 200 222)"/>` + tibu(198, r1(236 - 8 * t), 1.25) + `<path fill="#fff8e1" stroke-width="4" d="${KOORE_ALL}"/>`;
  }
  const MUNA = {
    nimi: 'Tibud', max: MUNA_KOHAD.length,
    kasvab: 'Tibu kasvab munas.', ootab: 'Tibu ootab vaikust.', tais: 'Hoov on tibusid täis!', teade: () => 'Tibu koorus munast!',
    bg: () => `${paike()}${maa('#9ccc65')}${krapsik(300, 182, 64)}
      <g stroke-width="4">${[24, 82, 140, 260, 318, 376].map(x => `<path fill="#c8a27a" d="M${x - 7} 222h14v66h-14z"/>`).join('')}<path fill="#c8a27a" d="M10 232h380v10H10zM10 262h380v10H10z"/></g>
      <ellipse fill="#c8955a" stroke-width="4" cx="200" cy="286" rx="66" ry="18"/><path fill="none" stroke="#a5753f" stroke-width="3" d="M150 282l12 -6M176 276l10 4M214 276l12 -4M240 280l12 4"/>`,
    ees: () => `<path fill="#d7a86e" stroke-width="4" d="M134 284Q200 316 266 284Q264 304 200 308Q136 304 134 284Z"/><path fill="none" stroke="#a5753f" stroke-width="3" d="M150 294l14 4M184 300l14 -2M220 300l14 -4"/>`,
    ese: (i) => tibu(MUNA_KOHAD[i][0], MUNA_KOHAD[i][1] - 12, 0.62, i % 2 ? -1 : 1),
    kasvav: (p) => muna(p),
    pidu: () => tibu(48, 58, 2.2),
  };

  // --- 3. Küünlad ---
  const KX = (i) => 38 + i * 36;
  const KH = [62, 74, 56, 80, 66, 58, 76, 64, 70, 60];
  const KV = ['#e53935', '#fff8e1', '#fdd835', '#42a5f5', '#66bb6a', '#ab47bc', '#ff7043', '#ffffff', '#ec407a', '#26a69a'];
  const kyynal = (i) => { const x = KX(i), h = KH[i], y = 250 - h; return `<g stroke-width="3"><rect fill="${KV[i]}" x="${x - 10}" y="${y}" width="20" height="${h}" rx="3"/><path fill="${KV[i]}" d="M${x - 10} ${y + 6}q4 8 7 0" stroke-width="2"/><path fill="none" stroke-width="2.6" d="M${x} ${y}v-7"/><ellipse fill="#cfd8dc" cx="${x}" cy="252" rx="15" ry="4.5"/></g>`; };
  const leek = (x, y, k) => `<g class="leek" style="transform-origin:${x}px ${y}px"><circle fill="#ffe082" opacity=".35" stroke="none" cx="${x}" cy="${r1(y - 12 * k)}" r="${r1(22 * k)}"/><path fill="#ffb300" stroke-width="2.4" d="M${x} ${r1(y - 30 * k)}C${r1(x + 10 * k)} ${r1(y - 14 * k)} ${r1(x + 9 * k)} ${y} ${x} ${y}C${r1(x - 9 * k)} ${y} ${r1(x - 10 * k)} ${r1(y - 14 * k)} ${x} ${r1(y - 30 * k)}Z"/><path fill="#fff59d" stroke="none" d="M${x} ${r1(y - 18 * k)}C${r1(x + 5 * k)} ${r1(y - 9 * k)} ${r1(x + 4 * k)} ${r1(y - 2 * k)} ${x} ${r1(y - 2 * k)}C${r1(x - 4 * k)} ${r1(y - 2 * k)} ${r1(x - 5 * k)} ${r1(y - 9 * k)} ${x} ${r1(y - 18 * k)}Z"/></g>`;
  const leegiKoht = (i) => [KX(i), 250 - KH[i] - 6];
  const KYYNAL = {
    nimi: 'Küünlad', max: 10,
    kasvab: 'Küünal süttib.', ootab: 'Küünlaleek ootab vaikust.', tais: 'Kõik küünlad põlevad!', teade: () => 'Süttis uus küünal!',
    bg: () => `<rect fill="#2f3d4f" stroke="none" x="0" y="0" width="400" height="330" rx="18"/>
      <g stroke-width="4"><rect fill="#1b2735" x="140" y="26" width="120" height="100" rx="6"/><circle fill="#fff3c4" stroke="none" cx="222" cy="58" r="16"/><circle fill="#1b2735" stroke="none" cx="230" cy="52" r="14"/><path fill="none" stroke="#8d6e63" stroke-width="6" d="M200 26v100M140 76h120"/><rect fill="none" stroke="#8d6e63" stroke-width="6" x="140" y="26" width="120" height="100" rx="6"/>
      <circle fill="#fff" stroke="none" cx="164" cy="44" r="1.8"/><circle fill="#fff" stroke="none" cx="182" cy="100" r="1.6"/><circle fill="#fff" stroke="none" cx="246" cy="104" r="1.8"/>
      <rect fill="#8d6e63" x="8" y="250" width="384" height="24" rx="6"/><path fill="#6d4c41" stroke="none" d="M0 278H400V312Q400 330 382 330H18Q0 330 0 312Z"/></g>
      ${KH.map((h, i) => kyynal(i)).join('')}${krapsik(30, 30, 80, 'talvemyts')}`,
    ese: (i) => leek(...leegiKoht(i), 1),
    kasvav: (p, i) => { const [x, y] = leegiKoht(i); return p < 0.25 ? `<circle fill="#fff59d" stroke="#ffb300" stroke-width="1.5" cx="${x}" cy="${y - 3}" r="${r1(1.5 + p * 12)}"/>` : leek(x, y, 0.3 + 0.7 * vahe(p, 0.25, 1)); },
    pidu: (n) => nihuta(kyynal(n % 10) + leek(...leegiKoht(n % 10), 1), KX(n % 10), 210, 1.05),
  };

  // --- 4. Lillepeenar ---
  const LV = [['#e53935', '#fdd835'], ['#ffffff', '#fdd835'], ['#ab47bc', '#fff59d'], ['#42a5f5', '#fff'], ['#ff8a65', '#fdd835'], ['#f06292', '#fff59d'], ['#fdd835', '#ef6c00']];
  const LKX = (i) => 58 + i * 40;
  function oieKuju(n, x, y, k) {
    const [c, kk] = LV[n % LV.length], t = n % 4;
    if (t === 0) return `<path fill="${c}" stroke-width="3" d="M${r1(x - 12 * k)} ${r1(y - 12 * k)}L${r1(x - 12 * k)} ${r1(y + 2 * k)}Q${x} ${r1(y + 15 * k)} ${r1(x + 12 * k)} ${r1(y + 2 * k)}L${r1(x + 12 * k)} ${r1(y - 12 * k)}L${r1(x + 5 * k)} ${r1(y - 5 * k)}L${x} ${r1(y - 15 * k)}L${r1(x - 5 * k)} ${r1(y - 5 * k)}Z"/>`;
    if (t === 3) return `<path fill="${c}" stroke-width="3" d="M${r1(x - 10 * k)} ${r1(y - 8 * k)}Q${x} ${r1(y - 20 * k)} ${r1(x + 10 * k)} ${r1(y - 8 * k)}L${r1(x + 14 * k)} ${r1(y + 10 * k)}L${r1(x + 6 * k)} ${r1(y + 6 * k)}L${x} ${r1(y + 12 * k)}L${r1(x - 6 * k)} ${r1(y + 6 * k)}L${r1(x - 14 * k)} ${r1(y + 10 * k)}Z"/>`;
    const n5 = t === 1 ? 8 : 5, d = (t === 1 ? 11 : 9) * k, rr = (t === 1 ? 5.5 : 8) * k;
    return Array.from({ length: n5 }, (_, j) => { const a = j * 2 * Math.PI / n5; return t === 1 ? `<ellipse fill="${c}" stroke-width="2.4" cx="${r1(x + d * Math.sin(a))}" cy="${r1(y - d * Math.cos(a))}" rx="${r1(rr)}" ry="${r1(rr * 1.6)}" transform="rotate(${r1(a * 180 / Math.PI)} ${r1(x + d * Math.sin(a))} ${r1(y - d * Math.cos(a))})"/>` : `<circle fill="${c}" stroke-width="2.6" cx="${r1(x + d * Math.sin(a))}" cy="${r1(y - d * Math.cos(a))}" r="${r1(rr)}"/>`; }).join('') + `<circle fill="${kk}" stroke-width="2.4" cx="${x}" cy="${y}" r="${r1(6 * k)}"/>`;
  }
  function lill(n, x, by, p = 1) {
    if (p < 0.15) return `<path fill="#6d4c41" stroke-width="3" d="M${x - 12} ${by}q12 -${r1(4 + p * 40)} 24 0z"/>`;
    const h = (n % 2 ? 98 : 122) * (p < 0.45 ? 0.15 + 0.85 * vahe(p, 0.15, 0.45) : 1), lk = p < 0.45 ? vahe(p, 0.15, 0.45) : 1, top = by - h;
    let s2 = `<path fill="none" stroke="#2e7d32" stroke-width="4" d="M${x} ${by}V${r1(top)}"/>` +
      `<path fill="#66bb6a" stroke-width="2.6" d="M${x} ${r1(by - 22)}q${r1(-20 * lk)} ${r1(-4 * lk)} ${r1(-22 * lk)} ${r1(-18 * lk)}q${r1(16 * lk)} 0 ${r1(22 * lk)} ${r1(18 * lk)}z"/><path fill="#66bb6a" stroke-width="2.6" d="M${x} ${r1(by - 32)}q${r1(20 * lk)} ${r1(-4 * lk)} ${r1(22 * lk)} ${r1(-18 * lk)}q${r1(-16 * lk)} 0 ${r1(-22 * lk)} ${r1(18 * lk)}z"/>`;
    if (p >= 0.45 && p < 0.7) { const q = vahe(p, 0.45, 0.7); s2 += `<ellipse fill="${segaVarv('#81c784', LV[n % LV.length][0] === '#ffffff' ? '#f5f5f5' : LV[n % LV.length][0], q)}" stroke-width="2.6" cx="${x}" cy="${r1(top - 6 - 6 * q)}" rx="${r1(6 + 4 * q)}" ry="${r1(10 + 6 * q)}"/>`; }
    if (p >= 0.7) s2 += oieKuju(n, x, top - 12, 0.65 + 0.75 * vahe(p, 0.7, 1));
    return s2;
  }
  const LILL = {
    nimi: 'Lillepeenar', max: 7,
    kasvab: 'Lill kasvab.', ootab: 'Lill ootab vaikust.', tais: 'Peenar on lilli täis!', teade: () => 'Peenrasse puhkes lill!',
    bg: () => `${paike()}${maa('#9ccc65')}${krapsik(318, 196, 66)}
      <rect fill="#8d6e63" stroke-width="4" x="22" y="276" width="300" height="30" rx="8"/><path fill="none" stroke="#5d4037" stroke-width="3" d="M50 288h6M96 296h6M150 286h6M206 296h6M258 288h6M296 296h6"/>`,
    ese: (i, n) => lill(n, LKX(i), 282),
    kasvav: (p, i, n) => lill(n, LKX(i), 282, p),
    pidu: (n) => nihuta(lill(n, 50, 140), 50, 60, 0.7),
  };

  // --- 5. Liblikad ---
  const LIBV = [['#ab47bc', '#f8bbd0'], ['#ff9800', '#fff3e0'], ['#42a5f5', '#e3f2fd'], ['#ec407a', '#fce4ec'], ['#fdd835', '#fff'], ['#26a69a', '#e0f2f1']];
  function liblikas(x, y, k, n, lehvib = true) {
    const [c, c2] = LIBV[n % LIBV.length], w = r1(2.6 * Math.max(0.8, k));
    const tiib = (d) => `<ellipse fill="${c}" cx="${r1(x + d * 11 * k)}" cy="${r1(y - 6 * k)}" rx="${r1(11 * k)}" ry="${r1(13 * k)}" transform="rotate(${d * 25} ${r1(x + d * 11 * k)} ${r1(y - 6 * k)})"/><ellipse fill="${c}" cx="${r1(x + d * 8 * k)}" cy="${r1(y + 9 * k)}" rx="${r1(7 * k)}" ry="${r1(8 * k)}"/><circle fill="${c2}" stroke="none" cx="${r1(x + d * 12 * k)}" cy="${r1(y - 8 * k)}" r="${r1(3.6 * k)}"/>`;
    return `<g stroke-width="${w}"><g class="${lehvib ? 'tiivad' : ''}" style="transform-origin:${r1(x)}px ${r1(y)}px">${tiib(-1)}${tiib(1)}</g><ellipse fill="${INKC}" cx="${r1(x)}" cy="${r1(y + 1 * k)}" rx="${r1(2.6 * k)}" ry="${r1(13 * k)}"/><path fill="none" d="M${r1(x - 1 * k)} ${r1(y - 11 * k)}q${r1(-3 * k)} ${r1(-8 * k)} ${r1(-8 * k)} ${r1(-10 * k)}M${r1(x + 1 * k)} ${r1(y - 11 * k)}q${r1(3 * k)} ${r1(-8 * k)} ${r1(8 * k)} ${r1(-10 * k)}"/></g>`;
  }
  const LIB_KOHAD = [[262, 60], [320, 120], [96, 104], [158, 56], [362, 186], [282, 176], [214, 92], [346, 62], [44, 170], [136, 186]];
  function moondub(p) {
    if (p < 0.35) { const q = vahe(p, 0, 0.35), n = 2 + Math.round(q * 4), x0 = 128 + q * 30; let r = ''; for (let i = 0; i < n; i++) r += `<circle fill="#8bc34a" stroke-width="2.8" cx="${r1(x0 + i * 12)}" cy="${r1(234 - (i % 2) * 4)}" r="9.5"/>`; const hx = x0 + n * 12; return r + `<circle fill="#7cb342" stroke-width="2.8" cx="${r1(hx)}" cy="229" r="11"/><circle fill="${INKC}" stroke="none" cx="${r1(hx + 4)}" cy="226" r="2.2"/><path fill="none" stroke-width="2.4" d="M${r1(hx - 1)} 219l-3 -9M${r1(hx + 5)} 220l4 -8"/>`; }
    if (p < 0.65) { const q = vahe(p, 0.35, 0.65), L = 24 + 26 * q; return `<path fill="none" stroke-width="2.4" d="M214 148v6"/><path fill="${segaVarv('#9ccc65', '#a1887f', q)}" stroke-width="3" d="M214 154c12 6 12 ${r1(L * 0.7)} 0 ${r1(L)}c-12 ${r1(-L * 0.3)} -12 ${r1(-L + 6)} 0 ${r1(-L)}z"/>`; }
    const q = vahe(p, 0.65, 1);
    return `<path fill="none" stroke-width="2.4" d="M214 148v6"/><path fill="#d7ccc8" stroke-width="3" d="M214 154c10 6 10 32 2 46l-4 -8l-4 8c-8 -14 -8 -40 6 -46z"/>` + liblikas(232, 190, 0.5 + 0.9 * q, 0, q > 0.6);
  }
  const LIBLIKAS = {
    nimi: 'Liblikad', max: LIB_KOHAD.length,
    kasvab: 'Röövikust saab liblikas.', ootab: 'Röövik ootab vaikust.', tais: 'Aas on liblikaid täis!', teade: () => 'Nukust tuli liblikas!',
    bg: () => `${paike()}${maa('#9ccc65')}${krapsik(300, 222, 72)}
      <path fill="none" stroke="#558b2f" stroke-width="5" d="M104 302C100 250 106 196 100 150M100 150Q170 136 250 150"/>
      <path fill="#7cb342" stroke-width="4" d="M104 252Q170 206 236 236Q172 278 104 252Z"/><path fill="none" stroke="#558b2f" stroke-width="3" d="M110 251Q170 240 228 237"/>
      <path fill="#7cb342" stroke-width="4" d="M102 200Q50 170 40 206Q70 226 102 200Z"/>
      ${[[30, 300], [160, 306], [250, 300], [370, 306]].map(([x, y], i) => `<circle fill="${['#f06292', '#fff', '#fdd835', '#ab47bc'][i]}" stroke-width="2.4" cx="${x}" cy="${y - 10}" r="5"/>`).join('')}`,
    ese: (i, n) => liblikas(...LIB_KOHAD[i], 0.85, n),
    kasvav: (p) => moondub(p),
    pidu: (n) => liblikas(50, 54, 2.2, n, false),
  };

  // --- 6. Lumememmed ---
  function memm(x, by, k, p = 1) {
    const w = r1(4 * Math.max(0.7, k)), R = [38 * k, 27 * k, 19 * k];
    const a = p < 0.3 ? 0.25 + 0.75 * vahe(p, 0, 0.3) : 1, b = vahe(p, 0.3, 0.55), c = vahe(p, 0.55, 0.75);
    const y1 = by - R[0] * a, y2 = by - 2 * R[0] - R[1] + 8 * k, y3 = y2 - R[1] - R[2] + 6 * k;
    let s2 = `<g stroke-width="${w}"><circle fill="#ffffff" cx="${x}" cy="${r1(y1)}" r="${r1(R[0] * a)}"/>`;
    if (b > 0) s2 += `<circle fill="#ffffff" cx="${x}" cy="${r1(y2)}" r="${r1(R[1] * b)}"/>`;
    if (c > 0) s2 += `<circle fill="#ffffff" cx="${x}" cy="${r1(y3)}" r="${r1(R[2] * c)}"/>`;
    if (p >= 0.75) {
      s2 += `<circle fill="${INKC}" stroke="none" cx="${r1(x - 6 * k)}" cy="${r1(y3 - 4 * k)}" r="${r1(2.6 * k)}"/><circle fill="${INKC}" stroke="none" cx="${r1(x + 6 * k)}" cy="${r1(y3 - 4 * k)}" r="${r1(2.6 * k)}"/><path fill="#ff7043" stroke-width="${r1(2.4 * k + 0.6)}" d="M${x} ${r1(y3)}l${r1(16 * k)} ${r1(3 * k)}l${r1(-16 * k)} ${r1(4 * k)}z"/>` +
        [0, 1, 2].map(j => `<circle fill="${INKC}" stroke="none" cx="${x}" cy="${r1(y2 - 10 * k + j * 10 * k)}" r="${r1(2.6 * k)}"/>`).join('');
    }
    if (p >= 0.88) {
      s2 += `<path fill="none" stroke="#6d4c41" d="M${r1(x - R[1] + 2 * k)} ${r1(y2 - 2 * k)}l${r1(-20 * k)} ${r1(-16 * k)}M${r1(x + R[1] - 2 * k)} ${r1(y2 - 2 * k)}l${r1(20 * k)} ${r1(-16 * k)}"/>` +
        `<path fill="#e53935" d="M${r1(x - 18 * k)} ${r1(y3 + R[2] - 6 * k)}h${r1(36 * k)}v${r1(7 * k)}h${r1(-36 * k)}z"/><path fill="#e53935" d="M${r1(x + 8 * k)} ${r1(y3 + R[2])}l${r1(4 * k)} ${r1(16 * k)}l${r1(7 * k)} ${r1(-2 * k)}l${r1(-4 * k)} ${r1(-14 * k)}z"/>` +
        `<path fill="${INKC}" d="M${r1(x - 20 * k)} ${r1(y3 - R[2] + 4 * k)}h${r1(40 * k)}v${r1(5 * k)}h${r1(-40 * k)}z"/><path fill="${INKC}" d="M${r1(x - 13 * k)} ${r1(y3 - R[2] + 4 * k)}v${r1(-20 * k)}h${r1(26 * k)}v${r1(20 * k)}z"/>`;
    }
    return s2 + '</g>';
  }
  const MEMM_KOHAD = [[30, 310], [68, 308], [106, 310], [144, 308], [256, 308], [294, 310], [332, 308], [370, 310]];
  const LUMI = {
    nimi: 'Lumememmed', max: MEMM_KOHAD.length,
    kasvab: 'Lumememm saab valmis.', ootab: 'Lumememm ootab vaikust.', tais: 'Hoov on lumememmi täis!', teade: () => 'Lumememm sai valmis!',
    bg: () => `<rect fill="#e3f2fd" stroke="none" x="0" y="0" width="400" height="330" rx="18"/>${paike()}
      <path fill="#c5e1f5" stroke="none" d="M0 236Q100 200 200 230Q300 196 400 232V330H0Z"/>
      <g stroke-width="4"><path fill="#2e7d32" d="M40 236l-26 0l26 -40l-18 0l18 -34l18 34l-18 0l26 40z"/><path fill="#6d4c41" d="M36 236h8v14h-8z"/></g>
      ${maa('#ffffff')}<path fill="none" stroke="#90caf9" stroke-width="3" d="M60 312q20 -4 40 0M260 314q20 -4 40 0"/>
      ${[[120, 40], [180, 90], [250, 30], [300, 120], [150, 150], [360, 170], [100, 120]].map(([x, y]) => `<circle fill="#fff" stroke="#90caf9" stroke-width="1.5" cx="${x}" cy="${y}" r="3"/>`).join('')}`,
    ese: (i) => memm(MEMM_KOHAD[i][0], MEMM_KOHAD[i][1], 0.34),
    kasvav: (p) => memm(200, 300, 1, p),
    pidu: () => nihuta(memm(200, 300, 1), 200, 212, 0.5),
  };

  // --- 7. Tähistaevas ---
  const TAHE_KOHAD = [[60, 40], [112, 78], [160, 34], [208, 72], [258, 40], [40, 112], [92, 144], [142, 110], [190, 140], [240, 106], [290, 136], [338, 152], [378, 104], [122, 182], [174, 194], [232, 176], [284, 188], [64, 186], [300, 86], [370, 200]];
  const TAEVAS = {
    nimi: 'Tähistaevas', max: TAHE_KOHAD.length,
    kasvab: 'Täht hakkab särama.', ootab: 'Täht ootab vaikust.', tais: 'Taevas on tähti täis!', teade: () => 'Taevasse tuli uus täht!',
    bg: () => `<rect fill="#1f3354" stroke="none" x="0" y="0" width="400" height="330" rx="18"/>
      <g stroke-width="4"><circle fill="#fff3c4" cx="338" cy="56" r="26"/><circle fill="#1f3354" stroke="none" cx="352" cy="46" r="24"/></g>
      ${[[20, 20], [130, 14], [226, 18], [288, 230], [24, 240], [196, 212], [376, 250]].map(([x, y]) => `<circle fill="#cfd8dc" stroke="none" cx="${x}" cy="${y}" r="1.6"/>`).join('')}
      <path fill="#2e4a3a" stroke-width="4" d="M0 260Q90 222 190 252Q290 218 400 250V330H0Z"/>
      <g stroke-width="4"><path fill="#ffcc80" d="M282 248h56v40h-56z"/><path fill="#b0413e" d="M274 250l36 -30l36 30z"/><rect fill="#fff59d" x="296" y="258" width="16" height="16"/></g>
      ${krapsik(70, 214, 70, 'talvemyts')}`,
    ese: (i) => `<path class="vilgub" style="animation-delay:-${r1((i * 0.37) % 2)}s" fill="#ffe066" stroke-width="2.8" d="${taheKuju(...TAHE_KOHAD[i], 14)}"/>`,
    kasvav: (p, i) => { const [x, y] = TAHE_KOHAD[i]; return p < 0.3 ? `<circle fill="#fff59d" stroke="none" cx="${x}" cy="${y}" r="${r1(1 + p * 8)}"/>` : `<circle fill="#ffe066" opacity=".3" stroke="none" cx="${x}" cy="${y}" r="${r1(24 * vahe(p, 0.3, 1))}"/><path fill="#ffe066" stroke-width="2.8" d="${taheKuju(x, y, 4 + 10 * vahe(p, 0.3, 1))}"/>`; },
    pidu: () => `<path fill="#ffe066" stroke-width="4" d="${taheKuju(50, 52, 40)}"/>`,
  };

  // --- 8. Akvaarium ---
  const KALAV = ['#ff7043', '#ffd54f', '#42a5f5', '#ec407a', '#66bb6a', '#ab47bc'];
  function kala(x, y, k, n, d) {
    const c = KALAV[n % KALAV.length], w = r1(2.6 * Math.max(0.8, k));
    return `<g stroke-width="${w}"><path fill="${c}" d="M${r1(x - d * 14 * k)} ${y}l${r1(-d * 12 * k)} ${r1(-10 * k)}v${r1(20 * k)}z"/><ellipse fill="${c}" cx="${x}" cy="${y}" rx="${r1(18 * k)}" ry="${r1(11 * k)}"/><path fill="none" stroke="#fff" stroke-width="${r1(2.2 * k + 0.4)}" d="M${r1(x - d * 2 * k)} ${r1(y - 8 * k)}v${r1(16 * k)}"/><circle fill="#fff" stroke-width="${r1(1.6 * k + 0.4)}" cx="${r1(x + d * 9 * k)}" cy="${r1(y - 3 * k)}" r="${r1(3.6 * k)}"/><circle fill="${INKC}" stroke="none" cx="${r1(x + d * 10 * k)}" cy="${r1(y - 3 * k)}" r="${r1(1.6 * k)}"/></g>`;
  }
  const KALA_KOHAD = [[90, 100], [170, 82], [250, 104], [320, 90], [120, 150], [210, 140], [290, 160], [80, 200], [160, 206], [240, 196], [344, 130], [130, 236]];
  const KALAD = {
    nimi: 'Akvaarium', max: KALA_KOHAD.length,
    kasvab: 'Kala kasvab.', ootab: 'Kala ootab vaikust.', tais: 'Akvaarium on kalu täis!', teade: () => 'Akvaariumi tuli uus kala!',
    bg: () => `<g stroke-width="5"><rect fill="#b3e5fc" x="26" y="40" width="348" height="240" rx="14"/></g>
      <path fill="#e1f5fe" stroke="none" d="M29 43h342v18H29z"/><path fill="none" stroke="#4fc3f7" stroke-width="3" d="M30 62q20 -6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t30 0"/>
      <path fill="#ffe0b2" stroke-width="4" d="M29 256Q120 240 200 252Q290 238 371 254V277H29Z"/>
      <g class="vetikas"><path fill="none" stroke="#43a047" stroke-width="6" d="M70 254q-10 -22 0 -44t0 -44"/><path fill="none" stroke="#66bb6a" stroke-width="6" d="M300 252q10 -20 0 -40t0 -40t0 -30"/><path fill="none" stroke="#43a047" stroke-width="6" d="M196 252q-8 -16 0 -32t0 -30"/></g>
      <g stroke-width="3"><ellipse fill="#90a4ae" cx="130" cy="258" rx="18" ry="10"/><ellipse fill="#b0bec5" cx="250" cy="256" rx="14" ry="8"/></g>
      ${[[110, 230], [114, 200], [262, 214], [266, 180]].map(([x, y], i) => `<circle class="mull" style="animation-delay:-${i * 0.9}s" fill="#e1f5fe" stroke="#4fc3f7" stroke-width="2" cx="${x}" cy="${y}" r="${4 + (i % 2) * 2}"/>`).join('')}
      <rect fill="#8d6e63" stroke-width="4" x="40" y="280" width="320" height="20" rx="4"/><path fill="none" stroke="#fff" stroke-width="4" opacity=".7" d="M46 90v-30h30"/>${krapsik(318, 222, 72)}`,
    ese: (i, n) => kala(...KALA_KOHAD[i], 1, n, i % 2 ? -1 : 1),
    kasvav: (p, i, n) => { const [x, y] = KALA_KOHAD[i]; return p < 0.3 ? `<circle fill="#fff9c4" stroke="#f9a825" stroke-width="2" cx="${x}" cy="${y}" r="${r1(3 + p * 10)}"/><circle fill="${INKC}" stroke="none" cx="${x}" cy="${y}" r="1.4"/>` : kala(x, y, 0.3 + 0.7 * vahe(p, 0.3, 1), n, i % 2 ? -1 : 1); },
    pidu: (n) => kala(50, 52, 2.2, n, 1),
  };

  // --- 9. Meepotid ---
  function purk(x, by, k, tase, kaas, n) {
    const w = 64 * k, h = 76 * k, x0 = x - w / 2, y0 = by - h, hh = (h - 8 * k) * tase;
    return `<g stroke-width="${r1(3.4 * Math.max(0.7, k))}"><rect fill="#eef7fb" x="${r1(x0)}" y="${r1(y0)}" width="${r1(w)}" height="${r1(h)}" rx="${r1(12 * k)}"/>` +
      (hh > 0 ? `<path fill="#ffb300" stroke="none" d="M${r1(x0 + 3 * k)} ${r1(by - 3 * k - hh)}h${r1(w - 6 * k)}v${r1(hh - 6 * k)}q0 ${r1(6 * k)} ${r1(-6 * k)} ${r1(6 * k)}h${r1(-w + 18 * k)}q${r1(-6 * k)} 0 ${r1(-6 * k)} ${r1(-6 * k)}z"/>` : '') +
      `<rect fill="none" x="${r1(x0)}" y="${r1(y0)}" width="${r1(w)}" height="${r1(h)}" rx="${r1(12 * k)}"/>` +
      (kaas ? `<path fill="${['#e53935', '#43a047', '#1e88e5', '#8e24aa'][n % 4]}" d="M${r1(x0 - 6 * k)} ${r1(y0 + 4 * k)}q${r1(w / 2 + 6 * k)} ${r1(-22 * k)} ${r1(w + 12 * k)} 0z"/><rect fill="#fff" x="${r1(x - 16 * k)}" y="${r1(by - h * 0.55)}" width="${r1(32 * k)}" height="${r1(18 * k)}" rx="${r1(3 * k)}"/><text x="${r1(x)}" y="${r1(by - h * 0.55 + 13 * k)}" stroke="none" fill="${INKC}" font-size="${r1(11 * k)}" font-weight="700" text-anchor="middle" font-family="KK, sans-serif">MESI</text>` : '') + '</g>';
  }
  const mesilane = (x, y, k = 1) => `<g class="holjub" style="animation-delay:-${((x + y) % 7) / 4}s" stroke-width="2.2"><ellipse fill="#e3f2fd" cx="${r1(x - 3 * k)}" cy="${r1(y - 9 * k)}" rx="${r1(6 * k)}" ry="${r1(4 * k)}"/><ellipse fill="#e3f2fd" cx="${r1(x + 4 * k)}" cy="${r1(y - 9 * k)}" rx="${r1(6 * k)}" ry="${r1(4 * k)}"/><ellipse fill="#fdd835" cx="${x}" cy="${y}" rx="${r1(10 * k)}" ry="${r1(7 * k)}"/><path fill="none" d="M${r1(x - 2 * k)} ${r1(y - 6 * k)}v${r1(12 * k)}M${r1(x + 4 * k)} ${r1(y - 6 * k)}v${r1(12 * k)}"/><circle fill="${INKC}" stroke="none" cx="${r1(x + 8 * k)}" cy="${r1(y - 1 * k)}" r="1.6"/></g>`;
  const PURGI_KOHAD = [[244, 148], [284, 148], [324, 148], [364, 148], [244, 230], [284, 230], [324, 230], [364, 230]];
  const MESI = {
    nimi: 'Meepotid', max: PURGI_KOHAD.length,
    kasvab: 'Mesilased korjavad mett.', ootab: 'Mesilased ootavad vaikust.', tais: 'Riiul on meepotte täis!', teade: () => 'Meepott sai täis!',
    bg: () => `${paike()}${maa('#9ccc65')}
      <g stroke-width="4"><path fill="#f4b942" d="M20 290C20 220 100 220 100 290Z"/><path fill="none" stroke="#c88a1e" d="M28 262h64M38 242h44M22 282h76"/><ellipse fill="${INKC}" cx="60" cy="278" rx="9" ry="7"/>
      <path fill="#a1887f" d="M222 150h170v8h-170zM222 232h170v8h-170z"/><path fill="#8d6e63" d="M228 158h6v134h-6zM380 158h6v134h-6z"/></g>
      ${[[140, 300], [196, 306]].map(([x, y], i) => `<circle fill="${['#f06292', '#fff'][i]}" stroke-width="2.4" cx="${x}" cy="${y - 10}" r="5"/>`).join('')}`,
    ese: (i, n) => purk(PURGI_KOHAD[i][0], PURGI_KOHAD[i][1], 0.46, 1, true, n),
    kasvav: (p, i, n) => { const bees = 1 + Math.floor(p * 5), pos = [[150, 196], [196, 214], [110, 226], [186, 176], [126, 180], [214, 250]]; return purk(160, 300, 1, p, p >= 0.98, n) + pos.slice(0, bees).map(([x, y]) => mesilane(x, y)).join(''); },
    pidu: (n) => nihuta(purk(50, 92, 1, 1, true, n), 50, 54, 0.95),
  };

  // --- 10. Küla: maja ehitamine ---
  const SEIN = ['#ffcc80', '#ef9a9a', '#90caf9', '#a5d6a7', '#fff59d', '#ce93d8'], KATUS = ['#e53935', '#6d4c41', '#1e88e5', '#43a047'];
  function maja(x, by, k, n, p = 1) {
    const w = 120 * k, h = 80 * k, x0 = x - w / 2, sw = r1(4 * Math.max(0.6, k));
    const a = vahe(p, 0, 0.25), b = vahe(p, 0.25, 0.5), c = vahe(p, 0.5, 0.75), d = vahe(p, 0.75, 1);
    let s2 = `<g stroke-width="${sw}">`;
    if (d > 0) s2 += `<path fill="#8d6e63" d="M${r1(x + 28 * k)} ${r1(by - h - 30 * k)}h${r1(16 * k)}v${r1(30 * k)}h${r1(-16 * k)}z"/>` + (d > 0.5 ? [0, 1].map(j => `<circle class="suits" fill="#eceff1" stroke-width="${r1(2.4 * k + 0.4)}" cx="${r1(x + 38 * k + j * 8 * k)}" cy="${r1(by - h - 42 * k - j * 14 * k)}" r="${r1((6 + j * 2) * k)}"/>`).join('') : '');
    const hh = h * (p < 0.25 ? 0.1 + 0.9 * a : 1);
    s2 += `<rect fill="${SEIN[n % SEIN.length]}" x="${r1(x0)}" y="${r1(by - hh)}" width="${r1(w)}" height="${r1(hh)}"/>`;
    if (p < 0.25) s2 += `<path fill="none" stroke-width="${r1(2 * k + 0.4)}" d="M${r1(x0)} ${r1(by - hh / 2)}h${r1(w)}"/>`;
    if (b > 0) s2 += `<path fill="${KATUS[n % KATUS.length]}" d="M${r1(x0 - 10 * k)} ${r1(by - h)}L${x} ${r1(by - h - 56 * k * b)}L${r1(x0 + w + 10 * k)} ${r1(by - h)}Z"/>`;
    if (c > 0) s2 += `<rect fill="#795548" x="${r1(x - 12 * k)}" y="${r1(by - 44 * k)}" width="${r1(24 * k)}" height="${r1(44 * k)}" rx="${r1(3 * k)}"/><circle fill="#fdd835" stroke="none" cx="${r1(x + 6 * k)}" cy="${r1(by - 22 * k)}" r="${r1(2.2 * k)}"/>`;
    if (c > 0.5) s2 += [-1, 1].map(j => `<rect fill="#bbdefb" x="${r1(x + j * 36 * k - 12 * k)}" y="${r1(by - 62 * k)}" width="${r1(24 * k)}" height="${r1(22 * k)}" rx="${r1(2 * k)}"/><path fill="none" stroke-width="${r1(2 * k + 0.4)}" d="M${r1(x + j * 36 * k)} ${r1(by - 62 * k)}v${r1(22 * k)}M${r1(x + j * 36 * k - 12 * k)} ${r1(by - 51 * k)}h${r1(24 * k)}"/>`).join('');
    if (d > 0.7) s2 += [-50, -38, 40, 52].map((dx, j) => `<circle fill="${['#f06292', '#fdd835', '#ab47bc', '#ff7043'][j]}" stroke-width="${r1(2 * k + 0.4)}" cx="${r1(x + dx * k)}" cy="${r1(by - 6 * k)}" r="${r1(4.5 * k)}"/>`).join('');
    return s2 + '</g>';
  }
  const MAJA_KOHAD = [[46, 206], [90, 196], [134, 204], [178, 194], [222, 204], [266, 194], [310, 204], [354, 196]];
  const KYLA = {
    nimi: 'Küla', max: MAJA_KOHAD.length,
    kasvab: 'Maja ehitatakse.', ootab: 'Ehitajad ootavad vaikust.', tais: 'Küla on maju täis!', teade: () => 'Külla tuli uus maja!',
    bg: () => `${paike()}<path fill="#c5e1a5" stroke-width="4" d="M6 214Q100 176 200 200Q300 172 394 206V326H6Z"/>${maa('#9ccc65', 300)}
      <path fill="#d7ccc8" stroke-width="4" d="M150 326Q190 306 196 298H204Q210 306 250 326Z"/>${krapsik(306, 228, 64)}`,
    ese: (i, n) => maja(...MAJA_KOHAD[i], 0.3, n),
    kasvav: (p, i, n) => maja(200, 298, 1, n, p),
    pidu: (n) => nihuta(maja(200, 298, 1, n), 200, 250, 0.55),
  };

  const STSEENID = { puu: PUU, muna: MUNA, kyynal: KYYNAL, lill: LILL, liblikas: LIBLIKAS, lumi: LUMI, taevas: TAEVAS, kalad: KALAD, mesi: MESI, kyla: KYLA };
  const sc = () => STSEENID[s.stseen] || PUU;
  const kogu = (id = s.stseen) => (s.kogud[id] = s.kogud[id] || { n: 0, korvid: 0 });
  const AJAD = [5, 10, 15, 20, 30, 45, 60], ARVUD = [1, 2, 3, 4, 5, 6, 8, 10];
  // ühe asja nimi: [nimetav, osastav] – „1 õun“, „5 õuna“
  const SONAD = { puu: ['õun', 'õuna'], muna: ['tibu', 'tibu'], kyynal: ['küünal', 'küünalt'], lill: ['lill', 'lille'], liblikas: ['liblikas', 'liblikat'], lumi: ['lumememm', 'lumememme'], taevas: ['täht', 'tähte'], kalad: ['kala', 'kala'], mesi: ['meepott', 'meepotti'], kyla: ['maja', 'maja'] };
  const sona = () => SONAD[s.stseen] || SONAD.puu;
  const arvSona = (n) => `${n} ${n === 1 ? sona()[0] : sona()[1]}`;

  // --- Helid ---
  let heli;
  const ctx = () => { heli = heli || new (window.AudioContext || window.webkitAudioContext)(); if (heli.state === 'suspended') heli.resume(); return heli; };
  function kell() {
    try {
      const h = ctx();
      [0, 0.35, 0.7].forEach((t, i) => {
        const o = h.createOscillator(), g = h.createGain(), t0 = h.currentTime + t;
        o.type = 'sine'; o.frequency.value = [784, 988, 1175][i];
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.2);
        o.connect(g).connect(h.destination); o.start(t0); o.stop(t0 + 1.3);
      });
    } catch (e) { /* */ }
  }
  const MRG_VAIKE = 'Palun räägime natuke vaiksemalt.';
  const MRG_HELID = [['kell', 'Pehme kell'], ['ss', 'Tasane „šššš“'], ['pole', 'Ilma helita']];
  const mrgTekst = () => (s.mrgTekst || '').trim() || MRG_VAIKE;
  function mrgHeli() {
    if (s.mrgHeli === 'pole') return 0;
    try {
      const h = ctx(), t0 = h.currentTime + 0.05;
      if (s.mrgHeli === 'ss') {
        const n = Math.floor(h.sampleRate * 1.8), buf = h.createBuffer(1, n, h.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        const src = h.createBufferSource(), f = h.createBiquadFilter(), g = h.createGain();
        src.buffer = buf; f.type = 'bandpass'; f.frequency.value = 2800; f.Q.value = 0.9;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.35); g.gain.setValueAtTime(0.16, t0 + 1.1); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.75);
        src.connect(f).connect(g).connect(h.destination); src.start(t0); src.stop(t0 + 1.8);
        return 2000;
      }
      [[988, 0], [784, 0.38]].forEach(([hz, t]) => {
        const o = h.createOscillator(), g = h.createGain(), a = t0 + t;
        o.type = 'sine'; o.frequency.value = hz;
        g.gain.setValueAtTime(0.0001, a); g.gain.exponentialRampToValueAtTime(0.16, a + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, a + 1.3);
        o.connect(g).connect(h.destination); o.start(a); o.stop(a + 1.4);
      });
      return 1900;
    } catch (e) { return 0; }
  }

  // --- Kihid ekraanil (märguanne ja pidu) ---
  function kiht(id, cls) {
    let k = $(id);
    if (!k) { k = document.createElement('div'); k.id = id; k.className = 'mrg ' + cls; k.hidden = true; k.setAttribute('role', 'status'); k.addEventListener('click', () => peida(id)); document.body.appendChild(k); }
    return k;
  }
  function peida(id) { const k = $(id); if (!k || k.hidden) return; clearTimeout(k.t); k.classList.add('ara'); setTimeout(() => { k.hidden = true; k.classList.remove('ara'); }, 350); }
  function naita(id, cls, svgSisu, tekst, ms) {
    const k = kiht(id, cls);
    k.innerHTML = `<div class="mrg-k"><svg viewBox="0 0 100 100" aria-hidden="true" stroke="${INKC}" stroke-linejoin="round" stroke-linecap="round">${svgSisu}</svg><p></p></div>`;
    k.querySelector('p').textContent = tekst;
    k.hidden = false; k.classList.remove('ara');
    clearTimeout(k.t); k.t = setTimeout(() => peida(id), ms);
  }
  function naitaMrg() {
    naita('mrg', '', krapsik(10, 10, 80), mrgTekst(), 5000);
    const kestus = mrgHeli(), nyyd = performance.now();
    F.viimaneMrg = nyyd; F.vaikiKuni = nyyd + kestus + 600;
  }

  // --- Pilt ---
  function pilt400() {
    const S = sc(), g = kogu(), osa = Math.min(1, s.edu / ees());
    let kog = ''; for (let i = 0; i < g.n && i < S.max; i++) kog += S.ese(i, g.korvid * S.max + i);
    const medal = g.korvid && S.korv ? S.korv(g.korvid) : '';
    return `<svg viewBox="0 0 400 330" class="puu ${F.olek || 'g'}" id="mfPilt" stroke="${INKC}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
      ${S.bg()}<g class="${S.voov ? 'voov' : ''}"><g id="mfKogu">${kog}</g><g id="mfUus">${g.n < S.max ? S.kasvav(osa, g.n, g.korvid * S.max + g.n) : ''}</g></g>${S.ees ? S.ees() : ''}${medal}${PILV}</svg>`;
  }
  function valmis() {
    const S = sc(), g = kogu(), nr = g.korvid * S.max + g.n;
    let tekst = S.teade(nr);
    g.n++; s.edu = 0; s.tana++;
    if (s.tana === s.arv) tekst += s.arv === 1 ? ' Tubli, rühm!' : ` Kõik ${s.arv} on valmis. Tubli, rühm!`;
    if (g.n >= S.max) { g.korvid++; g.n = 0; tekst += ' ' + S.tais; }
    hoia();
    const k = juur && juur.querySelector('.puu-kast'); if (k) k.innerHTML = pilt400();
    const t = $('pTana'); if (t) t.textContent = tanaTekst();
    naita('pidu', 'pidu', S.pidu(nr), tekst, 6500);
    kell(); F.vaikiKuni = performance.now() + 2600;
  }

  // --- Mikrofon ---
  const F = { voog: null, an: null, ac: null, id: 0, tase: 0, punane: 0, punaseAlgus: 0, viimaneMrg: -1e9, vaikiKuni: 0, olek: 'g', eelm: 0, hoitud: 0, joon: 0, lukk: null };
  let juur = null, suur = false;
  async function sisse() {
    try {
      F.voog = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      F.ac = new (window.AudioContext || window.webkitAudioContext)();
      F.an = F.ac.createAnalyser(); F.an.fftSize = 1024;
      F.ac.createMediaStreamSource(F.voog).connect(F.an);
      ctx();
      F.eelm = 0; joonista(); samm(); arkvel(true);
    } catch (e) { F.voog = null; joonista(); const t = $('fTeade'); if (t) t.textContent = 'Mikrofoni ei saanud kasutada. Luba mikrofon brauseri aadressiriba juures ja proovi uuesti.'; }
  }
  function valja() {
    cancelAnimationFrame(F.id);
    if (F.voog) F.voog.getTracks().forEach(t => t.stop());
    if (F.ac) F.ac.close();
    Object.assign(F, { voog: null, ac: null, an: null, tase: 0, eelm: 0 });
    hoia(); arkvel(suur);
  }
  function samm() {
    if (!F.an) return;
    const a = new Float32Array(F.an.fftSize); F.an.getFloatTimeDomainData(a);
    let r = 0; for (const v of a) r += v * v; r = Math.sqrt(r / a.length);
    const db = 20 * Math.log10(Math.max(r, 1e-5)) + 100;
    F.tase = F.tase * 0.85 + db * 0.15;
    const piir = piiriTase(), nyyd = performance.now();
    const oma = nyyd < F.vaikiKuni, liigVali = !oma && F.tase > piir + 10;
    let olek = liigVali ? 'r' : F.tase > piir ? 'k' : 'g';
    if (liigVali) { if (nyyd - F.punane > 400) F.punaseAlgus = nyyd; F.punane = nyyd; }
    if (oma) olek = F.olek || 'g'; else if (nyyd - F.punane < 1500) olek = 'r';
    F.olek = olek;
    if (s.mrg && liigVali && nyyd - F.punaseAlgus > 1500 && nyyd - F.viimaneMrg > 12000) naitaMrg();
    // kasv: roheline täies ulatuses, kollane pooleldi, punane ei loe
    const dt = Math.min(1000, nyyd - (F.eelm || nyyd)); F.eelm = nyyd;
    if (s.sees) {
      s.edu += dt / 1000 * (olek === 'g' ? 1 : olek === 'k' ? 0.5 : 0);
      if (s.edu >= ees()) valmis();
      if (nyyd - F.hoitud > 5000) { F.hoitud = nyyd; hoia(); }
    }
    if (juur && $('fR')) {
      for (const k of ['r', 'k', 'g']) $('f' + k.toUpperCase()).classList.toggle('on', olek === k);
      $('fTase').style.width = ribaKoht(F.tase) + '%';
      $('fTase').style.background = olek === 'r' ? '#E53935' : olek === 'k' ? '#F9A825' : '#47766F';
      const S = sc();
      $('fTeade').textContent = s.sees
        ? (olek === 'r' ? 'Liiga vali! ' + S.ootab : olek === 'k' ? 'Natuke vaiksemalt, siis läheb kiiremini.' : 'Hästi! ' + S.kasvab)
        : (olek === 'r' ? 'Liiga vali! Hingame sügavalt sisse ja välja.' : olek === 'k' ? 'Natuke vaiksemalt, palun.' : 'Hästi! Selline hääl sobib.');
      if (s.sees && nyyd - F.joon > 250) {
        F.joon = nyyd;
        const pe = $('mfPilt');
        if (pe) {
          pe.setAttribute('class', 'puu ' + olek);
          const g = kogu(), osa = Math.min(1, s.edu / ees());
          if (g.n < S.max) $('mfUus').innerHTML = S.kasvav(osa, g.n, g.korvid * S.max + g.n);
          $('pRiba').style.width = (osa * 100).toFixed(1) + '%';
          $('pTekst').textContent = `${mmss(s.edu)} / ${mmss(ees())}`;
        }
      }
    }
    F.id = requestAnimationFrame(samm);
  }
  // Tundlikkus 10 (vaikne ruum) … 90 (lärmakas ruum): mida vaiksem ruum, seda madalamalt läheb tuli kollaseks ja punaseks.
  const piiriTase = () => 40 + (s.tundlikkus - 10) * 0.45;
  const ribaKoht = (db) => Math.max(0, Math.min(100, (db - 20) * 1.4));
  function margid() { const k = juur && juur.querySelector('.tase .mk.k'), r = juur && juur.querySelector('.tase .mk.r'); if (k) k.style.left = ribaKoht(piiriTase()) + '%'; if (r) r.style.left = ribaKoht(piiriTase() + 10) + '%'; }
  // Ekraan ei lähe mürafoori ajal tumedaks ega lukustu (kui brauser seda lubab).
  async function arkvel(jah) {
    try {
      if (jah && !F.lukk && 'wakeLock' in navigator && document.visibilityState === 'visible') { F.lukk = await navigator.wakeLock.request('screen'); F.lukk.addEventListener('release', () => { F.lukk = null; }); }
      if (!jah && F.lukk) { await F.lukk.release(); F.lukk = null; }
    } catch (e) { /* brauser ei luba */ }
  }
  function suurVaade(jah) {
    suur = jah; document.body.classList.toggle('foor-suur', jah);
    if (jah) { if (document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); }
    else if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    arkvel(jah || !!F.voog);
  }

  // --- Vaade ---
  const tanaTekst = () => `Täna ${s.tana} / ${s.arv}`;
  function vaade() {
    const osa = Math.min(1, s.edu / ees()), S = sc(), g = kogu();
    return `<div class="foor"><div class="post"><i class="r" id="fR"></i><i class="k" id="fK"></i><i class="g" id="fG"></i></div>
      <div class="puuala">
        <div class="teade" id="fTeade">${F.voog ? '' : (s.sees ? 'Kui rühm on vaikne, ' + S.kasvab.charAt(0).toLowerCase() + S.kasvab.slice(1) : 'Mürafoor kuulab, kui vali on rühmas.')}</div>
        <div class="tase" title="Helitugevus. Kriipsud näitavad, kust algab kollane ja kust punane."><b id="fTase"></b><i class="mk k" style="left:${ribaKoht(piiriTase())}%"></i><i class="mk r" style="left:${ribaKoht(piiriTase() + 10)}%"></i></div>
        ${s.sees ? `<div class="puu-kast">${pilt400()}</div>
        <div class="puu-edu">${g.korvid ? `<span class="mf-tahed" title="Mitu korda on pilt täis saanud">★ ${g.korvid}</span>` : ''}<span class="mf-tana" id="pTana" title="Mitu on täna valmis ja mitu on eesmärk">${tanaTekst()}</span><span class="vaike">Järgmine ${sona()[0]}</span><div class="riba"><b id="pRiba" style="width:${(osa * 100).toFixed(1)}%"></b></div><b id="pTekst">${mmss(s.edu)} / ${mmss(ees())}</b></div>` : ''}
        <div class="rida"><button type="button" class="nupp tais suur" data-mf="mik">${F.voog ? 'Lülita välja' : '🎤 Lülita sisse'}</button><button type="button" class="nupp suur mf-suur" data-mf="suur">⛶ Suur vaade</button><button type="button" class="nupp mf-sulge" data-mf="sulge">✕ Sulge suur vaade</button></div>
      </div></div>
      <div class="foor-all">
        <div class="mrg-seaded">
          <label class="mrg-lyliti"><input type="checkbox" data-mf="sees" ${s.sees ? 'checked' : ''}> <b>Pilt kasvab, kui rühm on vaikne</b></label>
          <div class="mrg-osa"${s.sees ? '' : ' hidden'}>
            <div class="stseenid">${Object.entries(STSEENID).map(([id, t]) => `<button type="button" data-mfstseen="${id}" class="${s.stseen === id ? 'on' : ''}"><svg viewBox="0 0 100 100" aria-hidden="true" stroke="${INKC}" stroke-linejoin="round" stroke-linecap="round">${t.pidu(0)}</svg>${t.nimi}${s.kogud[id] && (s.kogud[id].n || s.kogud[id].korvid) ? `<small>${s.kogud[id].n}/${t.max}${s.kogud[id].korvid ? ` · ★${s.kogud[id].korvid}` : ''}</small>` : ''}</button>`).join('')}</div>
            <div class="rida"><span class="vaike mf-silt">Aeg kokku</span>${AJAD.map(m => `<button type="button" class="nupp vaikenupp${s.aeg === m ? ' tais' : ''}" data-mfaeg="${m}">${m} min</button>`).join('')}</div>
            <div class="rida"><span class="vaike mf-silt">Mitu ${sona()[1]} selle ajaga</span>${ARVUD.map(m => `<button type="button" class="nupp vaikenupp${s.arv === m ? ' tais' : ''}" data-mfarv="${m}">${m}</button>`).join('')}</div>
            <div class="rida"><b class="mf-kokku">${s.aeg} minutiga ${arvSona(s.arv)}: ${s.arv === 1 ? 'kogu aja peale üks' : `üks iga ${kestus(ees())} järel`}.</b><button type="button" class="nupp vaikenupp" data-mf="uuskord">Alusta uut korda</button><span class="vaike">(täna valmis ${s.tana})</span></div>
            <span class="vaike">Roheline aeg loeb täies ulatuses, kollane pooleldi, punane ei loe. Valmis asjad jäävad pildile ka järgmisteks päevadeks. Kui pilt saab täis, saab rühm tähe ★ ja pilt hakkab uuesti täituma. Igal pildil on oma kogu.</span>
            <div class="rida"><button type="button" class="nupp vaikenupp" data-mf="otsast">Alusta „${S.nimi}“ otsast</button><span class="vaike">${S.nimi}: ${g.n} / ${S.max}${g.korvid ? `, täis ${g.korvid} korda` : ''}</span></div>
          </div>
        </div>
        <div class="tundl"><label class="vaike">Tundlikkus: vaikne ruum ← <input type="range" data-mf="tundl" min="10" max="90" value="${s.tundlikkus}"> → lärmakas ruum</label>
          <span class="vaike">Vasakul on mikrofon tundlikum: tuli läheb punaseks juba vaiksema hääle peale. Paremal lubab tuli rohkem häält. Kollane ja punane kriips helitugevuse ribal näitavad piire.</span></div>
        <div class="mrg-seaded">
          <label class="mrg-lyliti"><input type="checkbox" data-mf="mrg" ${s.mrg ? 'checked' : ''}> <b>Märguanne punase tule korral</b></label>
          <div class="mrg-osa"${s.mrg ? '' : ' hidden'}>
            <div class="rida"><span class="vaike">Heli:</span>${MRG_HELID.map(([k, t]) => `<button type="button" class="nupp vaikenupp${s.mrgHeli === k ? ' tais' : ''}" data-mfheli="${k}">${t}</button>`).join('')}</div>
            <label class="vaike mrg-tekst">Mida Krapsik ütleb (võid muuta)<input type="text" data-mf="mrgtekst" maxlength="80" value="${esc(s.mrgTekst || '')}" placeholder="${MRG_VAIKE}"></label>
            <div class="rida"><button type="button" class="nupp vaikenupp" data-mf="proovi">Proovi märguannet</button><span class="vaike">Märguanne tuleb, kui tuli on üle poolteise sekundi punane. Uuesti tuleb see kõige varem 12 sekundi pärast.</span></div>
          </div>
        </div>
        <p class="privaatne">🔒 Mikrofoni heli mõõdetakse ainult selles seadmes. Midagi ei salvestata ega saadeta kuhugi. Brauser küsib alguses luba. Kui mürafoor töötab, ei lähe ekraan tumedaks.</p>
      </div>`;
  }
  function joonista() { if (!juur) return; juur.innerHTML = vaade(); hoia(); }

  function klikk(e) {
    const b = e.target.closest('button'); if (!b || !juur || !juur.contains(b)) return;
    const d = b.dataset;
    if (d.mf === 'mik') { if (F.voog) valja(); else { sisse(); return; } }
    else if (d.mf === 'suur') { suurVaade(true); return; }
    else if (d.mf === 'sulge') { suurVaade(false); return; }
    else if (d.mf === 'proovi') { naitaMrg(); return; }
    else if (d.mf === 'otsast') { if (!confirm(`Kas alustada „${sc().nimi}“ otsast? Kõik selle pildi valmis asjad kaovad.`)) return; s.kogud[s.stseen] = { n: 0, korvid: 0 }; s.edu = 0; }
    else if (d.mfstseen) s.stseen = d.mfstseen;
    else if (d.mfaeg) s.aeg = +d.mfaeg;
    else if (d.mfarv) s.arv = +d.mfarv;
    else if (d.mf === 'uuskord') { s.tana = 0; s.edu = 0; }
    else if (d.mfheli) { s.mrgHeli = d.mfheli; mrgHeli(); }
    else return;
    joonista();
  }
  function muutus(e) {
    const d = e.target.dataset; if (!d) return;
    if (d.mf === 'sees') { s.sees = e.target.checked; joonista(); }
    if (d.mf === 'mrg') { s.mrg = e.target.checked; if (!s.mrg) peida('mrg'); joonista(); }
  }
  function sisend(e) {
    const d = e.target.dataset; if (!d) return;
    if (d.mf === 'tundl') { s.tundlikkus = +e.target.value; margid(); hoia(); }
    if (d.mf === 'mrgtekst') { s.mrgTekst = e.target.value.slice(0, 80); hoia(); }
  }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && suur) suurVaade(false); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && F.voog) { valja(); joonista(); }
    if (!document.hidden && suur) arkvel(true);
  });

  window.Murafoor = {
    mount(el) {
      juur = el; el.classList.add('mf');
      if (!el.dataset.mfSeotud) { el.addEventListener('click', klikk); el.addEventListener('change', muutus); el.addEventListener('input', sisend); el.dataset.mfSeotud = '1'; }
      joonista();
    },
    unmount() { if (suur) suurVaade(false); if (F.voog) valja(); peida('mrg'); juur = null; },
    // testimiseks: pilt antud stseeni, valmis asjade arvu ja kasvu osaga
    proov(id, n, osa) { const v = { st: s.stseen, edu: s.edu, k: s.kogud[id] }; s.stseen = id; s.kogud[id] = { n, korvid: 1 }; s.edu = osa * ees(); const r = pilt400(); Object.assign(s, { stseen: v.st, edu: v.edu }); s.kogud[id] = v.k; if (!v.k) delete s.kogud[id]; return r; },
    STSEENID,
  };
})();
