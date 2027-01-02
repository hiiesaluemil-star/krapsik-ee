// Avalik loendur: mitu korda on lehti prinditud või PDF-ina alla laetud.
// Kogu arv: Abacus. Päevade kaupa: Krapsiku oma Cloudflare'i server (ainult arv päevas).
// Küpsiseid ega isikuandmeid ei ole. Loendurile vajutades tuleb viimase nädala tulpdiagramm.
(() => {
  const API = 'https://abacus.jasoncameron.dev';
  const PAEV = 'https://krapsik-soovid.krapsik-soovid.workers.dev/loend/';
  const fi = document.documentElement.lang === 'fi';
  const T = fi
    ? { pealkiri: 'Viimeiset 7 päivää', kokku: 'Yhteensä viikossa', tana: 'tänään', alates: 'Päivittäin lasketaan alkaen', vaata: 'Katso viimeinen viikko', sulge: 'Sulje', pv: ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'], viga: 'Tietoja ei saatu juuri nyt.' }
    : { pealkiri: 'Viimased 7 päeva', kokku: 'Nädalas kokku', tana: 'täna', alates: 'Päevade kaupa loeme alates', vaata: 'Vaata viimast nädalat', sulge: 'Sulge', pv: ['P', 'E', 'T', 'K', 'N', 'R', 'L'], viga: 'Andmeid ei saanud praegu kätte.' };
  const naita = (voti, v) => document.querySelectorAll(`[data-loendur="${voti}"]`).forEach(e => {
    e.textContent = v.toLocaleString('et-EE');
    const kast = e.closest('.loendur');
    if (kast && v >= +(kast.dataset.alates || 0)) kast.hidden = false;
  });
  const too = (tee, voti) => fetch(`${API}/${tee}/krapsik.ee/${voti}`).then(r => r.json()).then(j => { if (typeof j.value === 'number') naita(voti, j.value); }).catch(() => {});
  /** voti: loenduri nimi. kontroll(): kas lehel on midagi printida (siis prindi loetakse). */
  window.krapsikLoendur = (voti, kontroll) => {
    too('get', voti);
    seo();
    if (!kontroll) return;
    let viimane = 0;
    window.addEventListener('beforeprint', () => {
      const t = Date.now();
      if (t - viimane < 5000 || !kontroll()) return;
      viimane = t;
      too('hit', voti);
      fetch(PAEV + voti, { method: 'POST', keepalive: true }).catch(() => {});
    });
  };

  // --- Nädala tulpdiagramm ---------------------------------------------------
  let seotud = false, aken = null;
  function seo() {
    if (seotud) return;
    seotud = true;
    const st = document.createElement('style');
    st.textContent = `.loendur{cursor:pointer}.loendur:hover{filter:brightness(1.08)}
.ld-aken{position:absolute;z-index:1000;width:300px;max-width:calc(100vw - 20px);box-sizing:border-box;background:#fff;color:#263633;border-radius:16px;box-shadow:0 12px 36px rgba(0,0,0,.22);padding:14px 16px 12px;font:14px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;animation:ldIn .18s ease-out}
@keyframes ldIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.ld-aken h3{margin:0 0 12px;font-size:15px}.ld-aken .x{position:absolute;top:8px;right:10px;border:0;background:none;font-size:17px;cursor:pointer;color:#7a8580}
.ld-tulbad{display:flex;align-items:flex-end;gap:8px;height:120px;padding:0 2px;border-bottom:1.5px solid #D5DBD8}
.ld-t{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}
.ld-t b{font-size:12px;margin-bottom:3px}.ld-t i{display:block;width:100%;border-radius:6px 6px 2px 2px;background:#9BC5B6;min-height:2px;transform-origin:bottom;animation:ldKasv .5s cubic-bezier(.3,1.3,.5,1) both}
.ld-t.tana i{background:#E08A4F}
@keyframes ldKasv{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.ld-sildid{display:flex;gap:8px;padding:4px 2px 0}.ld-sildid span{flex:1;text-align:center;font-size:11.5px;color:#6b7a75;white-space:nowrap}.ld-sildid span.tana{color:#E08A4F;font-weight:700}
.ld-all{margin-top:10px;font-size:13px}.ld-all small{color:#8a9590;font-size:11.5px;display:block;margin-top:4px}
@media print{.ld-aken{display:none!important}}`;
    document.head.appendChild(st);
    document.addEventListener('click', (e) => {
      if (aken && !aken.contains(e.target) && !e.target.closest('.loendur')) sulge();
      const kast = e.target.closest('.loendur');
      if (!kast) return;
      e.preventDefault();
      const b = [...kast.querySelectorAll('[data-loendur]')].find(x => x.offsetParent !== null) || kast.querySelector('[data-loendur]');
      if (b) ava(kast, b.dataset.loendur);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') sulge(); });
    const lisaTitle = () => document.querySelectorAll('.loendur').forEach(k => {
      k.title = T.vaata; k.setAttribute('role', 'button'); k.tabIndex = 0;
      k.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); k.click(); } });
    });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lisaTitle); else lisaTitle();
  }
  function sulge() { if (aken) { aken.remove(); aken = null; } }
  const pv = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function ava(kast, voti) {
    const olnud = aken && aken.dataset.voti === voti;
    sulge();
    if (olnud) return;
    aken = document.createElement('div');
    aken.className = 'ld-aken';
    aken.dataset.voti = voti;
    aken.setAttribute('role', 'dialog');
    aken.innerHTML = `<button class="x" type="button" aria-label="${T.sulge}">✕</button><h3>📊 ${T.pealkiri}</h3><div class="ld-tulbad"></div>`;
    document.body.appendChild(aken);
    const r = kast.getBoundingClientRect(), w = aken.offsetWidth;
    aken.style.top = (scrollY + r.bottom + 8) + 'px';
    aken.style.left = Math.max(10, Math.min(scrollX + r.left + r.width / 2 - w / 2, scrollX + innerWidth - w - 10)) + 'px';
    aken.querySelector('.x').onclick = sulge;
    fetch(PAEV + voti).then(x => x.json()).then(j => {
      if (!aken || aken.dataset.voti !== voti) return;
      const tana = pv(j.tana), alates = pv(j.alates), arv = {};
      for (const p of j.paevad || []) arv[p.paev] = p.n;
      const paevad = Array.from({ length: 7 }, (_, i) => { const d = new Date(tana); d.setDate(d.getDate() - 6 + i); return d; });
      const max = Math.max(1, ...paevad.map(d => arv[iso(d)] || 0)), kokku = paevad.reduce((s, d) => s + (arv[iso(d)] || 0), 0);
      aken.querySelector('.ld-tulbad').innerHTML = paevad.map((d, i) => {
        const n = arv[iso(d)] || 0;
        if (d < alates) return '<div class="ld-t"><b style="color:#b8c0bc">–</b><i style="height:0;min-height:0"></i></div>';
        return `<div class="ld-t${i === 6 ? ' tana' : ''}"><b>${n}</b><i style="height:${(n / max * 92).toFixed(1)}px;animation-delay:${i * 0.05}s"></i></div>`;
      }).join('');
      aken.insertAdjacentHTML('beforeend', `<div class="ld-sildid">${paevad.map((d, i) => `<span${i === 6 ? ' class="tana"' : ''}>${i === 6 ? T.tana : T.pv[d.getDay()] + ' ' + d.getDate()}</span>`).join('')}</div>
        <div class="ld-all">${T.kokku}: <b>${kokku.toLocaleString('et-EE')}</b>${alates > paevad[0] ? `<small>${T.alates} ${alates.getDate()}.${alates.getMonth() + 1}.${alates.getFullYear()}.</small>` : ''}</div>`);
    }).catch(() => { if (aken) aken.insertAdjacentHTML('beforeend', `<p style="margin:8px 0 0;color:#8a9590">${T.viga}</p>`); });
  }
})();
