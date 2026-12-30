'use strict';
// Arenguvestluse koostaja sisu: teemad, küsimused, kava, koduideed.
// Küsimus: { id, t, vanus:[a,b] (2 = 2–3 a … 6 = 6–7 a), v: vaikimisi valitud, valik: [...] (tee rist) }
// Lapse küsimus: tyyp 'pildid' (pildid: [[pilt, silt]]), 'naod', 'joonista', 'raagi' (täiskasvanu kirjutab lapse sõnad), 'kirjuta'

const AV_PLOKID = [
  {
    id: 'heaolu', nimi: 'Heaolu ja tunded', varv: '#E0795A',
    vanem: [
      { id: 'v1', t: 'Kuidas laps lasteaiast räägib? Mida ta kodus lasteaia kohta jutustab?', v: 1 },
      { id: 'v2', t: 'Kuidas laps hommikul lasteaeda tuleb?', valik: ['rõõmuga', 'erinevalt', 'raskelt'], v: 1 },
      { id: 'v3', t: 'Millal on laps kõige rõõmsam?' },
      { id: 'v4', t: 'Mis teeb lapse kurvaks või pahaseks ja mis aitab tal rahuneda?' },
      { id: 'v5', t: 'Kas lapse elus on viimasel ajal olnud muutusi (kolimine, uus pereliige, lahkuminek, kaotus)?' },
      { id: 'v6', t: 'Kas on midagi lapse tervise või heaolu kohta, mida lasteaed peaks teadma?' },
    ],
    laps: [
      { id: 'l1', t: 'Kuidas sa end lasteaias tunned?', tyyp: 'naod', sildid: ['hästi', 'nii ja naa', 'kurvalt'], v: 1 },
      { id: 'l2', t: 'Mis teeb sind lasteaias rõõmsaks?', tyyp: 'raagi', v: 1 },
      { id: 'l3', t: 'Mis teeb sind kurvaks?', tyyp: 'raagi', vanus: [3, 6] },
      { id: 'l4', t: 'Kes sind aitab, kui sul on lasteaias mure?', tyyp: 'raagi', vanus: [4, 6] },
    ],
    kava: ['Too näide päevast, kus laps oli rühmas rõõmus ja rahulik.', 'Mis aitab lapsel rahuneda, kui midagi on valesti läinud?'],
    kodus: ['Räägime õhtul: mis oli täna kõige toredam?', 'Paneme tundele nime: „Sa oled praegu pahane, sest …“', 'Hoiame kindlat hommiku- ja õhturütmi'],
    krapsik: ['Krapsiku äpp: unejutt enne magamaminekut', 'Tööleht „Õnnitluskaart“: teeme kellelegi rõõmu'],
  },
  {
    id: 'mang', nimi: 'Mäng ja sõbrad', varv: '#5B9BD5',
    vanem: [
      { id: 'v1', t: 'Mida laps kodus kõige meelsamini mängib?', v: 1 },
      { id: 'v2', t: 'Keda laps nimetab oma sõbraks?', vanus: [3, 6] },
      { id: 'v3', t: 'Kuidas laps meelsamini mängib?', valik: ['üksi', 'ühe sõbraga', 'suuremas seltsis', 'täiskasvanuga'] },
      { id: 'v4', t: 'Kuidas laps toime tuleb, kui mäng ei lähe tema tahtmist mööda?', v: 1 },
      { id: 'v5', t: 'Kuidas lapsel läheb asjade jagamine ja oma järjekorra ootamine?' },
    ],
    laps: [
      { id: 'l1', t: 'Millega sulle meeldib mängida?', tyyp: 'pildid', pildid: [['klotsid', 'klotsid'], ['mnukk', 'nukud'], ['auto', 'autod'], ['pall', 'pall'], ['pliiats', 'joonistamine'], ['raamat', 'raamatud'], ['trumm', 'muusika'], ['puu', 'õues']], v: 1 },
      { id: 'l2', t: 'Kellega sa lasteaias mängid?', tyyp: 'raagi', vanus: [3, 6] },
      { id: 'l3', t: 'Kuidas sulle meeldib mängida?', tyyp: 'pildid', pildid: [['yksi', 'üksi'], ['koos', 'koos sõbraga'], ['ringis', 'suures ringis']] },
      { id: 'l4', t: 'Joonista, mida sa kõige meelsamini mängid.', tyyp: 'joonista' },
    ],
    kava: ['Kellega ja mida laps rühmas mängib? Kas ta algatab mänge ise?', 'Kuidas laps lahendab vaidlusi ja ootab oma järjekorda?'],
    kodus: ['Mängime koos lauamängu, kus tuleb oodata oma käiku', 'Kutsume külla ühe sõbra korraga', 'Laseme lapsel mängu juhtida'],
    krapsik: ['Tööleht „Bingo“ või „Mälumäng“ koos mängimiseks', 'Krapsiku äpp: Mängime koos (Poemäng, Leia paar)'],
  },
  {
    id: 'keel', nimi: 'Keel ja suhtlemine', varv: '#8E6CC0',
    vanem: [
      { id: 'v1', t: 'Mis keel(ed) on kodus kasutusel?', v: 1 },
      { id: 'v2', t: 'Kas laps räägib kodus meelsasti oma päevast?', valik: ['jah', 'vahel', 'harva'] },
      { id: 'v3', t: 'Kas laps saab aru, kui talle midagi selgitate, ja oskab ise oma soovi öelda?' },
      { id: 'v4', t: 'Kas loete kodus koos raamatuid? Milline on lapse lemmikraamat?', v: 1 },
      { id: 'v5', t: 'Kas teil on küsimusi lapse kõne või hääldamise kohta?' },
    ],
    laps: [
      { id: 'l1', t: 'Mis on sinu lemmikraamat või -muinasjutt?', tyyp: 'raagi', vanus: [3, 6], v: 1 },
      { id: 'l2', t: 'Kas sulle meeldib, kui sulle ette loetakse?', tyyp: 'naod', sildid: ['meeldib', 'vahel', 'ei meeldi'] },
      { id: 'l3', t: 'Joonista oma lemmikmuinasjutust pilt.', tyyp: 'joonista', vanus: [4, 6] },
    ],
    kava: ['Kuidas laps rühmas oma soove ja mõtteid väljendab?', 'Kas laps kuulab, kui teised räägivad, ja küsib ise küsimusi?'],
    kodus: ['Loeme iga päev koos raamatut ja räägime piltidest', 'Laseme lapsel jutustada, ilma vahele segamata', 'Mängime riime ja sõnamänge autos'],
    krapsik: ['Tööleht „Mis häälikuga algab?“ või „Mitu silpi?“', 'Krapsiku äpp: tähed ja häälikud'],
  },
  {
    id: 'oppimine', nimi: 'Õppimine ja huvid', varv: '#E0A63A',
    vanem: [
      { id: 'v1', t: 'Mille vastu tunneb laps praegu kõige rohkem huvi?' },
      { id: 'v2', t: 'Mis lapsel hästi välja tuleb ja mille üle ta on uhke?', v: 1 },
      { id: 'v3', t: 'Kuidas laps käitub, kui midagi kohe välja ei tule?', v: 1 },
      { id: 'v4', t: 'Kui kaua suudab laps tegeleda talle meeldiva tegevusega?', valik: ['alla 5 min', '5–15 min', 'üle 15 min'] },
      { id: 'v5', t: 'Mida tahaksite, et laps lasteaias rohkem prooviks või õpiks?' },
    ],
    laps: [
      { id: 'l1', t: 'Mida sa juba hästi oskad?', tyyp: 'pildid', pildid: [['pliiats', 'joonistada'], ['kaarid', 'lõigata'], ['klotsid', 'ehitada'], ['noot', 'laulda'], ['numbrid', 'loendada'], ['pall', 'palli visata']], v: 1 },
      { id: 'l2', t: 'Mida sa tahaksid veel õppida?', tyyp: 'raagi', vanus: [3, 6], v: 1 },
      { id: 'l3', t: 'Joonista, mida sa tahad õppida.', tyyp: 'joonista', vanus: [4, 6] },
    ],
    kava: ['Mis last rühmas huvitab? Mida ta ise algatab?', 'Kuidas laps reageerib, kui midagi ei õnnestu? Mis aitab teda?'],
    kodus: ['Kiidame pingutust, mitte ainult tulemust: „Sa proovisid mitu korda!“', 'Laseme lapsel ise lõpetada, ka kui see võtab kauem', 'Uurime koos, mis teda huvitab (raamatukogu, õues)'],
    krapsik: ['Töölehed „Loenda ja kirjuta“, „Jätka mustrit“', 'Krapsiku äpp: numbrid ja Õue!-ülesanded'],
  },
  {
    id: 'liikumine', nimi: 'Liikumine ja käeosavus', varv: '#5FA36A',
    vanem: [
      { id: 'v1', t: 'Kuidas lapsele meeldib liikuda (jooksmine, ronimine, rattasõit, pallimängud)?', v: 1 },
      { id: 'v2', t: 'Kas laps joonistab, lõikab või meisterdab kodus meelsasti?', v: 1 },
      { id: 'v3', t: 'Kumba kätt laps rohkem kasutab?', valik: ['paremat', 'vasakut', 'mõlemat', 'ei tea veel'], vanus: [3, 6] },
      { id: 'v4', t: 'Kas laps käib mõnes trennis või huviringis?' },
    ],
    laps: [
      { id: 'l1', t: 'Mida sulle õues teha meeldib?', tyyp: 'pildid', pildid: [['jalgratas', 'rattaga sõita'], ['pall', 'palli mängida'], ['redel', 'ronida'], ['amber', 'liivakastis'], ['kelk', 'kelgutada'], ['puu', 'jalutada']], v: 1 },
      { id: 'l2', t: 'Joonista ring, rist ja maja.', tyyp: 'joonista', vanus: [4, 6] },
    ],
    kava: ['Mida laps õues ja liikumistunnis meelsasti teeb?', 'Kuidas lapsel lähevad pliiats, käärid ja nööbid?'],
    kodus: ['Käime iga päev õues, ka vihmaga', 'Laseme lapsel lõigata, voolida ja nööpida', 'Joonistame koos kriidiga asfaldile'],
    krapsik: ['Töölehed „Juhata teele“, „Labürint“, „Pusle“', 'Krapsiku äpp: Õue!-ülesanded'],
  },
  {
    id: 'iseseisvus', nimi: 'Igapäevaoskused', varv: '#4FA3A0',
    vanem: [
      { id: 'v1', t: 'Mida laps juba ise teeb (riietub, sööb, peseb käsi, käib potil või tualetis)?', v: 1 },
      { id: 'v2', t: 'Kuidas laps sööb? Kas on toite, mida ta ei söö?' },
      { id: 'v3', t: 'Kuidas laps magab ja mis kell ta õhtul magama läheb?', v: 1 },
      { id: 'v4', t: 'Mida laps kodus aitab teha?' },
      { id: 'v5', t: 'Kui palju aega on laps päevas ekraani ees?', valik: ['alla 30 min', '30–60 min', '1–2 tundi', 'üle 2 tunni'] },
    ],
    laps: [
      { id: 'l1', t: 'Mida sa ise oskad?', tyyp: 'pildid', pildid: [['sokk', 'riidesse panna'], ['taldrik', 'süüa'], ['seep', 'käsi pesta'], ['hambahari', 'hambaid pesta'], ['kuu', 'magama jääda']], v: 1 },
      { id: 'l2', t: 'Mis sulle lasteaias süüa meeldib?', tyyp: 'raagi', vanus: [3, 6] },
    ],
    kava: ['Mida laps rühmas juba ise teeb? Kus vajab veel abi?', 'Kuidas lähevad söömine ja lõunauni?'],
    kodus: ['Laseme lapsel ise riidesse panna, ka kui see võtab kauem', 'Laps aitab katta lauda või sorteerida pesu', 'Ekraan enne magamaminekut kinni'],
    krapsik: ['Tööleht „Järjesta“ (mis tuleb enne, mis pärast)', 'Tööleht „Prügi sorteerimine“'],
  },
  {
    id: 'pere', nimi: 'Pere ja kodu', varv: '#C9728F',
    vanem: [
      { id: 'v1', t: 'Kes kuuluvad lapse perre ja kellega veedab ta kõige rohkem aega?', v: 1 },
      { id: 'v2', t: 'Mida teete perega koos vabal ajal?', v: 1 },
      { id: 'v3', t: 'Millised on teie pere jaoks tähtsad traditsioonid või tähtpäevad?' },
      { id: 'v4', t: 'Kuidas soovite lasteaiaga kõige meelsamini suhelda?', valik: ['ELIIS', 'telefon', 'e-kiri', 'hommikul või õhtul rääkides'] },
    ],
    laps: [
      { id: 'l1', t: 'Joonista oma pere.', tyyp: 'joonista', v: 1 },
      { id: 'l2', t: 'Mida sulle kodus teha meeldib?', tyyp: 'raagi', vanus: [3, 6] },
    ],
    kava: ['Mida pere soovib, et lasteaed lapse kohta teaks?', 'Kuidas me omavahel kõige paremini suhtleme?'],
    kodus: ['Teeme iga nädal ühe asja ainult koos lapsega', 'Räägime lapsele, mida pere tähtpäevadel teeb'],
    krapsik: ['Tööleht „Joonista ise“ (minu pere)'],
  },
  {
    id: 'kool', nimi: 'Kooliks valmisolek', varv: '#3E7CB1', vanus: [5, 6],
    vanem: [
      { id: 'v1', t: 'Kuidas laps kooli tulekust räägib?', v: 1 },
      { id: 'v2', t: 'Mis teie arvates on lapsel kooli minekuks juba olemas?' },
      { id: 'v3', t: 'Mille pärast kooliga seoses muretsete?', v: 1 },
      { id: 'v4', t: 'Kas laps tunneb huvi tähtede, numbrite või lugemise vastu?', valik: ['palju', 'veidi', 'veel mitte'] },
      { id: 'v5', t: 'Kas kool on juba valitud? Kas laps käib eelkoolis?' },
    ],
    laps: [
      { id: 'l1', t: 'Kuidas sa end tunned, kui mõtled koolile?', tyyp: 'naod', sildid: ['rõõmsalt', 'nii ja naa', 'ärevalt'], v: 1 },
      { id: 'l2', t: 'Mida sa koolis teha tahad?', tyyp: 'raagi', v: 1 },
      { id: 'l3', t: 'Kirjuta oma nimi.', tyyp: 'kirjuta', v: 1 },
      { id: 'l4', t: 'Joonista, milline on sinu kool.', tyyp: 'joonista' },
    ],
    kava: ['Millised oskused toetavad lapse kooliteed juba praegu?', 'Mida teeme veel enne kooli: lasteaias ja kodus?'],
    kodus: ['Käime koos kooli juures jalutamas', 'Laseme lapsel kirjutada poenimekirja ja kaarte', 'Räägime koolist rõõmsalt, mitte hirmutades'],
    krapsik: ['Töölehed „Kirjuta tähti“, „Liida“, „Mis kell on?“', 'Krapsiku äpp: tähed ja kooli tee'],
  },
  {
    id: 'soovid', nimi: 'Soovid ja ootused', varv: '#47766F',
    vanem: [
      { id: 'v1', t: 'Mis on teie jaoks sel aastal kõige tähtsam lapse arengus?', v: 1 },
      { id: 'v2', t: 'Millest soovite vestlusel kindlasti rääkida?', v: 1 },
      { id: 'v3', t: 'Mida võiks lasteaed teie arvates teha teisiti või rohkem?' },
    ],
    laps: [
      { id: 'l1', t: 'Mida sa tahaksid lasteaias rohkem teha?', tyyp: 'raagi', vanus: [3, 6] },
    ],
    kava: ['Mis on pere suurim soov sel aastal?'],
    kodus: [],
    krapsik: [],
  },
];

// Lehed. kellele: kes lehe saab.
const AV_LEHED = [
  { id: 'kutse', nimi: 'Kutse vestlusele', kellele: 'Vanemale', kirjeldus: 'Aeg, koht ja mida kaasa võtta. 2 kutset ühel A4-l.' },
  { id: 'vanem', nimi: 'Vanema eelküsimused', kellele: 'Vanemale', kirjeldus: 'Vanem täidab enne vestlust ja võtab kaasa.' },
  { id: 'laps', nimi: 'Lapse leht', kellele: 'Lapsele', kirjeldus: 'Laps vastab piltidega, õpetaja kirjutab lapse sõnad üles.' },
  { id: 'kava', nimi: 'Vestluse kava', kellele: 'Õpetajale', kirjeldus: 'Vestluse käik ja meelespea. Üks leht kõigile.' },
  { id: 'kokkulepe', nimi: 'Meie kokkulepped', kellele: 'Vanemale', kirjeldus: 'Täidate vestlusel koos. Mänguideed koju.' },
];

// Kiirvalikud.
const AV_EEL = [
  { id: 'aasta', nimi: 'Aastavestlus', kirjeldus: 'Tavaline vestlus kord aastas', lehed: ['kutse', 'vanem', 'laps', 'kava', 'kokkulepe'], plokid: ['heaolu', 'mang', 'oppimine', 'liikumine', 'soovid'] },
  { id: 'uus', nimi: 'Uus laps', kirjeldus: 'Esimene vestlus pärast sisseelamist', lehed: ['kutse', 'vanem', 'kava', 'kokkulepe'], plokid: ['heaolu', 'iseseisvus', 'pere', 'soovid'] },
  { id: 'kool', nimi: 'Enne kooli', kirjeldus: 'Viimane aasta lasteaias', lehed: ['kutse', 'vanem', 'laps', 'kava', 'kokkulepe'], plokid: ['heaolu', 'oppimine', 'kool', 'soovid'], min: 5, vanus: 6 },
  { id: 'lyhike', nimi: 'Lühike', kirjeldus: 'Üks leht vanemale ja kokkulepped', lehed: ['vanem', 'kokkulepe'], plokid: ['heaolu', 'mang', 'soovid'], lyhike: true },
];

const AV_NIPID = [
  'Alusta sellest, mis hästi läheb.',
  'Kuula rohkem, kui räägid.',
  'Kirjelda tegevust, mitte iseloomu.',
  'Ära võrdle teiste lastega.',
  'Lepi kokku 1–2 asja, mitte rohkem.',
  'Vestlus on konfidentsiaalne.',
];

// --- Kool, 1.–9. klass ----------------------------------------------------------
// vanus = klass + 6: 7–9 = 1.–3. klass, 10–12 = 4.–6. klass, 13–15 = 7.–9. klass.
// Õpilase küsimuse tyyp 'skaala': read = väited, õpilane märgib, kui palju see kehtib.
const AV_KOOL_PLOKID = [
  {
    id: 'kheaolu', nimi: 'Heaolu ja enesetunne', varv: '#E0795A',
    vanem: [
      { id: 'v1', t: 'Kuidas laps koolist räägib? Mida ta kodus koolipäeva kohta jutustab?', v: 1 },
      { id: 'v2', t: 'Kuidas laps hommikul kooli läheb?', valik: ['meelsasti', 'erinevalt', 'vastumeelselt'], v: 1 },
      { id: 'v3', t: 'Mis teeb lapse praegu rõõmsaks ja mis teeb talle muret?' },
      { id: 'v4', t: 'Kas lapsel jääb piisavalt aega magada ja puhata?', valik: ['jah', 'enamasti', 'ei'] },
      { id: 'v5', t: 'Kas on midagi lapse tervise või pere olukorra kohta, mida kool peaks teadma?' },
    ],
    laps: [
      { id: 'l1', t: 'Kuidas sa end koolis tunned?', tyyp: 'naod', sildid: ['hästi', 'nii ja naa', 'halvasti'], vanus: [7, 9], v: 1 },
      { id: 'l2', t: 'Kui palju see sinu kohta käib?', tyyp: 'skaala', v: 1, read: ['Mulle meeldib koolis käia.', 'Ma tunnen end klassis turvaliselt.', 'Ma tean, mida teha, kui olen pahane või kurb.'] },
      { id: 'l3', t: 'Mis teeb mind koolis rõõmsaks?', tyyp: 'raagi', v: 1 },
      { id: 'l4', t: 'Mis teeb mulle koolis muret?', tyyp: 'raagi', vanus: [10, 15] },
      { id: 'l5', t: 'Kuidas ma magan ja puhkan?', tyyp: 'skaala', vanus: [13, 15], read: ['Ma magan öösel piisavalt.', 'Mul jääb päeva jooksul aega puhata.'] },
    ],
    kava: ['Kuidas õpilane end koolis ja klassis tunneb? Too näide.', 'Mis aitab tal toime tulla, kui on raske?'],
    kodus: ['Räägime iga päev: mis oli täna hea, mis oli raske?', 'Hoiame kindlat une- ja ekraaniaja rütmi', 'Märkame ja kiidame pingutust'],
    krapsik: [],
  },
  {
    id: 'koppimine', nimi: 'Õppimine', varv: '#E0A63A',
    vanem: [
      { id: 'v1', t: 'Mis lapsel koolis hästi läheb ja mille üle ta on uhke?', v: 1 },
      { id: 'v2', t: 'Millega laps vajab praegu rohkem tuge?', v: 1 },
      { id: 'v3', t: 'Kuidas lähevad kodused ülesanded? Kes aitab ja kui kaua need aega võtavad?', v: 1 },
      { id: 'v4', t: 'Kuidas laps toime tuleb, kui midagi kohe välja ei tule?' },
      { id: 'v5', t: 'Kas laps loeb kodus ka oma lõbuks?', valik: ['palju', 'vahel', 'harva'] },
    ],
    laps: [
      { id: 'l1', t: 'Mida sulle koolis teha meeldib?', tyyp: 'pildid', vanus: [7, 9], v: 1, pildid: [['raamat', 'lugeda'], ['pliiats', 'kirjutada'], ['numbrid', 'arvutada'], ['noot', 'laulda'], ['pall', 'võimelda'], ['puu', 'õues õppida']] },
      { id: 'l2', t: 'Kui palju see sinu kohta käib?', tyyp: 'skaala', v: 1, read: ['Ma saan tunnis aru, mida õpime.', 'Ma julgen küsida, kui ma ei saa aru.', 'Ma teen kodused ülesanded ise ära.'] },
      { id: 'l3', t: 'Kuidas ma oma õppimist juhin?', tyyp: 'skaala', vanus: [13, 15], read: ['Ma planeerin oma aega ise.', 'Ma tean, kuidas ma kõige paremini õpin.', 'Ma ei jäta asju viimasele hetkele.'] },
      { id: 'l4', t: 'Mis aine mulle kõige rohkem meeldib ja miks?', tyyp: 'raagi', vanus: [10, 15], v: 1 },
      { id: 'l5', t: 'Milles ma tahan sel aastal paremaks saada?', tyyp: 'raagi', v: 1 },
    ],
    kava: ['Millised on õpilase tugevused õppimises? Too konkreetne näide.', 'Kus vajab ta tuge ja kes seda annab?'],
    kodus: ['Kodused ülesanded kindlal ajal ja rahulikus kohas', 'Küsime „Mida sa täna õppisid?“, mitte ainult „Mis hinde said?“', 'Loeme koos või kõrvuti 15 minutit päevas'],
    krapsik: [],
  },
  {
    id: 'ksuhted', nimi: 'Suhted ja koostöö', varv: '#5B9BD5',
    vanem: [
      { id: 'v1', t: 'Kellega laps sõbrustab, koolis ja väljaspool?', v: 1 },
      { id: 'v2', t: 'Kuidas laps saab läbi klassikaaslaste ja õpetajatega?', v: 1 },
      { id: 'v3', t: 'Kas laps on rääkinud tülidest, narrimisest või kiusamisest?' },
      { id: 'v4', t: 'Kuidas laps töötab koos teistega, näiteks rühmatöös?' },
    ],
    laps: [
      { id: 'l1', t: 'Kui palju see sinu kohta käib?', tyyp: 'skaala', v: 1, read: ['Mul on klassis sõber.', 'Mind võetakse mängu või rühmatöösse.', 'Kui keegi mind kiusab, tean, kellele öelda.'] },
      { id: 'l2', t: 'Kes on minu sõbrad?', tyyp: 'raagi', vanus: [7, 12] },
      { id: 'l3', t: 'Mida võiks meie klassis paremini teha?', tyyp: 'raagi', vanus: [10, 15] },
    ],
    kava: ['Kuidas õpilane klassis teistega läbi saab? Kas tal on sõber?', 'Kas on olnud tülisid või kiusamist? Mida on ette võetud?'],
    kodus: ['Kutsume sõbra külla või teeme midagi koos', 'Räägime, mida teha, kui keegi kiusab', 'Harjutame mänguga oma järjekorra ootamist ja kaotamist'],
    krapsik: [],
  },
  {
    id: 'kvaba', nimi: 'Vaba aeg ja huvid', varv: '#5FA36A',
    vanem: [
      { id: 'v1', t: 'Mida laps vabal ajal kõige meelsamini teeb?', v: 1 },
      { id: 'v2', t: 'Kas laps käib huviringis või trennis? Kas koormus on paras?', valik: ['liiga vähe', 'paras', 'liiga palju'], v: 1 },
      { id: 'v3', t: 'Kui palju aega on laps päevas ekraani ees?', valik: ['alla 1 tunni', '1–2 tundi', '2–4 tundi', 'üle 4 tunni'] },
    ],
    laps: [
      { id: 'l1', t: 'Joonista, mida sa vabal ajal teed.', tyyp: 'joonista', vanus: [7, 9] },
      { id: 'l2', t: 'Mida ma vabal ajal kõige meelsamini teen?', tyyp: 'raagi', vanus: [10, 15], v: 1 },
      { id: 'l3', t: 'Mis ringis või trennis ma käin? Mida tahaksin proovida?', tyyp: 'raagi', vanus: [7, 9], v: 1 },
      { id: 'l4', t: 'Kui palju see sinu kohta käib?', tyyp: 'skaala', vanus: [10, 15], read: ['Mul jääb aega sõpradele ja puhkamiseks.', 'Ma oskan ekraani ise kinni panna.'] },
    ],
    kava: ['Millised huvid õpilasel on? Kas koormus on paras?'],
    kodus: ['Leiame igal nädalal aega ühiseks tegevuseks', 'Lepime koos kokku ekraaniaja reeglid', 'Laseme lapsel proovida uut ringi või trenni'],
    krapsik: [],
  },
  {
    id: 'ktulevik', nimi: 'Tugevused ja tulevik', varv: '#8E6CC0', vanus: [10, 15],
    vanem: [
      { id: 'v1', t: 'Millised on lapse tugevused, millele ta saab toetuda?', v: 1 },
      { id: 'v2', t: 'Kuidas laps oma tulevikust räägib?' },
      { id: 'v3', t: 'Kas olete rääkinud edasiõppimisest pärast põhikooli?', vanus: [13, 15], v: 1 },
    ],
    laps: [
      { id: 'l1', t: 'Milles ma olen hea?', tyyp: 'raagi', v: 1 },
      { id: 'l2', t: 'Mida ma tahan sel aastal saavutada?', tyyp: 'raagi', v: 1 },
      { id: 'l3', t: 'Kus ma tahaksin pärast põhikooli õppida? Mis mind huvitab?', tyyp: 'raagi', vanus: [13, 15], v: 1 },
      { id: 'l4', t: 'Kelleks ma tahaksin saada?', tyyp: 'raagi', vanus: [10, 12] },
    ],
    kava: ['Millised tugevused õpilasel on ja kuidas neid kasutada?', 'Millised on tema plaanid edasiõppimiseks? Mida on vaja teha?'],
    kodus: ['Räägime ametitest ja sellest, mida pereliikmed tööl teevad', 'Käime koos lahtiste uste päeval või messil', 'Kiidame konkreetselt: „Sa oled hea selles, et …“'],
    krapsik: [],
  },
  {
    id: 'ksoovid', nimi: 'Soovid ja ootused', varv: '#47766F',
    vanem: [
      { id: 'v1', t: 'Mis on teie jaoks sel aastal lapse arengus kõige tähtsam?', v: 1 },
      { id: 'v2', t: 'Millest soovite vestlusel kindlasti rääkida?', v: 1 },
      { id: 'v3', t: 'Kuidas saaks kool teie last paremini toetada?' },
    ],
    laps: [
      { id: 'l1', t: 'Millest ma tahan vestlusel rääkida?', tyyp: 'raagi', vanus: [10, 15] },
      { id: 'l2', t: 'Mida ma soovin õpetajalt või koolilt?', tyyp: 'raagi' },
    ],
    kava: ['Mis on õpilase ja pere suurim soov sel aastal?'],
    kodus: [],
    krapsik: [],
  },
];

const AV_KOOL_EEL = [
  { id: 'kaasta', nimi: 'Aastavestlus', kirjeldus: 'Tavaline vestlus kord aastas', lehed: ['kutse', 'vanem', 'laps', 'kava', 'kokkulepe'], plokid: ['kheaolu', 'koppimine', 'ksuhted', 'kvaba', 'ksoovid'] },
  { id: 'kalgus', nimi: 'Kooli algus', kirjeldus: 'Esimene vestlus uues klassis', lehed: ['kutse', 'vanem', 'laps', 'kava', 'kokkulepe'], plokid: ['kheaolu', 'ksuhted', 'koppimine', 'ksoovid'] },
  { id: 'kedasi', nimi: 'Edasiõppimine', kirjeldus: '8.–9. klass: tugevused ja plaanid', lehed: ['kutse', 'vanem', 'laps', 'kava', 'kokkulepe'], plokid: ['kheaolu', 'koppimine', 'ktulevik', 'ksoovid'], min: 14, vanus: 15 },
  { id: 'klyhike', nimi: 'Lühike', kirjeldus: 'Õpilase leht ja eesmärgid', lehed: ['laps', 'kokkulepe'], plokid: ['kheaolu', 'koppimine', 'ksoovid'], lyhike: true },
];

const AV_KOOL_NIPID = [
  'Lase õpilasel rääkida esimesena.',
  'Alusta sellest, mis hästi läheb.',
  'Kirjelda tegevust, mitte iseloomu.',
  'Ära võrdle teiste õpilastega.',
  'Sõnasta eesmärgid koos ja konkreetselt.',
  'Vestlus on konfidentsiaalne.',
];
