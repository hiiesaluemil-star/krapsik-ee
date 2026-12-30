// Krapsiku töölehtede pildid: lihtsad joonised 100 × 100 kastis.
// class="p" – värviline pind (mustvalgel lehel valge, et laps saaks värvida)
// class="k" – tume detail (silmad), jääb alati tumedaks
// class="w" – valge detail
// Joon tuleb ümbritsevast <g>-st.

function tahtKuju(cx, cy, R, r, n = 5) {
  const p = [];
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    const rr = i % 2 ? r : R;
    p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1));
  }
  return p.join(' ');
}

function kiired(cx, cy, r1, r2, n) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n;
    s += `<line x1="${(cx + r1 * Math.cos(a)).toFixed(1)}" y1="${(cy + r1 * Math.sin(a)).toFixed(1)}" x2="${(cx + r2 * Math.cos(a)).toFixed(1)}" y2="${(cy + r2 * Math.sin(a)).toFixed(1)}"/>`;
  }
  return s;
}

function lilleLehed(cx, cy, d, r, n, fill) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    s += `<circle class="p" fill="${fill}" cx="${(cx + d * Math.cos(a)).toFixed(1)}" cy="${(cy + d * Math.sin(a)).toFixed(1)}" r="${r}"/>`;
  }
  return s;
}

const PILDID = {
  oun: { sona: 'ÕUN', svg: `
    <path class="p" fill="#e8483b" d="M50 30C35 18 12 24 14 50C16 78 36 92 50 84C64 92 84 78 86 50C88 24 65 18 50 30Z"/>
    <path fill="none" d="M50 30C50 22 52 16 55 9"/>
    <path class="p" fill="#5cb85c" d="M54 21C62 10 74 10 79 14C72 23 62 25 54 21Z"/>` },
  pirn: { sona: 'PIRN', svg: `
    <path class="p" fill="#c5d84a" d="M50 22C42 22 40 34 38 44C26 52 24 74 34 84C42 92 58 92 66 84C76 74 74 52 62 44C60 34 58 22 50 22Z"/>
    <path fill="none" d="M50 22L52 9"/>
    <path class="p" fill="#5cb85c" d="M52 16C58 7 68 7 71 11C65 18 58 19 52 16Z"/>` },
  seen: { sona: 'SEEN', svg: `
    <path class="p" fill="#f3e3c3" d="M38 52L35 84Q50 91 65 84L62 52Z"/>
    <path class="p" fill="#e8483b" d="M12 54C12 22 88 22 88 54Z"/>
    <circle class="w" fill="#fff" cx="34" cy="42" r="5"/><circle class="w" fill="#fff" cx="55" cy="35" r="6"/><circle class="w" fill="#fff" cx="72" cy="46" r="4"/>` },
  lill: { sona: 'LILL', svg: `
    <path fill="none" d="M50 56L50 93"/>
    <path class="p" fill="#5cb85c" d="M50 80C58 66 72 66 76 70C70 80 60 84 50 80Z"/>
    ${lilleLehed(50, 36, 15, 11, 5, '#f48fb1')}
    <circle class="p" fill="#ffd54f" cx="50" cy="36" r="9"/>` },
  leht: { sona: 'LEHT', svg: `
    <path class="p" fill="#6bbf59" d="M18 82C18 42 48 14 86 14C88 52 60 82 18 82Z"/>
    <path fill="none" d="M18 82L70 30M40 60L40 44M52 48L52 32M40 60L56 62M52 48L68 50"/>` },
  kabi: { sona: 'KÄBI', svg: `
    <path class="p" fill="#a56a3c" d="M50 10C30 18 24 50 32 72C38 87 62 87 68 72C76 50 70 18 50 10Z"/>
    <path fill="none" d="M34 34Q50 44 66 34M29 50Q50 61 71 50M31 66Q50 77 69 66M42 14Q47 48 42 84M58 14Q53 48 58 84"/>` },
  toru: { sona: 'TÕRU', svg: `
    <path class="p" fill="#cf9150" d="M30 48C30 74 42 91 50 91C58 91 70 74 70 48Z"/>
    <path class="p" fill="#7a4b28" d="M23 50C23 28 77 28 77 50Z"/>
    <path fill="none" d="M50 33L55 18"/>` },
  paike: { sona: 'PÄIKE', svg: `
    ${kiired(50, 50, 29, 42, 10)}
    <circle class="p" fill="#ffca28" cx="50" cy="50" r="21"/>` },
  pilv: { sona: 'PILV', svg: `
    <path class="p" fill="#dbeefc" d="M24 72C9 72 9 50 24 48C24 31 45 25 53 38C59 25 81 28 81 46C95 46 95 72 80 72Z"/>` },
  taht: { sona: 'TÄHT', svg: `
    <polygon class="p" fill="#ffd54f" points="${tahtKuju(50, 53, 42, 18)}"/>` },
  kala: { sona: 'KALA', svg: `
    <path class="p" fill="#4fb8ea" d="M72 50L92 32L92 68Z"/>
    <path class="p" fill="#4fb8ea" d="M12 50C28 26 62 26 76 50C62 74 28 74 12 50Z"/>
    <path class="p" fill="#3a8fc6" d="M40 34L48 21L58 33Z"/>
    <circle class="k" fill="#263633" cx="28" cy="46" r="3.5"/>
    <path fill="none" d="M18 56Q24 60 30 58"/>` },
  kass: { sona: 'KASS', svg: `
    <path class="p" fill="#ffb74d" d="M27 44L24 14L48 30Z"/><path class="p" fill="#ffb74d" d="M73 44L76 14L52 30Z"/>
    <circle class="p" fill="#ffb74d" cx="50" cy="57" r="29"/>
    <circle class="k" fill="#263633" cx="39" cy="52" r="3.5"/><circle class="k" fill="#263633" cx="61" cy="52" r="3.5"/>
    <path class="k" fill="#263633" d="M46 62L54 62L50 67Z"/>
    <path fill="none" d="M50 67Q44 74 40 70M50 67Q56 74 60 70M30 62L12 58M30 67L13 70M70 62L88 58M70 67L87 70"/>` },
  maja: { sona: 'MAJA', svg: `
    <rect class="p" fill="#ffe0b2" x="22" y="46" width="56" height="44"/>
    <path class="p" fill="#e86f5f" d="M12 49L50 14L88 49Z"/>
    <rect class="p" fill="#8d6e63" x="44" y="64" width="13" height="26"/>
    <rect class="p" fill="#bfe0fb" x="28" y="56" width="11" height="11"/><rect class="p" fill="#bfe0fb" x="62" y="56" width="11" height="11"/>` },
  auto: { sona: 'AUTO', svg: `
    <path class="p" fill="#ef5350" d="M8 70L8 54L24 50L34 32L66 32L78 50L92 54L92 70Z"/>
    <path class="p" fill="#bfe0fb" d="M38 37L48 37L48 50L30 50Z"/><path class="p" fill="#bfe0fb" d="M53 37L63 37L72 50L53 50Z"/>
    <circle class="p" fill="#546e7a" cx="29" cy="71" r="10"/><circle class="p" fill="#546e7a" cx="71" cy="71" r="10"/>
    <circle class="w" fill="#fff" cx="29" cy="71" r="3"/><circle class="w" fill="#fff" cx="71" cy="71" r="3"/>` },
  puu: { sona: 'PUU', svg: `
    <rect class="p" fill="#8d6e63" x="44" y="58" width="12" height="34"/>
    <path class="p" fill="#6bbf59" d="M30 64C14 64 12 44 24 38C20 22 38 12 50 20C62 12 80 22 76 38C88 44 86 64 70 64Z"/>` },
  kuusk: { sona: 'KUUSK', svg: `
    <rect class="p" fill="#8d6e63" x="45" y="84" width="10" height="10"/>
    <path class="p" fill="#2f8a4c" d="M50 6L71 36L61 36L80 60L66 60L87 85L13 85L34 60L20 60L39 36L29 36Z"/>` },
  pall: { sona: 'PALL', svg: `
    <circle class="p" fill="#42a5f5" cx="50" cy="50" r="36"/>
    <path class="p" fill="#ef5350" d="M50 14C66 30 66 70 50 86C78 82 90 60 84 38C80 26 66 16 50 14Z"/>
    <path class="p" fill="#ffd54f" d="M50 14C34 30 34 70 50 86C22 82 10 60 16 38C20 26 34 16 50 14Z"/>` },
  muna: { sona: 'MUNA', svg: `
    <path class="p" fill="#fff3d6" d="M50 10C28 10 18 46 20 62C22 82 36 91 50 91C64 91 78 82 80 62C82 46 72 10 50 10Z"/>` },
  syda: { sona: 'SÜDA', svg: `
    <path class="p" fill="#e9407a" d="M50 87C20 65 9 47 13 32C17 15 40 11 50 29C60 11 83 15 87 32C91 47 80 65 50 87Z"/>` },
  liblikas: { sona: 'LIBLIKAS', svg: `
    <path class="p" fill="#b05cc6" d="M49 48C30 16 6 22 10 44C13 58 34 60 49 50Z"/><path class="p" fill="#b05cc6" d="M51 48C70 16 94 22 90 44C87 58 66 60 51 50Z"/>
    <path class="p" fill="#f48fb1" d="M49 54C34 58 16 72 26 83C36 92 48 74 49 54Z"/><path class="p" fill="#f48fb1" d="M51 54C66 58 84 72 74 83C64 92 52 74 51 54Z"/>
    <ellipse class="k" fill="#263633" cx="50" cy="54" rx="4" ry="20"/>
    <path fill="none" d="M48 36Q44 22 37 17M52 36Q56 22 63 17"/>` },
  lumehelves: { sona: 'LUMEHELVES', svg: `
    <g stroke-width="5">${kiired(50, 50, 0, 40, 6)}</g>
    ${[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3, x = 50 + 26 * Math.cos(a), y = 50 + 26 * Math.sin(a); const b1 = a + 2.4, b2 = a - 2.4; return `<path fill="none" d="M${(x + 10 * Math.cos(b1)).toFixed(1)} ${(y + 10 * Math.sin(b1)).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}L${(x + 10 * Math.cos(b2)).toFixed(1)} ${(y + 10 * Math.sin(b2)).toFixed(1)}"/>`; }).join('')}` },
  jaatis: { sona: 'JÄÄTIS', svg: `
    <path class="p" fill="#ffcc80" d="M33 48L50 93L67 48Z"/>
    <path fill="none" d="M40 56L60 72M38 66L56 80M60 56L44 76"/>
    <path class="p" fill="#f48fb1" d="M28 51C24 30 40 18 50 21C60 18 76 30 72 51Z"/>` },
  vihmavari: { sona: 'VIHMAVARI', svg: `
    <path fill="none" d="M50 28L50 80Q50 91 39 88"/>
    <path class="p" fill="#7e57c2" d="M10 52C10 18 90 18 90 52C82 45 74 45 66 52C60 45 40 45 34 52C26 45 18 45 10 52Z"/>` },
  kell: { sona: 'KELL', svg: `
    <circle class="p" fill="#ef5350" cx="25" cy="22" r="9"/><circle class="p" fill="#ef5350" cx="75" cy="22" r="9"/>
    <path fill="none" d="M30 80L24 92M70 80L76 92"/>
    <circle class="p" fill="#ef5350" cx="50" cy="55" r="35"/>
    <circle class="w" fill="#fff" cx="50" cy="55" r="27"/>
    <path fill="none" d="M50 55L50 37M50 55L63 61M50 31L50 34M74 55L71 55M50 79L50 76M26 55L29 55"/>` },
  porgand: { sona: 'PORGAND', svg: `
    <path class="p" fill="#5cb85c" d="M50 30C40 22 37 14 41 7C48 13 50 21 50 30Z"/><path class="p" fill="#5cb85c" d="M50 30C60 22 63 14 59 7C52 13 50 21 50 30Z"/>
    <path class="p" fill="#ff9a1f" d="M37 30L63 30L52 92Q50 96 48 92Z"/>
    <path fill="none" d="M42 46L48 46M54 58L59 58M44 70L49 70"/>` },
  kirss: { sona: 'KIRSS', svg: `
    <path fill="none" d="M33 56Q42 30 56 16M67 60Q62 34 56 16"/>
    <path class="p" fill="#5cb85c" d="M56 16C66 8 80 10 84 16C76 24 64 24 56 16Z"/>
    <circle class="p" fill="#c62828" cx="33" cy="69" r="15"/><circle class="p" fill="#c62828" cx="67" cy="73" r="15"/>
    <path class="w" fill="none" stroke="#fff" d="M26 64Q28 60 32 59"/>` },
  banaan: { sona: 'BANAAN', svg: `
    <path class="p" fill="#ffd93b" stroke="none" d="M66 24C70 21 78 21 80 24C92 58 74 92 30 88C22 88 16 84 20 78C54 70 72 44 66 24Z"/>
    <path class="p" fill="#f2bf1f" stroke="none" d="M80 24C92 58 74 92 30 88L31 82C64 80 82 58 75 28Z"/>
    <path fill="none" d="M66 24C70 21 78 21 80 24C92 58 74 92 30 88C22 88 16 84 20 78C54 70 72 44 66 24Z"/>
    <path fill="none" stroke-width="2.2" d="M75 30C81 56 68 78 33 83"/>
    <path class="w" fill="none" stroke="#fff" stroke-width="3.2" d="M68 36C68 50 62 62 50 70"/>
    <path class="p" fill="#8d6e3f" d="M68 23L68 12C68 9 77 9 77 12L79 23C76 25 71 25 68 23Z"/>
    <path class="p" fill="#5d4a2a" d="M21 78C17 80 17 86 22 88C25 86 26 81 24 78Z"/>` },
  sokk: { sona: 'SOKK', svg: `
    <path class="p" fill="#4db6ac" d="M34 10L62 10L62 58L82 70C92 78 86 94 72 92L42 82C32 78 34 66 34 58Z"/>
    <path class="p" fill="#ffffff" d="M34 10L62 10L62 24L34 24Z"/>
    <path fill="none" d="M62 64C54 70 54 80 60 86"/>` },
  myts: { sona: 'MÜTS', svg: `
    <path class="p" fill="#e53935" d="M18 70C18 34 82 34 82 70Z"/>
    <rect class="p" fill="#ffcdd2" x="13" y="66" width="74" height="15" rx="5"/>
    <circle class="p" fill="#ffffff" cx="50" cy="28" r="10"/>` },
  kuu: { sona: 'KUU', svg: `
    <path class="p" fill="#ffe082" d="M62 12C36 16 21 40 25 62C29 82 52 94 76 84C55 80 42 64 44 46C46 30 54 19 62 12Z"/>` },
  konn: { sona: 'KONN', svg: `
    <circle class="p" fill="#6bbf59" cx="31" cy="38" r="12"/><circle class="p" fill="#6bbf59" cx="69" cy="38" r="12"/>
    <ellipse class="p" fill="#6bbf59" cx="50" cy="64" rx="36" ry="25"/>
    <circle class="w" fill="#fff" cx="31" cy="37" r="6"/><circle class="w" fill="#fff" cx="69" cy="37" r="6"/>
    <circle class="k" fill="#263633" cx="32" cy="38" r="3"/><circle class="k" fill="#263633" cx="68" cy="38" r="3"/>
    <path fill="none" d="M33 66Q50 78 67 66"/>` },
  hiir: { sona: 'HIIR', svg: `
    <path fill="none" d="M16 76C4 74 4 60 12 56"/>
    <path class="p" fill="#b0bec5" d="M16 76C18 52 40 40 62 46C78 50 88 62 90 76Z"/>
    <circle class="p" fill="#f8bbd0" cx="60" cy="42" r="11"/>
    <circle class="k" fill="#263633" cx="76" cy="60" r="3"/><circle class="k" fill="#263633" cx="90" cy="75" r="2.5"/>` },
  hammas: { sona: 'HAMMAS', svg: `
    <path class="p" fill="#ffffff" d="M28 18C36 12 44 16 50 18C56 16 64 12 72 18C83 27 79 46 75 57C71 71 70 91 62 89C55 87 56 67 50 67C44 67 45 87 38 89C30 91 29 71 25 57C21 46 17 27 28 18Z"/>
    <circle class="k" fill="#263633" cx="41" cy="40" r="3"/><circle class="k" fill="#263633" cx="59" cy="40" r="3"/>
    <path fill="none" d="M43 50Q50 56 57 50"/>` },
  janes: { sona: 'JÄNES', svg: `
    <path class="p" fill="#eceff1" d="M40 44C31 22 33 6 40 6C47 6 49 22 47 44Z"/><path class="p" fill="#eceff1" d="M60 44C69 22 67 6 60 6C53 6 51 22 53 44Z"/>
    <circle class="p" fill="#eceff1" cx="50" cy="64" r="25"/>
    <circle class="k" fill="#263633" cx="41" cy="60" r="3"/><circle class="k" fill="#263633" cx="59" cy="60" r="3"/>
    <path class="k" fill="#263633" d="M46 68L54 68L50 72Z"/>
    <path fill="none" d="M50 72L50 77M44 79Q50 82 56 79"/>` },
  lind: { sona: 'LIND', svg: `
    <path class="p" fill="#1f3a68" d="M60 47C50 30 32 15 7 8C20 22 32 38 46 55Z"/>
    <path fill="none" stroke-width="1.6" d="M50 42C40 30 28 21 16 15"/>
    <path class="p" fill="#1f3a68" d="M38 63L3 80L22 70L11 95L44 69Z"/>
    <path class="p" fill="#1f3a68" d="M30 64C40 50 56 41 71 39C82 39 87 48 83 57C75 67 53 72 30 64Z"/>
    <path class="p" fill="#fdf6e3" d="M36 64C52 66 70 62 84 53C82 66 65 75 46 72C41 71 38 68 36 64Z"/>
    <path class="p" fill="#2a4d86" d="M49 57C60 70 74 82 90 93C80 75 73 62 67 52Z"/>
    <path fill="none" stroke-width="1.6" d="M60 61C68 70 76 78 84 86"/>
    <circle class="p" fill="#1f3a68" cx="74" cy="43" r="10.5"/>
    <path class="p" fill="#c0392b" d="M85.5 43.5C89 52 83 60 71.5 57.5C71 51 76 46 85.5 43.5Z"/>
    <ellipse class="p" fill="#c0392b" cx="82.5" cy="37.5" rx="3.4" ry="2.8" transform="rotate(40 82.5 37.5)"/>
    <path class="k" fill="#263633" d="M84 40.5L94 43L84.5 45.5Z"/>
    <circle fill="#ffffff" stroke="none" cx="77" cy="40.5" r="2.8"/><circle class="k" fill="#263633" stroke="none" cx="77.5" cy="40.5" r="1.6"/>
` },
  nool: { sona: 'NOOL', svg: `
    <path class="p" fill="#ffa726" d="M10 43L60 43L60 28L91 50L60 72L60 57L10 57Z"/>` },
  redel: { sona: 'REDEL', svg: `
    <rect class="p" fill="#bc8f6a" x="25" y="6" width="9" height="88" rx="2"/><rect class="p" fill="#bc8f6a" x="66" y="6" width="9" height="88" rx="2"/>
    ${[18, 36, 54, 72].map(y => `<rect class="p" fill="#d7b48f" x="34" y="${y}" width="32" height="6"/>`).join('')}` },
  uks: { sona: 'UKS', svg: `
    <rect class="p" fill="#a1887f" x="25" y="8" width="50" height="86" rx="4"/>
    <rect fill="none" x="33" y="17" width="34" height="28" rx="2"/><rect fill="none" x="33" y="54" width="34" height="30" rx="2"/>
    <circle class="k" fill="#263633" cx="66" cy="50" r="3.5"/>` },
  uss: { sona: 'USS', svg: `
    <path fill="none" stroke-width="17" d="M10 62C20 40 30 40 40 60C50 80 60 80 70 60C75 49 80 46 85 48"/>
    <path class="ps" fill="none" stroke="#8bc34a" stroke-width="10" d="M10 62C20 40 30 40 40 60C50 80 60 80 70 60C75 49 80 46 85 48"/>
    <circle class="p" fill="#8bc34a" cx="86" cy="47" r="10"/>
    <circle class="k" fill="#263633" cx="89" cy="44" r="2.5"/>` },
  vikerkaar: { sona: 'VIKERKAAR', svg: `
    ${[['#ef5350', 42], ['#ffca28', 34], ['#66bb6a', 26], ['#42a5f5', 18]].map(([c, R]) => `<path class="p" fill="${c}" d="M${50 - R} 76A${R} ${R} 0 0 1 ${50 + R} 76L${50 + R - 8} 76A${R - 8} ${R - 8} 0 0 0 ${50 - R + 8} 76Z"/>`).join('')}
    <path class="p" fill="#ffffff" d="M2 82C2 70 18 68 22 74C28 68 36 74 34 82Z"/><path class="p" fill="#ffffff" d="M66 82C64 74 72 68 78 74C82 68 98 70 98 82Z"/>` },
  amber: { sona: 'ÄMBER', svg: `
    <path fill="none" d="M24 38C24 8 76 8 76 38"/>
    <path class="p" fill="#4fb8ea" d="M22 36L78 36L69 90L31 90Z"/>
    <path fill="none" d="M24 46L76 46"/>` },
  amblik: { sona: 'ÄMBLIK', svg: `
    <path fill="none" d="M38 50L18 36L10 46M38 56L14 54L6 64M40 62L18 72L14 86M44 66L32 84L30 96M62 50L82 36L90 46M62 56L86 54L94 64M60 62L82 72L86 86M56 66L68 84L70 96"/>
    <circle class="p" fill="#795548" cx="50" cy="58" r="16"/>
    <circle class="p" fill="#795548" cx="50" cy="36" r="10"/>
    <circle class="w" fill="#fff" cx="46" cy="35" r="3"/><circle class="w" fill="#fff" cx="54" cy="35" r="3"/>` },
  ohupall: { sona: 'ÕHUPALL', svg: `
    <path fill="none" d="M50 80C43 86 57 90 50 97"/>
    <path class="p" fill="#ef5350" d="M45 74L55 74L50 81Z"/>
    <path class="p" fill="#ef5350" d="M50 8C29 8 21 28 23 43C25 60 40 72 50 74C60 72 75 60 77 43C79 28 71 8 50 8Z"/>
    <path class="w" fill="none" stroke="#fff" d="M35 26Q38 18 45 16"/>` },
  tort: { sona: 'TORT', svg: `
    <rect class="p" fill="#90caf9" x="46" y="24" width="8" height="20"/>
    <path class="p" fill="#ffca28" d="M50 9C43 18 45 23 50 23C55 23 57 18 50 9Z"/>
    <rect class="p" fill="#f8bbd0" x="14" y="44" width="72" height="44" rx="4"/>
    <path class="p" fill="#ffffff" d="M14 52L14 48Q14 44 18 44L82 44Q86 44 86 48L86 52Q80 62 74 52Q68 62 62 52Q56 62 50 52Q44 62 38 52Q32 62 26 52Q20 62 14 52Z"/>` },
  tool: { sona: 'TOOL', svg: `
    <rect class="p" fill="#a1887f" x="24" y="8" width="10" height="84"/>
    <rect class="p" fill="#bc8f6a" x="24" y="50" width="54" height="10"/>
    <rect class="p" fill="#a1887f" x="68" y="60" width="10" height="32"/>` },
  buss: { sona: 'BUSS', svg: `
    <rect class="p" fill="#ffca28" x="6" y="26" width="88" height="46" rx="8"/>
    ${[12, 32, 52].map(x => `<rect class="p" fill="#bfe0fb" x="${x}" y="33" width="15" height="15" rx="2"/>`).join('')}
    <rect class="p" fill="#bfe0fb" x="72" y="33" width="16" height="25" rx="2"/>
    <circle class="p" fill="#546e7a" cx="26" cy="73" r="9"/><circle class="p" fill="#546e7a" cx="74" cy="73" r="9"/>` },
  oks: { sona: 'OKS', svg: `
    <path class="p" fill="#8d6e63" d="M6 76L84 32L87 37L9 82Z"/>
    <path class="p" fill="#6bbf59" d="M36 58C30 44 36 34 44 32C48 42 44 52 36 58Z"/>
    <path class="p" fill="#6bbf59" d="M56 47C62 60 74 62 80 58C76 48 66 44 56 47Z"/>
    <path class="p" fill="#6bbf59" d="M66 40C62 28 66 18 74 16C78 26 74 34 66 40Z"/>` },
  mustikas: { sona: 'MUSTIKAS', svg: `
    <circle class="p" fill="#4a5fc1" cx="34" cy="60" r="18"/><circle class="p" fill="#4a5fc1" cx="66" cy="62" r="18"/><circle class="p" fill="#4a5fc1" cx="50" cy="36" r="18"/>
    <path fill="none" d="M46 30L54 30M50 26L50 34M30 56L38 56M34 52L34 60M62 58L70 58M66 54L66 62"/>` },
  maasikas: { sona: 'MAASIKAS', svg: `
    <path class="p" fill="#e53935" d="M50 92C26 74 16 50 24 36C32 26 68 26 76 36C84 50 74 74 50 92Z"/>
    <path class="p" fill="#5cb85c" d="M30 32L40 22L50 30L60 22L70 32L50 38Z"/>
    ${[[38, 48], [56, 46], [46, 62], [62, 62], [36, 64], [52, 78]].map(([x, y]) => `<circle class="w" fill="#ffe082" cx="${x}" cy="${y}" r="2.2"/>`).join('')}` },
};

// Pildid, mida liitmisel ja loendamisel kasutada: ühevärvilised, kergesti eristatavad.
const LOENDA = ['oun', 'pirn', 'seen', 'lill', 'leht', 'kabi', 'toru', 'taht', 'kala', 'pall', 'muna', 'syda', 'kirss', 'myts', 'kuu', 'auto', 'maja', 'kell'];

function pilt(nimi, x, y, suurus, { rida = 0.0, joon = 3.5 } = {}) {
  const p = PILDID[nimi];
  const s = suurus / 100;
  return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})" stroke="#263633" stroke-width="${joon}" stroke-linejoin="round" stroke-linecap="round">${p.svg}</g>`;
}
