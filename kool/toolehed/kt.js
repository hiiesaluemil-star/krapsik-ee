'use strict';
// Töölehtede tegija koolile: menüü, eelvaade ja printimine.
(() => {
  const $ = (id) => document.getElementById(id);
  const VOTI = 'krapsik-kool-toolehed';
  const ALG = { klass: 2, aine: 'mata', lehed: ['tehted'], seaded: {}, sonadTekst: SONA_NAITED.Talv.join('\n'), naide: 'Talv', suur: false, nimed: '', koopiad: 1, sama: false, vastused: true, mv: 0, seeme: 0 };
  let s;
  try { s = { ...ALG, ...JSON.parse(localStorage.getItem(VOTI) || '{}'), nimed: '' }; } catch (e) { s = { ...ALG }; }
  const hoia = () => { try { const { nimed, ...x } = s; localStorage.setItem(VOTI, JSON.stringify(x)); } catch (e) { /* */ } };
  const leht = (id) => KT_LEHED.find(l => l.id === id);
  const sobib = (l) => l.klassid.includes(s.klass);
  const sead = (l) => ({ ...l.vaikimisi(s.klass), ...(s.seaded[l.id] || {}) });

  const hAine = location.hash.slice(1);
  if (AINED[hAine]) {
    s.aine = hAine;
    const esimene = KT_LEHED.find(l => l.aine === hAine && l.klassid.includes(s.klass)) || KT_LEHED.find(l => l.aine === hAine);
    if (esimene && !esimene.klassid.includes(s.klass)) s.klass = esimene.klassid[0];
    if (esimene && !s.lehed.some(x => KT_LEHED.find(l => l.id === x && l.aine === hAine))) s.lehed = [...s.lehed, esimene.id];
  }
  if (/^#[1-4]$/.test(location.hash)) s.klass = +location.hash[1];

  // --- Menüü ------------------------------------------------------------------
  function joonistaMenuu() {
    $('klass').innerHTML = [1, 2, 3, 4].map(k => `<button type="button" data-klass="${k}" class="${s.klass === k ? 'on' : ''}">${k}. klass</button>`).join('');
    $('aine').innerHTML = Object.entries(AINED).map(([id, n]) => {
      const mitu = s.lehed.filter(x => leht(x) && leht(x).aine === id && sobib(leht(x))).length;
      return `<button type="button" data-aine="${id}" class="${s.aine === id ? 'on' : ''}">${{ mata: '🔢', eesti: '🔤', loodus: '🔬' }[id] || ''} ${n}${mitu ? ` <em>${mitu}</em>` : ''}${id === 'loodus' ? '<i class="uus">UUS</i>' : ''}</button>`;
    }).join('');
    $('sonadSamm').hidden = s.aine !== 'eesti';
    $('naited').innerHTML = Object.keys(SONA_NAITED).map(n => `<button type="button" data-naide="${n}" class="${s.naide === n ? 'on' : ''}">${n}</button>`).join('');
    $('taheSuurus').querySelectorAll('button').forEach(b => b.classList.toggle('on', (b.dataset.v === '1') === !!s.suur));
    const so = loeSonad(s.sonadTekst);
    $('sonadInfo').textContent = so.length < 3 ? 'Kirjuta vähemalt 3 sõna.' : `${so.length} sõna${so.length === 12 ? ' (rohkem ei mahu)' : ''}` + (so.some(x => x.vihje) ? ` · ${so.filter(x => x.vihje).length} vihjega` : '');
    $('lehedPealkiri').textContent = s.aine === 'eesti' ? 'Lehed nädala sõnadest' : 'Lehed';
    const list = KT_LEHED.filter(l => l.aine === s.aine && sobib(l));
    $('lehedValik').innerHTML = list.map(l => {
      const on = s.lehed.includes(l.id), sd = sead(l);
      const val = on ? l.valikud.filter(v => !v.nah || v.nah(sd)).map(v => `<div class="srida"><span>${v.silt}</span><div class="seg seg-s">${v.v.map(([x, t]) => {
        const valitud = v.multi ? (sd[v.k] || []).includes(x) : sd[v.k] === x;
        return `<button type="button" data-sk="${l.id}|${v.k}|${x}" class="${valitud ? 'on' : ''}">${t}</button>`;
      }).join('')}</div></div>`).join('') : '';
      const okv = on ? okViited(l.id, s.klass) : null;
      const okRida = okv ? `<div class="okv"><b>📘 Õppekava:</b> ${okv.list.map(x => `${esc(x.v)} – „${esc(x.t)}“`).join('<br>')}${okv.markus ? `<br><i>${esc(okv.markus)}</i>` : ''}</div>` : '';
      return `<div class="kl${on ? ' on' : ''}"><button type="button" class="kp" data-leht="${l.id}"><i>${l.ik}</i><span><b>${l.nimi}</b><small>${l.kirj}</small></span></button>${val || okRida ? `<div class="sead">${val}${okRida}</div>` : ''}</div>`;
    }).join('');
    $('koikAine').textContent = list.every(l => s.lehed.includes(l.id)) ? 'Eemalda kõik' : 'Vali kõik';
    $('sama').querySelectorAll('button').forEach(b => b.classList.toggle('on', (b.dataset.v === '1') === !!s.sama));
    $('vastused').querySelectorAll('button').forEach(b => b.classList.toggle('on', (b.dataset.v === '1') === !!s.vastused));
    $('varv').querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.v === s.mv));
    $('koopiad').value = s.koopiad;
    $('koopiadRida').hidden = !!nimed().length;
  }
  const nimed = () => s.nimed.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 40);

  // --- Lehed --------------------------------------------------------------------
  function koosta() {
    const valitud = KT_LEHED.filter(l => s.lehed.includes(l.id) && sobib(l));
    const nn = nimed(), opilased = nn.length ? nn : Array.from({ length: s.koopiad }, () => '');
    const sonad = loeSonad(s.sonadTekst);
    const lehed = [], vastused = [];
    for (const l of valitud) {
      const sd = sead(l);
      const lisa = l.sonad ? sonad.map(x => x.w + '=' + x.vihje).join(',') + (s.suur ? 'S' : '') : '';
      opilased.forEach((nimi, i) => {
        const voti = s.sama ? 'sama' : (nimi || 'k' + i);
        const sdS = Object.fromEntries(Object.entries(sd).filter(([q]) => !(l.seemneta || []).includes(q)));
        const seed = hash([l.id, JSON.stringify(sdS), s.klass, voti, s.seeme, lisa].join('|'));
        const variant = s.sama || opilased.length === 1 ? '' : 'Variant ' + (seed % 900 + 100);
        const o = { klass: s.klass, nimi, mv: s.mv, sonad, suur: s.suur };
        const t = l.tee(o, rng(seed), false, sd);
        lehed.push({ svg: kLeht(o, { aine: l.aine, ...t, variant, ok: l.id }, t.keha), silt: l.nimi + (nimi ? ' · ' + nimi : '') });
        if (s.vastused && (!s.sama || i === 0)) {
          const tv = l.tee(o, rng(seed), true, sd);
          vastused.push({ svg: kLeht({ ...o, nimi: s.sama ? '' : nimi, kuupaev: false }, { aine: l.aine, ...tv, vast: true, variant, ok: l.id }, tv.keha), silt: 'Vastused · ' + l.nimi + (nimi && !s.sama ? ' · ' + nimi : '') });
        }
      });
    }
    return { lehed, vastused };
  }

  let taimer = 0;
  function eelvaade() {
    hoia();
    const { lehed, vastused } = koosta();
    const n = lehed.length, m = vastused.length;
    $('count').textContent = (n === 1 ? '1 leht' : `${n} lehte`) + (m ? ` + ${m} vastuste ${m === 1 ? 'leht' : 'lehte'}` : '');
    $('prindi').disabled = !n;
    $('mobiil').textContent = n ? `${n + m} lehte · vaata ja prindi ↓` : 'Vali vähemalt üks leht';
    const fig = (l, cls = '') => `<figure${cls ? ` class="${cls}"` : ''}>${l.svg}<figcaption>${esc(l.silt)}</figcaption></figure>`;
    $('lehed').innerHTML = n ? lehed.map(l => fig(l)).join('') + (m ? `<div class="vaheriba">Vastuste lehed õpetajale (prinditakse lõppu)</div>` + vastused.map(l => fig(l, 'vfig')).join('') : '') : '<div class="empty">Vali vasakul vähemalt üks leht.</div>';
  }
  function uuenda(kohe) { joonistaMenuu(); clearTimeout(taimer); if (kohe) eelvaade(); else taimer = setTimeout(eelvaade, 160); }

  document.querySelector('.panel').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.klass) { s.klass = +d.klass; s.seaded = {}; }
    else if (d.aine) s.aine = d.aine;
    else if (d.leht) s.lehed = s.lehed.includes(d.leht) ? s.lehed.filter(x => x !== d.leht) : [...s.lehed, d.leht];
    else if (d.sk) {
      const [id, k, x] = d.sk.split('|'), l = leht(id), v = l.valikud.find(q => q.k === k), sd = sead(l);
      const val = typeof v.v[0][0] === 'number' ? +x : x;
      if (v.multi) { const cur = sd[k] || []; sd[k] = cur.includes(val) ? (cur.length > 1 ? cur.filter(q => q !== val) : cur) : [...cur, val].sort((p, q) => p - q); }
      else sd[k] = val;
      s.seaded[id] = sd;
    }
    else if (d.naide) { s.naide = d.naide; s.sonadTekst = SONA_NAITED[d.naide].join('\n'); $('sonad').value = s.sonadTekst; }
    else if (b.parentElement.id === 'taheSuurus') s.suur = d.v === '1';
    else if (b.parentElement.id === 'sama') s.sama = d.v === '1';
    else if (b.parentElement.id === 'vastused') s.vastused = d.v === '1';
    else if (b.parentElement.id === 'varv') s.mv = +d.v;
    else if (b.id === 'koikAine') {
      const ids = KT_LEHED.filter(l => l.aine === s.aine && sobib(l)).map(l => l.id);
      s.lehed = ids.every(id => s.lehed.includes(id)) ? s.lehed.filter(x => !ids.includes(x)) : [...new Set([...s.lehed, ...ids])];
    }
    else if (b.id === 'uued') s.seeme = (s.seeme || 0) + 1;
    else if (b.id === 'tyhjendaSonad') { s.sonadTekst = ''; s.naide = ''; $('sonad').value = ''; }
    else if (b.id === 'lahtesta') { s = { ...ALG, klass: s.klass }; $('nimed').value = ''; $('sonad').value = s.sonadTekst; }
    else return;
    uuenda();
  });
  $('sonad').value = s.sonadTekst;
  $('sonad').addEventListener('input', () => { s.sonadTekst = $('sonad').value; s.naide = ''; uuenda(); });
  $('nimed').addEventListener('input', () => { s.nimed = $('nimed').value; uuenda(); });
  $('koopiad').addEventListener('input', () => { s.koopiad = Math.max(1, Math.min(40, +$('koopiad').value || 1)); uuenda(); });
  $('prindi').onclick = () => window.print();

  Promise.all([document.fonts.load('400 10px KK'), document.fonts.load('700 10px KK')]).finally(() => uuenda(true));
})();
