// Teemade ja tähtpäevade pildid (samas stiilis nagu pildid.js).
Object.assign(PILDID, {
  pesa: { sona: 'PESA', svg: `
    <ellipse class="p" fill="#81d4fa" cx="37" cy="48" rx="8" ry="10"/>
    <ellipse class="p" fill="#81d4fa" cx="63" cy="48" rx="8" ry="10"/>
    <ellipse class="p" fill="#b3e5fc" cx="50" cy="44" rx="8.5" ry="10.5"/>
    <path class="p" fill="#a1887f" d="M8 52Q10 82 50 84Q90 82 92 52Q72 60 50 60Q28 60 8 52Z"/>
    <path fill="none" stroke-width="2" d="M16 62Q40 72 72 64M22 73Q50 80 80 67M12 55L28 65M88 55L74 66"/>` },
  koobas: { sona: 'KOOBAS', svg: `
    <path class="p" fill="#a8a8a8" d="M4 90Q6 42 38 24Q64 12 84 34Q98 56 96 90Z"/>
    <path class="k" fill="#3e3a36" d="M30 90Q30 56 52 54Q72 56 72 90Z"/>
    <path fill="none" stroke-width="2" d="M16 52L26 47M68 28L76 37M84 62L91 66M20 72L14 78"/>
    <path fill="none" d="M2 90H98"/>` },
  urg: { sona: 'URG', svg: `
    <path class="p" fill="#a1887f" d="M4 88Q18 50 50 48Q82 50 96 88Z"/>
    <path class="p" fill="#7cb342" d="M12 74Q26 50 50 48Q74 50 88 74Q70 58 50 58Q30 58 12 74Z"/>
    <path class="k" fill="#3e2f25" d="M33 88Q33 68 50 68Q67 68 67 88Z"/>
    <path fill="none" stroke-width="2" d="M30 52L27 43M35 50L37 42M64 50L62 42M69 52L72 44"/>
    <path fill="none" d="M2 88H98"/>` },
  kuut: { sona: 'KUUT', svg: `
    <rect class="p" fill="#e57373" x="20" y="44" width="60" height="46"/>
    <path class="p" fill="#8d6e63" d="M10 50L50 16L90 50Z"/>
    <path class="k" fill="#3e2f25" d="M37 90V68A13 13 0 0 1 63 68V90Z"/>
    <path fill="none" d="M8 90H92"/>` },
  laut: { sona: 'LAUT', svg: `
    <path class="p" fill="#c62828" d="M14 90V46L50 22L86 46V90Z"/>
    <path class="p" fill="#6d4c41" d="M6 50L50 16L94 50L88 55L50 26L12 55Z"/>
    <rect class="p" fill="#ffffff" x="34" y="56" width="32" height="34"/>
    <path fill="none" stroke-width="2.6" d="M34 56L66 90M66 56L34 90"/>
    <rect class="p" fill="#ffffff" x="44" y="34" width="12" height="10"/>
    <path fill="none" d="M4 90H96"/>` },
  taru: { sona: 'TARU', svg: `
    <path class="p" fill="#ffca28" d="M18 86Q12 40 50 20Q88 40 82 86Z"/>
    <path fill="none" stroke-width="2.2" d="M20 72Q50 79 80 72M18 58Q50 65 82 58M23 44Q50 51 77 44M34 31Q50 36 66 31"/>
    <path class="k" fill="#3e2f25" d="M41 86Q41 75 50 75Q59 75 59 86Z"/>
    <rect class="p" fill="#8d6e63" x="8" y="86" width="84" height="7" rx="2"/>` },
  vork: { sona: 'VÕRK', svg: `<path fill="none" stroke-width="2.4" d="M50 50L90.7 33.2M50 50L90.7 66.8M50 50L66.8 90.7M50 50L33.2 90.7M50 50L9.3 66.8M50 50L9.3 33.2M50 50L33.2 9.3M50 50L66.8 9.3M61.1 45.4Q60.3 50.0 61.1 54.6Q57.3 57.3 54.6 61.1Q50.0 60.3 45.4 61.1Q42.7 57.3 38.9 54.6Q39.7 50.0 38.9 45.4Q42.7 42.7 45.4 38.9Q50.0 39.7 54.6 38.9Q57.3 42.7 61.1 45.4M72.2 40.8Q70.6 50.0 72.2 59.2Q64.6 64.6 59.2 72.2Q50.0 70.6 40.8 72.2Q35.4 64.6 27.8 59.2Q29.4 50.0 27.8 40.8Q35.4 35.4 40.8 27.8Q50.0 29.4 59.2 27.8Q64.6 35.4 72.2 40.8M83.3 36.2Q81.0 50.0 83.3 63.8Q71.9 71.9 63.8 83.3Q50.0 81.0 36.2 83.3Q28.1 71.9 16.7 63.8Q19.0 50.0 16.7 36.2Q28.1 28.1 36.2 16.7Q50.0 19.0 63.8 16.7Q71.9 28.1 83.3 36.2"/>` },
  vesi: { sona: 'VESI', svg: `
    <path class="p" fill="#4fc3f7" d="M6 46Q17 38 28 46T50 46T72 46T94 46V88H6Z"/>
    <path fill="none" stroke-width="2.2" d="M14 62Q22 57 30 62T46 62M56 62Q64 57 72 62T88 62M24 76Q32 71 40 76T56 76M62 78Q70 73 78 78"/>
    <path fill="none" stroke-width="2.6" d="M82 46L80 24M86 46L90 28M78 46L72 30"/>
    <ellipse class="p" fill="#795548" cx="80" cy="22" rx="2.6" ry="6"/>` },
  kont: { sona: 'KONT', svg: `
    <path class="p" fill="#fff8e1" transform="rotate(-25 50 50)" d="M32.5 45H67.5A9 9 0 1 1 80.1 50A9 9 0 1 1 67.5 55H32.5A9 9 0 1 1 19.9 50A9 9 0 1 1 32.5 45Z"/>` },
  juust: { sona: 'JUUST', svg: `
    <path class="p" fill="#ffe082" d="M90 36L10 80L4 73L84 29Z"/>
    <path class="p" fill="#ffd54f" d="M10 80L90 80L90 36Z"/>
    <circle class="p" fill="#ffb300" cx="66" cy="66" r="6"/>
    <circle class="p" fill="#ffb300" cx="81" cy="53" r="4"/>
    <circle class="p" fill="#ffb300" cx="47" cy="74" r="3"/>
    <circle class="p" fill="#ffb300" cx="82" cy="71" r="3"/>` },
  hein: { sona: 'HEIN', svg: `
    <path class="p" fill="#e6c15a" d="M8 88Q12 42 50 26Q88 42 92 88Z"/>
    <path fill="none" stroke-width="2" d="M30 50L26 70M44 38L42 60M58 40L62 62M72 54L76 74M36 76L34 86M62 76L64 86M50 66L50 80M20 70L18 82M82 72L84 82"/>
    <path fill="none" stroke-width="2.2" d="M47 27L42 17M50 26L50 15M53 27L58 17"/>
    <path fill="none" d="M4 88H96"/>` },
  meepott: { sona: 'MESI', svg: `
    <path fill="none" stroke-width="4" d="M60 36L76 12"/>
    <ellipse class="p" fill="#d7a86e" cx="78" cy="10" rx="7" ry="4.5" transform="rotate(-55 78 10)"/>
    <path class="p" fill="#f6a623" d="M24 40Q12 62 24 82Q30 90 50 90Q70 90 76 82Q88 62 76 40Z"/>
    <path class="p" fill="#ffd54f" d="M24 40H76V48Q72 57 68 48Q64 62 58 48Q52 55 46 48Q40 63 34 48Q30 55 24 48Z"/>
    <rect class="p" fill="#e08a1e" x="20" y="32" width="60" height="10" rx="4"/>` },
  gloobus: { sona: 'GLOOBUS', svg: `
    <path fill="none" stroke-width="3.5" d="M50 78L50 88"/>
    <rect class="p" fill="#8d6e63" x="32" y="87" width="36" height="7" rx="3"/>
    <circle class="p" fill="#4fc3f7" cx="50" cy="44" r="30"/>
    <path class="p" fill="#81c784" d="M28 30Q38 20 48 28Q44 38 50 46Q42 54 35 47Q26 40 28 30Z"/>
    <path class="p" fill="#81c784" d="M56 50Q67 45 73 54Q71 65 62 70Q55 63 56 50Z"/>
    <path class="p" fill="#81c784" d="M57 21Q66 18 71 27Q63 30 57 21Z"/>
    <path fill="none" stroke-width="3" d="M50 6A38 38 0 0 1 50 82"/>` },
  kohver: { sona: 'KOHVER', svg: `
    <path fill="none" stroke-width="4" d="M38 30V22Q38 17 43 17H57Q62 17 62 22V30"/>
    <rect class="p" fill="#d7863b" x="10" y="30" width="80" height="56" rx="7"/>
    <rect class="p" fill="#8d5a2b" x="26" y="30" width="7" height="56"/>
    <rect class="p" fill="#8d5a2b" x="67" y="30" width="7" height="56"/>
    <circle class="p" fill="#4fc3f7" cx="50" cy="56" r="9"/>
    <path class="p" fill="#ffd54f" d="M40 72L60 72L56 80L44 80Z"/>` },
  torn: { sona: 'TORN', svg: `
    <path fill="none" stroke-width="2.6" d="M50 2L50 21"/>
    <g stroke-width="2"><path class="p" fill="#0072ce" d="M51 3C59 1 67 6 78 4L78 9.5C67 11.5 59 6.5 51 8.5Z"/>
    <path class="p" fill="#1d1d1b" d="M51 8.5C59 6.5 67 11.5 78 9.5L78 15C67 17 59 12 51 14Z"/>
    <path class="p" fill="#ffffff" d="M51 14C59 12 67 17 78 15L78 20.5C67 22.5 59 17.5 51 19.5Z"/></g>
    <path class="p" fill="#b0bec5" d="M36 32L64 32L69 95L31 95Z"/>
    <path class="p" fill="#cfd8dc" d="M32 33V21H38V25H42V21H48V25H52V21H58V25H62V21H68V33Z"/>
    <path class="p" fill="#455a64" d="M40 52V45A4 4 0 0 1 48 45V52ZM52 52V45A4 4 0 0 1 60 45V52Z"/>
    <path class="p" fill="#455a64" d="M45 74V66A5 5 0 0 1 55 66V74Z"/>
    <path class="p" fill="#795548" d="M43 95V86A7 7 0 0 1 57 86V95Z"/>
    <path fill="none" stroke-width="1.6" d="M37 60H43M57 58H63M36 80H41M59 78H65"/>
    <path fill="none" d="M18 95H82"/>` },
  tamm: { sona: 'TAMM', svg: `
    <path class="p" fill="#8d6e63" d="M44 60L42 84Q40 92 30 95L70 95Q60 92 58 84L56 60Z"/>
    <path class="p" fill="#689f38" d="M20 58C6 54 8 34 22 32C20 16 40 10 50 18C60 8 82 14 80 30C94 32 96 52 82 58C80 66 66 68 60 62C54 68 40 68 36 62C28 66 18 64 20 58Z"/>
    <path fill="none" stroke-width="2.2" d="M28 62L28 68M72 62L72 68"/>
    <ellipse class="p" fill="#c68642" cx="28" cy="74" rx="4.2" ry="5.4"/><path class="p" fill="#8d6e63" d="M23 72Q23 66 28 66Q33 66 33 72Z"/>
    <ellipse class="p" fill="#c68642" cx="72" cy="74" rx="4.2" ry="5.4"/><path class="p" fill="#8d6e63" d="M67 72Q67 66 72 66Q77 66 77 72Z"/>` },
  kannel: { sona: 'KANNEL', svg: `
    <path class="p" fill="#d7a86e" d="M8 40Q8 30 18 32L90 54Q96 56 94 62L92 68Q90 72 84 72L16 82Q8 83 8 74Z"/>
    <circle class="p" fill="#8d5a2b" cx="34" cy="56" r="7"/>
    <path fill="none" stroke-width="1.6" d="M16 40L86 58M16 48L86 61.5M16 56L86 65M16 64L86 68.5M16 72L84 71"/>
    <path fill="none" stroke-width="2.6" d="M14 38L14 78"/>
    <circle class="p" fill="#5d4037" cx="88" cy="58" r="1.8"/><circle class="p" fill="#5d4037" cx="88" cy="61.5" r="1.8"/><circle class="p" fill="#5d4037" cx="88" cy="65" r="1.8"/><circle class="p" fill="#5d4037" cx="88" cy="68.5" r="1.8"/>` },
  eesti: { sona: 'EESTI', svg: `
    <g transform="translate(0 8)" stroke-width="2.6">
    <path class="p" fill="#81c784" d="M36.3 29.8L41.2 28.1L46.1 27.0L48.9 24.3L55.3 25.4L59.5 23.3L65.1 23.8L70.7 25.2L77.7 27.3L84.8 27.9L92.1 26.8L94.6 29.5L90.4 34.1L87.6 39.5L82.0 41.7L77.0 43.6L79.4 49.0L82.0 53.6L82.0 58.0L84.8 62.6L85.5 67.2L89.0 70.7L86.2 77.5L82.7 79.4L76.3 76.9L70.7 78.8L64.4 72.6L57.4 65.3L52.2 64.7L44.0 68.5L40.9 69.9L42.6 63.9L42.3 56.6L37.7 59.0L34.2 57.1L31.7 53.6L28.6 51.2L29.3 46.3L27.9 40.9L28.6 35.5L32.1 33.6Z"/>
    <path class="p" fill="#81c784" d="M5.4 53.6L10.3 49.8L18.0 49.8L22.3 50.4L26.5 49.8L27.9 52.0L24.4 53.9L19.5 56.3L15.2 60.1L11.7 61.2L8.2 68.8L6.8 63.4L8.6 58.5Z"/>
    <path class="p" fill="#81c784" d="M7.5 40.9L12.4 39.5L15.9 37.1L19.5 40.1L22.3 43.3L18.0 46.3L14.5 47.7L11.7 44.1Z"/>
    <circle class="p" fill="#e53935" cx="46" cy="30.5" r="2.4"/>
    </g>` },
  kink: { sona: 'KINK', svg: `
    <rect class="p" fill="#ef5350" x="18" y="44" width="64" height="48" rx="3"/>
    <rect class="p" fill="#e53935" x="13" y="33" width="74" height="14" rx="3"/>
    <rect class="p" fill="#ffd54f" x="45" y="33" width="10" height="59"/>
    <path class="p" fill="#ffd54f" d="M50 33C38 12 22 18 30 30C34 35 44 34 50 33Z"/><path class="p" fill="#ffd54f" d="M50 33C62 12 78 18 70 30C66 35 56 34 50 33Z"/>` },
  kuunal: { sona: 'KÜÜNAL', svg: `
    <rect class="p" fill="#fff3d6" x="38" y="42" width="24" height="50" rx="3"/>
    <path fill="none" d="M50 36L50 42M44 42Q44 50 47 52"/>
    <path class="p" fill="#ffb300" d="M50 10C40 24 42 36 50 36C58 36 60 24 50 10Z"/>` },
  piparkook: { sona: 'PIPARKOOK', svg: `
    <path class="p" fill="#c98b4b" d="M38 34L62 34L80 44Q87 50 78 55L64 50L66 70L77 87Q75 95 66 92L50 77L34 92Q25 95 23 87L34 70L36 50L22 55Q13 50 20 44Z"/>
    <circle class="p" fill="#c98b4b" cx="50" cy="22" r="13"/>
    <circle class="k" fill="#263633" cx="45" cy="20" r="2"/><circle class="k" fill="#263633" cx="55" cy="20" r="2"/>
    <path fill="none" d="M45 27Q50 31 55 27"/>
    <circle class="w" fill="#fff" cx="50" cy="46" r="2.5"/><circle class="w" fill="#fff" cx="50" cy="58" r="2.5"/>` },
  komm: { sona: 'KOMM', svg: `
    <path class="p" fill="#f48fb1" d="M32 50L10 34L10 66Z"/><path class="p" fill="#f48fb1" d="M68 50L90 34L90 66Z"/>
    <ellipse class="p" fill="#e9407a" cx="50" cy="50" rx="20" ry="15"/>
    <path fill="none" d="M42 37L50 63M52 36L60 62"/>` },
  lumememm: { sona: 'LUMEMEMM', svg: `
    <circle class="p" fill="#ffffff" cx="50" cy="76" r="19"/><circle class="p" fill="#ffffff" cx="50" cy="47" r="14"/><circle class="p" fill="#ffffff" cx="50" cy="24" r="11"/>
    <rect class="k" fill="#263633" x="40" y="6" width="20" height="9"/>
    <path class="p" fill="#ff9a1f" d="M50 24L64 27L50 28Z"/>
    <circle class="k" fill="#263633" cx="46" cy="21" r="1.8"/><circle class="k" fill="#263633" cx="54" cy="21" r="1.8"/>
    <circle class="k" fill="#263633" cx="50" cy="44" r="2"/><circle class="k" fill="#263633" cx="50" cy="52" r="2"/>
    <path fill="none" d="M36 46L20 36M64 46L80 36"/>` },
  kelk: { sona: 'KELK', svg: `
    <path fill="none" stroke-width="5" d="M8 78L80 78Q92 78 92 66"/>
    <path fill="none" d="M26 60L26 78M70 60L70 78"/>
    <rect class="p" fill="#a56a3c" x="16" y="50" width="64" height="11" rx="2"/>` },
  kindas: { sona: 'KINDAS', svg: `
    <path class="p" fill="#42a5f5" d="M30 88L30 40C30 18 66 18 66 40L66 52L74 46C82 42 89 50 82 58L68 74L68 88Z"/>
    <rect class="p" fill="#ffffff" x="27" y="78" width="44" height="14" rx="3"/>
    <circle class="w" fill="#fff" cx="42" cy="44" r="3"/><circle class="w" fill="#fff" cx="54" cy="56" r="3"/><circle class="w" fill="#fff" cx="42" cy="64" r="3"/>` },
  saabas: { sona: 'SAABAS', svg: `
    <path class="p" fill="#ffca28" d="M32 10L60 10L60 64L84 70C93 73 93 90 84 90L30 90Z"/>
    <path fill="none" d="M30 82L92 82M32 22L60 22"/>` },
  lips: { sona: 'LIPS', svg: `
    <path class="p" fill="#3f51b5" d="M45 26L55 26L65 74L50 91L35 74Z"/>
    <path class="p" fill="#3f51b5" d="M40 12L60 12L56 26L44 26Z"/>
    <path class="w" fill="none" stroke="#fff" d="M43 44L57 36M41 58L59 48M39 72L61 62"/>` },
  haamer: { sona: 'HAAMER', svg: `
    <rect class="p" fill="#bc8f6a" x="45" y="38" width="10" height="56" rx="3"/>
    <path class="p" fill="#90a4ae" d="M18 18L74 18Q82 18 82 26L82 32Q82 40 74 40L18 40Q14 34 18 29Z"/>` },
  tulp: { sona: 'TULP', svg: `
    <path fill="none" d="M50 54L50 94"/>
    <path class="p" fill="#5cb85c" d="M50 90C38 82 30 70 32 60C42 66 48 76 50 90Z"/>
    <path class="p" fill="#e53935" d="M32 18L42 32L50 14L58 32L68 18L68 42C68 60 32 60 32 42Z"/>` },
  kiri: { sona: 'KIRI', svg: `
    <rect class="p" fill="#ffffff" x="12" y="26" width="76" height="52" rx="3"/>
    <path fill="none" d="M12 28L50 56L88 28M12 76L40 50M88 76L60 50"/>
    <path class="p" fill="#e9407a" d="M50 64C42 58 40 54 42 51C44 48 48 48 50 52C52 48 56 48 58 51C60 54 58 58 50 64Z"/>` },
  lipp: { sona: 'LIPP', svg: `
    <path fill="none" stroke-width="5" d="M14 12L14 96"/>
    <circle class="p" fill="#ffc107" cx="14" cy="9" r="4.5"/>
    <path class="p" fill="#0072ce" d="M18 14C40 5 62 23 88 14L88 29C62 38 40 20 18 29Z"/>
    <path class="p" fill="#1d1d1b" d="M18 29C40 20 62 38 88 29L88 44C62 53 40 35 18 44Z"/>
    <path class="p" fill="#ffffff" d="M18 44C40 35 62 53 88 44L88 59C62 68 40 50 18 59Z"/>` },
  rukkilill: { sona: 'RUKKILILL', svg: `
    <path fill="none" d="M50 60Q47 78 50 96"/>
    <path class="p" fill="#7cb342" d="M48.5 80Q38 76 30 66Q42 70 48.5 75Z"/>
    <path class="p" fill="#7cb342" d="M50 90Q63 84 73 72Q64 86 50 94Z"/>
    <path class="p" fill="#3567d4" transform="translate(50 36) rotate(8)" d="M-3 -6L-11 -22L-10 -31L-5.5 -25.5L0 -32L5.5 -25.5L10 -31L11 -22L3 -6Z"/>
    <path class="p" fill="#4f86f0" transform="translate(50 36) rotate(59.42857142857143)" d="M-3 -6L-11 -22L-10 -31L-5.5 -25.5L0 -32L5.5 -25.5L10 -31L11 -22L3 -6Z"/>
    <path class="p" fill="#3567d4" transform="translate(50 36) rotate(110.85714285714286)" d="M-3 -6L-11 -22L-10 -31L-5.5 -25.5L0 -32L5.5 -25.5L10 -31L11 -22L3 -6Z"/>
    <path class="p" fill="#4f86f0" transform="translate(50 36) rotate(162.28571428571428)" d="M-3 -6L-11 -22L-10 -31L-5.5 -25.5L0 -32L5.5 -25.5L10 -31L11 -22L3 -6Z"/>
    <path class="p" fill="#3567d4" transform="translate(50 36) rotate(213.71428571428572)" d="M-3 -6L-11 -22L-10 -31L-5.5 -25.5L0 -32L5.5 -25.5L10 -31L11 -22L3 -6Z"/>
    <path class="p" fill="#4f86f0" transform="translate(50 36) rotate(265.14285714285717)" d="M-3 -6L-11 -22L-10 -31L-5.5 -25.5L0 -32L5.5 -25.5L10 -31L11 -22L3 -6Z"/>
    <path class="p" fill="#3567d4" transform="translate(50 36) rotate(316.57142857142856)" d="M-3 -6L-11 -22L-10 -31L-5.5 -25.5L0 -32L5.5 -25.5L10 -31L11 -22L3 -6Z"/>
    <circle class="p" fill="#3f3d9e" cx="50" cy="36" r="8"/>
    <path fill="none" stroke-width="2" d="M47 33L47.2 33.2M53 33.5L53.2 33.7M50 39.5L50.2 39.7M45.5 38L45.7 38.2M54.5 38.5L54.7 38.7"/>` },
  tibu: { sona: 'TIBU', svg: `
    <path fill="none" d="M42 84L40 94M58 84L60 94"/>
    <circle class="p" fill="#ffe14d" cx="50" cy="58" r="28"/>
    <path class="p" fill="#ffca28" d="M30 60Q38 74 50 64"/>
    <path class="p" fill="#ff9a1f" d="M56 48L68 52L56 56Z"/>
    <circle class="k" fill="#263633" cx="48" cy="46" r="3"/>
    <path fill="none" d="M46 30Q50 22 56 26"/>` },
  urb: { sona: 'URB', svg: `
    <path fill="none" stroke-width="4" stroke="#6d4c41" d="M50 94Q44 60 52 8"/>
    ${[[42, 74, -30], [58, 60, 30], [43, 46, -30], [58, 32, 30], [48, 16, 0]].map(([x, y, a]) => `<ellipse class="p" fill="#eceff1" cx="${x}" cy="${y}" rx="6" ry="9" transform="rotate(${a} ${x} ${y})"/>`).join('')}` },
  loke: { sona: 'LÕKE', svg: `
    <path class="p" fill="#8d6e63" d="M14 86L82 70L86 80L18 96Z"/><path class="p" fill="#a1887f" d="M86 86L18 70L14 80L82 96Z"/>
    <path class="p" fill="#ff7043" d="M50 8C60 26 76 36 72 58C70 72 60 78 50 78C38 78 28 72 28 58C28 46 36 40 38 30C42 40 44 44 48 46C44 30 46 18 50 8Z"/>
    <path class="p" fill="#ffca28" d="M50 44C56 52 60 58 58 66C56 74 44 74 42 66C40 58 46 54 50 44Z"/>` },
  koolikott: { sona: 'KOOLIKOTT', svg: `
    <path fill="none" stroke-width="5" d="M38 26Q50 6 62 26"/>
    <rect class="p" fill="#42a5f5" x="22" y="24" width="56" height="68" rx="12"/>
    <rect class="p" fill="#1e88e5" x="31" y="58" width="38" height="26" rx="6"/>
    <path fill="none" d="M31 68L69 68"/>` },
  pliiats: { sona: 'PLIIATS', svg: `
    <path class="p" fill="#ffca28" d="M22 68L66 24L78 36L34 80Z"/>
    <path class="p" fill="#f5d5a0" d="M22 68L34 80L12 90Z"/>
    <path class="k" fill="#263633" d="M17 79L22 84L12 90Z"/>
    <path class="p" fill="#f48fb1" d="M66 24L72 18Q76 14 80 18L84 22Q88 26 84 30L78 36Z"/>` },
  raamat: { sona: 'RAAMAT', svg: `
    <path class="p" fill="#ffffff" d="M50 28C38 20 22 20 10 24L10 80C22 76 38 76 50 84Z"/><path class="p" fill="#ffffff" d="M50 28C62 20 78 20 90 24L90 80C78 76 62 76 50 84Z"/>
    <path fill="none" d="M50 28L50 84M18 38L42 38M18 48L42 48M18 58L38 58M58 38L82 38M58 48L82 48M58 58L78 58"/>
    <path class="p" fill="#ef5350" d="M8 82L8 88Q30 82 50 90Q70 82 92 88L92 82Q70 78 50 86Q30 78 8 82Z"/>` },
  paasteauto: { sona: 'PÄÄSTEAUTO', svg: `
    <rect class="p" fill="#b0bec5" x="10" y="30" width="56" height="6"/>
    <path fill="none" d="M18 30L18 36M28 30L28 36M38 30L38 36M48 30L48 36M58 30L58 36"/>
    <rect class="p" fill="#42a5f5" x="74" y="38" width="9" height="7"/>
    <rect class="p" fill="#e53935" x="6" y="40" width="66" height="32" rx="3"/>
    <path class="p" fill="#e53935" d="M70 45L86 45L95 58L95 72L70 72Z"/>
    <path class="p" fill="#bfe0fb" d="M75 49L84 49L90 58L75 58Z"/>
    <circle class="p" fill="#546e7a" cx="24" cy="74" r="9"/><circle class="p" fill="#546e7a" cx="78" cy="74" r="9"/>
    <rect class="w" fill="#fff" x="14" y="50" width="40" height="7"/>` },
  kustuti: { sona: 'KUSTUTI', svg: `
    <path fill="none" stroke-width="5" d="M58 22Q84 20 80 52"/>
    <path fill="none" d="M44 18L28 12"/>
    <rect class="p" fill="#546e7a" x="43" y="16" width="14" height="12" rx="2"/>
    <rect class="p" fill="#e53935" x="34" y="28" width="32" height="64" rx="10"/>
    <rect class="w" fill="#fff" x="40" y="48" width="20" height="16" rx="2"/>` },
  tuli: { sona: 'TULI', svg: `
    <path class="p" fill="#ff7043" d="M50 6C62 26 80 40 76 64C74 82 60 92 50 92C38 92 24 82 24 64C24 50 34 42 36 30C42 40 44 44 48 46C44 30 46 18 50 6Z"/>
    <path class="p" fill="#ffca28" d="M50 50C58 60 62 68 60 76C58 84 42 84 40 76C38 68 44 62 50 50Z"/>` },
  telefon: { sona: 'TELEFON', svg: `
    <rect class="p" fill="#546e7a" x="28" y="6" width="44" height="88" rx="8"/>
    <rect class="w" fill="#fff" x="34" y="16" width="32" height="62" rx="2"/>
    <text x="50" y="54" font-size="17" font-weight="700" text-anchor="middle" fill="#e53935" stroke="none" class="c">112</text>
    <circle class="w" fill="#fff" cx="50" cy="86" r="3"/>` },
  kiiver: { sona: 'KIIVER', svg: `
    <path class="p" fill="#ffca28" d="M14 70C14 30 86 30 86 70Z"/>
    <path class="p" fill="#ffca28" d="M6 68L94 68Q96 76 88 78L12 78Q4 76 6 68Z"/>
    <path fill="none" d="M50 34L50 68"/>
    <path class="p" fill="#e53935" d="M42 46L58 46L58 56Q50 64 42 56Z"/>` },
  rakett: { sona: 'RAKETT', svg: `
    <path class="p" fill="#ff9a1f" d="M40 72L50 95L60 72Z"/>
    <path class="p" fill="#e53935" d="M36 54L20 80L37 72Z"/><path class="p" fill="#e53935" d="M64 54L80 80L63 72Z"/>
    <path class="p" fill="#eceff1" d="M50 5C67 20 69 50 64 74L36 74C31 50 33 20 50 5Z"/>
    <circle class="p" fill="#42a5f5" cx="50" cy="36" r="8"/>` },
  planeet: { sona: 'PLANEET', svg: `
    <circle class="p" fill="#ffb74d" cx="50" cy="50" r="25"/>
    <path fill="none" d="M30 42Q50 36 70 42M28 56Q50 62 72 56"/>
    <ellipse fill="none" stroke-width="5" cx="50" cy="50" rx="46" ry="12" transform="rotate(-15 50 50)"/>
    <ellipse class="ps" fill="none" stroke="#a1887f" stroke-width="2" cx="50" cy="50" rx="46" ry="12" transform="rotate(-15 50 50)"/>` },
  vihm: { sona: 'VIHM', svg: `
    <path class="p" fill="#cfd8dc" d="M24 56C10 56 10 36 24 34C24 18 45 12 53 25C59 12 81 15 81 32C95 32 95 56 80 56Z"/>
    ${[[30, 66], [50, 70], [70, 66], [40, 84], [60, 86]].map(([x, y]) => `<path class="p" fill="#42a5f5" d="M${x} ${y}C${x - 5} ${y + 7} ${x - 4} ${y + 11} ${x} ${y + 11}C${x + 4} ${y + 11} ${x + 5} ${y + 7} ${x} ${y}Z"/>`).join('')}` },
  valk: { sona: 'VÄLK', svg: `
    <polygon class="p" fill="#ffca28" points="58,4 20,54 46,54 34,96 80,40 54,40 68,4"/>` },
  foor: { sona: 'FOOR', svg: `
    <rect class="p" fill="#78909c" x="46" y="82" width="8" height="14"/>
    <rect class="p" fill="#455a64" x="32" y="4" width="36" height="80" rx="9"/>
    <circle class="p" fill="#e53935" cx="50" cy="22" r="10"/><circle class="p" fill="#ffca28" cx="50" cy="44" r="10"/><circle class="p" fill="#43a047" cx="50" cy="66" r="10"/>` },
  jalgratas: { sona: 'JALGRATAS', svg: `
    <circle class="p" fill="#ffffff" cx="24" cy="66" r="17"/><circle class="p" fill="#ffffff" cx="76" cy="66" r="17"/>
    <path fill="none" stroke-width="7" d="M24 66L42 40L66 40L76 66M42 40L52 66L24 66M52 66L66 40M66 40L64 30L74 28M42 40L40 32M34 32L46 32"/>
    <path class="ps" fill="none" stroke="#e53935" stroke-width="3.5" d="M24 66L42 40L66 40L76 66M42 40L52 66L24 66M52 66L66 40M66 40L64 30L74 28M42 40L40 32M34 32L46 32"/>` },
  helkur: { sona: 'HELKUR', svg: `
    <path fill="none" d="M50 72L50 94"/>
    <circle class="p" fill="#ffca28" cx="50" cy="44" r="29"/>
    <circle fill="none" cx="50" cy="44" r="18"/>
    ${kiired(50, 44, 6, 17, 8)}` },
  rong: { sona: 'RONG', svg: `
    <rect class="p" fill="#546e7a" x="18" y="22" width="12" height="18"/>
    <rect class="p" fill="#43a047" x="8" y="40" width="54" height="30" rx="3"/>
    <rect class="p" fill="#2e7d32" x="58" y="22" width="32" height="48" rx="3"/>
    <rect class="p" fill="#bfe0fb" x="64" y="28" width="20" height="15" rx="2"/>
    ${[22, 46, 74].map(x => `<circle class="p" fill="#455a64" cx="${x}" cy="76" r="10"/>`).join('')}` },
  lennuk: { sona: 'LENNUK', svg: `
    <path class="p" fill="#42a5f5" d="M46 50L30 18L41 18L64 50Z"/>
    <path class="p" fill="#42a5f5" d="M14 48L8 28L18 28L28 44Z"/>
    <path class="p" fill="#e3f2fd" d="M6 52C6 44 18 42 30 42L78 42C88 42 95 48 95 52C95 56 88 60 78 60L30 60C18 60 6 58 6 52Z"/>
    <path class="p" fill="#42a5f5" d="M46 54L30 86L41 86L64 54Z"/>
    ${[40, 50, 60, 70].map(x => `<circle class="p" fill="#90caf9" cx="${x}" cy="50" r="2.5"/>`).join('')}` },
  laev: { sona: 'LAEV', svg: `
    <rect class="p" fill="#ffca28" x="54" y="24" width="11" height="16"/>
    <rect class="p" fill="#ffffff" x="30" y="38" width="40" height="22"/>
    <circle class="p" fill="#bfe0fb" cx="40" cy="49" r="4"/><circle class="p" fill="#bfe0fb" cx="54" cy="49" r="4"/>
    <path class="p" fill="#ef5350" d="M6 60L94 60L78 82L22 82Z"/>
    <path fill="none" d="M4 90Q14 84 24 90Q34 96 44 90Q54 84 64 90Q74 96 84 90Q90 86 96 90"/>` },
  hambahari: { sona: 'HAMBAHARI', svg: `
    <rect class="p" fill="#e3f2fd" x="66" y="34" width="24" height="16" rx="2"/>
    <path fill="none" d="M71 34L71 50M76 34L76 50M81 34L81 50M86 34L86 50"/>
    <rect class="p" fill="#42a5f5" x="6" y="52" width="88" height="12" rx="6"/>` },
  seep: { sona: 'SEEP', svg: `
    <circle class="p" fill="#e3f2fd" cx="30" cy="28" r="9"/><circle class="p" fill="#e3f2fd" cx="48" cy="18" r="6"/><circle class="p" fill="#e3f2fd" cx="64" cy="26" r="10"/>
    <rect class="p" fill="#f8bbd0" x="16" y="42" width="68" height="42" rx="16"/>
    <path class="w" fill="none" stroke="#fff" d="M28 54Q32 50 38 50"/>` },
  koer: { sona: 'KOER', svg: `
    <path class="p" fill="#8d6e63" d="M28 34C14 34 10 56 18 70C24 62 28 52 32 44Z"/><path class="p" fill="#8d6e63" d="M72 34C86 34 90 56 82 70C76 62 72 52 68 44Z"/>
    <circle class="p" fill="#d7a46b" cx="50" cy="56" r="27"/>
    <ellipse class="p" fill="#f3e3c3" cx="50" cy="68" rx="14" ry="11"/>
    <circle class="k" fill="#263633" cx="40" cy="50" r="3.5"/><circle class="k" fill="#263633" cx="60" cy="50" r="3.5"/>
    <ellipse class="k" fill="#263633" cx="50" cy="62" rx="6" ry="4.5"/>
    <path fill="none" d="M50 66L50 72M42 74Q50 80 58 74"/>` },
  lehm: { sona: 'LEHM', svg: `
    <path class="p" fill="#f3e3c3" d="M30 26C22 22 18 12 22 8C28 12 32 18 34 24Z"/><path class="p" fill="#f3e3c3" d="M70 26C78 22 82 12 78 8C72 12 68 18 66 24Z"/>
    <ellipse class="p" fill="#ffffff" cx="50" cy="48" rx="26" ry="28"/>
    <path class="p" fill="#263633" d="M30 34C36 30 42 36 38 44C32 46 28 40 30 34Z"/>
    <ellipse class="p" fill="#f8bbd0" cx="50" cy="72" rx="20" ry="13"/>
    <circle class="k" fill="#263633" cx="43" cy="72" r="2.5"/><circle class="k" fill="#263633" cx="57" cy="72" r="2.5"/>
    <circle class="k" fill="#263633" cx="40" cy="46" r="3"/><circle class="k" fill="#263633" cx="60" cy="46" r="3"/>` },
  siga: { sona: 'SIGA', svg: `
    <path class="p" fill="#f8bbd0" d="M28 36L22 12L44 28Z"/><path class="p" fill="#f8bbd0" d="M72 36L78 12L56 28Z"/>
    <circle class="p" fill="#f8bbd0" cx="50" cy="56" r="30"/>
    <ellipse class="p" fill="#f48fb1" cx="50" cy="64" rx="13" ry="9"/>
    <circle class="k" fill="#263633" cx="45" cy="64" r="2.5"/><circle class="k" fill="#263633" cx="55" cy="64" r="2.5"/>
    <circle class="k" fill="#263633" cx="39" cy="48" r="3"/><circle class="k" fill="#263633" cx="61" cy="48" r="3"/>` },
  lammas: { sona: 'LAMMAS', svg: `
    ${[[30, 36], [50, 28], [70, 36], [24, 56], [76, 56], [32, 74], [50, 80], [68, 74]].map(([x, y]) => `<circle class="p" fill="#ffffff" cx="${x}" cy="${y}" r="15"/>`).join('')}
    <circle class="p" fill="#ffffff" cx="50" cy="55" r="22" stroke="none"/>
    <ellipse class="p" fill="#6d4c41" cx="50" cy="56" rx="13" ry="17"/>
    <circle class="w" fill="#fff" cx="45" cy="52" r="2.5"/><circle class="w" fill="#fff" cx="55" cy="52" r="2.5"/>` },
  kana: { sona: 'KANA', svg: `
    <path fill="none" d="M42 80L40 94M56 80L58 94"/>
    <path class="p" fill="#e53935" d="M66 26C64 18 70 14 74 18C76 12 84 14 82 22Z"/>
    <path class="p" fill="#ffffff" d="M18 58C18 40 36 34 54 40C58 26 72 22 80 30L80 44C80 68 66 82 46 82C30 82 18 72 18 58Z"/>
    <path class="p" fill="#ff9a1f" d="M80 34L92 38L80 42Z"/>
    <path class="p" fill="#e53935" d="M78 44Q82 52 76 54Z"/>
    <circle class="k" fill="#263633" cx="72" cy="34" r="2.5"/>
    <path fill="none" d="M34 56Q46 70 60 56"/>` },
  karu: { sona: 'KARU', svg: `
    <circle class="p" fill="#8d6e63" cx="27" cy="30" r="11"/><circle class="p" fill="#8d6e63" cx="73" cy="30" r="11"/>
    <circle class="p" fill="#8d6e63" cx="50" cy="56" r="29"/>
    <ellipse class="p" fill="#d7ccc8" cx="50" cy="67" rx="14" ry="11"/>
    <ellipse class="k" fill="#263633" cx="50" cy="62" rx="5.5" ry="4"/>
    <circle class="k" fill="#263633" cx="39" cy="48" r="3"/><circle class="k" fill="#263633" cx="61" cy="48" r="3"/>
    <path fill="none" d="M50 66L50 72M44 74Q50 78 56 74"/>` },
  rebane: { sona: 'REBANE', svg: `
    <path class="p" fill="#ff8f00" d="M12 22L38 40L50 38L62 40L88 22L82 56L50 88L18 56Z"/>
    <path class="p" fill="#ffffff" d="M18 56L50 88L82 56L64 60L50 72L36 60Z"/>
    <circle class="k" fill="#263633" cx="38" cy="52" r="3"/><circle class="k" fill="#263633" cx="62" cy="52" r="3"/>
    <circle class="k" fill="#263633" cx="50" cy="86" r="3.5"/>` },
  siil: { sona: 'SIIL', svg: `
    <path class="p" fill="#6d4c41" d="M10 72L16 52L22 60L26 40L34 52L40 32L48 48L54 30L60 48L68 36L70 54L80 48L78 64L84 72Z"/>
    <path class="p" fill="#d7ccc8" d="M66 72C74 60 90 62 94 72C90 80 76 82 66 76Z"/>
    <circle class="k" fill="#263633" cx="95" cy="72" r="2.5"/><circle class="k" fill="#263633" cx="80" cy="68" r="2"/>
    <path fill="none" d="M28 78L28 86M60 78L60 86"/>` },
  mesilane: { sona: 'MESILANE', svg: `
    <ellipse class="p" fill="#e3f2fd" cx="40" cy="32" rx="12" ry="16" transform="rotate(-20 40 32)"/><ellipse class="p" fill="#e3f2fd" cx="60" cy="30" rx="12" ry="16" transform="rotate(20 60 30)"/>
    <ellipse class="p" fill="#ffca28" cx="48" cy="58" rx="28" ry="19"/>
    <path class="k" fill="#263633" d="M36 41Q32 58 36 75L42 76Q38 58 42 40Z"/><path class="k" fill="#263633" d="M52 39Q48 58 52 77L58 76Q54 58 58 40Z"/>
    <path class="p" fill="#ffca28" d="M20 58L10 60L20 63Z"/>
    <circle class="k" fill="#263633" cx="80" cy="56" r="10"/>
    <circle class="w" fill="#fff" cx="83" cy="53" r="2.5"/>` },
  lepatriinu: { sona: 'LEPATRIINU', svg: `
    <path fill="none" d="M42 22Q38 10 30 8M58 22Q62 10 70 8"/>
    <circle class="p" fill="#e53935" cx="50" cy="58" r="32"/>
    <path class="k" fill="#263633" d="M28 36Q50 14 72 36Q50 30 28 36Z"/>
    <path fill="none" d="M50 30L50 90"/>
    ${[[36, 50], [64, 50], [34, 70], [66, 70], [44, 82], [56, 82]].map(([x, y]) => `<circle class="k" fill="#263633" cx="${x}" cy="${y}" r="5"/>`).join('')}` },
  krabi: { sona: 'KRABI', svg: `
    <path fill="none" d="M30 56L20 40M70 56L80 40M28 66L12 72M28 72L14 82M72 66L88 72M72 72L86 82M42 50L40 36M58 50L60 36"/>
    <path class="p" fill="#ef5350" d="M10 34C8 22 20 16 28 22L22 30L32 32C30 40 14 42 10 34Z"/><path class="p" fill="#ef5350" d="M90 34C92 22 80 16 72 22L78 30L68 32C70 40 86 42 90 34Z"/>
    <ellipse class="p" fill="#ef5350" cx="50" cy="62" rx="26" ry="16"/>
    <circle class="w" fill="#fff" cx="40" cy="35" r="4"/><circle class="w" fill="#fff" cx="60" cy="35" r="4"/>
    <circle class="k" fill="#263633" cx="40" cy="35" r="2"/><circle class="k" fill="#263633" cx="60" cy="35" r="2"/>` },
  meritaht: { sona: 'MERITÄHT', svg: `
    <polygon class="p" fill="#ff8a65" points="${tahtKuju(50, 53, 44, 20)}"/>
    ${[[50, 30], [70, 46], [62, 70], [38, 70], [30, 46], [50, 52]].map(([x, y]) => `<circle class="w" fill="#ffe0b2" cx="${x}" cy="${y}" r="2.5"/>`).join('')}` },
  tomat: { sona: 'TOMAT', svg: `
    <circle class="p" fill="#e53935" cx="50" cy="56" r="31"/>
    <polygon class="p" fill="#5cb85c" points="${tahtKuju(50, 28, 15, 5)}"/>
    <path fill="none" d="M50 22L52 14"/>` },
  kurk: { sona: 'KURK', svg: `
    <path class="p" fill="#43a047" d="M18 72C8 58 22 40 40 36L72 26C90 22 95 40 84 50L50 76C40 83 26 82 18 72Z"/>
    ${[[34, 54], [50, 48], [66, 40], [44, 64], [62, 56], [78, 40]].map(([x, y]) => `<circle class="w" fill="#a5d6a7" cx="${x}" cy="${y}" r="2"/>`).join('')}` },
  kartul: { sona: 'KARTUL', svg: `
    <path class="p" fill="#d7a86e" d="M22 40C30 20 62 16 76 28C92 40 88 66 72 76C56 88 24 84 16 66C12 56 16 48 22 40Z"/>
    <path fill="none" d="M36 40Q38 38 40 40M60 36Q62 34 64 36M50 60Q52 58 54 60M70 58Q72 56 74 58M30 62Q32 60 34 62"/>` },
  kapsas: { sona: 'KAPSAS', svg: `
    <path class="p" fill="#7cb342" d="M14 60C8 40 22 22 40 20C30 34 30 50 36 64C30 70 20 70 14 60Z"/><path class="p" fill="#7cb342" d="M86 60C92 40 78 22 60 20C70 34 70 50 64 64C70 70 80 70 86 60Z"/>
    <circle class="p" fill="#c5e1a5" cx="50" cy="56" r="28"/>
    <path fill="none" d="M50 30Q40 50 50 82M50 30Q62 48 56 80M34 44Q44 54 40 74M66 44Q58 56 62 74"/>` },
  ploom: { sona: 'PLOOM', svg: `
    <path fill="none" d="M50 26L54 12"/>
    <path class="p" fill="#5cb85c" d="M54 16C62 8 74 10 76 14C70 20 62 20 54 16Z"/>
    <ellipse class="p" fill="#7e57c2" cx="50" cy="58" rx="28" ry="32"/>
    <path fill="none" d="M50 28Q40 58 50 88"/>` },
  viinamari: { sona: 'VIINAMARI', svg: `
    <path fill="none" d="M50 20L52 8"/>
    <path class="p" fill="#5cb85c" d="M52 14C62 4 76 8 78 14C70 20 60 20 52 14Z"/>
    ${[[38, 30], [50, 30], [62, 30], [32, 46], [44, 46], [56, 46], [68, 46], [38, 62], [50, 62], [62, 62], [44, 77], [56, 77], [50, 91]].map(([x, y]) => `<circle class="p" fill="#8e24aa" cx="${x}" cy="${y}" r="8"/>`).join('')}` },
  korvits: { sona: 'KÕRVITS', svg: `
    <rect class="p" fill="#5cb85c" x="45" y="16" width="10" height="16" rx="2"/>
    <ellipse class="p" fill="#fb8c00" cx="30" cy="60" rx="20" ry="28"/><ellipse class="p" fill="#fb8c00" cx="70" cy="60" rx="20" ry="28"/>
    <ellipse class="p" fill="#ffa726" cx="50" cy="60" rx="20" ry="30"/>` },
  trumm: { sona: 'TRUMM', svg: `
    <path fill="none" stroke-width="4" d="M28 8L58 34M72 8L42 34"/>
    <path class="p" fill="#e53935" d="M16 40L16 80Q50 96 84 80L84 40Z"/>
    <path fill="none" d="M16 46L30 80L44 48L58 86L72 48L84 76"/>
    <ellipse class="p" fill="#ffffff" cx="50" cy="40" rx="34" ry="11"/>` },
  noot: { sona: 'NOOT', svg: `
    <path class="k" fill="#263633" d="M40 22L84 12L84 22L40 32Z"/>
    <path fill="none" stroke-width="4" d="M40 24L40 78M84 14L84 70"/>
    <ellipse class="k" fill="#263633" cx="31" cy="78" rx="11" ry="8" transform="rotate(-20 31 78)"/><ellipse class="k" fill="#263633" cx="75" cy="70" rx="11" ry="8" transform="rotate(-20 75 70)"/>` },
  roomus: { sona: 'RÕÕMUS', svg: `
    <circle class="p" fill="#ffd54f" cx="50" cy="50" r="40"/>
    <circle class="k" fill="#263633" cx="36" cy="40" r="4.5"/><circle class="k" fill="#263633" cx="64" cy="40" r="4.5"/>
    <path fill="none" stroke-width="4.5" d="M28 58Q50 82 72 58"/>` },
  kurb: { sona: 'KURB', svg: `
    <circle class="p" fill="#90caf9" cx="50" cy="50" r="40"/>
    <circle class="k" fill="#263633" cx="36" cy="42" r="4.5"/><circle class="k" fill="#263633" cx="64" cy="42" r="4.5"/>
    <path fill="none" stroke-width="4.5" d="M32 72Q50 56 68 72"/>
    <path class="p" fill="#42a5f5" d="M30 50C26 58 27 62 30 62C33 62 34 58 30 50Z"/>` },
  vihane: { sona: 'VIHANE', svg: `
    <circle class="p" fill="#ff8a65" cx="50" cy="50" r="40"/>
    <path fill="none" stroke-width="4.5" d="M26 30L42 38M74 30L58 38M34 70Q50 60 66 70"/>
    <circle class="k" fill="#263633" cx="38" cy="45" r="4.5"/><circle class="k" fill="#263633" cx="62" cy="45" r="4.5"/>` },
  yllatunud: { sona: 'ÜLLATUNUD', svg: `
    <circle class="p" fill="#ffe082" cx="50" cy="50" r="40"/>
    <circle class="w" fill="#fff" cx="36" cy="40" r="8"/><circle class="w" fill="#fff" cx="64" cy="40" r="8"/>
    <circle class="k" fill="#263633" cx="36" cy="40" r="4"/><circle class="k" fill="#263633" cx="64" cy="40" r="4"/>
    <ellipse class="k" fill="#263633" cx="50" cy="68" rx="7" ry="9"/>` },
  prygikast: { sona: 'PRÜGIKAST', svg: `
    <path class="p" fill="#43a047" d="M22 28L78 28L71 92L29 92Z"/>
    <rect class="p" fill="#2e7d32" x="16" y="18" width="68" height="11" rx="3"/>
    <path fill="none" d="M42 12L58 12L58 18M42 12L42 18M40 40L42 82M50 40L50 82M60 40L58 82"/>` },
  pudel: { sona: 'PUDEL', svg: `
    <path class="p" fill="#80deea" d="M42 10L58 10L58 24C70 30 72 40 72 50L72 88Q72 94 66 94L34 94Q28 94 28 88L28 50C28 40 30 30 42 24Z"/>
    <rect class="p" fill="#1e88e5" x="41" y="4" width="18" height="9" rx="2"/>
    <rect class="w" fill="#fff" x="28" y="54" width="44" height="20"/>` },
  piisk: { sona: 'PIISK', svg: `
    <path class="p" fill="#42a5f5" d="M50 6C62 30 78 48 78 64C78 82 64 92 50 92C36 92 22 82 22 64C22 48 38 30 50 6Z"/>
    <path class="w" fill="none" stroke="#fff" d="M34 66Q34 78 44 82"/>` },
  mask: { sona: 'MASK', svg: `
    <path fill="none" d="M10 42L2 52M90 42L98 52"/>
    <path class="p" fill="#ab47bc" d="M10 40C10 28 40 28 50 36C60 28 90 28 90 40C90 64 70 70 58 58C54 54 46 54 42 58C30 70 10 64 10 40Z"/>
    <ellipse class="w" fill="#fff" cx="31" cy="44" rx="10" ry="7"/><ellipse class="w" fill="#fff" cx="69" cy="44" rx="10" ry="7"/>
    <polygon class="p" fill="#ffd54f" points="${tahtKuju(50, 20, 9, 4)}"/>` },
  leib: { sona: 'LEIB', svg: `
    <path class="p" fill="#8d6e63" d="M10 72C10 40 30 30 50 30C70 30 90 40 90 72Q90 80 82 80L18 80Q10 80 10 72Z"/>
    <path fill="none" d="M30 42L40 56M48 38L56 54M66 42L72 56"/>` },
  kukkel: { sona: 'KUKKEL', svg: `
    <path class="p" fill="#e0b36a" d="M14 66Q14 84 50 84Q86 84 86 66Z"/>
    <path class="p" fill="#ffffff" d="M12 66Q20 56 28 64Q36 54 44 64Q52 54 60 64Q68 54 76 64Q84 56 88 66Z"/>
    <path class="p" fill="#e0b36a" d="M16 58C16 30 84 30 84 58Q70 50 50 54Q30 50 16 58Z"/>
    <circle class="w" fill="#fff" cx="40" cy="40" r="1.6"/><circle class="w" fill="#fff" cx="56" cy="38" r="1.6"/><circle class="w" fill="#fff" cx="48" cy="46" r="1.6"/>` },
});

// Silbid ja liigid igale pildile (vanad ja uued).
const PILDI_INFO = {
  pesa: [2, 'lind'], koobas: [2, 'mets'], urg: [1, 'mets'], kuut: [1, 'kodu'], laut: [1, 'kodu'], taru: [2, 'putukas'], vork: [1, 'putukas'], vesi: [2, 'vesi'],
  kont: [1, 'muu'], juust: [1, 'toit'], hein: [1, 'muu'], meepott: [2, 'toit'], gloobus: [2, 'muu'], kohver: [2, 'muu'],
  torn: [1, 'muu'], tamm: [1, 'mets'], kannel: [2, 'muusika'], eesti: [2, 'muu'],
  oun: [1, 'puuvili'], pirn: [1, 'puuvili'], seen: [1, 'mets'], lill: [1, 'suvi'], leht: [1, 'sugis'], kabi: [2, 'mets'], toru: [2, 'mets'],
  paike: [2, 'ilm'], pilv: [1, 'ilm'], taht: [1, 'oo'], kala: [2, 'vesi'], kass: [1, 'koduloom'], maja: [2, 'kodu'], auto: [2, 'soiduk'],
  puu: [1, 'mets'], kuusk: [1, 'mets'], pall: [1, 'mang'], muna: [2, 'toit'], syda: [2, 'muu'], liblikas: [3, 'putukas'], lumehelves: [4, 'talv'],
  jaatis: [2, 'suvi'], vihmavari: [4, 'ilm'], kell: [1, 'kodu'], porgand: [2, 'koogivili'], kirss: [1, 'puuvili'], banaan: [2, 'puuvili'],
  sokk: [1, 'riie'], myts: [1, 'riie'], kuu: [1, 'oo'], konn: [1, 'vesi'], hiir: [1, 'muu'], hammas: [2, 'tervis'], janes: [2, 'metsloom'],
  lind: [1, 'lind'], nool: [1, 'muu'], redel: [2, 'kodu'], uks: [1, 'kodu'], uss: [1, 'muu'], vikerkaar: [3, 'ilm'], amber: [2, 'kodu'],
  amblik: [2, 'putukas'], ohupall: [3, 'mang'], tort: [1, 'toit'], tool: [1, 'kodu'], buss: [1, 'soiduk'], oks: [1, 'mets'],
  mustikas: [3, 'puuvili'], maasikas: [3, 'puuvili'],
  kink: [1, 'muu'], kuunal: [2, 'muu'], piparkook: [3, 'toit'], komm: [1, 'toit'], lumememm: [3, 'talv'], kelk: [1, 'talv'], kindas: [2, 'riie'],
  saabas: [2, 'riie'], lips: [1, 'riie'], haamer: [2, 'kodu'], tulp: [1, 'suvi'], kiri: [2, 'muu'], lipp: [1, 'muu'], rukkilill: [3, 'suvi'],
  tibu: [2, 'lind'], urb: [1, 'kevad'], loke: [2, 'muu'], koolikott: [3, 'kool'], pliiats: [2, 'kool'], raamat: [2, 'kool'],
  paasteauto: [4, 'soiduk'], kustuti: [3, 'muu'], tuli: [2, 'muu'], telefon: [3, 'muu'], kiiver: [2, 'riie'], rakett: [2, 'soiduk'],
  planeet: [2, 'oo'], vihm: [1, 'ilm'], valk: [1, 'ilm'], foor: [1, 'muu'], jalgratas: [3, 'soiduk'], helkur: [2, 'muu'], rong: [1, 'soiduk'],
  lennuk: [2, 'soiduk'], laev: [1, 'soiduk'], hambahari: [4, 'tervis'], seep: [1, 'tervis'], koer: [1, 'koduloom'], lehm: [1, 'koduloom'],
  siga: [2, 'koduloom'], lammas: [2, 'koduloom'], kana: [2, 'koduloom'], karu: [2, 'metsloom'], rebane: [3, 'metsloom'], siil: [1, 'metsloom'],
  mesilane: [4, 'putukas'], lepatriinu: [4, 'putukas'], krabi: [2, 'vesi'], meritaht: [3, 'vesi'], tomat: [2, 'koogivili'], kurk: [1, 'koogivili'],
  kartul: [2, 'koogivili'], kapsas: [2, 'koogivili'], ploom: [1, 'puuvili'], viinamari: [4, 'puuvili'], korvits: [2, 'koogivili'],
  trumm: [1, 'muusika'], noot: [1, 'muusika'], roomus: [2, 'tunne'], kurb: [1, 'tunne'], vihane: [3, 'tunne'], yllatunud: [4, 'tunne'],
  prygikast: [3, 'muu'], pudel: [2, 'muu'], piisk: [1, 'ilm'], mask: [1, 'muu'], leib: [1, 'toit'], kukkel: [2, 'toit'],
};

// Sorteerimiseks: kaks rühma, mis on lapsele selged.
// Loendamise ja teemade jaoks sobivad kõik pildid peale mõne erandi.
for (const k of Object.keys(PILDI_INFO)) {
  if (!LOENDA.includes(k) && !['lumehelves', 'vikerkaar', 'redel', 'nool', 'uks', 'hammas', 'vihmavari', 'eesti', 'vesi', 'koobas', 'urg', 'vork', 'hein'].includes(k)) LOENDA.push(k);
}
