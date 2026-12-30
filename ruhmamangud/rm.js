'use strict';
// Rühmamängude tegija: menüü, eelvaade ja printimine. Kõik käib brauseris, nimesid ei saadeta kuhugi.
(() => {
  const $ = (id) => document.getElementById(id);
  const VOTI = 'krapsik-ruhmamangud';
  const ALG = {
    mang: 'loto', pakid: ['koduloomad', 'metsloomad'], lisa: [], eemalda: [],
    stiil: 'varviline', kuj: 'mets', teg: 'krapsik', ri: 'ilma', mv: 0,
    nimed: '', mangijad: 4, komplekte: 1, seeme: 0, g: {},
  };
  let s;
  try { s = { ...ALG, ...JSON.parse(localStorage.getItem(VOTI) || '{}'), nimed: '' }; } catch (e) { s = { ...ALG }; }
  for (const k of ['stiil', 'kuj', 'teg', 'ri']) if (!({ stiil: PILDISTIILID, kuj: KUJUNDUSED, teg: TEGELASED, ri: RIIETUS })[k][s[k]]) s[k] = ALG[k];
  if (!MANGUD[s.mang]) s.mang = ALG.mang;
  const m = location.hash.slice(1); if (MANGUD[m]) s.mang = m;
  const hoia = () => { try { const { nimed, ...x } = s; localStorage.setItem(VOTI, JSON.stringify(x)); } catch (e) { /* */ } };
  const sead = (id = s.mang) => ({ ...MANGUD[id].alg, ...(s.g[id] || {}) });
  const nimed = () => s.nimed.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 40);
  function poolList() {
    const out = [];
    for (const p of s.pakid) if (PAKID[p]) for (const k of PAKID[p].pildid) if (!out.includes(k)) out.push(k);
    for (const k of s.lisa) if (PILDID[k] && !out.includes(k)) out.push(k);
    return out.filter(k => !s.eemalda.includes(k));
  }
  const vajabPilte = () => {
    const sd = sead();
    if (s.mang === 'taring') return false;
    if (s.mang === 'bingo') return ['pildid', 'sonad'].includes(sd.sisu);
    return true;
  };
  // Mängu nupu väike pilt (oma joonis, mitte emoji).
  const ruut = (x, y, w, h, f, st = '#47766F', rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${st}" stroke-width="1.1"/>`;
  const MIK = {
    loto: () => ruut(2, 2, 36, 36, '#E6F1EA', '#47766F', 4) + [[5, 5, 'oun'], [21, 5, 'kass'], [5, 21, 'auto'], [21, 21, 'lill']].map(([x, y, k]) => ruut(x, y, 14, 14, '#fff') + pilt(k, x + 1.5, y + 1.5, 11, { joon: 5 })).join(''),
    memo: () => `<g transform="rotate(-12 14 21)">${ruut(4, 8, 19, 25, '#47766F', '#35605A', 3)}<circle cx="13.5" cy="20.5" r="5" fill="#fff"/></g><g transform="rotate(10 26 20)">${ruut(17, 7, 19, 25, '#fff', '#47766F', 3)}${pilt('kass', 18.5, 11, 16, { joon: 5 })}</g>`,
    bingo: () => { let s = ruut(2, 2, 36, 36, '#FFF5DC', '#B8891F', 4); for (let i = 0; i < 9; i++) { const x = 5 + (i % 3) * 10.3, y = 5 + Math.floor(i / 3) * 10.3; s += ruut(x, y, 9.4, 9.4, '#fff', '#B8891F', 1.5); if ([0, 4, 8].includes(i)) s += i === 4 ? `<polygon points="${tahtKuju(x + 4.7, y + 4.9, 4.2, 1.8)}" fill="#ffd54f" stroke="#B8891F" stroke-width=".7"/>` : `<circle cx="${x + 4.7}" cy="${y + 4.7}" r="3.1" fill="#E08A4F"/>`; } return s; },
    doomino: () => `<g transform="rotate(-14 20 20)">${ruut(2, 11, 36, 18, '#fff', '#E08A4F', 3.5)}<line x1="20" y1="13" x2="20" y2="27" stroke="#E08A4F" stroke-width="1" stroke-dasharray="1.6 1.2"/>${pilt('oun', 4.5, 12.5, 14, { joon: 5 })}<circle cx="25" cy="16" r="1.8" fill="#263633"/><circle cx="29" cy="20" r="1.8" fill="#263633"/><circle cx="33" cy="24" r="1.8" fill="#263633"/></g>`,
    taring: () => `<path d="M7 13L19 7L35 11L23 17Z" fill="#E6F1EA" stroke="#47766F" stroke-width="1.1" stroke-linejoin="round"/><path d="M23 17L35 11V29L23 35Z" fill="#D2E6DA" stroke="#47766F" stroke-width="1.1" stroke-linejoin="round"/>${ruut(7, 13, 16, 22, '#fff', '#47766F', 1)}${pilt('janes', 7.5, 15, 15, { joon: 5 })}<circle cx="21" cy="11.5" r="1.3" fill="#263633"/><circle cx="29" cy="20" r="1.3" fill="#263633"/><circle cx="29" cy="26" r="1.3" fill="#263633"/>`,
  };
  const pisi = (k, cls = '') => `<button type="button" class="pk${cls}" data-pilt="${k}" title="${esc(PILDID[k].sona)}"><svg viewBox="0 0 100 100">${pilt(k, 6, 6, 88)}</svg></button>`;

  // --- Menüü -------------------------------------------------------------------
  function joonistaMenuu() {
    const sd = sead(), M = MANGUD[s.mang], pool = poolList();
    $('mang').innerHTML = Object.entries(MANGUD).map(([id, g]) => `<button type="button" data-mang="${id}" class="${s.mang === id ? 'on' : ''}"><i><svg viewBox="0 0 40 40">${MIK[id]()}</svg></i><b>${g.nimi}</b><small>${g.kirj}</small></button>`).join('');
    $('seadedPealkiri').textContent = M.nimi;
    $('seaded').innerHTML = M.valikud.filter(v => !v.nah || v.nah(sd)).map(v => `<div class="srida"><span>${v.silt}</span><div class="seg seg-s">${v.v.map(([x, t]) => {
      const on = v.multi ? (sd[v.k] || []).includes(x) : sd[v.k] === x;
      return `<button type="button" data-sk="${v.k}|${typeof x}|${x}" class="${on ? 'on' : ''}">${t}</button>`;
    }).join('')}</div></div>`).join('');
    // Pildid
    $('pildidSamm').hidden = !vajabPilte();
    $('pildidNote').textContent = s.mang === 'bingo' || !SOBIVUSED[sd.sobivus] || !SOBIVUSED[sd.sobivus].arv ? '' : 'Pildid on loendamiseks: kaardil on mitu sama pilti.';
    $('pakid').innerHTML = Object.entries(PAKID).map(([id, p]) => `<button type="button" data-pakk="${id}" class="${s.pakid.includes(id) ? 'on' : ''}">${p.ik} ${p.nimi}</button>`).join('');
    $('poolArv').textContent = pool.length ? `· ${pool.length}` : '';
    $('pool').innerHTML = pool.length ? pool.map(k => pisi(k, ' on')).join('') : '<p class="hint">Vali vähemalt üks pildipakk või lisa pilte ükshaaval.</p>';
    if (!$('koik').hidden) $('koik').innerHTML = Object.keys(PILDID).map(k => pisi(k, pool.includes(k) ? ' on' : '')).join('');
    $('koikPildid').textContent = $('koik').hidden ? '＋ Vali pilte ise kogu pildikogust (191)' : '− Peida pildikogu';
    // Liikumistäringu tegevused
    const tg = s.mang === 'taring';
    $('tegevusedSamm').hidden = !tg;
    if (tg) {
      const valitud = (sd.tegevused || []).slice(0, 6);
      $('tegevused').innerHTML = Object.entries(TEGEVUSED).map(([k, t]) => {
        const i = valitud.indexOf(k);
        return `<button type="button" data-teg="${k}" class="tv${i >= 0 ? ' on' : ''}"><svg viewBox="0 0 100 100">${pilt(t.pilt, 4, 4, 92)}</svg><span>${t.t.charAt(0) + t.t.slice(1).toLocaleLowerCase('et')}</span>${i >= 0 ? `<em>${i + 1}</em>` : ''}</button>`;
      }).join('');
      $('tegevusedInfo').textContent = valitud.length < 6 ? `Valitud ${valitud.length} / 6. Puuduvad täidan ise.` : 'Valitud 6 / 6. Uue valimiseks eemalda enne üks.';
    }
    // Kujundus
    const naide = pool.find(k => !['lumehelves', 'vihm'].includes(k)) || 'kass';
    $('stiil').innerHTML = Object.entries(PILDISTIILID).map(([id, p]) => `<button type="button" data-stiil="${id}" class="sw${s.stiil === id ? ' on' : ''}" title="${p.kirj}"><svg viewBox="0 0 40 40"><rect x="1" y="1" width="38" height="38" rx="5" fill="#fff"/>${stiilPilt(naide, 5, 5, 30, id)}</svg><span>${p.nimi}</span></button>`).join('');
    $('kuj').innerHTML = Object.entries(KUJUNDUSED).map(([id, p]) => { const k = kaart(2, 2, 36, 36, id, 1); return `<button type="button" data-kuj="${id}" class="sw${s.kuj === id ? ' on' : ''}"><svg viewBox="0 0 40 40">${k.alla}${stiilPilt(naide, 9, 9, 22, s.stiil)}${k.peale}</svg><span>${p.nimi}</span></button>`; }).join('');
    $('teg').innerHTML = Object.entries(TEGELASED).map(([id, t]) => `<button type="button" data-tg="${id}" class="sw${s.teg === id ? ' on' : ''}"><svg viewBox="0 0 100 100">${tegelane(id, s.ri, 4, 4, 92)}</svg><span>${t.nimi}</span></button>`).join('');
    $('ri').innerHTML = Object.entries(RIIETUS).map(([id, r]) => `<button type="button" data-ri="${id}" class="sw${s.ri === id ? ' on' : ''}"><svg viewBox="0 0 100 100">${tegelane(s.teg, id, 4, 4, 92)}</svg><span>${r.nimi}</span></button>`).join('');
    $('rmDefs').innerHTML = defs(s.kuj);
    // Mängijad
    const nn = nimed();
    $('mangijadSamm').querySelector('h2 .t').textContent = M.mangijad ? 'Mängijad' : 'Komplektid';
    $('nimedRida').hidden = !M.mangijad;
    $('mangijadRida').hidden = !M.mangijad || !!nn.length;
    $('komplekteRida').hidden = !!M.mangijad;
    $('mangijad').value = s.mangijad; $('komplekte').value = s.komplekte;
    $('varv').querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.v === s.mv));
  }

  // --- Lehed -------------------------------------------------------------------
  function koosta() {
    const sd = sead(), nn = nimed();
    const o = { pool: poolList(), sd, nimed: nn, mangijad: s.mangijad, komplekte: s.komplekte, stiil: s.stiil, kuj: s.kuj, teg: s.teg, ri: s.ri, mv: s.mv };
    o.seed = hash([s.mang, JSON.stringify(sd), o.pool.join(','), s.seeme].join('|'));
    if (vajabPilte() && !o.pool.length) return { lehed: [], teade: 'Vali vasakul vähemalt üks pildipakk.' };
    return MANGUD[s.mang].tee(o);
  }
  let taimer = 0;
  function eelvaade() {
    hoia();
    let r;
    try { r = koosta(); } catch (e) { console.error(e); r = { lehed: [], teade: 'Midagi läks valesti. Proovi teist valikut.' }; }
    const n = r.lehed.length;
    $('count').textContent = n === 1 ? '1 leht' : `${n} lehte`;
    $('prindi').disabled = !n;
    $('mobiil').textContent = n ? `${n} lehte · vaata ja prindi ↓` : 'Vali mäng ja pildid';
    $('teade').hidden = !r.teade; $('teade').textContent = r.teade || '';
    $('lehed').innerHTML = n ? r.lehed.map(l => `<figure>${l.svg}<figcaption>${esc(l.silt)}</figcaption></figure>`).join('') : `<div class="empty">${esc(r.teade || 'Vali vasakul mäng ja pildid.')}</div>`;
  }
  function uuenda(kohe) { joonistaMenuu(); clearTimeout(taimer); if (kohe) eelvaade(); else taimer = setTimeout(eelvaade, 140); }

  function lylitaPilt(k) {
    const pool = poolList();
    if (pool.includes(k)) { if (s.lisa.includes(k)) s.lisa = s.lisa.filter(x => x !== k); else s.eemalda = [...s.eemalda, k]; }
    else { s.eemalda = s.eemalda.filter(x => x !== k); if (!poolList().includes(k)) s.lisa = [...s.lisa, k]; }
  }

  document.querySelector('.panel').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.mang) s.mang = d.mang;
    else if (d.sk) {
      const [k, tyyp, x] = d.sk.split('|'), sd = sead(), v = MANGUD[s.mang].valikud.find(q => q.k === k);
      const val = tyyp === 'number' ? +x : tyyp === 'boolean' ? x === 'true' : x;
      if (v.multi) { const cur = sd[k] || []; sd[k] = cur.includes(val) ? (cur.length > 1 ? cur.filter(q => q !== val) : cur) : [...cur, val]; }
      else sd[k] = val;
      s.g[s.mang] = sd;
    }
    else if (d.pakk) s.pakid = s.pakid.includes(d.pakk) ? s.pakid.filter(x => x !== d.pakk) : [...s.pakid, d.pakk];
    else if (d.pilt) lylitaPilt(d.pilt);
    else if (d.teg) {
      const sd = sead(), cur = (sd.tegevused || []).slice(0, 6);
      if (cur.includes(d.teg)) sd.tegevused = cur.filter(x => x !== d.teg);
      else if (cur.length < 6) sd.tegevused = [...cur, d.teg];
      else return;
      s.g.taring = sd;
    }
    else if (d.stiil) s.stiil = d.stiil;
    else if (d.kuj) s.kuj = d.kuj;
    else if (d.tg) s.teg = d.tg;
    else if (d.ri) s.ri = d.ri;
    else if (b.parentElement.id === 'varv') s.mv = +d.v;
    else if (b.id === 'koikPildid') { $('koik').hidden = !$('koik').hidden; }
    else if (b.id === 'tyhjendaPildid') { s.pakid = []; s.lisa = []; s.eemalda = []; }
    else if (b.id === 'uued') s.seeme = (s.seeme || 0) + 1;
    else if (b.id === 'lahtesta') { s = { ...ALG, mang: s.mang }; $('nimed').value = ''; $('koik').hidden = true; }
    else return;
    uuenda();
  });
  $('teema').innerHTML = '<option value="">＋ Lisa teema või tähtpäeva pildid…</option>' + TEEMAD.map(t => `<option value="${t.id}">${t.ikoon} ${esc(t.nimi)}</option>`).join('');
  $('teema').addEventListener('change', () => {
    const t = TEEMAD.find(x => x.id === $('teema').value);
    if (t) { for (const k of t.pildid) if (PILDID[k]) { s.eemalda = s.eemalda.filter(x => x !== k); if (!poolList().includes(k)) s.lisa = [...s.lisa, k]; } }
    $('teema').value = '';
    uuenda();
  });
  $('nimed').addEventListener('input', () => { s.nimed = $('nimed').value; uuenda(); });
  $('mangijad').addEventListener('input', () => { s.mangijad = Math.max(1, Math.min(40, +$('mangijad').value || 1)); uuenda(); });
  $('komplekte').addEventListener('input', () => { s.komplekte = Math.max(1, Math.min(10, +$('komplekte').value || 1)); uuenda(); });
  $('prindi').onclick = () => window.print();
  window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (MANGUD[h]) { s.mang = h; uuenda(true); } });

  Promise.all([document.fonts.load('400 10px KK'), document.fonts.load('700 10px KK')]).finally(() => uuenda(true));
})();
