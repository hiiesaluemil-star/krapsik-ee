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
  { id: 'kool', nimi: 'Enne kooli', kirjeldus: 'Viimane aasta lasteaias', lehed: ['kutse', 'vanem', 'laps', 'kava', 'kokkulepe'], plokid: ['heaolu', 'oppimine', 'kool', 'soovid'], vanus: 6 },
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
