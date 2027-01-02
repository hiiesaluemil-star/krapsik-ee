// Töölehtede tegija menüü. Kõik käib brauseris.
(function () {
  const $ = (id) => document.getElementById(id);
  const VOTI = 'krapsik-toolehed-v1';
  const vaikimisi = {
    vanus: 5, mv: 0, lehed: null, tahed: ['A'], numbrid: [1], koopiad: 1,
    nimiLehel: true, okLehel: true, erinevad: false, mallu: false, jarjekord: 'laps', paber: 'a4', teema: '', diplom: 'on tubli õppija!', kuupaev: '', kpLehel: false, kpTekst: '', nimed: '',
  };
  let s;
  try { s = { ...vaikimisi, ...JSON.parse(localStorage.getItem(VOTI) || '{}') }; } catch (e) { s = { ...vaikimisi }; }
  let seeme = Math.floor(Math.random() * 1e9);
  let koik = false;
  // Lehtede vahetused: võti 'leht|laps' → variant 0…19.
  let vahetus = {};
  const VARIANTE = 20;

  const sobib = (t) => s.vanus >= t.vanus[0] && s.vanus <= t.vanus[1];
  const soovitus = (v) => ({
    2: ['varvipilt', 'jooned', 'paarid'],
    3: ['jooned', 'loenda', 'muster', 'suurvaike'],
    4: ['loenda', 'numbrid', 'labyrint', 'vari'],
    5: ['haalik', 'tahed', 'loenda', 'labyrint'],
    6: ['nimi', 'sonad', 'liida', 'kell'],
  })[v];
  if (!s.lehed) s.lehed = soovitus(s.vanus);

  function salvesta() {
    const kopia = { ...s };
    if (!s.mallu) kopia.nimed = '';
    delete kopia.kpTekst; delete kopia.kpAlgne; // kuupäev on alati tänane
    try { localStorage.setItem(VOTI, JSON.stringify(kopia)); } catch (e) { /* privaatne aken */ }
  }

  // --- Menüü ---
  $('lahtesta').onclick = () => {
    if (!confirm('Kas kustutada kõik valikud (vanus, teema, laste nimed, lehed) ja alustada otsast?')) return;
    try { localStorage.removeItem(VOTI); } catch (e) { /* privaatne aken */ }
    location.href = location.pathname;
  };
  const vanus = $('vanus');
  for (const [v, nimi] of Object.entries(VANUSED)) {
    const b = document.createElement('button');
    b.textContent = nimi; b.dataset.v = v;
    b.onclick = () => {
      s.vanus = +v;
      const jaavad = s.lehed.filter(id => sobib(TOOLEHED.find(t => t.id === id)));
      s.lehed = jaavad.length ? jaavad : soovitus(s.vanus);
      uuenda();
    };
    vanus.appendChild(b);
  }

  function seg(id, key, conv = (x) => x) {
    const el = $(id);
    el.querySelectorAll('button').forEach(b => b.onclick = () => { s[key] = conv(b.dataset.v); uuenda(); });
  }
  seg('varv', 'mv', Number);
  seg('jarjekord', 'jarjekord');
  seg('paber', 'paber');
  if ($('fotoPilt')) seg('fotoPilt', 'foto', Number);
  const lehestiil = document.createElement('style');
  document.head.appendChild(lehestiil);

  const tahed = $('tahed');
  for (const t of TAHESTIK) {
    const b = document.createElement('button');
    b.className = 'chip'; b.textContent = t; b.dataset.t = t;
    b.onclick = () => { s.tahed = s.tahed.includes(t) ? s.tahed.filter(x => x !== t) : [...s.tahed, t].sort((a, b) => TAHESTIK.indexOf(a) - TAHESTIK.indexOf(b)); uuenda(); };
    tahed.appendChild(b);
  }
  document.querySelectorAll('#tahedSamm .mini').forEach(b => b.onclick = () => { s.tahed = [...b.dataset.t]; uuenda(); });

  const numbrid = $('numbrid');
  for (let n = 0; n <= 12; n++) {
    const b = document.createElement('button');
    b.className = 'chip'; b.textContent = n; b.dataset.n = n;
    b.onclick = () => { s.numbrid = s.numbrid.includes(n) ? s.numbrid.filter(x => x !== n) : [...s.numbrid, n].sort((a, b) => a - b); uuenda(); };
    numbrid.appendChild(b);
  }

  $('nimed').value = s.nimed;
  $('koopiad').value = s.koopiad;
  for (const id of ['nimiLehel', 'erinevad', 'mallu', 'kpLehel']) {
    $(id).checked = !!s[id];
    $(id).onchange = () => { s[id] = $(id).checked; kpNahtav(); uuenda(); };
  }
  if ($('okLehel')) { $('okLehel').checked = s.okLehel !== false; $('okLehel').onchange = () => { s.okLehel = $('okLehel').checked; uuenda(); }; }
  // Kuupäev päises: vaikimisi tänane, tühjaks jättes tuleb joon käsitsi kirjutamiseks.
  const tanaTekst = () => { const d = new Date(); return String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear(); };
  function kpNahtav() {
    $('kpRida').hidden = !s.kpLehel;
    if (s.kpLehel && !s.kpAlgne) { s.kpTekst = tanaTekst(); s.kpAlgne = true; }
    $('kpTekst').value = s.kpTekst;
  }
  kpNahtav();
  $('kpTekst').oninput = () => { s.kpTekst = $('kpTekst').value; hiljem(); };
  let viivitus;
  const hiljem = () => { clearTimeout(viivitus); viivitus = setTimeout(uuenda, 300); };
  $('nimed').oninput = () => { s.nimed = $('nimed').value; hiljem(); };
  $('koopiad').oninput = () => { s.koopiad = Math.min(40, Math.max(1, parseInt($('koopiad').value) || 1)); hiljem(); };
  $('diplom').value = s.diplom; $('kuupaev').value = s.kuupaev;
  $('diplom').oninput = () => { s.diplom = $('diplom').value; hiljem(); };
  $('kuupaev').oninput = () => { s.kuupaev = $('kuupaev').value; hiljem(); };
  $('uued').onclick = () => { seeme = Math.floor(Math.random() * 1e9); vahetus = {}; uuenda(); };
  $('lehed').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-k]');
    if (!b) return;
    const k = b.dataset.k;
    vahetus[k] = (((vahetus[k] || 0) + Number(b.dataset.d)) % VARIANTE + VARIANTE) % VARIANTE;
    uuenda();
  });
  $('koikVanused').onclick = () => { koik = !koik; uuenda(); };
  $('prindi').onclick = () => window.print();

  // --- Teema rippmenüü otsinguga ---
  const tOtsi = $('teemaOtsi'), tList = $('teemaList');
  const norm = (x) => x.toLocaleLowerCase('et').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const teemaById = (id) => TEEMAD.find(t => t.id === id);
  let aktiivne = -1;
  function teemaRida(t, kuup) {
    return `<button type="button" class="ti${t.id === s.teema ? ' valitud' : ''}" data-id="${t.id}"><i>${t.ikoon}</i>${esc(t.nimi)}${kuup ? `<span>${kuup}</span>` : ''}</button>`;
  }
  function teemaNimekiri() {
    const q = norm(tOtsi.value.trim());
    const tana = new Date();
    const paevad = TEEMAD.filter(t => t.liik === 'paev');
    const kuup = (t) => { const d = jargmineKord(t, tana); return d ? kuupaevTekst(d) : ''; };
    let html = s.teema ? '<button type="button" class="ti" data-id=""><i>✖</i>Ilma teemata</button>' : '';
    if (q) {
      const skoor = (t) => { const n = norm(t.nimi); return n.startsWith(q) ? 0 : n.split(/[\s-]+/).some(w => w.startsWith(q)) ? 1 : n.includes(q) ? 2 : norm((t.sildid || '') + ' ' + (t.ryhm || '')).split(/\s+/).some(w => w.startsWith(q)) ? 3 : norm((t.sildid || '') + ' ' + (t.ryhm || '')).includes(q) ? 4 : 9; };
      const leitud = TEEMAD.map(t => [t, skoor(t)]).filter(([, x]) => x < 9).sort((p, q2) => p[1] - q2[1]).map(([t]) => t);
      html += leitud.length ? leitud.map(t => teemaRida(t, t.liik === 'paev' ? kuup(t) : t.ryhm)).join('') : '<div class="tg">Ei leidnud. Proovi mõnda muud sõna.</div>';
    } else {
      const tulekul = paevad.filter(t => t.kuupaev).map(t => [t, jargmineKord(t, tana)]).filter(([, d]) => d - tana < 75 * 864e5).sort((a, b) => a[1] - b[1]).slice(0, 4);
      if (tulekul.length) html += '<div class="tg">⏰ Tulekul</div>' + tulekul.map(([t, d]) => teemaRida(t, kuupaevTekst(d))).join('');
      // Õppeaasta järjekorras: september enne.
      const aasta = (t) => { if (!t.kuupaev) return 99; const d = t.kuupaev(2027); return ((d.getMonth() + 4) % 12) * 40 + d.getDate(); };
      html += '<div class="tg">🎉 Tähtpäevad</div>' + [...paevad].sort((a, b) => aasta(a) - aasta(b)).map(t => teemaRida(t, kuup(t))).join('');
      for (const g of [...new Set(TEEMAD.filter(t => t.liik === 'teema').map(t => t.ryhm))]) {
        html += `<div class="tg">📚 ${esc(g)}</div>` + TEEMAD.filter(t => t.ryhm === g).map(t => teemaRida(t)).join('');
      }
    }
    tList.innerHTML = html;
    aktiivne = -1;
  }
  function avaTeemad() { teemaNimekiri(); tList.hidden = false; }
  function sulgeTeemad() { tList.hidden = true; }
  function valiTeema(id) {
    s.teema = id; tOtsi.value = ''; sulgeTeemad(); uuenda();
  }
  tOtsi.addEventListener('focus', avaTeemad);
  tOtsi.addEventListener('input', avaTeemad);
  $('teemaAva').onclick = () => (tList.hidden ? (avaTeemad(), tOtsi.focus()) : sulgeTeemad());
  tList.addEventListener('mousedown', (e) => e.preventDefault());
  tList.addEventListener('click', (e) => { const b = e.target.closest('.ti'); if (b) valiTeema(b.dataset.id); });
  tOtsi.addEventListener('keydown', (e) => {
    const read = [...tList.querySelectorAll('.ti')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (tList.hidden) avaTeemad();
      aktiivne = Math.max(0, Math.min(read.length - 1, aktiivne + (e.key === 'ArrowDown' ? 1 : -1)));
      read.forEach((b, i) => b.classList.toggle('akt', i === aktiivne));
      read[aktiivne] && read[aktiivne].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const b = read[aktiivne] || read.find(x => x.dataset.id);
      if (b) valiTeema(b.dataset.id);
    } else if (e.key === 'Escape') { sulgeTeemad(); tOtsi.blur(); }
  });
  tOtsi.addEventListener('blur', () => setTimeout(sulgeTeemad, 150));
  $('teemaValitud').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.eemalda !== undefined) { valiTeema(''); return; }
    if (b.dataset.komplekt !== undefined) {
      s.lehed = komplekt(s.teema, s.vanus);
      TOOLEHED.filter(t => s.lehed.includes(t.id)).forEach(t => avatud.add(t.ryhm)); hoiaRyhmad();
      uuenda();
      if (window.innerWidth <= 900) $('lehed').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const id = b.dataset.leht;
    s.lehed = s.lehed.includes(id) ? s.lehed.filter(x => x !== id) : [...s.lehed, id];
    uuenda();
  });
  function teemaValitud() {
    const t = teemaById(s.teema), el = $('teemaValitud');
    if (!t) { el.innerHTML = ''; return; }
    const soov = [...new Set([...(t.lehed || []), 'kaart', 'joonista', 'bingo', 'malu', 'sort', 'pusle', 'varvipilt', 'tapid', 'loenda', 'sonakaardid'])]
      .map(id => TOOLEHED.find(x => x.id === id)).filter(x => x && sobib(x) && (x.id !== 'kaart' || t.tervitus));
    const kompl = komplekt(t.id, s.vanus), olemas = kompl.length && kompl.every(id => s.lehed.includes(id)) && s.lehed.length === kompl.length;
    el.innerHTML = `<div class="tchip"><i>${t.ikoon}</i><b>${esc(t.nimi)}</b><button type="button" data-eemalda aria-label="Eemalda teema">✕</button></div>` +
      `<button type="button" class="kompl${olemas ? ' on' : ''}" data-komplekt>${olemas ? '✓ Komplekt on valitud' : `⭐ Võta valmis komplekt: ${kompl.length} lehte`}<span>${esc(kompl.map(id => TOOLEHED.find(x => x.id === id).nimi).join(' · '))}</span></button>` +
      `<div class="tsoov">Või lisa üksikuid lehti:</div><div class="tsoovid">${soov.map(x => `<button type="button" class="${s.lehed.includes(x.id) ? 'on' : ''}" data-leht="${x.id}">${s.lehed.includes(x.id) ? '✓ ' : '+ '}${esc(x.nimi)}</button>`).join('')}</div>`;
  }

  // Avatud rühmad: alguses need, kus on valitud lehti (ja esimene).
  let avatud = null;
  try { avatud = new Set(JSON.parse(sessionStorage.getItem(VOTI + '-ryhmad') || 'null')); } catch (e) { /* */ }
  if (!avatud || !avatud.size) avatud = new Set([RYHMAD[0], ...TOOLEHED.filter(t => s.lehed.includes(t.id)).map(t => t.ryhm)]);
  const hoiaRyhmad = () => { try { sessionStorage.setItem(VOTI + '-ryhmad', JSON.stringify([...avatud])); } catch (e) { /* */ } };
  const lisaEemalda = (id) => { s.lehed = s.lehed.includes(id) ? s.lehed.filter(x => x !== id) : [...s.lehed, id]; uuenda(); };

  function valitudRida() {
    const el = $('valitudLehed');
    const v = s.lehed.map(id => TOOLEHED.find(t => t.id === id)).filter(Boolean);
    el.innerHTML = v.length
      ? `<div class="vrida"><span class="vpealkiri">Valitud ${v.length}:</span>${v.map(t => `<button type="button" data-eemalda-leht="${t.id}" title="Eemalda">${t.ikoon} ${esc(t.nimi)} <i>✕</i></button>`).join('')}<button type="button" class="tyhjenda" data-tyhjenda>Tühjenda</button></div>`
      : '<p class="hint">Vali allpool lehti või võta teema juurest valmis komplekt.</p>';
    if (typeof arkPaneel === 'function' && v.length) el.insertAdjacentHTML('beforeend', arkPaneel(v, s.vanus));
  }
  $('valitudLehed').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.tyhjenda !== undefined) { s.lehed = []; uuenda(); return; }
    if (b.dataset.eemaldaLeht) lisaEemalda(b.dataset.eemaldaLeht);
  });
  $('leheOtsi').addEventListener('input', () => lehtedeMenuu());
  if ($('arkValik') && typeof arkValikud === 'function') { arkValikud($('arkValik')); $('arkValik').addEventListener('change', () => { lehtedeMenuu(); const v = $('arkValik').value, h = $('arkHint'); if (h) { h.hidden = !v; h.innerHTML = v ? '👇 Sobivad töölehed on all punktis 3. <a href="#" id="arkTyhi">Näita kõiki</a>' : ''; } if (v) $('leheOtsi').scrollIntoView({ behavior: 'smooth', block: 'start' }); }); }
  document.addEventListener('click', (e) => { if (e.target.id === 'arkTyhi') { e.preventDefault(); $('arkValik').value = ''; $('arkValik').dispatchEvent(new Event('change')); } });

  function leheNupp(t) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'sheet' + (s.lehed.includes(t.id) ? ' on' : '') + (sobib(t) ? '' : ' muu');
    const vahemik = t.vanus[0] === t.vanus[1] ? VANUSED[t.vanus[0]] : `${t.vanus[0]}–${t.vanus[1] + 1} a`;
    b.innerHTML = `<b><i class="ik">${t.ikoon}</i>${esc(t.nimi)}${t.uus ? '<em class="uus">UUS</em>' : ''}</b><span>${esc(t.kirjeldus)}${sobib(t) ? '' : ' · ' + vahemik}</span>`;
    b.onclick = () => lisaEemalda(t.id);
    return b;
  }
  function lehtedeMenuu() {
    const el = $('lehtedeValik');
    el.innerHTML = '';
    const q = norm($('leheOtsi').value.trim());
    const ak = typeof arkLehed === 'function' && $('arkValik') ? $('arkValik').value : '';
    if (ak && !q) {
      const ids = arkLehed(ak), leitud = TOOLEHED.filter(t => ids.includes(t.id)).sort((a, b) => sobib(b) - sobib(a));
      el.insertAdjacentHTML('beforeend', '<p class="ark-silt">🎯 ' + esc(ARK_T[ak][2].charAt(0).toUpperCase() + ARK_T[ak][2].slice(1)) + ' <i>(' + esc(ARK_T[ak][0]) + ', ' + esc(ARK_T[ak][1]) + ')</i> <a href="#" id="arkTyhi">Näita kõiki lehti</a></p>');
      const box = document.createElement('div');
      box.className = 'sheets';
      leitud.forEach(t => box.appendChild(leheNupp(t)));
      el.appendChild(box);
    } else if (q) {
      // Otsing käib üle kõigi vanuste; teise vanuse lehed on tuhmimad.
      const leitud = TOOLEHED.filter(t => norm(t.nimi + ' ' + t.kirjeldus + ' ' + t.ryhm).includes(q)).sort((a, b) => sobib(b) - sobib(a));
      const box = document.createElement('div');
      box.className = 'sheets';
      leitud.forEach(t => box.appendChild(leheNupp(t)));
      el.appendChild(leitud.length ? box : Object.assign(document.createElement('p'), { className: 'hint', textContent: 'Ei leidnud. Proovi mõnda muud sõna.' }));
    } else {
      for (const r of RYHMAD) {
        const lehed = TOOLEHED.filter(t => t.ryhm === r && (koik || sobib(t)));
        if (!lehed.length) continue;
        const valitud = lehed.filter(t => s.lehed.includes(t.id)).length, lahti = avatud.has(r);
        const g = document.createElement('button');
        g.type = 'button';
        g.className = 'group' + (lahti ? ' lahti' : '');
        g.setAttribute('aria-expanded', lahti);
        g.innerHTML = `<span class="nool">▸</span>${esc(r)}<span class="arv">${lehed.length} lehte${valitud ? ` · <b>${valitud} valitud</b>` : ''}</span>`;
        g.onclick = () => { lahti ? avatud.delete(r) : avatud.add(r); hoiaRyhmad(); lehtedeMenuu(); };
        el.appendChild(g);
        if (!lahti) continue;
        const box = document.createElement('div');
        box.className = 'sheets';
        lehed.forEach(t => box.appendChild(leheNupp(t)));
        el.appendChild(box);
      }
    }
    $('koikVanused').textContent = koik ? 'Näita ainult selle vanuse töölehti' : 'Näita ka teiste vanuste töölehti';
  }

  function uuenda() {
    vanus.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.v === s.vanus));
    $('varv').querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.v === s.mv));
    $('jarjekord').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === s.jarjekord));
    const pool = s.paber === 'pool';
    $('paber').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === s.paber));
    $('paberHint').textContent = pool
      ? 'Kaks töölehte ühele A4 paberile kõrvuti (A5 suurus). Prindi tavaliselt ja lõika joonest pooleks.'
      : 'Üks tööleht ühele A4 paberile.';
    $('paberNote').textContent = pool ? 'Paber: A4, rõhtsalt – lõika pooleks.' : 'Paber: A4.';
    lehestiil.textContent = pool ? '@media print { @page { size: A4 landscape; margin: 0; } }' : '';
    document.body.classList.toggle('pool', pool);
    tahed.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', s.tahed.includes(b.dataset.t)));
    numbrid.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', s.numbrid.includes(+b.dataset.n)));
    const has = (...ids) => ids.some(id => s.lehed.includes(id));
    $('tahedSamm').hidden = !has('tahed', 'jaht', 'haalik', 'sonad', 'varvisona');
    $('numbridSamm').hidden = !has('numbrid');
    $('diplomSamm').hidden = !has('diplom');
    if ($('fotoSamm')) { $('fotoSamm').hidden = !has('jaljed'); $('fotoPilt').querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.v === (s.foto || 0))); }
    lehtedeMenuu();
    valitudRida();
    if (s.teema && !teemaById(s.teema)) s.teema = '';
    teemaValitud();

    const nimed = s.nimed.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 40);
    $('koopiadRida').style.display = nimed.length ? 'none' : '';
    const lehed = s.lehed.length ? koostaLehed({ ...s, nimed, seeme, vahetus }) : [];
    const el = $('lehed');
    if (!lehed.length) {
      el.innerHTML = '<div class="empty">Vali vasakult vähemalt üks tööleht.</div>';
    } else {
      const pealdis = l => esc(l.leht) + (l.laps ? ' · ' + esc(l.laps) : '');
      const kast = l => `<div class="lk">${l.svg}${l.segatav ? `<div class="vali"><button class="nool" data-k="${esc(l.k)}" data-d="-1" title="Eelmine variant" aria-label="Eelmine variant">◀</button><span class="nr">${l.v + 1}/${VARIANTE}</span><button class="nool" data-k="${esc(l.k)}" data-d="1" title="Järgmine variant" aria-label="Järgmine variant">▶</button></div>` : ''}</div>`;
      if (pool) {
        let html = '';
        for (let i = 0; i < lehed.length; i += 2) {
          const a = lehed[i], b = lehed[i + 1];
          html += `<figure class="paar"><div class="pool">${kast(a)}${b ? kast(b) : '<div class="tyhi"></div>'}</div><figcaption>${pealdis(a)}${b ? ' | ' + pealdis(b) : ''}</figcaption></figure>`;
        }
        el.innerHTML = html;
      } else {
        el.innerHTML = lehed.map(l => `<figure>${kast(l)}<figcaption>${pealdis(l)}</figcaption></figure>`).join('');
      }
    }
    const paberid = pool ? Math.ceil(lehed.length / 2) : lehed.length;
    $('count').textContent = (lehed.length === 1 ? '1 leht' : `${lehed.length} lehte`) + (pool && lehed.length ? ` · ${paberid} A4 paberit` : '');
    $('prindi').disabled = !lehed.length;
    $('mobiil').textContent = lehed.length ? `${lehed.length === 1 ? '1 leht' : lehed.length + ' lehte'} · vaata ja prindi ↓` : 'Vali vähemalt üks tööleht';
    salvesta();
  }

  document.fonts.load('700 10px KK').finally(uuenda);
})();
