'use strict';
// Uued pildid päevakavale, hommikuringile ja meisterdamisele (31.12.2026).
// Samad reeglid nagu töölehtede pildikogus: 100 × 100 kast, class="p" värviline pind,
// "k" tume detail, "w" valge detail. Joon tuleb ümbritsevast <g>-st.

/** Laps (pea, juuksed ja õlad) väiksemaks tehtuna punkti (x, y). */
function lapsike(x, y, s, keha, juuks, tydruk) {
  const j = tydruk
    ? `<path class="p" fill="${juuks}" d="M31 46C28 22 72 22 69 46C66 34 58 30 50 31C42 30 34 34 31 46Z"/><circle class="p" fill="${juuks}" cx="29" cy="50" r="6"/><circle class="p" fill="${juuks}" cx="71" cy="50" r="6"/>`
    : `<path class="p" fill="${juuks}" d="M32 42C30 22 70 22 68 42C62 34 56 36 50 33C44 36 38 34 32 42Z"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s / 100})">${inimene(keha, '', j)}</g>`;
}

Object.assign(PILDID, {
  // --- Päevakava ---
  hring: { sona: 'HOMMIKURING', svg: `
    <ellipse class="p" fill="#ffcc80" cx="50" cy="86" rx="47" ry="11"/>
    ${lapsike(24, 2, 52, '#7986cb', '#6d4c41', true)}
    ${lapsike(-4, 26, 56, '#ef5350', '#ffb74d', false)}
    ${lapsike(48, 26, 56, '#66bb6a', '#4e342e', true)}` },
  kauss: { sona: 'SÖÖK', svg: `
    <rect class="p" fill="#b0bec5" x="70" y="8" width="8" height="46" rx="4" transform="rotate(34 74 31)"/>
    <path class="p" fill="#ffcc80" d="M10 52H90C90 76 72 90 50 90C28 90 10 76 10 52Z"/>
    <ellipse class="p" fill="#fff3c4" cx="50" cy="52" rx="40" ry="8"/>
    <path fill="none" stroke-width="3" d="M34 38Q28 30 34 22M50 36Q44 28 50 20M66 38Q60 30 66 22"/>
    <path fill="none" stroke-width="2.4" d="M24 70Q50 78 76 70"/>` },
  louna: { sona: 'LÕUNASÖÖK', svg: `
    <path class="p" fill="#cfd8dc" d="M84 14V42M78 14V30Q78 38 84 38Q90 38 90 30V14" />
    <path fill="none" stroke-width="3.2" d="M84 38V90"/>
    <circle class="p" fill="#fff" cx="42" cy="56" r="36"/>
    <circle fill="none" stroke-width="2.2" cx="42" cy="56" r="27"/>
    <ellipse class="p" fill="#ffe082" cx="32" cy="50" rx="10" ry="8"/><ellipse class="p" fill="#ffe082" cx="46" cy="44" rx="9" ry="7"/>
    <path class="p" fill="#ff8a3d" d="M34 66L60 58L58 66Z"/>
    <circle class="p" fill="#7cb342" cx="52" cy="72" r="4"/><circle class="p" fill="#7cb342" cx="60" cy="68" r="4"/><circle class="p" fill="#7cb342" cx="44" cy="74" r="4"/>` },
  tass: { sona: 'OODE', svg: `
    <path class="p" fill="#90caf9" d="M64 42C88 40 90 74 64 74V66C78 66 78 50 64 50Z"/>
    <path class="p" fill="#90caf9" d="M14 34H66V74C66 84 58 90 48 90H32C22 90 14 84 14 74Z"/>
    <ellipse class="p" fill="#a1887f" cx="40" cy="34" rx="26" ry="5.5"/>
    <path class="w" fill="#fff" stroke-width="2" d="M40 60C35 54 28 57 31 63L40 72L49 63C52 57 45 54 40 60Z"/>
    <path fill="none" stroke-width="3" d="M30 24Q25 17 30 10M44 24Q39 17 44 10"/>` },
  kiik: { sona: 'ÕUE', svg: `
    <path class="p" fill="#8bc34a" d="M4 90Q50 82 96 90V96H4Z"/>
    <path class="p" fill="#a1887f" d="M22 14L8 90H16L28 16Z"/><path class="p" fill="#a1887f" d="M78 14L92 90H84L72 16Z"/>
    <rect class="p" fill="#bc8f6a" x="16" y="9" width="68" height="9" rx="3"/>
    <path fill="none" stroke-width="2.4" d="M38 18V64M62 18V64"/>
    <rect class="p" fill="#e53935" x="31" y="62" width="38" height="8" rx="3"/>` },
  voodi: { sona: 'UNEAEG', svg: `
    <rect class="p" fill="#a1887f" x="8" y="36" width="12" height="54" rx="3"/>
    <rect class="p" fill="#a1887f" x="82" y="56" width="10" height="34" rx="3"/>
    <rect class="p" fill="#bc8f6a" x="8" y="66" width="84" height="12" rx="3"/>
    <rect class="w" fill="#fff" x="22" y="50" width="22" height="15" rx="6"/>
    <path class="p" fill="#7986cb" d="M38 66V57Q38 50 46 50H82Q88 50 88 57V66Z"/>
    <path fill="none" stroke-width="2.4" d="M50 58H80"/>
    <path fill="none" stroke-width="3.2" d="M56 12H68L56 26H68M74 28H83L74 38H83"/>` },
  klotsid: { sona: 'MÄNGUAEG', svg: `
    <rect class="p" fill="#42a5f5" x="10" y="58" width="36" height="34" rx="3"/>
    <rect class="p" fill="#ef5350" x="52" y="58" width="36" height="34" rx="3"/>
    <rect class="p" fill="#ffca28" x="31" y="20" width="36" height="36" rx="3"/>
    <circle class="w" fill="#fff" stroke-width="2.4" cx="28" cy="75" r="8"/>
    <path class="w" fill="#fff" stroke-width="2.4" d="M49 28L59 46H39Z"/>
    <rect class="w" fill="#fff" stroke-width="2.4" x="62" y="67" width="16" height="16"/>` },
  kraan: { sona: 'KÄTEPESU', svg: `
    <rect class="p" fill="#90a4ae" x="24" y="14" width="18" height="10" rx="3"/>
    <path class="p" fill="#b0bec5" d="M10 26H54Q72 26 72 44V52H58V44Q58 40 54 40H10Z"/>
    <path class="p" fill="#42a5f5" d="M65 58C59 66 60 71 65 71C70 71 71 66 65 58Z"/>
    <path class="p" fill="#42a5f5" d="M65 76C60 83 61 87 65 87C69 87 70 83 65 76Z"/>
    <circle class="w" fill="#e3f2fd" stroke-width="2.2" cx="26" cy="70" r="9"/><circle class="w" fill="#e3f2fd" stroke-width="2.2" cx="40" cy="84" r="6"/><circle class="w" fill="#e3f2fd" stroke-width="2.2" cx="18" cy="88" r="4.5"/>` },
  jope: { sona: 'RIIETUMINE', svg: `
    <path class="p" fill="#ef5350" d="M30 14L40 10Q50 20 60 10L70 14L92 36L80 50L72 42V90H28V42L20 50L8 36Z"/>
    <path class="p" fill="#c62828" d="M40 10Q50 22 60 10Q56 6 50 6Q44 6 40 10Z"/>
    <path fill="none" stroke-width="2.4" d="M50 20V90"/>
    <path fill="none" stroke-width="2.4" d="M34 64H44M56 64H66"/>
    <circle class="p" fill="#ffd54f" cx="50" cy="32" r="3" stroke-width="2"/>` },
  kaarid: { sona: 'MEISTERDAMINE', svg: `
    <path class="p" fill="#cfd8dc" d="M53 57L18 10L27 7L58 51Z"/>
    <path class="p" fill="#cfd8dc" d="M47 57L82 10L73 7L42 51Z"/>
    <path class="p" fill="#ef5350" d="M50 54L38 68L43 72L53 59Z"/><path class="p" fill="#ef5350" d="M50 54L62 68L57 72L47 59Z"/>
    <circle class="p" fill="#ef5350" cx="32" cy="78" r="13"/><circle class="w" fill="#fff" cx="32" cy="78" r="6"/>
    <circle class="p" fill="#ef5350" cx="68" cy="78" r="13"/><circle class="w" fill="#fff" cx="68" cy="78" r="6"/>
    <circle class="k" fill="#263633" cx="50" cy="54" r="3.2" stroke="none"/>` },
  palett: { sona: 'KUNST', svg: `
    <path class="p" fill="#f3e3c3" d="M50 12C24 12 8 30 10 52C12 76 32 90 52 88C62 87 63 78 57 73C51 68 55 60 63 62C76 65 92 60 92 44C92 24 74 12 50 12Z"/>
    <circle class="p" fill="#ef5350" cx="30" cy="40" r="8"/><circle class="p" fill="#ffd54f" cx="48" cy="28" r="8"/>
    <circle class="p" fill="#42a5f5" cx="68" cy="32" r="8"/><circle class="p" fill="#66bb6a" cx="28" cy="62" r="8"/>
    <circle class="w" fill="#fff" cx="76" cy="50" r="5"/>` },
  kast: { sona: 'KORISTAMINE', svg: `
    <circle class="p" fill="#ef5350" cx="34" cy="36" r="14"/>
    <path fill="none" stroke-width="2.2" d="M22 30Q34 40 46 30"/>
    <rect class="p" fill="#ffca28" x="54" y="18" width="24" height="24" rx="2" transform="rotate(14 66 30)"/>
    <rect class="p" fill="#4db6ac" x="14" y="48" width="72" height="42" rx="4"/>
    <rect class="p" fill="#26a69a" x="10" y="42" width="80" height="10" rx="3"/>
    <polygon class="w" fill="#fff" stroke-width="2.2" points="${tahtKuju(50, 70, 11, 5)}"/>` },
  wc: { sona: 'WC', svg: `
    <rect class="p" fill="#eceff1" x="54" y="10" width="30" height="38" rx="4"/>
    <rect class="p" fill="#b0bec5" x="62" y="18" width="14" height="5" rx="2.5"/>
    <path class="p" fill="#fff" d="M14 52H84V58C84 72 72 80 58 80H50L54 92H30L34 78C22 74 14 66 14 58Z"/>
    <rect class="p" fill="#90caf9" x="10" y="45" width="76" height="9" rx="4"/>` },
  // --- Tunded ---
  vasinud: { sona: 'VÄSINUD', svg: `
    <circle class="p" fill="#b39ddb" cx="50" cy="50" r="40"/>
    <path fill="none" stroke-width="4.5" d="M28 42Q35 47 42 42M58 42Q65 47 72 42"/>
    <ellipse class="k" fill="#263633" cx="50" cy="66" rx="6" ry="7.5"/>
    <path fill="none" stroke-width="3" d="M74 10H84L74 20H84"/>` },
  hirmunud: { sona: 'HIRMUNUD', svg: `
    <circle class="p" fill="#a5d6a7" cx="50" cy="50" r="40"/>
    <path fill="none" stroke-width="4" d="M26 30L42 25M74 30L58 25"/>
    <circle class="w" fill="#fff" cx="37" cy="42" r="8"/><circle class="w" fill="#fff" cx="63" cy="42" r="8"/>
    <circle class="k" fill="#263633" cx="37" cy="43" r="3"/><circle class="k" fill="#263633" cx="63" cy="43" r="3"/>
    <path fill="none" stroke-width="4" d="M32 69Q38 63 44 69Q50 75 56 69Q62 63 68 69"/>` },
  // --- Ilm ---
  udu: { sona: 'UDU', svg: `
    <path class="p" fill="#e0e6ea" d="M24 58C10 58 10 38 24 36C24 20 45 14 53 27C59 14 81 17 81 34C95 34 95 58 80 58Z"/>
    <path fill="none" stroke-width="4" d="M12 70H66M30 80H88M14 90H58"/>` },
  lumesadu: { sona: 'LUMI', svg: `
    <path class="p" fill="#e3edf5" d="M24 56C10 56 10 36 24 34C24 18 45 12 53 25C59 12 81 15 81 32C95 32 95 56 80 56Z"/>
    ${[[30, 72], [52, 82], [72, 70], [40, 92]].map(([x, y]) => `<path fill="none" stroke="#4f8fc0" class="ps" stroke-width="2.6" d="M${x - 7} ${y}H${x + 7}M${x - 3.5} ${y - 6}L${x + 3.5} ${y + 6}M${x + 3.5} ${y - 6}L${x - 3.5} ${y + 6}"/>`).join('')}` },
  kulm: { sona: 'KÜLM', svg: `
    <rect class="w" fill="#fff" x="30" y="8" width="18" height="64" rx="9"/>
    <rect class="p" fill="#42a5f5" x="35" y="52" width="8" height="24" rx="4" stroke="none"/>
    <circle class="p" fill="#42a5f5" cx="39" cy="80" r="13"/>
    <path fill="none" stroke-width="2.4" d="M48 22H54M48 34H54M48 46H54"/>
    <path fill="none" stroke="#4f8fc0" class="ps" stroke-width="3" d="M64 20H90M70 9L84 31M84 9L70 31"/>` },
  soe: { sona: 'SOE', svg: `
    <rect class="w" fill="#fff" x="30" y="8" width="18" height="64" rx="9"/>
    <rect class="p" fill="#e53935" x="35" y="18" width="8" height="58" rx="4" stroke="none"/>
    <circle class="p" fill="#e53935" cx="39" cy="80" r="13"/>
    <path fill="none" stroke-width="2.4" d="M48 22H54M48 34H54M48 46H54"/>
    ${kiired(76, 26, 12, 19, 8)}<circle class="p" fill="#ffd54f" cx="76" cy="26" r="9"/>` },
});

// --- Aastaajad (puu neljal aastaajal) ---------------------------------------------------
const AASTAAJAD_RM = [
  { id: 'kevad', nimi: 'KEVAD' }, { id: 'suvi', nimi: 'SUVI' }, { id: 'sygis', nimi: 'SÜGIS' }, { id: 'talv', nimi: 'TALV' },
];
function aastaajaPilt(i, x, y, s) {
  const tyvi = '<path class="p" fill="#8d6e63" d="M44 96L47 66L35 54L38 51L48 60L49 48L52 48L52 60L62 49L65 52L54 66L56 96Z"/>';
  const vov = 'M20 56C10 46 18 28 32 30C34 16 54 12 62 22C74 14 90 26 84 40C96 48 88 66 74 62C68 72 50 72 44 64C32 70 18 66 20 56Z';
  let g = '';
  if (i === 0) g = tyvi + `<path class="p" fill="#c5e1a5" d="${vov}"/>` + [[34, 36], [52, 28], [68, 36], [40, 52], [60, 50], [76, 50], [28, 50]].map(([a, b]) => `<circle class="p" fill="#f8bbd0" cx="${a}" cy="${b}" r="4"/>`).join('');
  if (i === 1) g = tyvi + `<path class="p" fill="#43a047" d="${vov}"/>` + [[36, 44], [56, 34], [66, 52], [46, 56]].map(([a, b]) => `<circle class="p" fill="#e53935" cx="${a}" cy="${b}" r="4"/>`).join('');
  if (i === 2) g = tyvi + `<path class="p" fill="#ffa726" d="${vov}"/>` + [[16, 80, 20], [80, 84, -30], [70, 92, 40], [26, 92, 70]].map(([a, b, rot]) => `<ellipse class="p" fill="#e65100" cx="${a}" cy="${b}" rx="5" ry="2.6" transform="rotate(${rot} ${a} ${b})"/>`).join('') + [[38, 40], [62, 30], [70, 50], [44, 58]].map(([a, b]) => `<circle class="p" fill="#fdd835" cx="${a}" cy="${b}" r="4"/>`).join('');
  if (i === 3) g = `<path fill="none" stroke-width="5" d="M48 62L30 40M30 40L22 32M30 40L28 26M52 60L70 36M70 36L80 30M70 36L68 22M50 60L50 20M50 34L40 22M50 30L60 18"/>` + tyvi +
    `<path class="w" fill="#fff" d="M20 30Q26 26 32 32M64 20Q70 16 76 24M42 18Q48 14 56 18" stroke-width="4"/>` + `<path class="p" fill="#e3f2fd" d="M4 90Q50 80 96 90V96H4Z"/>`;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${(s / 100).toFixed(4)})" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${g}</g>`;
}
/** Aastaaeg kuu järgi (0 = jaanuar): talv dets–veebr, kevad märts–mai, suvi juuni–aug, sügis sept–nov. */
const aastaaegKuust = (k) => k === 11 || k <= 1 ? 3 : k <= 4 ? 0 : k <= 7 ? 1 : 2;

const NADALAPAEVAD = ['ESMASPÄEV', 'TEISIPÄEV', 'KOLMAPÄEV', 'NELJAPÄEV', 'REEDE', 'LAUPÄEV', 'PÜHAPÄEV'];
const NADAL_VARV = ['#E57373', '#FFB74D', '#FFD54F', '#81C784', '#64B5F6', '#9575CD', '#F06292'];
const KUUNIMED = ['JAANUAR', 'VEEBRUAR', 'MÄRTS', 'APRILL', 'MAI', 'JUUNI', 'JUULI', 'AUGUST', 'SEPTEMBER', 'OKTOOBER', 'NOVEMBER', 'DETSEMBER'];
const KUU_PILT = ['lumememm', 'lipp', 'urb', 'sinilill', 'maikelluke', 'loke', 'paike', 'mustikas', 'koolikott', 'vaher', 'kuunal', 'kuusk'];
const ILMAD = ['paike', 'poolpilv', 'pilv', 'vihm', 'aike', 'lumesadu', 'udu', 'tuul', 'vikerkaar', 'soe', 'kulm'];
const ILMA_NIMI = { paike: 'PÄIKESELINE', poolpilv: 'POOLPILVES', pilv: 'PILVES', vihm: 'VIHMANE', aike: 'ÄIKESELINE', lumesadu: 'LUMINE', udu: 'UDUNE', tuul: 'TUULINE', vikerkaar: 'VIKERKAAR', soe: 'SOE', kulm: 'KÜLM' };
const TUNDED_RM = ['roomus', 'kurb', 'vihane', 'yllatunud', 'vasinud', 'hirmunud'];
const TUNDE_NIMI = { roomus: 'RÕÕMUS', kurb: 'KURB', vihane: 'VIHANE', yllatunud: 'ÜLLATUNUD', vasinud: 'VÄSINUD', hirmunud: 'HIRMUNUD' };
