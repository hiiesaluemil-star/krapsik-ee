// Teave-kast („tasuta abimaterjal, mitte ametlik õppematerjal“): näha lehe avamisel, siis kaob ise.
// Esimesel korral 12 s, hiljem 6 s. Hiirega peal olles ootab. ✕ sulgeb kohe.
(function () {
  const el = document.querySelector('.teave');
  if (!el) return;
  const fi = document.documentElement.lang === 'fi';
  let nahtud = false;
  try { nahtud = !!localStorage.getItem('krapsikTeave'); localStorage.setItem('krapsikTeave', '1'); } catch (e) { /* */ }
  const kestus = nahtud ? 6000 : 12000;

  el.style.position = 'relative';
  el.style.overflow = 'hidden';
  el.style.paddingRight = '40px';
  const x = document.createElement('button');
  x.type = 'button';
  x.textContent = '✕';
  x.title = x.ariaLabel = fi ? 'Sulje' : 'Sulge';
  x.style.cssText = 'position:absolute;top:6px;right:8px;border:0;background:transparent;color:#8a7a52;font-size:16px;line-height:1;padding:4px 6px;cursor:pointer;border-radius:6px';
  const riba = document.createElement('i');
  riba.style.cssText = `position:absolute;left:0;bottom:0;height:3px;width:100%;background:#E9C979;transform-origin:left;transition:transform ${kestus}ms linear`;
  el.append(x, riba);

  let jaanud = kestus, algus = 0, taimer = null;
  function kaivita() {
    algus = Date.now();
    taimer = setTimeout(peida, jaanud);
    riba.style.transition = `transform ${jaanud}ms linear`;
    requestAnimationFrame(() => requestAnimationFrame(() => { riba.style.transform = 'scaleX(0)'; }));
  }
  function peata() {
    if (!taimer) return;
    clearTimeout(taimer); taimer = null;
    jaanud = Math.max(1500, jaanud - (Date.now() - algus));
    const k = riba.getBoundingClientRect().width / el.getBoundingClientRect().width;
    riba.style.transition = 'none';
    riba.style.transform = `scaleX(${k})`;
  }
  function peida() {
    clearTimeout(taimer); taimer = null;
    const h = el.offsetHeight, all = el.getBoundingClientRect().bottom < 0;
    el.style.height = h + 'px';
    el.style.transition = 'height .5s ease, margin .5s ease, padding .5s ease, opacity .4s ease, border-width .5s ease';
    requestAnimationFrame(() => {
      el.style.height = '0px'; el.style.marginTop = el.style.marginBottom = '0px';
      el.style.paddingTop = el.style.paddingBottom = '0px'; el.style.borderWidth = '0px'; el.style.opacity = '0';
    });
    setTimeout(() => { el.style.display = 'none'; if (all) scrollBy(0, -h); }, 520);
  }
  x.onclick = peida;
  el.addEventListener('mouseenter', peata);
  el.addEventListener('mouseleave', () => { if (!taimer && el.style.display !== 'none' && el.style.opacity !== '0') kaivita(); });
  el.addEventListener('focusin', peata);
  kaivita();
})();
