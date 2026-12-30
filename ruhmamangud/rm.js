'use strict';
// Krapsiku tegijate menüü, eelvaade ja printimine (rühmamängud, meisterdamine, päevakava).
// Leht annab ette RM = { voti, mangud, alg, silt }. Kõik käib brauseris, nimesid ei saadeta kuhugi.
(() => {
  const $ = (id) => document.getElementById(id);
  const MG = RM.mangud, VOTI = RM.voti;
  const ALG = {
    mang: RM.alg || Object.keys(MG)[0], pakid: RM.pakid || ['koduloomad', 'metsloomad'], lisa: [], eemalda: [],
    stiil: 'varviline', kuj: RM.kuj || 'mets', teg: 'krapsik', ri: 'ilma', mv: 0,
    nimed: '', mangijad: 4, komplekte: 1, seeme: 0, g: {},
  };
  let s;
  try { s = { ...ALG, ...JSON.parse(localStorage.getItem(VOTI) || '{}'), nimed: '' }; } catch (e) { s = { ...ALG }; }
  for (const k of ['stiil', 'kuj', 'teg', 'ri']) if (!({ stiil: PILDISTIILID, kuj: KUJUNDUSED, teg: TEGELASED, ri: RIIETUS })[k][s[k]]) s[k] = ALG[k];
  if (!MG[s.mang]) s.mang = ALG.mang;
  const m = location.hash.slice(1); if (MG[m]) s.mang = m;
  const hoia = () => { try { const { nimed, ...x } = s; localStorage.setItem(VOTI, JSON.stringify(x)); } catch (e) { /* */ } };
  const sead = (id = s.mang) => ({ ...MG[id].alg, ...(s.g[id] || {}) });
  const nimed = () => s.nimed.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 40);
  function poolList() {
    const out = [];
    for (const p of s.pakid) if (PAKID[p]) for (const k of PAKID[p].pildid) if (!out.includes(k)) out.push(k);
    for (const k of s.lisa) if (PILDID[k] && !out.includes(k)) out.push(k);
    return out.filter(k => !s.eemalda.includes(k));
  }
  const M = () => MG[s.mang];
  const vajabPilte = () => { const f = M().pildid; return f === undefined ? true : typeof f === 'function' ? f(sead()) : !!f; };
  const osad = () => M().osad || ['stiil', 'kuj', 'teg', 'ri'];
  const stiilid = () => M().stiilid || Object.keys(PILDISTIILID);
  const pisi = (k, cls = '') => `<button type="button" class="pk${cls}" data-pilt="${k}" title="${esc(PILDID[k].sona)}"><svg viewBox="0 0 100 100">${pilt(k, 6, 6, 88)}</svg></button>`;

  // --- Menüü -------------------------------------------------------------------
  function joonistaMenuu() {
    const sd = sead(), g = M(), pool = poolList();
    if (!stiilid().includes(s.stiil)) s.stiil = stiilid()[0];
    $('mang').innerHTML = Object.entries(MG).map(([id, x]) => `<button type="button" data-mang="${id}" class="${s.mang === id ? 'on' : ''}"><i><svg viewBox="0 0 40 40">${x.ik()}</svg></i><b>${x.nimi}</b><small>${x.kirj}</small></button>`).join('');
    $('seadedPealkiri').textContent = g.nimi;
    $('seaded').innerHTML = g.valikud.filter(v => !v.nah || v.nah(sd)).map(v => {
      if (v.tekst) return `<div class="srida"><span>${v.silt}</span><input type="text" class="tk" data-tk="${v.k}" maxlength="${v.max || 30}" placeholder="${esc(v.ph || '')}" value="${esc(sd[v.k] || '')}"></div>`;
      return `<div class="srida"><span>${v.silt}</span><div class="seg seg-s">${v.v.map(([x, t]) => {
        const on = v.multi ? (sd[v.k] || []).includes(x) : sd[v.k] === x;
        return `<button type="button" data-sk="${v.k}|${typeof x}|${x}" class="${on ? 'on' : ''}">${t}</button>`;
      }).join('')}</div></div>`;
    }).join('') + (g.selgitus ? `<p class="hint">${g.selgitus(sd)}</p>` : '');
    // Pildid
    $('pildidSamm').hidden = !vajabPilte();
    $('pildidNote').textContent = g.pildidNote ? g.pildidNote(sd) : '';
    $('pakid').innerHTML = Object.entries(PAKID).map(([id, p]) => `<button type="button" data-pakk="${id}" class="${s.pakid.includes(id) ? 'on' : ''}">${p.ik} ${p.nimi}</button>`).join('');
    $('poolArv').textContent = pool.length ? `· ${pool.length}` : '';
    $('pool').innerHTML = pool.length ? pool.map(k => pisi(k, ' on')).join('') : '<p class="hint">Vali vähemalt üks pildipakk või lisa pilte ükshaaval.</p>';
    if (!$('koik').hidden) $('koik').innerHTML = Object.keys(PILDID).map(k => pisi(k, pool.includes(k) ? ' on' : '')).join('');
    $('koikPildid').textContent = $('koik').hidden ? `＋ Vali pilte ise kogu pildikogust (${Object.keys(PILDID).length})` : '− Peida pildikogu';
    // Korjaja: valitakse järjekorras (täringu tegevused, päevakava, maskid)
    const kj = g.korjaja;
    $('tegevusedSamm').hidden = !kj;
    if (kj) {
      const valitud = (sd[kj.k] || []).slice(0, kj.max);
      $('korjajaPealkiri').textContent = kj.silt;
      $('tegevused').className = 'tegevused' + (kj.lai ? ' lai' : '');
      $('tegevused').innerHTML = kj.kirjed(s).map(([k, svg, t]) => {
        const i = valitud.indexOf(k);
        return `<button type="button" data-teg="${k}" class="tv${i >= 0 ? ' on' : ''}"><svg viewBox="0 0 100 100">${svg}</svg><span>${esc(t)}</span>${i >= 0 ? `<em>${i + 1}</em>` : ''}</button>`;
      }).join('');
      $('tegevusedInfo').textContent = kj.info(valitud.length, kj.max);
      $('korjajaNupud').hidden = !kj.nupud;
    }
    // Kujundus
    const nk = osad();
    $('kujundusSamm').hidden = !nk.length;
    for (const k of ['stiil', 'kuj', 'teg', 'ri']) $(k + 'Osa').hidden = !nk.includes(k);
    $('tegSilt').textContent = g.tegSilt || '(lehe päises ja kaartide tagaküljel)';
    const naide = g.naide || pool.find(k => !['lumehelves', 'vihm'].includes(k)) || 'kass';
    $('stiil').innerHTML = stiilid().map(id => { const p = PILDISTIILID[id]; return `<button type="button" data-stiil="${id}" class="sw${s.stiil === id ? ' on' : ''}" title="${p.kirj}"><svg viewBox="0 0 40 40"><rect x="1" y="1" width="38" height="38" rx="5" fill="#fff"/>${stiilPilt(naide, 5, 5, 30, id)}</svg><span>${p.nimi}</span></button>`; }).join('');
    $('kuj').innerHTML = Object.entries(KUJUNDUSED).map(([id, p]) => { const k = kaart(2, 2, 36, 36, id, 1); return `<button type="button" data-kuj="${id}" class="sw${s.kuj === id ? ' on' : ''}"><svg viewBox="0 0 40 40">${k.alla}${stiilPilt(naide, 9, 9, 22, s.stiil)}${k.peale}</svg><span>${p.nimi}</span></button>`; }).join('');
    $('teg').innerHTML = Object.entries(TEGELASED).map(([id, t]) => `<button type="button" data-tg="${id}" class="sw${s.teg === id ? ' on' : ''}"><svg viewBox="0 0 100 100">${tegelane(id, s.ri, 4, 4, 92)}</svg><span>${t.nimi}</span></button>`).join('');
    $('ri').innerHTML = Object.entries(RIIETUS).filter(([id]) => !(g.ilmaRiieteta || []).includes(id)).map(([id, r]) => `<button type="button" data-ri="${id}" class="sw${s.ri === id ? ' on' : ''}"><svg viewBox="0 0 100 100">${tegelane(nk.includes('teg') ? s.teg : (g.riNaide ? g.riNaide(sd) : 'krapsik'), id, 4, 4, 92)}</svg><span>${r.nimi}</span></button>`).join('');
    $('rmDefs').innerHTML = defs(s.kuj);
    // Mängijad / nimed / komplektid
    const nn = nimed(), ni = g.nimed || {};
    $('mangijadSamm').querySelector('h2 .t').textContent = g.mangijad ? (ni.pealkiri || 'Mängijad') : 'Komplektid';
    $('nimedRida').hidden = !g.mangijad;
    $('nimed').placeholder = ni.ph || 'Laste nimed tahvlitele, üks nimi reale (ei pea)\nMia\nKarl\nSofia';
    $('nimedHint').textContent = (ni.hint || 'Igaüks saab oma tahvli.') + ' 🔒 Nimed jäävad sinu arvutisse, neid ei saadeta kuhugi.';
    $('mangijadRida').hidden = !g.mangijad || !!nn.length || g.nimedetaArv === false;
    $('mangijadSilt').textContent = ni.arvSilt || 'tahvlit';
    $('mangijadEes').textContent = ni.arvEes || 'Nimedeta:';
    $('komplekteRida').hidden = !!g.mangijad || g.komplektid === false;
    $('komplekteSilt').textContent = g.komplekteSilt || 'Mitu komplekti:';
    $('uued').hidden = g.sega === false;
    $('mangijadSamm').hidden = !g.mangijad && g.komplektid === false && g.sega === false;
    $('mangijad').value = s.mangijad; $('komplekte').value = s.komplekte;
    $('varv').querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.v === s.mv));
    $('paberHint').textContent = g.paber || 'Kaardid ja täringud peavad kauem vastu paksemal paberil (160–200 g) või kilega kaetult. Paber: A4, suurus 100 %.';
  }

  // --- Lehed -------------------------------------------------------------------
  function koosta() {
    const sd = sead(), nn = nimed();
    const o = { pool: poolList(), sd, nimed: nn, mangijad: s.mangijad, komplekte: s.komplekte, stiil: s.stiil, kuj: s.kuj, teg: s.teg, ri: s.ri, mv: s.mv, silt: M().silt || RM.silt };
    o.seed = hash([s.mang, JSON.stringify(sd), o.pool.join(','), s.seeme].join('|'));
    if (vajabPilte() && !o.pool.length) return { lehed: [], teade: 'Vali vasakul vähemalt üks pildipakk.' };
    return M().tee(o);
  }
  let taimer = 0;
  function eelvaade() {
    hoia();
    let r;
    try { r = koosta(); } catch (e) { console.error(e); r = { lehed: [], teade: 'Midagi läks valesti. Proovi teist valikut.' }; }
    const n = r.lehed.length;
    $('count').textContent = n === 1 ? '1 leht' : `${n} lehte`;
    $('prindi').disabled = !n;
    $('mobiil').textContent = n ? `${n === 1 ? '1 leht' : n + ' lehte'} · vaata ja prindi ↓` : 'Tee valikud';
    $('teade').hidden = !r.teade; $('teade').textContent = r.teade || '';
    $('lehed').innerHTML = n ? r.lehed.map(l => `<figure>${l.svg}<figcaption>${esc(l.silt)}</figcaption></figure>`).join('') : `<div class="empty">${esc(r.teade || 'Tee vasakul valikud.')}</div>`;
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
      const [k, tyyp, x] = d.sk.split('|'), sd = sead(), v = M().valikud.find(q => q.k === k);
      const val = tyyp === 'number' ? +x : tyyp === 'boolean' ? x === 'true' : x;
      if (v.multi) { const cur = sd[k] || []; sd[k] = cur.includes(val) ? (cur.length > 1 ? cur.filter(q => q !== val) : cur) : [...cur, val]; }
      else sd[k] = val;
      s.g[s.mang] = sd;
    }
    else if (d.pakk) s.pakid = s.pakid.includes(d.pakk) ? s.pakid.filter(x => x !== d.pakk) : [...s.pakid, d.pakk];
    else if (d.pilt) lylitaPilt(d.pilt);
    else if (d.teg) {
      const kj = M().korjaja, sd = sead(), cur = (sd[kj.k] || []).slice(0, kj.max);
      if (cur.includes(d.teg)) { if (cur.length <= (kj.min || 0)) return; sd[kj.k] = cur.filter(x => x !== d.teg); }
      else if (cur.length < kj.max) sd[kj.k] = [...cur, d.teg];
      else return;
      s.g[s.mang] = sd;
    }
    else if (b.id === 'korjajaKoik') { const kj = M().korjaja, sd = sead(); sd[kj.k] = kj.kirjed(s).map(x => x[0]).slice(0, kj.max); s.g[s.mang] = sd; }
    else if (b.id === 'korjajaAlg') { const kj = M().korjaja, sd = sead(); sd[kj.k] = [...MG[s.mang].alg[kj.k]]; s.g[s.mang] = sd; }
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
  // Tekstiväli (nt sünnipäevalapse vanus): menüüd ei joonistata ümber, et kursor jääks paika.
  $('seaded').addEventListener('input', (e) => {
    const t = e.target.closest('[data-tk]');
    if (!t) return;
    const sd = sead(); sd[t.dataset.tk] = t.value; s.g[s.mang] = sd;
    clearTimeout(taimer); taimer = setTimeout(eelvaade, 250);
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
  window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (MG[h]) { s.mang = h; uuenda(true); } });

  Promise.all([document.fonts.load('400 10px KK'), document.fonts.load('700 10px KK')]).finally(() => uuenda(true));
})();
