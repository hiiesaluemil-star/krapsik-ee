// Krapsiku töölehtede pildid, kolmas osa (30.12.2026). Samad reeglid nagu pildid.js:
// 100 × 100 kast, class="p" värviline pind, "k" tume detail, "w" valge detail.
const MULD = '<path class="p" fill="#8d6e63" d="M6 72Q50 60 94 72V92Q94 94 92 94H8Q6 94 6 92Z"/>';
/** Lihtne inimene (pea ja õlad) ameti riiete ja peakattega. */
function inimene(keha, rinnal, pea) {
  return `<path class="p" fill="${keha}" d="M16 98C16 72 30 60 50 60C70 60 84 72 84 98Z"/>${rinnal}` +
    '<circle class="p" fill="#f5c6a0" cx="50" cy="42" r="17"/><circle class="k" fill="#263633" cx="44" cy="43" r="2.2"/><circle class="k" fill="#263633" cx="56" cy="43" r="2.2"/><path fill="none" d="M44 50Q50 54 56 50"/>' + pea;
}
Object.assign(PILDID, {
  // --- Ilm ---
  tuul: { sona: 'TUUL', svg: `
    <path fill="none" d="M8 34H58C72 34 76 18 64 14C56 12 52 22 58 26"/>
    <path fill="none" d="M8 52H76C90 52 94 68 82 72C74 74 70 64 76 60"/>
    <path fill="none" d="M18 70H46C58 70 60 84 50 86C44 87 42 80 46 78"/>
    <path class="p" fill="#8bc34a" d="M66 88C70 78 82 76 90 80C86 90 74 94 66 88Z"/>` },
  poolpilv: { sona: 'POOLPILV', svg: `
    ${kiired(38, 38, 22, 31, 8)}
    <circle class="p" fill="#ffd54f" cx="38" cy="38" r="17"/>
    <path class="p" fill="#eceff1" d="M30 84C14 84 12 64 28 62C28 46 50 42 56 56C62 46 82 48 82 62C94 62 96 84 80 84Z"/>` },
  aike: { sona: 'ÄIKE', svg: `
    <path class="p" fill="#90a4ae" d="M24 60C8 60 8 38 24 38C24 20 50 16 56 30C62 20 84 24 82 40C96 42 94 60 80 60Z"/>
    <path class="p" fill="#ffd54f" d="M52 54L38 78H50L44 96L68 68H56L62 54Z"/>` },

  // --- Järjestamine: kasv ja muutumine ---
  seeme: { sona: 'SEEME', svg: `
    <path class="p" fill="#8d6e63" d="M6 78Q50 68 94 78V92Q94 94 92 94H8Q6 94 6 92Z"/>
    ${[[30, 52, -30], [52, 40, 10], [72, 56, 40]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} ${y})"><path class="p" fill="#5d4037" d="M${x} ${y - 16}C${x + 10} ${y - 6} ${x + 10} ${y + 8} ${x} ${y + 14}C${x - 10} ${y + 8} ${x - 10} ${y - 6} ${x} ${y - 16}Z"/><path class="w" fill="none" stroke="#d7ccc8" stroke-width="2.4" d="M${x - 4} ${y - 6}V${y + 6}M${x + 4} ${y - 6}V${y + 6}"/></g>`).join('')}` },
  idu: { sona: 'IDU', svg: `
    ${MULD}
    <path fill="none" d="M50 70V40"/>
    <path class="p" fill="#7cb342" d="M50 50C40 34 24 36 20 44C28 54 42 56 50 50Z"/>
    <path class="p" fill="#7cb342" d="M50 44C58 26 76 26 80 34C74 46 60 48 50 44Z"/>` },
  rovik: { sona: 'RÖÖVIK', svg: `
    <path fill="none" d="M24 72V80M38 70V80M52 72V80M66 70V80"/>
    ${[[18, 62, 9], [31, 58, 10], [45, 62, 10], [59, 58, 10], [72, 56, 10]].map(([x, y, rr]) => `<circle class="p" fill="#8bc34a" cx="${x}" cy="${y}" r="${rr}"/>`).join('')}
    <circle class="p" fill="#aed581" cx="82" cy="44" r="12"/>
    <path fill="none" d="M78 33L72 22M86 33L90 22"/>
    <circle class="k" fill="#263633" cx="86" cy="42" r="2.6"/>
    <path fill="none" d="M80 50Q84 53 88 50"/>` },
  nukk: { sona: 'NUKK', svg: `
    <path class="p" fill="#8d6e63" d="M12 10H88V16H12Z"/>
    <path fill="none" d="M50 16V24"/>
    <path class="p" fill="#a5d6a7" d="M50 24C64 28 66 46 62 62C58 78 54 88 50 92C46 88 42 78 38 62C34 46 36 28 50 24Z"/>
    <path fill="none" d="M40 44Q50 48 60 44M39 58Q50 62 61 58M42 72Q50 75 58 72"/>` },
  kudu: { sona: 'KUDU', svg: `
    <path class="p" fill="#b3e5fc" d="M4 70Q50 60 96 70V94H4Z"/>
    ${[[30, 38], [48, 32], [66, 38], [22, 56], [40, 52], [58, 52], [76, 56], [32, 72], [50, 70], [68, 72]].map(([x, y]) => `<circle class="p" fill="#e8f5e9" cx="${x}" cy="${y}" r="9"/><circle class="k" fill="#263633" cx="${x + 1}" cy="${y + 1}" r="2.6"/>`).join('')}` },
  kulles: { sona: 'KULLES', svg: `
    <path class="p" fill="#6b7d3a" d="M50 42C64 34 78 48 94 36C90 54 74 60 52 60Z"/>
    <ellipse class="p" fill="#6b7d3a" cx="36" cy="50" rx="22" ry="17"/>
    <circle class="w" fill="#fff" cx="28" cy="44" r="5"/><circle class="k" fill="#263633" cx="27" cy="44" r="2.4"/>
    <path fill="none" d="M20 56Q26 60 32 57"/>` },
  loik: { sona: 'LOIK', svg: `
    <path class="p" fill="#90caf9" d="M8 74C8 62 28 58 40 63C50 55 74 57 82 63C96 65 98 82 82 85H22C12 85 8 81 8 74Z"/>
    <path class="p" fill="#ff9800" d="M30 70L54 66L32 78Z"/>
    <rect class="k" fill="#263633" x="62" y="54" width="18" height="13" rx="1.5"/><rect class="k" fill="#263633" x="57" y="65" width="28" height="4" rx="1"/>
    <circle class="k" fill="#263633" cx="46" cy="76" r="2.4"/><circle class="k" fill="#263633" cx="56" cy="78" r="2.4"/>` },
  rukis: { sona: 'RUKIS', svg: `
    <path fill="none" d="M50 95V26M50 26L50 8"/>
    <path class="p" fill="#9ccc65" d="M50 80C38 70 30 72 24 76C32 84 42 84 50 80Z"/>
    ${[0, 1, 2, 3, 4, 5].map(i => { const y = 22 + i * 9; return `<ellipse class="p" fill="#e6b85c" cx="43" cy="${y}" rx="5" ry="8" transform="rotate(-28 43 ${y})"/><ellipse class="p" fill="#e6b85c" cx="57" cy="${y}" rx="5" ry="8" transform="rotate(28 57 ${y})"/>`; }).join('')}
    <path fill="none" d="M40 18L32 4M60 18L68 4M44 12L40 2M56 12L60 2"/>` },
  jahu: { sona: 'JAHU', svg: `
    <path class="p" fill="#f5efe0" d="M24 30Q50 22 76 30L82 86Q50 94 18 86Z"/>
    <path class="p" fill="#e6b85c" d="M34 22Q50 14 66 22L62 30Q50 26 38 30Z"/>
    <path fill="none" d="M50 80V50"/>
    ${[0, 1, 2].map(i => { const y = 56 + i * 7; return `<ellipse class="p" fill="#e6b85c" cx="45" cy="${y}" rx="3.4" ry="5.4" transform="rotate(-28 45 ${y})"/><ellipse class="p" fill="#e6b85c" cx="55" cy="${y}" rx="3.4" ry="5.4" transform="rotate(28 55 ${y})"/>`; }).join('')}` },

  // --- Prügi sorteerimiseks ---
  purk: { sona: 'PURK', svg: `
    <path class="p" fill="#b0bec5" d="M28 20H72V84Q72 91 50 91Q28 91 28 84Z"/>
    <rect class="p" fill="#ef5350" x="28" y="38" width="44" height="30"/>
    <ellipse class="p" fill="#cfd8dc" cx="50" cy="20" rx="22" ry="6"/>
    <path fill="none" d="M36 52H64"/>` },
  piimapakk: { sona: 'PIIMAPAKK', svg: `
    <path class="p" fill="#ffffff" d="M30 34L40 18H60L70 34V90H30Z"/>
    <path class="p" fill="#42a5f5" d="M30 58H70V90H30Z"/>
    <rect class="p" fill="#ffffff" x="42" y="10" width="16" height="8"/>
    <path fill="none" d="M30 34H70M40 18L50 34L60 18"/>
    <path class="w" fill="#fff" d="M50 64C56 72 58 76 58 79C58 84 54 86 50 86C46 86 42 84 42 79C42 76 44 72 50 64Z"/>` },
  ajaleht: { sona: 'AJALEHT', svg: `
    <path class="p" fill="#cfd8dc" d="M80 30H90V82Q90 88 84 88H76Z"/>
    <path class="p" fill="#eceff1" d="M12 20H80V82Q80 88 86 88H18Q12 88 12 82Z"/>
    <rect class="p" fill="#90a4ae" x="20" y="28" width="24" height="20"/>
    <path fill="none" d="M52 30H72M52 39H72M52 48H72M20 58H72M20 67H72M20 76H60"/>` },
  karp: { sona: 'KARP', svg: `
    <path class="p" fill="#d7a46b" d="M16 42L50 30L84 42V78L50 90L16 78Z"/>
    <path fill="none" d="M16 42L50 54L84 42M50 54V90"/>
    <path class="p" fill="#c58b4f" d="M16 42L50 54L40 64L6 52Z"/><path class="p" fill="#c58b4f" d="M84 42L50 54L60 64L94 52Z"/>
    <path fill="none" d="M26 70L36 74"/>` },
  ounasyda: { sona: 'ÕUNASÜDA', svg: `
    <path class="p" fill="#fff8e1" d="M40 22C32 34 32 42 40 50C32 60 32 70 40 82H60C68 70 68 60 60 50C68 42 68 34 60 22Z"/>
    <path class="p" fill="#e8483b" d="M28 14C38 8 62 8 72 14C68 20 60 24 50 24C40 24 32 20 28 14Z"/>
    <path class="p" fill="#e8483b" d="M30 88C40 78 60 78 70 88C62 94 38 94 30 88Z"/>
    <ellipse class="k" fill="#5d4037" cx="45" cy="50" rx="2.6" ry="4.4"/><ellipse class="k" fill="#5d4037" cx="55" cy="50" rx="2.6" ry="4.4"/>
    <path fill="none" d="M50 10L53 2"/>` },
  banaanikoor: { sona: 'BANAANIKOOR', svg: `
    <path class="p" fill="#f2bf1f" d="M44 40C42 58 44 76 47 88C49 91 53 91 54 88C58 76 59 58 56 40Z"/>
    <path class="p" fill="#ffd93b" d="M44 36C34 46 24 60 16 78C14 85 22 89 26 84C32 70 42 56 52 46Z"/>
    <path class="p" fill="#fff3b0" stroke="none" d="M48 42C38 54 31 66 25 80C24 83 21 84 19 82C26 66 36 52 46 40Z"/>
    <path class="p" fill="#ffd93b" d="M56 36C66 46 76 60 84 78C86 85 78 89 74 84C68 70 58 56 48 46Z"/>
    <path class="p" fill="#fff3b0" stroke="none" d="M52 42C62 54 69 66 75 80C76 83 79 84 81 82C74 66 64 52 54 40Z"/>
    <path fill="none" d="M44 36C34 46 24 60 16 78C14 85 22 89 26 84C32 70 42 56 52 46Z"/>
    <path fill="none" d="M56 36C66 46 76 60 84 78C86 85 78 89 74 84C68 70 58 56 48 46Z"/>
    <path class="p" fill="#ffd93b" d="M38 42C38 30 62 30 62 42C56 46 44 46 38 42Z"/>
    <path class="p" fill="#8d6e3f" d="M46 33L45 14C45 11 55 11 55 14L54 33C52 34 48 34 46 33Z"/>` },
  munakoor: { sona: 'MUNAKOOR', svg: `
    <path class="p" fill="#fff3e0" d="M18 58C18 82 34 92 50 92C66 92 82 82 82 58L72 64L64 54L56 64L48 54L40 64L32 54L26 62Z"/>
    <path class="p" fill="#fff3e0" d="M26 42C24 22 38 8 52 8C66 8 76 22 72 40L64 34L56 42L48 34L40 42L32 36Z" transform="rotate(-18 50 28)"/>` },
  klaaspurk: { sona: 'KLAASPURK', svg: `
    <rect class="p" fill="#dcf3f7" x="24" y="26" width="52" height="66" rx="9"/>
    <rect class="p" fill="#ffb300" x="27" y="12" width="46" height="14" rx="2.5"/>
    <path class="w" fill="none" stroke="#fff" d="M34 38V80"/>
    <path fill="none" d="M24 40H76"/>` },
  mahe: { sona: 'MÄHE', svg: `
    <path class="p" fill="#ffffff" d="M12 26H88V38C88 70 68 86 50 86C32 86 12 70 12 38Z"/>
    <path class="p" fill="#90caf9" d="M12 26H88V36H12Z"/>
    <rect class="p" fill="#f48fb1" x="6" y="30" width="12" height="12" rx="2.5"/><rect class="p" fill="#f48fb1" x="82" y="30" width="12" height="12" rx="2.5"/>
    <path fill="none" d="M30 50Q50 58 70 50"/><polygon class="p" fill="#ffd54f" points="${tahtKuju(50, 68, 7, 3)}"/>` },
  taldrik: { sona: 'TALDRIK', svg: `
    <path class="p" fill="#e3f2fd" d="M47 14L41 30L51 44L39 60L49 74L43 86A36 36 0 0 1 47 14Z"/>
    <path class="p" fill="#e3f2fd" d="M55 14L49 30L59 44L47 60L57 74L51 86A36 36 0 0 0 55 14Z"/>
    <path fill="none" stroke="#64b5f6" d="M28 34A26 26 0 0 0 34 74M72 34A26 26 0 0 1 66 74"/>` },
});
Object.assign(PILDI_INFO, {
  tuul: [1, 'ilm'], poolpilv: [2, 'ilm'], aike: [2, 'ilm'], seeme: [2, 'kevad'], idu: [2, 'kevad'], rovik: [2, 'putukas'], nukk: [1, 'putukas'],
  kudu: [2, 'vesi'], kulles: [2, 'vesi'], loik: [1, 'ilm'], rukis: [2, 'toit'], jahu: [2, 'toit'],
  purk: [1, 'prygi'], piimapakk: [3, 'prygi'], ajaleht: [3, 'prygi'], karp: [1, 'prygi'], ounasyda: [4, 'prygi'], banaanikoor: [4, 'prygi'],
  munakoor: [3, 'prygi'], klaaspurk: [2, 'prygi'], mahe: [2, 'prygi'], taldrik: [2, 'prygi'],
});

Object.assign(PILDID, {
  klaaspudel: { sona: 'KLAASPUDEL', svg: `
    <path class="p" fill="#43a047" d="M44 6H56V26C66 32 68 40 68 50V88Q68 94 62 94H38Q32 94 32 88V50C32 40 34 32 44 26Z"/>
    <rect class="w" fill="#fff" x="32" y="56" width="36" height="18"/>
    <path class="w" fill="none" stroke="#c8e6c9" d="M40 34V46"/>` },
  // --- Seened ---
  kukeseen: { sona: 'KUKESEEN', svg: `
    <path class="p" fill="#ffb300" d="M12 34C18 24 34 30 42 25C50 20 60 27 68 23C78 20 90 27 88 36C86 45 66 48 58 57C54 64 54 78 56 90H44C46 78 46 64 42 57C34 48 10 44 12 34Z"/>
    <path fill="none" d="M28 42L44 55M50 40V56M72 42L56 55"/>` },
  puravik: { sona: 'PURAVIK', svg: `
    <path class="p" fill="#f3e3c3" d="M36 50C28 66 30 84 36 90Q50 96 64 90C70 84 72 66 64 50Z"/>
    <path class="p" fill="#8d5a3b" d="M8 56C8 20 92 20 92 56C70 62 30 62 8 56Z"/>
    <path class="w" fill="none" stroke="#fff" d="M30 34Q38 28 46 28"/>` },
  riisikas: { sona: 'RIISIKAS', svg: `
    <rect class="p" fill="#ffab91" x="40" y="48" width="20" height="42" rx="7"/>
    <path class="p" fill="#ff7043" d="M8 38Q50 50 92 38C88 54 68 60 50 60C32 60 12 54 8 38Z"/>
    <ellipse class="p" fill="#ff8a65" cx="50" cy="38" rx="42" ry="11"/>
    <ellipse fill="none" cx="50" cy="38" rx="26" ry="6"/><ellipse fill="none" cx="50" cy="38" rx="11" ry="2.6"/>` },
  // --- Kalad ---
  haug: { sona: 'HAUG', svg: `
    <path class="p" fill="#6d8b45" d="M64 44L74 34L80 47Z"/><path class="p" fill="#6d8b45" d="M62 61L72 70L78 58Z"/>
    <path class="p" fill="#9bb565" d="M4 52C12 44 30 40 54 42C70 43 80 46 86 50L96 38V66L86 54C80 58 70 61 54 62C30 63 12 60 4 52Z"/>
    ${[[30, 48], [42, 52], [54, 47], [62, 54], [36, 56]].map(([x, y]) => `<ellipse class="w" fill="#e6efc0" cx="${x}" cy="${y}" rx="3.4" ry="2"/>`).join('')}
    <circle class="k" fill="#263633" cx="16" cy="49" r="2.6"/><path fill="none" d="M4 53H14"/>` },
  ahven: { sona: 'AHVEN', svg: `
    <path class="p" fill="#7d8a3a" d="M34 33L38 16L44 30L48 13L54 29L58 17L64 33Z"/>
    <path class="p" fill="#ef6c00" d="M42 74L38 88L54 75Z"/>
    <path class="p" fill="#c9cc52" d="M8 54C12 36 34 28 54 30C68 32 78 42 82 50L96 38V70L82 58C76 68 62 76 46 76C26 76 10 68 8 54Z"/>
    <path class="ps" fill="none" stroke="#5b6b2a" stroke-width="5" d="M38 34V72M52 31V75M66 37V69"/>
    <path fill="none" d="M8 54C12 36 34 28 54 30C68 32 78 42 82 50L96 38V70L82 58C76 68 62 76 46 76C26 76 10 68 8 54Z"/>
    <circle class="w" fill="#fff" cx="22" cy="48" r="5"/><circle class="k" fill="#263633" cx="21" cy="48" r="2.6"/>` },
  lest: { sona: 'LEST', svg: `
    <path class="p" fill="#9a774f" d="M84 50L96 36V64Z"/>
    <path class="p" fill="#b8956a" d="M6 50C8 28 40 18 64 24C78 28 86 40 88 50C86 60 78 72 64 76C40 82 8 72 6 50Z"/>
    <path fill="none" d="M14 36C30 24 60 22 76 34M14 64C30 76 60 78 76 66"/>
    ${[[44, 44], [58, 56], [40, 60], [66, 42]].map(([x, y]) => `<circle class="p" fill="#e0894c" cx="${x}" cy="${y}" r="4"/>`).join('')}
    <circle class="w" fill="#fff" cx="22" cy="44" r="4.4"/><circle class="k" fill="#263633" cx="22" cy="44" r="2.2"/><circle class="w" fill="#fff" cx="28" cy="36" r="4.4"/><circle class="k" fill="#263633" cx="28" cy="36" r="2.2"/>` },
  raim: { sona: 'RÄIM', svg: `
    <path class="p" fill="#b8c8dc" d="M6 50C16 40 40 37 62 41C74 43 82 47 86 50L96 38V62L86 50C82 54 74 58 62 60C40 63 16 60 6 50Z"/>
    <path class="p" fill="#5c7fa6" d="M10 46C24 39 48 37 66 41C76 43 82 46 86 50C70 46 40 44 10 46Z"/>
    <circle class="k" fill="#263633" cx="17" cy="49" r="2.4"/><path fill="none" d="M26 44Q30 50 26 56"/>` },
  // --- Lilled ---
  sinilill: { sona: 'SINILILL', svg: `
    <path fill="none" d="M50 58V94"/>
    <path class="p" fill="#558b2f" d="M50 92C40 80 22 86 20 76C28 68 40 74 46 84C40 70 50 62 56 66C60 74 54 82 50 92Z"/>
    ${lilleLehed(50, 36, 15, 11, 7, '#5c6bc0')}
    <circle class="p" fill="#ffffff" cx="50" cy="36" r="8"/>
    ${[[47, 33], [53, 33], [50, 39]].map(([x, y]) => `<circle class="k" fill="#9fa8da" cx="${x}" cy="${y}" r="1.6"/>`).join('')}` },
  ulane: { sona: 'ÜLANE', svg: `
    <path fill="none" d="M50 58V94"/>
    <path class="p" fill="#66bb6a" d="M50 72L28 62L34 72L22 72L36 78L30 84L50 76L70 84L64 78L78 72L66 72L72 62Z"/>
    ${lilleLehed(50, 34, 15, 11, 6, '#ffffff')}
    <circle class="p" fill="#ffd54f" cx="50" cy="34" r="8"/>` },
  voilill: { sona: 'VÕILILL', svg: `
    <path fill="none" d="M50 56V94"/>
    <path class="p" fill="#66bb6a" d="M48 94C36 88 30 82 20 70L30 72L24 62L36 70L34 60L46 76Z"/><path class="p" fill="#66bb6a" d="M52 94C64 88 70 82 80 70L70 72L76 62L64 70L66 60L54 76Z"/>
    ${lilleLehed(50, 34, 17, 6.5, 16, '#fdd835')}
    ${lilleLehed(50, 34, 9, 6, 10, '#fbc02d')}
    <circle class="p" fill="#f9a825" cx="50" cy="34" r="5"/>` },
  kullerkupp: { sona: 'KULLERKUPP', svg: `
    <path fill="none" d="M50 56V94"/>
    <path class="p" fill="#558b2f" d="M50 82C40 72 26 76 22 70C30 62 42 68 48 78C46 66 54 60 58 64C62 72 56 78 52 82C60 74 72 74 78 70C74 78 62 82 52 84Z"/>
    <circle class="p" fill="#fdd835" cx="50" cy="34" r="22"/>
    <path fill="none" d="M38 18C32 28 32 42 38 52M62 18C68 28 68 42 62 52M50 12V56"/>` },
  maikelluke: { sona: 'MAIKELLUKE', svg: `
    <path class="p" fill="#66bb6a" d="M62 94C44 82 40 52 54 20C70 44 74 76 62 94Z"/>
    <path fill="none" d="M40 94C38 64 42 34 66 20"/>
    <path fill="none" d="M52 30V34M46 42V46M42 54V58M40 66V70"/>
    ${[[52, 40], [46, 52], [42, 64], [40, 76]].map(([x, y]) => `<path class="p" fill="#ffffff" d="M${x - 6} ${y}Q${x - 6} ${y - 8} ${x} ${y - 8}Q${x + 6} ${y - 8} ${x + 6} ${y}L${x + 7} ${y + 2}H${x - 7}Z"/>`).join('')}` },
  // --- Puud ---
  kask: { sona: 'KASK', svg: `
    <path class="p" fill="#ffffff" d="M44 52H56L58 94H42Z"/>
    <path class="k" fill="#263633" d="M44 66H50V69H44ZM51 76H57V79H51ZM43 85H48V88H43Z"/>
    <path class="p" fill="#9ccc65" d="M50 6C70 6 84 22 82 40C80 56 66 64 50 64C34 64 20 56 18 40C16 22 30 6 50 6Z"/>
    <path fill="none" d="M34 30Q32 42 36 52M66 30Q68 42 64 52M50 22V54"/>` },
  mand: { sona: 'MÄND', svg: `
    <path class="p" fill="#c2703d" d="M46 36H54L57 94H43Z"/>
    <path fill="none" d="M52 54L68 46M48 66L34 60"/>
    <path class="p" fill="#388e3c" d="M12 36C8 26 24 18 34 22C38 10 62 10 66 20C78 16 94 26 88 36C82 44 18 44 12 36Z"/>
    <path class="p" fill="#388e3c" d="M60 46C62 40 76 38 80 44C82 50 64 52 60 46Z"/><path class="p" fill="#388e3c" d="M20 58C22 52 34 52 36 58C34 64 22 64 20 58Z"/>` },
  vaher: { sona: 'VAHER', svg: `
    <path fill="none" d="M50 70V94"/>
    <path class="p" fill="#f4511e" d="M50 72L30 78L34 67L12 58L21 53L12 37L30 41L32 28L42 38L50 10L58 38L68 28L70 41L88 37L79 53L88 58L66 67L70 78Z"/>
    <path fill="none" d="M50 72V26M50 60L26 48M50 60L74 48"/>` },
  pihlakas: { sona: 'PIHLAKAS', svg: `
    <path fill="none" d="M30 94L50 54"/>
    ${[0, 1, 2, 3].map(i => { const x = 44 - i * 6, y = 66 + i * 8; return `<ellipse class="p" fill="#66bb6a" cx="${x - 10}" cy="${y - 4}" rx="9" ry="4" transform="rotate(25 ${x - 10} ${y - 4})"/><ellipse class="p" fill="#66bb6a" cx="${x + 10}" cy="${y + 2}" rx="9" ry="4" transform="rotate(-35 ${x + 10} ${y + 2})"/>`; }).join('')}
    <path fill="none" d="M50 54L40 30M50 54L60 32M50 54L50 26"/>
    ${[[40, 26], [50, 20], [60, 26], [34, 36], [46, 32], [56, 34], [66, 36], [42, 42], [54, 42], [62, 46], [36, 48]].map(([x, y]) => `<circle class="p" fill="#e53935" cx="${x}" cy="${y}" r="5.4"/>`).join('')}` },
  // --- Metsloomad ja putukad ---
  orav: { sona: 'ORAV', svg: `
    <path class="p" fill="#d9772b" d="M60 90C88 86 96 58 84 38C76 26 82 12 70 8C56 6 52 22 60 34C68 48 70 66 56 80Z"/>
    <ellipse class="p" fill="#d9772b" cx="44" cy="68" rx="19" ry="23"/>
    <ellipse class="p" fill="#ffe0b2" cx="40" cy="72" rx="9" ry="14"/>
    <path class="p" fill="#d9772b" d="M30 30L26 12L38 24Z"/><path class="p" fill="#d9772b" d="M44 24L48 8L52 26Z"/>
    <circle class="p" fill="#d9772b" cx="38" cy="38" r="15"/>
    <circle class="k" fill="#263633" cx="33" cy="36" r="2.8"/><circle class="k" fill="#263633" cx="23" cy="42" r="2"/>
    <path class="p" fill="#cf9150" d="M36 62C36 72 42 76 46 76C50 76 54 72 54 62Z"/><path class="p" fill="#8d5a3b" d="M34 62C34 54 56 54 56 62Z"/>` },
  poder: { sona: 'PÕDER', svg: `
    <path class="p" fill="#a1887f" d="M36 34C24 34 10 28 6 12L13 17L14 7L21 16L25 5L30 18L35 12C37 22 39 28 42 32Z"/>
    <path class="p" fill="#a1887f" d="M64 34C76 34 90 28 94 12L87 17L86 7L79 16L75 5L70 18L65 12C63 22 61 28 58 32Z"/>
    <path class="p" fill="#6d4c41" d="M30 40L20 34L32 32ZM70 40L80 34L68 32Z"/>
    <path class="p" fill="#795548" d="M34 34C34 26 66 26 66 34L64 62C68 72 66 88 50 90C34 88 32 72 36 62Z"/>
    <ellipse class="p" fill="#5d4037" cx="50" cy="80" rx="14" ry="10"/>
    <circle class="k" fill="#263633" cx="42" cy="46" r="3"/><circle class="k" fill="#263633" cx="58" cy="46" r="3"/>
    <ellipse class="k" fill="#263633" cx="45" cy="80" rx="2.4" ry="3.4"/><ellipse class="k" fill="#263633" cx="55" cy="80" rx="2.4" ry="3.4"/>` },
  hunt: { sona: 'HUNT', svg: `
    <path class="p" fill="#8e9ca6" d="M14 14L36 34H64L86 14L84 54C80 70 64 86 50 90C36 86 20 70 16 54Z"/>
    <path class="p" fill="#cfd8dc" d="M34 58C38 50 62 50 66 58C66 72 58 82 50 84C42 82 34 72 34 58Z"/>
    <path class="p" fill="#cfd8dc" d="M22 26L30 34L24 40ZM78 26L70 34L76 40Z"/>
    <circle class="k" fill="#263633" cx="38" cy="46" r="3"/><circle class="k" fill="#263633" cx="62" cy="46" r="3"/>
    <ellipse class="k" fill="#263633" cx="50" cy="64" rx="6" ry="4.4"/><path fill="none" d="M50 68V74M44 76Q50 80 56 76"/>` },
  ilves: { sona: 'ILVES', svg: `
    <path fill="none" d="M28 20L26 4M72 20L74 4"/>
    <path class="p" fill="#d7a86e" d="M22 40L28 14L44 30ZM78 40L72 14L56 30Z"/>
    <path class="p" fill="#d7a86e" d="M20 48C20 26 80 26 80 48C80 56 92 64 90 76L76 72C70 84 60 90 50 90C40 90 30 84 24 72L10 76C8 64 20 56 20 48Z"/>
    <path class="p" fill="#fff3e0" d="M38 64C40 56 60 56 62 64C62 74 56 80 50 80C44 80 38 74 38 64Z"/>
    ${[[30, 50], [70, 50], [36, 40], [64, 40], [26, 62], [74, 62]].map(([x, y]) => `<circle class="k" fill="#6d4c41" cx="${x}" cy="${y}" r="1.8"/>`).join('')}
    <circle class="k" fill="#263633" cx="40" cy="50" r="3"/><circle class="k" fill="#263633" cx="60" cy="50" r="3"/>
    <path class="p" fill="#f48fb1" d="M45 62H55L50 67Z"/><path fill="none" d="M50 67V71M44 73Q50 77 56 73"/>` },
  sipelgas: { sona: 'SIPELGAS', svg: `
    <path fill="none" d="M40 60L30 78M46 60L46 80M52 60L62 78M40 56L28 46M52 56L64 44M46 56V44"/>
    <path fill="none" d="M18 46L10 30M22 44L24 28"/>
    <circle class="p" fill="#6d4c41" cx="20" cy="54" r="10"/>
    <ellipse class="p" fill="#6d4c41" cx="45" cy="57" rx="11" ry="8"/>
    <ellipse class="p" fill="#6d4c41" cx="74" cy="58" rx="18" ry="14"/>
    <circle class="w" fill="#fff" cx="16" cy="51" r="2.4"/>` },
  rohutirts: { sona: 'ROHUTIRTS', svg: `
    <path fill="none" d="M18 48C10 34 8 22 2 14M22 46C20 30 22 18 18 8"/>
    <path fill="none" d="M34 60L28 78M44 62L44 80"/>
    <path class="p" fill="#7cb342" d="M14 54C20 44 54 42 74 46C86 48 92 56 86 60C70 64 30 64 14 54Z"/>
    <path class="p" fill="#558b2f" d="M56 54L78 26L84 30L66 58Z"/>
    <path fill="none" d="M82 28L94 70"/>
    <circle class="p" fill="#8bc34a" cx="20" cy="52" r="10"/>
    <circle class="k" fill="#263633" cx="18" cy="49" r="2.6"/>` },
  // --- Keha ---
  silm: { sona: 'SILM', svg: `
    <path fill="none" d="M20 24Q50 8 80 24"/>
    <path class="p" fill="#ffffff" d="M8 52C24 28 76 28 92 52C76 76 24 76 8 52Z"/>
    <circle class="p" fill="#5d8fc9" cx="50" cy="52" r="16"/>
    <circle class="k" fill="#263633" cx="50" cy="52" r="7"/><circle class="w" fill="#fff" cx="54" cy="48" r="3"/>
    <path fill="none" d="M22 40L16 32M36 33L33 24M50 31V22M64 33L67 24M78 40L84 32"/>` },
  korv: { sona: 'KÕRV', svg: `
    <path class="p" fill="#f5c6a0" d="M30 34C30 14 50 6 64 12C82 20 84 44 74 56C66 64 66 74 60 84C54 94 38 92 36 82C35 74 44 72 48 66C40 60 30 50 30 34Z"/>
    <path fill="none" d="M42 34C44 24 58 20 64 30C70 40 60 46 56 52C52 58 54 64 50 68"/>
    <path fill="none" d="M52 38C56 36 58 40 56 44"/>` },
  nina: { sona: 'NINA', svg: `
    <path class="p" fill="#f5c6a0" d="M43 12C45 30 40 50 28 62C20 72 28 84 38 80C44 88 56 88 62 80C72 84 80 72 72 62C60 50 55 30 57 12Z"/>
    <ellipse class="k" fill="#8d5a3b" cx="40" cy="73" rx="4.4" ry="3"/><ellipse class="k" fill="#8d5a3b" cx="60" cy="73" rx="4.4" ry="3"/>` },
  suu: { sona: 'SUU', svg: `
    <path class="p" fill="#e57373" d="M8 44C24 32 40 36 50 41C60 36 76 32 92 44C82 70 66 82 50 82C34 82 18 70 8 44Z"/>
    <path class="w" fill="#fff" d="M18 48Q50 58 82 48Q78 60 50 62Q22 60 18 48Z"/>
    <path fill="none" d="M8 44Q50 54 92 44"/>` },
  kasi: { sona: 'KÄSI', svg: `
    <path class="p" fill="#f5c6a0" d="M32 94L32 64C26 58 18 52 15 45C13 38 21 34 26 40L36 51L36 25C36 17 46 17 46 25L46 47L47 18C47 10 57 10 57 18L57 47L58 22C58 14 68 14 68 22L68 49L70 33C71 26 80 27 79 34L78 64C78 82 68 94 56 94Z"/>
    <path fill="none" d="M44 70Q52 74 62 70"/>` },
  jalg: { sona: 'JALG', svg: `
    <path class="p" fill="#f5c6a0" d="M34 92C22 90 22 72 26 60C30 48 28 36 36 30C46 24 64 26 68 40C72 52 66 62 66 74C66 86 56 94 46 94Z"/>
    ${[[34, 20, 7.5], [46, 15, 6.5], [57, 16, 6], [66, 21, 5.4], [73, 29, 4.8]].map(([x, y, rr]) => `<circle class="p" fill="#f5c6a0" cx="${x}" cy="${y}" r="${rr}"/>`).join('')}` },
  // --- Ametid ---
  kokk: { sona: 'KOKK', svg: inimene('#ffffff', '<circle class="k" fill="#263633" cx="44" cy="72" r="1.8"/><circle class="k" fill="#263633" cx="44" cy="82" r="1.8"/><circle class="k" fill="#263633" cx="56" cy="72" r="1.8"/><circle class="k" fill="#263633" cx="56" cy="82" r="1.8"/><path class="p" fill="#e53935" d="M42 60L50 68L58 60Z"/>',
    '<path class="p" fill="#ffffff" d="M34 30C22 28 22 10 36 12C38 0 62 0 64 12C78 10 78 28 66 30V34H34Z"/><path fill="none" d="M34 30H66"/>') },
  arst: { sona: 'ARST', svg: inimene('#ffffff', '<path class="p" fill="#4fc3f7" d="M42 60L50 78L58 60Z"/><path fill="none" d="M50 78V98"/><path fill="none" stroke="#607d8b" d="M40 62C36 74 42 82 50 82"/><circle class="p" fill="#b0bec5" cx="51" cy="84" r="3.6"/><path class="p" fill="#e53935" d="M64 74h4v-4h4v4h4v4h-4v4h-4v-4h-4z"/>',
    '<path class="p" fill="#6d4c41" d="M33 40C30 20 70 20 67 40C62 30 38 30 33 40Z"/>') },
  politseinik: { sona: 'POLITSEINIK', svg: inimene('#283593', `<polygon class="p" fill="#ffca28" points="${tahtKuju(64, 76, 6, 2.6)}"/><path class="p" fill="#90caf9" d="M44 60L50 70L56 60Z"/>`,
    '<path class="p" fill="#283593" d="M30 30C30 14 70 14 70 30Z"/><path class="k" fill="#263633" d="M28 30H72L67 36H33Z"/><circle class="p" fill="#ffca28" cx="50" cy="23" r="3.4"/>') },
  paastja: { sona: 'PÄÄSTJA', svg: inimene('#2b3a55', '<path class="p" fill="#fdd835" d="M20 84H80V89H20Z"/><path class="p" fill="#fdd835" d="M47 62H53V98H47Z"/>',
    '<path class="p" fill="#e53935" d="M30 34C30 14 70 14 70 34Z"/><path class="p" fill="#e53935" d="M26 32H74V37H26Z"/><path class="p" fill="#fdd835" d="M47 18H53V32H47Z"/>') },
  ehitaja: { sona: 'EHITAJA', svg: inimene('#90a4ae', '<path class="p" fill="#ff9800" d="M26 68L42 61L50 78L58 61L74 68L80 98H20Z"/><path class="p" fill="#eceff1" d="M22 86H78V91H22Z"/>',
    '<path class="p" fill="#fdd835" d="M31 32C31 14 69 14 69 32Z"/><path class="p" fill="#fdd835" d="M24 31H76V36H24Z"/><path fill="none" d="M50 16V31"/>') },
});
Object.assign(PILDI_INFO, {
  klaaspudel: [3, 'prygi'], kukeseen: [3, 'mets'], puravik: [3, 'mets'], riisikas: [3, 'mets'], haug: [1, 'vesi'], ahven: [2, 'vesi'], lest: [1, 'vesi'], raim: [1, 'vesi'],
  sinilill: [3, 'kevad'], ulane: [2, 'kevad'], voilill: [2, 'suvi'], kullerkupp: [3, 'suvi'], maikelluke: [4, 'kevad'],
  kask: [1, 'mets'], mand: [1, 'mets'], vaher: [2, 'mets'], pihlakas: [3, 'mets'],
  orav: [2, 'metsloom'], poder: [2, 'metsloom'], hunt: [1, 'metsloom'], ilves: [2, 'metsloom'], sipelgas: [3, 'putukas'], rohutirts: [3, 'putukas'],
  silm: [1, 'keha'], korv: [1, 'keha'], nina: [2, 'keha'], suu: [1, 'keha'], kasi: [2, 'keha'], jalg: [1, 'keha'],
  kokk: [1, 'amet'], arst: [1, 'amet'], politseinik: [4, 'amet'], paastja: [2, 'amet'], ehitaja: [4, 'amet'],
});
// Loendamise ja teemade jaoks (peale mõne erandi, mis ei sobi loendamiseks).
for (const k of Object.keys(PILDI_INFO)) if (PILDID[k] && !LOENDA.includes(k) && !['tuul', 'loik', 'kudu', 'taldrik', 'seeme', 'idu', 'nukk', 'mahe'].includes(k)) LOENDA.push(k);

/** Neli aastaaega väikese stseenina (100 × 100): igal oma tunnused, et kevad ja suvi ei oleks sarnased. */
function aastaajaStseen(i) {
  const t = 'translate(2 12) scale(0.74)';
  const tyvi = '<path class="p" fill="#8d6e63" d="M44 96L47 66L35 54L38 51L48 60L49 48L52 48L52 60L62 49L65 52L54 66L56 96Z"/>';
  const vov = 'M20 56C10 46 18 28 32 30C34 16 54 12 62 22C74 14 90 26 84 40C96 48 88 66 74 62C68 72 50 72 44 64C32 70 18 66 20 56Z';
  const maa = (c) => `<path class="p" fill="${c}" d="M2 86Q50 79 98 86V98H2Z"/>`;
  const puu = (sisu) => `<g transform="${t}" stroke-width="4">${sisu}</g>`;
  const lill = (x, y, c, k = '#fdd835') => `<path fill="none" stroke-width="2.4" d="M${x} ${y}L${x} ${y + 9}"/>` +
    [0, 72, 144, 216, 288].map(a => `<circle class="p" fill="${c}" stroke-width="1.6" cx="${(x + 3.4 * Math.sin(a * Math.PI / 180)).toFixed(1)}" cy="${(y - 3.4 * Math.cos(a * Math.PI / 180)).toFixed(1)}" r="2.6"/>`).join('') +
    `<circle class="p" fill="${k}" stroke-width="1.4" cx="${x}" cy="${y}" r="1.8"/>`;
  let g = '';
  if (i === 0) { // KEVAD: noored lehed ja õied, sinililled, tagasi tulnud linnud
    g = maa('#c5e1a5') + `` +
      puu(tyvi + `<path class="p" fill="#dcedc8" d="${vov}"/>` + [[34, 36], [52, 26], [68, 34], [40, 52], [60, 48], [76, 50], [28, 50], [50, 40]].map(([a, b]) => `<circle class="p" fill="#f48fb1" stroke-width="2.6" cx="${a}" cy="${b}" r="4.2"/>`).join('')) +
      lill(80, 76, '#5c6bc0') + lill(91, 79, '#7986cb') + lill(10, 80, '#5c6bc0') +
      `<path fill="none" stroke-width="2.6" d="M70 14Q74.5 9 79 14Q83.5 9 88 14"/><path fill="none" stroke-width="2.2" d="M80 26Q83 22.5 86 26Q89 22.5 92 26"/>`;
  }
  if (i === 1) { // SUVI: suur päike, tihe tumeroheline puu, lilled rohus, liblikas
    g = maa('#7cb342') + kiired(83, 17, 11, 16, 8) + `<circle class="p" fill="#ffd54f" cx="83" cy="17" r="8.5"/>` +
      puu(tyvi + `<path class="p" fill="#388e3c" d="${vov}"/>` + `<path class="cs" fill="none" stroke="#2e7d32" stroke-width="3" d="M34 44Q40 40 46 44M56 32Q62 28 68 32M60 56Q66 52 72 56"/>`) +
      lill(78, 77, '#e53935') + lill(90, 80, '#ffffff', '#fdd835') + lill(12, 81, '#ffb300', '#e65100') +
      `<path class="p" fill="#ba68c8" stroke-width="1.8" d="M84 44Q78 36 76 44Q78 50 84 46Q90 50 92 44Q90 36 84 44Z"/><path fill="none" stroke-width="1.8" d="M84 41L84 49"/>`;
  }
  if (i === 2) { // SÜGIS: kollased-punased lehed, langevad lehed, vihmapilv, seen
    const leht = (x, y, r, c) => `<path class="p" fill="${c}" stroke-width="2" transform="rotate(${r} ${x} ${y})" d="M${x - 5} ${y}Q${x} ${y - 5} ${x + 5} ${y}Q${x} ${y + 5} ${x - 5} ${y}Z"/>`;
    g = maa('#bcaaa4') + `<path class="p" fill="#cfd8dc" d="M70 20C70 13 79 11 82 16C85 10 95 12 94 20C98 21 98 28 93 28H72C67 28 66 21 70 20Z"/>` +
      `<path class="cs" fill="none" stroke="#1e88e5" stroke-width="2.4" d="M74 33L72 37M82 33L80 37M90 33L88 37"/>` +
      puu(tyvi + `<path class="p" fill="#ffa726" d="${vov}"/>` + [[36, 40], [60, 28], [70, 50], [44, 58], [52, 42]].map(([a, b], k) => `<circle class="p" fill="${k % 2 ? '#e53935' : '#fdd835'}" cx="${a}" cy="${b}" r="4.4"/>`).join('')) +
      leht(70, 58, 30, '#e65100') + leht(84, 66, -20, '#fdd835') + leht(10, 84, 60, '#e53935') + leht(28, 90, -10, '#e65100') +
      `<path class="p" fill="#fff8e1" stroke-width="2.4" d="M83 82L82 91H90L89 82Z"/><path class="p" fill="#c62828" stroke-width="2.4" d="M76 83C76 74 96 74 96 83Z"/><circle class="w" fill="#fff" stroke="none" cx="82" cy="79" r="1.4"/><circle class="w" fill="#fff" stroke="none" cx="89" cy="78" r="1.4"/>`;
  }
  if (i === 3) { // TALV: paljas puu lumega, lumehelbed, lumi maas, lumememm
    const helves = (x, y, r) => `<path class="cs" fill="none" stroke="#64b5f6" stroke-width="1.8" d="M${x - r} ${y}H${x + r}M${x - r / 2} ${y - r * 0.87}L${x + r / 2} ${y + r * 0.87}M${x - r / 2} ${y + r * 0.87}L${x + r / 2} ${y - r * 0.87}"/>`;
    g = maa('#e3f2fd') +
      puu(`<path fill="none" stroke-width="5" d="M48 62L30 40M30 40L22 32M30 40L28 26M52 60L70 36M70 36L80 30M70 36L68 22M50 60L50 20M50 34L40 22M50 30L60 18"/>` + tyvi +
        `<path class="w" fill="#fff" d="M18 30Q26 25 33 32M63 20Q70 15 77 23M41 18Q48 13 57 18" stroke-width="4"/>`) +
      helves(80, 12, 4) + helves(92, 26, 3.4) + helves(70, 30, 3) + helves(12, 14, 3.4) +
      `<circle class="p" fill="#ffffff" stroke-width="2.4" cx="85" cy="81" r="8"/><circle class="p" fill="#ffffff" stroke-width="2.4" cx="85" cy="66" r="6"/>` +
      `<path class="p" fill="#ff7043" stroke-width="1.6" d="M86 66L92 67.5L86 69Z"/><circle class="k" fill="#263633" stroke="none" cx="83" cy="64.5" r="1"/><circle class="k" fill="#263633" stroke="none" cx="87.5" cy="64.5" r="1"/>` +
      `<path class="p" fill="#e53935" stroke-width="2" d="M79 59H91L89 55H81Z"/>`;
  }
  return g;
}
