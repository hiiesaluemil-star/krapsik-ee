// Töölehtede tegija menüü. Kõik käib brauseris.
(function () {
  const $ = (id) => document.getElementById(id);
  const VOTI = 'krapsik-toolehed-v1';
  const vaikimisi = {
    vanus: 5, mv: 0, lehed: null, tahed: ['A'], numbrid: [1], koopiad: 1,
    nimiLehel: true, erinevad: false, mallu: false, jarjekord: 'laps', paber: 'a4', diplom: 'on tubli õppija!', kuupaev: '', nimed: '',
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
    try { localStorage.setItem(VOTI, JSON.stringify(kopia)); } catch (e) { /* privaatne aken */ }
  }

  // --- Menüü ---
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
  for (const id of ['nimiLehel', 'erinevad', 'mallu']) {
    $(id).checked = !!s[id];
    $(id).onchange = () => { s[id] = $(id).checked; uuenda(); };
  }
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

  function lehtedeMenuu() {
    const el = $('lehtedeValik');
    el.innerHTML = '';
    const ryhmad = [...new Set(TOOLEHED.map(t => t.ryhm))];
    for (const r of ryhmad) {
      const lehed = TOOLEHED.filter(t => t.ryhm === r && (koik || sobib(t)));
      if (!lehed.length) continue;
      const g = document.createElement('div');
      g.className = 'group'; g.textContent = r;
      el.appendChild(g);
      const box = document.createElement('div');
      box.className = 'sheets';
      for (const t of lehed) {
        const b = document.createElement('button');
        b.className = 'sheet' + (s.lehed.includes(t.id) ? ' on' : '') + (sobib(t) ? '' : ' muu');
        const vahemik = t.vanus[0] === t.vanus[1] ? VANUSED[t.vanus[0]] : `${t.vanus[0]}–${t.vanus[1] + 1} a`;
        b.innerHTML = `<b>${t.nimi}</b><span>${t.kirjeldus}${sobib(t) ? '' : ' · ' + vahemik}</span>`;
        b.onclick = () => { s.lehed = s.lehed.includes(t.id) ? s.lehed.filter(x => x !== t.id) : [...s.lehed, t.id]; uuenda(); };
        box.appendChild(b);
      }
      el.appendChild(box);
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
    lehtedeMenuu();

    const nimed = s.nimed.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 40);
    $('koopiadRida').style.display = nimed.length ? 'none' : '';
    const lehed = s.lehed.length ? koostaLehed({ ...s, nimed, seeme, vahetus }) : [];
    const el = $('lehed');
    if (!lehed.length) {
      el.innerHTML = '<div class="empty">Vali vasakult vähemalt üks tööleht.</div>';
    } else {
      const pealdis = l => esc(l.leht) + (l.laps ? ' · ' + esc(l.laps) : '');
      const kast = l => `<div class="lk">${l.svg}${l.segatav ? `<div class="vali"><button class="nool" data-k="${esc(l.k)}" data-d="-1" title="Eelmine variant" aria-label="Eelmine variant">◀</button><button class="logo" data-k="${esc(l.k)}" data-d="1" title="Vaheta – tuleb uus samasugune leht" aria-label="Vaheta leht"><img src="tegija/ikoon.png" alt=""><span>🔀</span></button><span class="nr">${l.v + 1}/${VARIANTE}</span><button class="nool" data-k="${esc(l.k)}" data-d="1" title="Järgmine variant" aria-label="Järgmine variant">▶</button></div>` : ''}</div>`;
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
    salvesta();
  }

  document.fonts.load('700 10px KK').finally(uuenda);
})();
