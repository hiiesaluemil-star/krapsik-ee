'use strict';
// Krapsiku hommikuringi ekraan. Kõik andmed (nimed, valikud) jäävad selle seadme brauserisse.
// Mikrofoni heli mõõdetakse ainult siin, seda ei salvestata ega saadeta kuhugi.
(() => {
  const $ = (id) => document.getElementById(id);
  const VOTI = 'krapsik-hommikuring';
  const tana = new Date();
  const PAEV = `${tana.getFullYear()}-${tana.getMonth() + 1}-${tana.getDate()}`;
  let s;
  try { s = JSON.parse(localStorage.getItem(VOTI) || '{}'); } catch (e) { s = {}; }
  s = { nimed: [], kava: PAEVA_ALG, eemalda: true, tundlikkus: 50, mrg: true, mrgHeli: 'kell', mrgTekst: '', puuSees: true, puuEesmark: 20, puuEdu: 0, ...s };
  s.puu = { viljad: [], korvid: 0, kokku: 0, ...(s.puu || {}) };
  // Päevased asjad (kohalolek, ilm, tuju, tehtud) algavad iga päev otsast.
  if (s.paev !== PAEV) Object.assign(s, { paev: PAEV, kohal: null, ilm: [], kraad: null, tujud: {}, tehtud: [], loendur: 0, valitud: [], puuEdu: 0 });
  const hoia = () => { try { localStorage.setItem(VOTI, JSON.stringify(s)); } catch (e) { /* */ } };
  const svg = (inner, vb = '0 0 100 100') => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
  const P = (k) => PILDID[k] ? svg(pilt(k, 4, 4, 92)) : '';
  const nadalapaev = (d) => (d.getDay() + 6) % 7;
  const suur1 = (t) => t.charAt(0) + t.slice(1).toLocaleLowerCase('et');

  // --- Ikoonid sakkidel -----------------------------------------------------------------------
  const kalender = () => svg(`<rect x="10" y="18" width="80" height="72" rx="10" fill="#fff" stroke="#263633" stroke-width="5"/><path d="M10 40H90" stroke="#263633" stroke-width="5"/><rect x="12" y="20" width="76" height="18" rx="6" fill="#E53935"/><path d="M30 10V26M70 10V26" stroke="#263633" stroke-width="6" stroke-linecap="round"/><text x="50" y="80" font-size="36" font-weight="700" text-anchor="middle" fill="#263633" font-family="KK">${tana.getDate()}</text>`);
  const ratasIk = () => svg([0, 1, 2, 3, 4, 5].map(i => { const a0 = i * Math.PI / 3, a1 = a0 + Math.PI / 3; return `<path d="M50 54L${f2(50 + 40 * Math.cos(a0))} ${f2(54 + 40 * Math.sin(a0))}A40 40 0 0 1 ${f2(50 + 40 * Math.cos(a1))} ${f2(54 + 40 * Math.sin(a1))}Z" fill="${RAAMID[i]}" stroke="#263633" stroke-width="2.5"/>`; }).join('') + '<circle cx="50" cy="54" r="7" fill="#fff" stroke="#263633" stroke-width="3"/><path d="M42 4H58L50 18Z" fill="#263633"/>');
  const foorIk = () => svg('<rect x="30" y="6" width="40" height="88" rx="14" fill="#263633"/><circle cx="50" cy="26" r="10" fill="#E53935"/><circle cx="50" cy="50" r="10" fill="#FDD835"/><circle cx="50" cy="74" r="10" fill="#43A047"/>');
  const VAATED = [
    ['tana', 'Täna', kalender], ['ilm', 'Ilm', () => P('poolpilv')], ['kes', 'Kes on siin?', () => P('hring')], ['tuju', 'Tuju', () => P('roomus')],
    ['kava', 'Päevakava', () => P('klotsid')], ['taimer', 'Taimer', () => P('kell')], ['ratas', 'Nimeratas', ratasIk], ['foor', 'Mürafoor', foorIk], ['salm', 'Salm ja küsimus', () => P('raamat')],
  ];
  let vaade = VAATED.some(v => v[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'tana';
  function sakid() { $('tabs').innerHTML = VAATED.map(([id, t, ik]) => `<button type="button" data-v="${id}" class="${vaade === id ? 'on' : ''}">${ik()}<span>${t}</span></button>`).join(''); }

  // --- Täna -----------------------------------------------------------------------------------
  function joonistaTana() {
    const np = nadalapaev(tana), aa = aastaaegKuust(tana.getMonth()), c = NADAL_VARV[np];
    const eile = NADALAPAEVAD[(np + 6) % 7], homme = NADALAPAEVAD[(np + 1) % 7];
    const tulevad = TEEMAD.filter(t => t.kuupaev).map(t => ({ t, d: jargmineKord(t, tana) })).filter(x => x.d).sort((a, b) => a.d - b.d);
    const tp = tulevad[0], paevi = tp ? Math.round((tp.d - new Date(tana.getFullYear(), tana.getMonth(), tana.getDate())) / 864e5) : 0;
    const millal = !tp ? '' : paevi === 0 ? 'täna!' : paevi === 1 ? 'homme!' : `${paevi} päeva pärast`;
    return `<div class="tana">
      <div class="paevakaart" style="background:${hele(c, 0.55)}">
        <div class="silt">TÄNA ON</div>
        <div class="paev">${NADALAPAEVAD[np]}</div>
        <div class="kp">${tana.getDate()}. ${KUUNIMED[tana.getMonth()]} ${tana.getFullYear()}</div>
        <div class="tahed">${PAEVATAHT.map((t, i) => `<span class="${i === np ? 'on' : ''}" style="background:${i === np ? '#fff' : hele(NADAL_VARV[i], 0.4)}" title="${suur1(NADALAPAEVAD[i])}">${t}</span>`).join('')}</div>
        <div class="eh">Eile oli <b>${eile.toLocaleLowerCase('et')}</b>, homme on <b>${homme.toLocaleLowerCase('et')}</b>.</div>
      </div>
      <div class="kylg">
        <div class="kast">${svg(aastaajaPilt(aa, 2, 2, 96))}<div><span>Aastaaeg</span><b>${AASTAAJAD_RM[aa].nimi}</b></div></div>
        <div class="kast">${PILDID[KUU_PILT[tana.getMonth()]] ? P(KUU_PILT[tana.getMonth()]) : ''}<div><span>Kuu</span><b>${KUUNIMED[tana.getMonth()]}</b><span>${tana.getMonth() + 1}. kuu aastas</span></div></div>
        ${tp ? `<div class="kast">${P(tp.t.pildid.find(k => PILDID[k]) || 'taht')}<div><span>Varsti tuleb</span><b>${esc(tp.t.nimi)}</b><span>${kuupaevTekst(tp.d)} · ${millal}</span></div></div>` : ''}
      </div>
    </div>`;
  }

  // --- Ilm ------------------------------------------------------------------------------------
  function ilmaLause() {
    const v = s.ilm.map(k => `<span class="v">${ILMA_NIMI[k].toLocaleLowerCase('et')}</span>`);
    let t = !v.length ? 'Milline ilm täna on? Vali koos lastega.' : 'Täna on ' + (v.length === 1 ? v[0] : v.slice(0, -1).join(', ') + ' ja ' + v[v.length - 1]);
    if (v.length && s.kraad !== null) t += `, õues on <span class="v">${s.kraad > 0 ? '+' : s.kraad < 0 ? '−' : ''}${Math.abs(s.kraad)} ${Math.abs(s.kraad) === 1 ? 'kraad' : 'kraadi'}</span>`;
    return v.length ? t + '.' : t;
  }
  function joonistaIlm() {
    return `<div class="lause" id="ilmLause">${ilmaLause()}</div>
      <div class="valik">${ILMAD.filter(k => PILDID[k]).map(k => `<button type="button" data-ilm="${k}" class="${s.ilm.includes(k) ? 'on' : ''}">${P(k)}${suur1(ILMA_NIMI[k])}</button>`).join('')}</div>
      <div class="rida"><span class="vaike">Mitu kraadi on õues?</span><div class="kraad"><button type="button" class="nupp" data-kr="-1" aria-label="Külmem">−</button><output>${s.kraad === null ? '–' : (s.kraad > 0 ? '+' : s.kraad < 0 ? '−' : '') + Math.abs(s.kraad) + ' °C'}</output><button type="button" class="nupp" data-kr="1" aria-label="Soojem">+</button></div>
      <button type="button" class="nupp" data-ilmtyhi="1">Alusta otsast</button></div>`;
  }

  // --- Kes on siin? ------------------------------------------------------------------------------
  const NIME_PILDID = ['janes', 'karu', 'rebane', 'siil', 'orav', 'kass', 'koer', 'hiir', 'konn', 'lind', 'kala', 'liblikas', 'mesilane', 'lepatriinu', 'tibu', 'lehm', 'siga', 'lammas', 'kana', 'poder', 'ilves', 'hunt', 'oun', 'pirn', 'kirss', 'banaan', 'maasikas', 'porgand', 'seen', 'paike', 'kuu', 'taht', 'auto', 'rong', 'laev', 'lennuk', 'buss', 'pall', 'ohupall', 'trumm', 'lill', 'tulp', 'kuusk', 'tamm'].filter(k => PILDID[k]);
  const kohal = () => s.kohal || s.nimed.map(() => false);
  function tapidHtml(n) {
    let h = '<div class="tapid" aria-hidden="true">';
    for (let k = 0; k < Math.ceil(Math.max(n, 1) / 10); k++) { h += '<div class="kymme">'; for (let i = 0; i < 10; i++) h += `<i class="${k * 10 + i < n ? 't' : ''}"></i>`; h += '</div>'; }
    return h + '</div>';
  }
  function joonistaKes() {
    if (!s.nimed.length || s.muudaNimesid) {
      return `<h2>Laste nimed</h2>
        <p class="vaike">Kirjuta üks nimi reale. Nimed jäävad ainult selle seadme brauserisse, neid ei saadeta kuhugi. Nimedeta saab lapsi ka lihtsalt kokku lugeda.</p>
        <textarea class="nimekiri" id="nimekiri" placeholder="Mia&#10;Karl&#10;Sofia">${esc(s.nimed.join('\n'))}</textarea>
        <div class="rida"><button type="button" class="nupp tais" data-nimed="salvesta">Salvesta nimed</button>${s.nimed.length ? '<button type="button" class="nupp" data-nimed="loobu">Loobu</button>' : ''}</div>
        ${s.nimed.length ? '' : `<h2>Loeme kokku</h2><div class="lugeja"><button type="button" class="nupp" data-lo="-1" aria-label="Üks vähem">−</button><output>${s.loendur}</output><button type="button" class="nupp" data-lo="1" aria-label="Üks juurde">+</button></div>${tapidHtml(s.loendur)}`}`;
    }
    const k = kohal(), n = k.filter(Boolean).length, kodus = s.nimed.length - n;
    return `<div class="loend">Täna on lasteaias <b>${n}</b> ${n === 1 ? 'laps' : 'last'}, kodus ${kodus}.</div>
      ${tapidHtml(n)}
      <div class="nimed">${s.nimed.map((nm, i) => `<button type="button" data-kohal="${i}" class="${k[i] ? 'on' : ''}">${P(NIME_PILDID[i % NIME_PILDID.length])}${esc(nm)}</button>`).join('')}</div>
      <div class="rida"><button type="button" class="nupp" data-koik="1">Kõik on siin</button><button type="button" class="nupp" data-koik="0">Alusta otsast</button><button type="button" class="nupp" data-nimed="muuda">Muuda nimesid</button></div>`;
  }

  // --- Tuju -----------------------------------------------------------------------------------
  function joonistaTuju() {
    const kokku = TUNDED_RM.reduce((a, k) => a + (s.tujud[k] || 0), 0);
    return `<div class="lause">Kuidas sa täna tunned? <span class="vaike">Iga laps vajutab oma näole.</span></div>
      <div class="tujud">${TUNDED_RM.map(k => `<button type="button" data-tuju="${k}">${P(k)}${suur1(TUNDE_NIMI[k])}<span class="arv">${s.tujud[k] || ''}</span></button>`).join('')}</div>
      <div class="rida"><span class="loend">Kokku <b>${kokku}</b></span><button type="button" class="nupp" data-tujutyhi="1">Alusta otsast</button></div>`;
  }

  // --- Päevakava ------------------------------------------------------------------------------
  function joonistaKava() {
    if (s.muudaKava) {
      return `<h2>Vali tänased tegevused järjekorras</h2>
        <p class="vaike">Number näitab järjekorda. Vajuta uuesti, et ära võtta.</p>
        <div class="valik">${Object.entries(PAEVA).map(([k, t]) => { const i = s.kava.indexOf(k); return `<button type="button" data-kv="${k}" class="${i >= 0 ? 'on' : ''}">${P(t.pilt)}${suur1(t.t)}${i >= 0 ? `<em>${i + 1}</em>` : ''}</button>`; }).join('')}</div>
        <div class="rida"><button type="button" class="nupp tais" data-kavamuuda="0">Valmis</button><button type="button" class="nupp" data-kavaalg="1">Tavaline päev</button></div>`;
    }
    const nyyd = s.kava.findIndex(k => !s.tehtud.includes(k));
    return `<div class="lause">${nyyd < 0 ? 'Kõik tänased tegevused on tehtud. Tubli!' : `Nüüd on <span class="v">${PAEVA[s.kava[nyyd]].t.toLocaleLowerCase('et')}</span>.`}</div>
      <div class="kava">${s.kava.filter(k => PAEVA[k]).map((k, i) => `<button type="button" data-tehtud="${k}" class="${s.tehtud.includes(k) ? 'tehtud' : i === nyyd ? 'nyyd' : ''}"><span class="nr">${i + 1}</span>${P(PAEVA[k].pilt)}${suur1(PAEVA[k].t)}</button>`).join('')}</div>
      <p class="vaike">Vajuta tegevusele, kui see on tehtud. <a href="/paevakava/#kava">Prindi samad pildid seinale</a>.</p>
      <div class="rida"><button type="button" class="nupp" data-kavamuuda="1">Muuda päevakava</button><button type="button" class="nupp" data-tehtudtyhi="1">Alusta otsast</button></div>`;
  }

  // --- Taimer ---------------------------------------------------------------------------------
  const T = { kokku: 180, jaanud: 180, kaib: false, viimane: 0, id: 0 };
  function taimeriRing() {
    const R = 44, ymber = 2 * Math.PI * R, osa = T.kokku ? T.jaanud / T.kokku : 0;
    return `<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="${R}" fill="#F2F5F4" stroke="#E2E7E5" stroke-width="7"/>
      <circle cx="50" cy="50" r="${R}" fill="none" stroke="${osa > 0.25 ? '#47766F' : '#E08A4F'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${f2(ymber * osa)} ${f2(ymber)}" transform="rotate(-90 50 50)"/>
      ${tegelane('krapsik', T.jaanud === 0 && T.kokku ? 'pidu' : 'ilma', 24, 22, 52)}</svg>`;
  }
  const mmss = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
  function joonistaTaimer() {
    return `<div class="taimer"><div id="tRing">${taimeriRing()}</div>
      <div style="display:flex;flex-direction:column;gap:16px">
        <div class="aeg" id="tAeg">${mmss(Math.ceil(T.jaanud))}</div>
        <div class="ajad">${[1, 2, 3, 5, 10, 15].map(m => `<button type="button" class="nupp${T.kokku === m * 60 ? ' on' : ''}" data-min="${m}">${m} min</button>`).join('')}</div>
        <div class="rida"><button type="button" class="nupp tais suur" id="tNupp">${T.kaib ? '⏸ Paus' : T.jaanud === 0 ? '↺ Uuesti' : '▶ Alusta'}</button><button type="button" class="nupp" data-treset="1">Otsast</button></div>
        <p class="vaike" id="tTeade">${T.jaanud === 0 ? 'Aeg on läbi!' : 'Kui aeg saab läbi, kõlab vaikne kell.'}</p>
      </div></div>`;
  }
  let heli;
  function kell() {
    try {
      heli = heli || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.45, 0.9].forEach((t, i) => {
        const o = heli.createOscillator(), g = heli.createGain(), t0 = heli.currentTime + t;
        o.type = 'sine'; o.frequency.value = [784, 988, 1175][i];
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.2);
        o.connect(g).connect(heli.destination); o.start(t0); o.stop(t0 + 1.3);
      });
    } catch (e) { /* heli pole */ }
  }
  function taimeriSamm(nyyd) {
    if (!T.kaib) return;
    T.jaanud = Math.max(0, T.jaanud - (nyyd - T.viimane) / 1000); T.viimane = nyyd;
    if (T.jaanud === 0) { T.kaib = false; kell(); if (vaade === 'taimer') joonista(); return; }
    if (vaade === 'taimer') { $('tRing').innerHTML = taimeriRing(); $('tAeg').textContent = mmss(Math.ceil(T.jaanud)); }
    T.id = requestAnimationFrame(taimeriSamm);
  }

  // --- Nimeratas ------------------------------------------------------------------------------
  const R_ = { nurk: 0, keerleb: false, viimane: '' };
  function rattaNimed() {
    const k = kohal(), siin = s.nimed.filter((_, i) => k[i]);
    const alus = siin.length ? siin : s.nimed;
    return alus.filter(n => !s.valitud.includes(n));
  }
  function rattaSvg(nimed) {
    const n = nimed.length, R = 48;
    if (!n) return '<circle cx="50" cy="50" r="48" fill="#F2F5F4" stroke="#263633" stroke-width="1"/>';
    let g = '';
    nimed.forEach((nm, i) => {
      const a0 = -Math.PI / 2 + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n, am = (a0 + a1) / 2;
      const c = n === 1 ? RAAMID[0] : RAAMID[i % RAAMID.length], vari = n % RAAMID.length === 1 && i === n - 1 ? RAAMID[2] : c;
      g += n === 1 ? `<circle cx="50" cy="50" r="${R}" fill="${hele(c, 0.35)}" stroke="#263633" stroke-width="0.6"/>` : `<path d="M50 50L${f2(50 + R * Math.cos(a0))} ${f2(50 + R * Math.sin(a0))}A${R} ${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${f2(50 + R * Math.cos(a1))} ${f2(50 + R * Math.sin(a1))}Z" fill="${hele(vari, 0.35)}" stroke="#263633" stroke-width="0.5"/>`;
      const sz = Math.min(6, 120 / n + 1.5, 6 * 30 / Math.max(1, laius(nm, 6, true)));
      const tx = 50 + 27 * Math.cos(am), ty = 50 + 27 * Math.sin(am);
      g += `<text x="${f2(tx)}" y="${f2(ty + sz * 0.35)}" font-size="${f2(sz)}" font-weight="700" text-anchor="middle" fill="#263633" font-family="KK" transform="rotate(${f2(am * 180 / Math.PI + (Math.cos(am) < -0.01 ? 180 : 0))} ${f2(tx)} ${f2(ty)})">${esc(nm)}</text>`;
    });
    return g + '<circle cx="50" cy="50" r="7" fill="#fff" stroke="#263633" stroke-width="1"/>';
  }
  function joonistaRatas() {
    if (!s.nimed.length) return `<div class="lause">Nimeratta jaoks lisa enne laste nimed.</div><div class="rida"><button type="button" class="nupp tais" data-v="kes">Lisa nimed</button></div>`;
    const nimed = rattaNimed();
    return `<div class="ratas"><div class="ala"><svg class="r" id="ratas" viewBox="0 0 100 100" style="transform:rotate(${R_.nurk}deg)">${rattaSvg(nimed)}</svg><div class="osuti"></div></div>
      <div style="display:flex;flex-direction:column;gap:16px">
        <div class="valitud" id="valitud">${esc(R_.viimane)}</div>
        <div class="rida"><button type="button" class="nupp tais suur" id="keeruta"${nimed.length ? '' : ' disabled'}>Keeruta!</button></div>
        <label class="vaike"><input type="checkbox" id="eemalda"${s.eemalda ? ' checked' : ''}> Valitud nimi läheb rattalt ära (igaüks saab korra)</label>
        <p class="vaike">${nimed.length} nime rattal${kohal().some(Boolean) ? ' (ainult need, kes on täna siin)' : ''}. ${s.valitud.length ? `Juba valitud: ${s.valitud.map(esc).join(', ')}.` : ''}</p>
        ${s.valitud.length ? '<div class="rida"><button type="button" class="nupp" data-rtyhi="1">Pane kõik tagasi rattale</button></div>' : ''}
      </div></div>`;
  }
  function keeruta() {
    const nimed = rattaNimed(); if (!nimed.length || R_.keerleb) return;
    const i = Math.floor(Math.random() * nimed.length), n = nimed.length, sektor = 360 / n;
    const siht = 360 - (i * sektor + sektor / 2) + (Math.random() - 0.5) * sektor * 0.6;
    R_.nurk = R_.nurk - (R_.nurk % 360) + 360 * 5 + siht;
    R_.keerleb = true; $('valitud').textContent = '…';
    $('ratas').style.transform = `rotate(${R_.nurk}deg)`;
    setTimeout(() => {
      R_.keerleb = false; R_.viimane = nimed[i];
      if (s.eemalda) { s.valitud = [...s.valitud, nimed[i]]; hoia(); R_.nurk = 0; }
      joonista();
    }, 4300);
  }

  // --- Mürafoor -------------------------------------------------------------------------------
  const F = { voog: null, ctx: null, an: null, id: 0, tase: 0, punane: 0, punaseAlgus: 0, viimaneMrg: -1e9, vaikiKuni: 0 };
  // Märguanne: kui tuli on üle 1,5 s punane, näitab Krapsik viisakat palvet (ja soovi korral kõlab pehme heli).
  // Uus märguanne tuleb kõige varem 12 s pärast. Oma heli ajal mikrofoni ei arvestata, et heli ise tuld ei süütaks.
  const MRG_VAIKE = 'Palun räägime natuke vaiksemalt.';
  const MRG_HELID = [['kell', 'Pehme kell'], ['ss', 'Tasane „šššš“'], ['pole', 'Ilma helita']];
  const mrgTekst = () => (s.mrgTekst || '').trim() || MRG_VAIKE;
  function mrgHeli() {
    if (s.mrgHeli === 'pole') return 0;
    try {
      heli = heli || new (window.AudioContext || window.webkitAudioContext)();
      if (heli.state === 'suspended') heli.resume();
      const t0 = heli.currentTime + 0.05;
      if (s.mrgHeli === 'ss') {
        const n = Math.floor(heli.sampleRate * 1.8), buf = heli.createBuffer(1, n, heli.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        const src = heli.createBufferSource(), f = heli.createBiquadFilter(), g = heli.createGain();
        src.buffer = buf; f.type = 'bandpass'; f.frequency.value = 2800; f.Q.value = 0.9;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.35); g.gain.setValueAtTime(0.16, t0 + 1.1); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.75);
        src.connect(f).connect(g).connect(heli.destination); src.start(t0); src.stop(t0 + 1.8);
        return 2000;
      }
      [[988, 0], [784, 0.38]].forEach(([hz, t]) => {
        const o = heli.createOscillator(), g = heli.createGain(), a = t0 + t;
        o.type = 'sine'; o.frequency.value = hz;
        g.gain.setValueAtTime(0.0001, a); g.gain.exponentialRampToValueAtTime(0.16, a + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, a + 1.3);
        o.connect(g).connect(heli.destination); o.start(a); o.stop(a + 1.4);
      });
      return 1900;
    } catch (e) { return 0; }
  }
  function mrgKiht() {
    let k = $('mrg');
    if (!k) {
      k = document.createElement('div'); k.id = 'mrg'; k.className = 'mrg'; k.hidden = true; k.setAttribute('role', 'status');
      k.innerHTML = `<div class="mrg-k"><svg viewBox="0 0 100 100" aria-hidden="true">${tegelane('krapsik', 'ilma', 10, 10, 80)}</svg><p id="mrgT"></p></div>`;
      k.addEventListener('click', peidaMrg);
      document.body.appendChild(k);
    }
    return k;
  }
  function naitaMrg() {
    const k = mrgKiht();
    $('mrgT').textContent = mrgTekst();
    k.hidden = false; k.classList.remove('ara');
    const kestus = mrgHeli(), nyyd = performance.now();
    F.viimaneMrg = nyyd; F.vaikiKuni = nyyd + kestus + 600;
    clearTimeout(naitaMrg.t); naitaMrg.t = setTimeout(peidaMrg, 5000);
  }
  function peidaMrg() {
    const k = $('mrg'); if (!k || k.hidden) return;
    clearTimeout(naitaMrg.t); k.classList.add('ara');
    setTimeout(() => { k.hidden = true; k.classList.remove('ara'); }, 350);
  }
  // --- Vaikne puu: kui rühm on vaikne, kasvab puule vili. Iga täis eesmärk jätab puule ühe vilja (ka järgmisteks päevadeks).
  const PUU_ERI = ['liblikas', 'lind', 'lepatriinu', 'mesilane', 'lill'].filter(k => PILDID[k]);
  const PUU_TEATED = { oun: 'Puule kasvas õun!', liblikas: 'Puule lendas liblikas!', lind: 'Puule lendas lind!', lepatriinu: 'Puule ronis lepatriinu!', mesilane: 'Puule lendas mesilane!', lill: 'Puule puhkes lill!' };
  const PUU_MIN = [5, 10, 15, 20, 30, 45, 60];
  const VOOV = [[200, 118, 92], [122, 150, 62], [278, 150, 62], [152, 88, 58], [248, 88, 58], [200, 178, 62]];
  const PESAD = (() => {
    const out = [];
    for (let r = 0, y = 54; y <= 226; y += 38, r++) for (let x = 86 + (r % 2) * 21; x <= 316; x += 42) if (VOOV.some(([cx, cy, rr]) => Math.hypot(x - cx, y - cy) < rr - 20)) out.push([x, y]);
    return out.map((p, i) => [p, (i * 37 + 11) % 97]).sort((a, b) => a[1] - b[1]).map(a => a[0]).slice(0, 30);
  })();
  const viliTyyp = (n) => (n % 6 === 5 && PUU_ERI.length) ? PUU_ERI[Math.floor(n / 6) % PUU_ERI.length] : 'oun';
  const segaVarv = (a, b, q) => '#' + [0, 2, 4].map(i => Math.round(parseInt(a.substr(1 + i, 2), 16) * (1 - q) + parseInt(b.substr(1 + i, 2), 16) * q).toString(16).padStart(2, '0')).join('');
  const oun = (x, y, r, c = '#e53935') => `<circle fill="${c}" stroke-width="3" cx="${x}" cy="${y}" r="${r.toFixed(1)}"/><path fill="none" stroke-width="3" d="M${x} ${(y - r + 2).toFixed(1)}q1 -6 4 -8"/><path fill="#66bb6a" stroke-width="2.2" d="M${x + 3} ${(y - r - 4).toFixed(1)}q7 -7 13 -2q-7 6 -13 2z"/><path fill="none" stroke="#fff" stroke-width="2.6" d="M${(x - r * 0.55).toFixed(1)} ${(y - r * 0.1).toFixed(1)}q1 -5 5 -6"/>`;
  const vili = (t, x, y, k = 1) => t === 'oun' ? oun(x, y, 13 * k) : pilt(t, x - 18 * k, y - 18 * k, 36 * k, { joon: 3.5 });
  function kasvav(t, p, x, y) {
    if (t !== 'oun') return p < 0.5 ? `<circle fill="#fff59d" stroke-width="2" cx="${x}" cy="${y}" r="${(3 + p * 12).toFixed(1)}"/>` : `<g opacity="${(0.4 + 0.6 * (p - 0.5) * 2).toFixed(2)}">${vili(t, x, y, 0.4 + 0.6 * (p - 0.5) * 2)}</g>`;
    if (p < 0.25) return `<circle fill="#7cb342" stroke-width="2.4" cx="${x}" cy="${y}" r="${(3 + p * 24).toFixed(1)}"/>`;
    if (p < 0.55) { const q = (p - 0.25) / 0.3, d = 4 + 4 * q, r = 3.5 + 3.5 * q; return [0, 72, 144, 216, 288].map(a => `<circle fill="#f8bbd0" stroke-width="2" cx="${(x + d * Math.sin(a * Math.PI / 180)).toFixed(1)}" cy="${(y - d * Math.cos(a * Math.PI / 180)).toFixed(1)}" r="${r.toFixed(1)}"/>`).join('') + `<circle fill="#fdd835" stroke-width="2" cx="${x}" cy="${y}" r="${(2.5 + q).toFixed(1)}"/>`; }
    if (p < 0.85) return oun(x, y, 7 + 5 * (p - 0.55) / 0.3, '#9ccc65');
    const q = (p - 0.85) / 0.15; return oun(x, y, 12 + q, segaVarv('#9ccc65', '#e53935', q));
  }
  function puuSvg() {
    const v = s.puu.viljad, korv = s.puu.korvid;
    return `<svg viewBox="0 0 400 330" class="puu" id="puuSvg" stroke="#263633" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
      <g class="paike" stroke-width="4">${kiired(56, 52, 31, 44, 10)}<circle fill="#ffd54f" cx="56" cy="52" r="24"/></g>
      <g class="pilv" stroke-width="4"><path fill="#cfd8dc" d="M314 76c-16 0-18-22-2-24c2-18 28-22 36-6c14-6 30 6 24 20c14 2 13 22-2 22z"/><path fill="none" stroke="#1e88e5" d="M322 92l-4 9M340 92l-4 9M358 92l-4 9"/></g>
      <path fill="#9ccc65" stroke-width="4" d="M6 302Q200 284 394 302V328H6Z"/>
      <path fill="#8d6e63" stroke-width="4" d="M184 306C190 272 190 238 186 204L168 182L178 175L196 194L199 164L211 164L213 194L231 175L241 183L222 205C218 240 216 274 222 306Z"/>
      <g id="puuVoov">${VOOV.map(([x, y, r]) => `<circle fill="#5cae4f" stroke-width="8" cx="${x}" cy="${y}" r="${r}"/>`).join('')}${VOOV.map(([x, y, r]) => `<circle fill="#5cae4f" stroke="none" cx="${x}" cy="${y}" r="${r}"/>`).join('')}
        <path fill="none" stroke="#3e8e41" stroke-width="4" d="M150 70q12 -8 24 0M238 64q12 -8 24 0M104 150q10 -8 20 0M280 140q10 -8 20 0M196 200q12 -8 24 0"/>
        <g id="puuViljad">${v.map((t, i) => PESAD[i] ? vili(t, ...PESAD[i]) : '').join('')}</g><g id="puuUus"></g></g>
      ${tegelane('krapsik', 'ilma', 262, 216, 80)}
      ${korv ? `<g stroke-width="4"><circle fill="#e53935" cx="44" cy="270" r="9"/><circle fill="#e53935" cx="62" cy="266" r="9"/><circle fill="#e53935" cx="80" cy="270" r="9"/><path fill="none" d="M34 276q28 -36 56 0"/><path fill="#c58b4b" d="M26 276h72l-9 28h-54z"/><text x="62" y="297" stroke="none" fill="#fff" font-size="17" font-weight="700" text-anchor="middle" font-family="KK, sans-serif">${korv}</text></g>` : ''}
    </svg>`;
  }
  const puuVilju = () => s.puu.viljad.length + s.puu.korvid * PESAD.length;
  function puuValmis() {
    const t = viliTyyp(s.puu.kokku);
    s.puu.kokku++; s.puu.viljad.push(t); s.puuEdu = 0;
    let tekst = PUU_TEATED[t] || PUU_TEATED.oun;
    if (s.puu.viljad.length >= PESAD.length) { s.puu.korvid++; s.puu.viljad = []; tekst += ' Puu on täis, korjame saagi korvi!'; }
    hoia();
    if (vaade === 'foor') { const k = document.querySelector('.puu-kast'); if (k) k.innerHTML = puuSvg(); }
    pidu(t, tekst);
  }
  function pidu(t, tekst) {
    let k = $('pidu');
    if (!k) { k = document.createElement('div'); k.id = 'pidu'; k.className = 'mrg pidu'; k.setAttribute('role', 'status'); k.addEventListener('click', () => { k.hidden = true; }); document.body.appendChild(k); }
    k.innerHTML = `<div class="mrg-k"><svg viewBox="0 0 100 100" aria-hidden="true" stroke="#263633" stroke-linejoin="round" stroke-linecap="round">${t === 'oun' ? oun(50, 54, 34) : vili(t, 50, 50, 2.4)}</svg><p>${esc(tekst)}</p></div>`;
    k.hidden = false;
    kell(); F.vaikiKuni = performance.now() + 2600;
    clearTimeout(pidu.t); pidu.t = setTimeout(() => { k.hidden = true; }, 6500);
  }
  function puuSamm(olek, nyyd) {
    const dt = Math.min(1000, nyyd - (F.eelm || nyyd)); F.eelm = nyyd;
    if (!s.puuSees) return;
    s.puuEdu += dt / 1000 * (olek === 'g' ? 1 : olek === 'k' ? 0.5 : 0);
    if (s.puuEdu >= s.puuEesmark * 60) { puuValmis(); return; }
    if (nyyd - (F.hoitud || 0) > 5000) { F.hoitud = nyyd; hoia(); }
    if (vaade !== 'foor' || nyyd - (F.joon || 0) < 250) return;
    F.joon = nyyd;
    const svgEl = $('puuSvg'); if (!svgEl) return;
    svgEl.setAttribute('class', 'puu ' + olek);
    const p = Math.min(1, s.puuEdu / (s.puuEesmark * 60)), pesa = PESAD[s.puu.viljad.length];
    if (pesa) $('puuUus').innerHTML = kasvav(viliTyyp(s.puu.kokku), p, ...pesa);
    $('pRiba').style.width = (p * 100).toFixed(1) + '%';
    $('pTekst').textContent = `${Math.floor(s.puuEdu / 60)} / ${s.puuEesmark} min`;
  }
  // Ekraan ei lähe mürafoori ajal tumedaks ega lukustu (kui brauser seda lubab).
  async function arkvel(jah) {
    try {
      if (jah && !F.lukk && 'wakeLock' in navigator && document.visibilityState === 'visible') { F.lukk = await navigator.wakeLock.request('screen'); F.lukk.addEventListener('release', () => { F.lukk = null; }); }
      if (!jah && F.lukk) { await F.lukk.release(); F.lukk = null; }
    } catch (e) { /* brauser ei luba */ }
  }
  let suur = false;
  function suurVaade(jah) {
    suur = jah; document.body.classList.toggle('foor-suur', jah);
    if (jah) { if (document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); }
    else if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    arkvel(jah || !!F.voog);
  }
  function joonistaFoor() {
    const p = Math.min(1, s.puuEdu / (s.puuEesmark * 60));
    return `<div class="foor"><div class="post"><i class="r" id="fR"></i><i class="k" id="fK"></i><i class="g" id="fG"></i></div>
      <div class="puuala">
        <div class="teade" id="fTeade">${F.voog ? '' : (s.puuSees ? 'Kui rühm on vaikne, kasvab puule vili.' : 'Mürafoor kuulab, kui vali on rühmas.')}</div>
        <div class="tase"><b id="fTase"></b></div>
        ${s.puuSees ? `<div class="puu-kast">${puuSvg()}</div>
        <div class="puu-edu"><span class="vaike">Järgmine vili</span><div class="riba"><b id="pRiba" style="width:${(p * 100).toFixed(1)}%"></b></div><b id="pTekst">${Math.floor(s.puuEdu / 60)} / ${s.puuEesmark} min</b></div>` : ''}
        <div class="rida"><button type="button" class="nupp tais suur" id="fNupp">${F.voog ? 'Lülita välja' : '🎤 Lülita sisse'}</button><button type="button" class="nupp suur" id="fSuur">⛶ Suur vaade</button><button type="button" class="nupp" id="fSuurValja">✕ Sulge suur vaade</button></div>
      </div></div>
      <div class="foor-all">
        <label class="vaike">Tundlikkus: vaiksem ruum ← <input type="range" id="fTundl" min="10" max="90" value="${s.tundlikkus}"> → lärmakam ruum</label>
        <div class="mrg-seaded">
          <label class="mrg-lyliti"><input type="checkbox" id="puuSees" ${s.puuSees ? 'checked' : ''}> <b>Vaikne puu</b></label>
          <div class="mrg-osa"${s.puuSees ? '' : ' hidden'}>
            <div class="rida"><span class="vaike">Uus vili kasvab, kui kokku saab</span>${PUU_MIN.map(m => `<button type="button" class="nupp vaikenupp${s.puuEesmark === m ? ' tais' : ''}" data-puumin="${m}">${m} min</button>`).join('')}</div>
            <span class="vaike">Roheline aeg loeb täies ulatuses, kollane pooleldi, punane ei loe. Vili jääb puule ka järgmisteks päevadeks, iga kuues on üllatus. Puul on praegu ${s.puu.viljad.length} ${s.puu.viljad.length === 1 ? 'vili' : 'vilja'}${s.puu.korvid ? `, korvis ${s.puu.korvid} täis puu saaki` : ''}.</span>
            <div class="rida"><button type="button" class="nupp vaikenupp" data-puuotsast="1">Alusta puud otsast</button></div>
          </div>
        </div>
        <div class="mrg-seaded">
          <label class="mrg-lyliti"><input type="checkbox" id="mrgSees" ${s.mrg ? 'checked' : ''}> <b>Märguanne punase tule korral</b></label>
          <div class="mrg-osa"${s.mrg ? '' : ' hidden'}>
            <div class="rida"><span class="vaike">Heli:</span>${MRG_HELID.map(([k, t]) => `<button type="button" class="nupp vaikenupp${s.mrgHeli === k ? ' tais' : ''}" data-mrgheli="${k}">${t}</button>`).join('')}</div>
            <label class="vaike mrg-tekst">Mida Krapsik ütleb (võid muuta)<input type="text" id="mrgTekst" maxlength="80" value="${esc(s.mrgTekst || '')}" placeholder="${MRG_VAIKE}"></label>
            <div class="rida"><button type="button" class="nupp vaikenupp" data-mrgproovi="1">Proovi märguannet</button><span class="vaike">Märguanne tuleb, kui tuli on üle poolteise sekundi punane. Uuesti tuleb see kõige varem 12 sekundi pärast.</span></div>
          </div>
        </div>
        <p class="privaatne">🔒 Mikrofoni heli mõõdetakse ainult selles seadmes. Midagi ei salvestata ega saadeta kuhugi. Brauser küsib alguses luba. Kui mürafoor töötab, ei lähe ekraan tumedaks.</p>
      </div>`;
  }
  async function foorSisse() {
    try {
      F.voog = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      F.ctx = new (window.AudioContext || window.webkitAudioContext)();
      heli = heli || new (window.AudioContext || window.webkitAudioContext)();
      if (heli.state === 'suspended') heli.resume();
      F.an = F.ctx.createAnalyser(); F.an.fftSize = 1024;
      F.ctx.createMediaStreamSource(F.voog).connect(F.an);
      F.eelm = 0; joonista(); foorSamm(); arkvel(true);
    } catch (e) { F.voog = null; joonista(); $('fTeade').textContent = 'Mikrofoni ei saanud kasutada. Luba mikrofon brauseri aadressiriba juures ja proovi uuesti.'; }
  }
  function foorValja() {
    cancelAnimationFrame(F.id);
    if (F.voog) F.voog.getTracks().forEach(t => t.stop());
    if (F.ctx) F.ctx.close();
    Object.assign(F, { voog: null, ctx: null, an: null, tase: 0, eelm: 0 });
    hoia(); arkvel(suur);
  }
  function foorSamm() {
    if (!F.an) return;
    const a = new Float32Array(F.an.fftSize); F.an.getFloatTimeDomainData(a);
    let r = 0; for (const v of a) r += v * v; r = Math.sqrt(r / a.length);
    const db = 20 * Math.log10(Math.max(r, 1e-5)) + 100; // umbes 0…100
    F.tase = F.tase * 0.85 + db * 0.15;
    const piir = 40 + (90 - s.tundlikkus) * 0.45; // kollane alates sellest
    const nyyd = performance.now();
    const oma = nyyd < F.vaikiKuni; // märguande enda heli ajal mikrofoni ei usu
    const liigVali = !oma && F.tase > piir + 10;
    let olek = liigVali ? 'r' : F.tase > piir ? 'k' : 'g';
    if (liigVali) { if (nyyd - F.punane > 400) F.punaseAlgus = nyyd; F.punane = nyyd; }
    if (oma) olek = F.olek || 'g'; else if (nyyd - F.punane < 1500) olek = 'r';
    if (!oma) F.olek = olek;
    if (s.mrg && liigVali && nyyd - F.punaseAlgus > 1500 && nyyd - F.viimaneMrg > 12000) naitaMrg();
    puuSamm(olek, nyyd);
    if (vaade === 'foor' && $('fR')) {
      for (const k of ['r', 'k', 'g']) $('f' + k.toUpperCase()).classList.toggle('on', olek === k);
      $('fTase').style.width = Math.max(0, Math.min(100, (F.tase - 20) * 1.4)) + '%';
      $('fTase').style.background = olek === 'r' ? '#E53935' : olek === 'k' ? '#F9A825' : '#47766F';
      $('fTeade').textContent = s.puuSees
        ? (olek === 'r' ? 'Liiga vali! Puu ootab vaikust.' : olek === 'k' ? 'Natuke vaiksemalt, siis kasvab puu kiiremini.' : 'Hästi! Puu kasvab.')
        : (olek === 'r' ? 'Liiga vali! Hingame sügavalt sisse ja välja.' : olek === 'k' ? 'Natuke vaiksemalt, palun.' : 'Hästi! Selline hääl sobib.');
    }
    F.id = requestAnimationFrame(foorSamm);
  }

  // --- Salm ja küsimus ------------------------------------------------------------------------
  const paevaNr = Math.floor((new Date(tana.getFullYear(), tana.getMonth(), tana.getDate()) - new Date(tana.getFullYear(), 0, 0)) / 864e5);
  if (s.salmPaev !== PAEV) Object.assign(s, { salmPaev: PAEV, li: paevaNr % LIISUSALMID.length, so: paevaNr % SORMEMANGUD.length, ky: paevaNr % KYSIMUSED.length });
  function joonistaSalm() {
    const l = LIISUSALMID[s.li % LIISUSALMID.length], m = SORMEMANGUD[s.so % SORMEMANGUD.length];
    return `<div class="salmid">
      <div class="kaart"><div class="liik">PÄEVA KÜSIMUS</div><div class="kysimus">${esc(KYSIMUSED[s.ky % KYSIMUSED.length])}</div><div class="rida" style="margin-top:auto"><button type="button" class="nupp" data-uus="ky">Uus küsimus</button></div></div>
      <div class="kaart"><div class="liik">LIISUSALM</div><h3>${P(l.pilt)}${esc(suur1(l.p))}</h3><p>${l.r.map(esc).join('<br>')}</p><div class="rida" style="margin-top:auto"><button type="button" class="nupp" data-uus="li">Järgmine salm</button></div></div>
      <div class="kaart" style="grid-column:1/-1"><div class="liik">SÕRMEMÄNG</div><h3>${P(m.pilt)}${esc(suur1(m.p))}</h3><p>${m.r.map(([t, g]) => `${esc(t)}<small>(${esc(g)})</small>`).join('')}</p><div class="rida"><button type="button" class="nupp" data-uus="so">Järgmine sõrmemäng</button><a class="nupp" href="/paevakava/#salmid">Prindi salmikaardid</a></div></div>
    </div>`;
  }

  // --- Üldine ---------------------------------------------------------------------------------
  const JOONISTA = { tana: joonistaTana, ilm: joonistaIlm, kes: joonistaKes, tuju: joonistaTuju, kava: joonistaKava, taimer: joonistaTaimer, ratas: joonistaRatas, foor: joonistaFoor, salm: joonistaSalm };
  function joonista() {
    sakid(); $('vaade').innerHTML = JOONISTA[vaade]();
    if (vaade === 'foor' && $('puuUus')) { const pesa = PESAD[s.puu.viljad.length]; if (pesa) $('puuUus').innerHTML = kasvav(viliTyyp(s.puu.kokku), Math.min(1, s.puuEdu / (s.puuEesmark * 60)), ...pesa); }
    hoia();
  }
  function vali(v) { if (v === vaade) return; if (suur) suurVaade(false); if (vaade === 'foor' && F.voog) foorValja(); vaade = v; history.replaceState(null, '', '#' + v); joonista(); window.scrollTo(0, 0); }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.v) return vali(d.v);
    if (d.ilm) { s.ilm = s.ilm.includes(d.ilm) ? s.ilm.filter(x => x !== d.ilm) : [...s.ilm, d.ilm].slice(-3); }
    else if (d.kr) s.kraad = Math.max(-40, Math.min(40, (s.kraad === null ? 0 : s.kraad + +d.kr)));
    else if (d.ilmtyhi) { s.ilm = []; s.kraad = null; }
    else if (d.nimed === 'salvesta') { s.nimed = $('nimekiri').value.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 40); s.kohal = null; s.valitud = []; s.muudaNimesid = false; }
    else if (d.nimed === 'loobu') s.muudaNimesid = false;
    else if (d.nimed === 'muuda') s.muudaNimesid = true;
    else if (d.kohal) { const k = kohal(); k[+d.kohal] = !k[+d.kohal]; s.kohal = k; }
    else if (d.koik) s.kohal = s.nimed.map(() => d.koik === '1');
    else if (d.lo) s.loendur = Math.max(0, Math.min(60, s.loendur + +d.lo));
    else if (d.tuju) { s.tujud[d.tuju] = (s.tujud[d.tuju] || 0) + 1; joonista(); const nb = document.querySelector(`[data-tuju="${d.tuju}"]`); if (nb) nb.classList.add('pop'); return; }
    else if (d.tujutyhi) s.tujud = {};
    else if (d.kv) { s.kava = s.kava.includes(d.kv) ? (s.kava.length > 1 ? s.kava.filter(x => x !== d.kv) : s.kava) : [...s.kava, d.kv]; }
    else if (d.kavamuuda) s.muudaKava = d.kavamuuda === '1';
    else if (d.kavaalg) s.kava = [...PAEVA_ALG];
    else if (d.tehtud) s.tehtud = s.tehtud.includes(d.tehtud) ? s.tehtud.filter(x => x !== d.tehtud) : [...s.tehtud, d.tehtud];
    else if (d.tehtudtyhi) s.tehtud = [];
    else if (d.min) { cancelAnimationFrame(T.id); Object.assign(T, { kokku: +d.min * 60, jaanud: +d.min * 60, kaib: false }); }
    else if (d.treset) { cancelAnimationFrame(T.id); Object.assign(T, { jaanud: T.kokku, kaib: false }); }
    else if (b.id === 'tNupp') {
      if (T.kaib) { T.kaib = false; cancelAnimationFrame(T.id); }
      else { if (T.jaanud === 0) T.jaanud = T.kokku; T.kaib = true; T.viimane = performance.now(); if (heli && heli.state === 'suspended') heli.resume(); T.id = requestAnimationFrame(taimeriSamm); }
    }
    else if (b.id === 'keeruta') return keeruta();
    else if (d.rtyhi) { s.valitud = []; R_.viimane = ''; }
    else if (b.id === 'fNupp') { if (F.voog) { foorValja(); } else { foorSisse(); return; } }
    else if (b.id === 'fSuur') { suurVaade(true); return; }
    else if (b.id === 'fSuurValja') { suurVaade(false); return; }
    else if (d.puumin) s.puuEesmark = +d.puumin;
    else if (d.puuotsast) { if (!confirm('Kas alustada puud otsast? Kõik kasvanud viljad kaovad puult.')) return; s.puu = { viljad: [], korvid: 0, kokku: 0 }; s.puuEdu = 0; }
    else if (d.mrgheli) { s.mrgHeli = d.mrgheli; mrgHeli(); }
    else if (d.mrgproovi) { naitaMrg(); return; }
    else if (d.uus) { const n = { ky: KYSIMUSED.length, li: LIISUSALMID.length, so: SORMEMANGUD.length }[d.uus]; s[d.uus] = (s[d.uus] + 1) % n; }
    else if (b.id === 'taisekraan') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); return; }
    else return;
    joonista();
  });
  document.addEventListener('change', (e) => {
    if (e.target.id === 'eemalda') { s.eemalda = e.target.checked; hoia(); }
    if (e.target.id === 'puuSees') { s.puuSees = e.target.checked; joonista(); return; }
    if (e.target.id === 'mrgSees') { s.mrg = e.target.checked; if (!s.mrg) peidaMrg(); joonista(); }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'fTundl') { s.tundlikkus = +e.target.value; hoia(); }
    if (e.target.id === 'mrgTekst') { s.mrgTekst = e.target.value.slice(0, 80); hoia(); }
  });
  window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (JOONISTA[h]) { vaade = h; joonista(); } });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && suur) suurVaade(false); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && suur) arkvel(true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && F.voog) { foorValja(); if (vaade === 'foor') joonista(); } });
  if (!document.documentElement.requestFullscreen) $('taisekraan').hidden = true;
  Promise.all([document.fonts.load('400 10px KK'), document.fonts.load('700 10px KK')]).finally(joonista);
})();
