// Avalik loendur: mitu korda on lehti prinditud või PDF-ina alla laetud.
// Hoiab ainult ühte arvu (Abacus). Küpsiseid ega isikuandmeid ei ole.
(() => {
  const API = 'https://abacus.jasoncameron.dev';
  const naita = (voti, v) => document.querySelectorAll(`[data-loendur="${voti}"]`).forEach(e => {
    e.textContent = v.toLocaleString('et-EE');
    const kast = e.closest('.loendur');
    if (kast && v >= +(kast.dataset.alates || 0)) kast.hidden = false;
  });
  const too = (tee, voti) => fetch(`${API}/${tee}/krapsik.ee/${voti}`).then(r => r.json()).then(j => { if (typeof j.value === 'number') naita(voti, j.value); }).catch(() => {});
  /** voti: loenduri nimi. kontroll(): kas lehel on midagi printida (siis prindi loetakse). */
  window.krapsikLoendur = (voti, kontroll) => {
    too('get', voti);
    if (!kontroll) return;
    let viimane = 0;
    window.addEventListener('beforeprint', () => {
      const t = Date.now();
      if (t - viimane < 5000 || !kontroll()) return;
      viimane = t;
      too('hit', voti);
    });
  };
})();
