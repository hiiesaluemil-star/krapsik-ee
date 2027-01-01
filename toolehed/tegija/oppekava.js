// Lasteaia töölehtede seos alushariduse riikliku õppekavaga.
// Allikas: Alushariduse riiklik õppekava, haridus- ja teadusministri 07.08.2025 määrus nr 33
// (RT I, 13.08.2025, 1), kehtib 01.09.2025. https://www.riigiteataja.ee/akt/113082025001
// Õppekava annab eeldatavad tulemused kahes punktis: kolmeaastane (üldoskused) ja
// kuue- kuni seitsmeaastane (üldoskused + kuus valdkonda). Tekstid on õppekavast sõna-sõnalt.
// Ainult eestikeelsel lehel (soome versioon seda faili ei laadi).

const ARK_ALLIKAS = 'Alushariduse riiklik õppekava (HTM määrus nr 33, RT I, 13.08.2025, 1)';
const ARK_LINK = 'https://www.riigiteataja.ee/akt/113082025001';

// Võti → [valdkond, viide, tekst]
const ARK_T = {
  // Kolmeaastane laps, üldoskused
  M3_1: ['Mänguoskused', '§ 12 lg 2 p 1', 'suudab väikeses grupis mängule keskenduda'],
  M3_5: ['Mänguoskused', '§ 12 lg 2 p 5', 'kutsub kaaslasi oma mänguga liituma ja ühineb teiste algatatud mänguga'],
  M3_7: ['Mänguoskused', '§ 12 lg 2 p 7', 'suudab järgida lihtsamaid mängureegleid'],
  T3_1: ['Tunnetus- ja õpioskused', '§ 13 lg 3 p 1', 'tunneb huvi maailma vastu ja uurib seda erinevate meeltega'],
  T3_2: ['Tunnetus- ja õpioskused', '§ 13 lg 3 p 2', 'suudab huvipakkuvale tegevusele vastavalt oma arengutasemele keskenduda'],
  T3_4: ['Tunnetus- ja õpioskused', '§ 13 lg 3 p 4', 'valdab eneseväljenduseks vajalikku sõnavara'],
  T3_7: ['Tunnetus- ja õpioskused', '§ 13 lg 3 p 7', 'oskab leida võrdluse alusel objektides ühiseid ja erinevaid tunnuseid'],
  T3_8: ['Tunnetus- ja õpioskused', '§ 13 lg 3 p 8', 'oskab objekte ühe tunnuse alusel rühmitada'],
  T3_9: ['Tunnetus- ja õpioskused', '§ 13 lg 3 p 9', 'suudab järgida lihtsat juhist'],
  T3_10: ['Tunnetus- ja õpioskused', '§ 13 lg 3 p 10', 'oskab detailidest lihtsa terviku kokku panna'],
  S3_1: ['Sotsiaalsed oskused', '§ 14 lg 2 p 1', 'oskab ennast ja teisi väliste tunnuste kaudu kirjeldada'],
  // Kuue- kuni seitsmeaastane laps, üldoskused
  M6_8: ['Mänguoskused', '§ 12 lg 3 p 8', 'järgib mängureegleid ning oskab tuttavate mängude reegleid teistele selgitada'],
  M6_9: ['Mänguoskused', '§ 12 lg 3 p 9', 'tunneb rõõmu võidust ja suudab hakkama saada kaotusega'],
  T6_1: ['Tunnetus- ja õpioskused', '§ 13 lg 4 p 1', 'suudab huvipakkuvale tegevusele keskenduda'],
  T6_3: ['Tunnetus- ja õpioskused', '§ 13 lg 4 p 3', 'suudab täita kahe-kolmeosalist igapäevast juhist või korraldust'],
  T6_5: ['Tunnetus- ja õpioskused', '§ 13 lg 4 p 5', 'oskab esemeid ja nähtusi erinevate tunnuste alusel rühmitada'],
  T6_6: ['Tunnetus- ja õpioskused', '§ 13 lg 4 p 6', 'saab aru lihtsamatest seostest, tajub esemeid, sündmusi ja nähtusi tervikuna'],
  T6_8: ['Tunnetus- ja õpioskused', '§ 13 lg 4 p 8', 'kasutab sobivaid vahendeid ja võtteid probleemilahenduseks'],
  S6_3: ['Sotsiaalsed oskused', '§ 14 lg 3 p 3', 'oskab kaaslastega arvestada ja teha koostööd ning osutab ja küsib vajadusel abi'],
  S6_6: ['Sotsiaalsed oskused', '§ 14 lg 3 p 6', 'mõistab, et inimesed võivad olla erinevad'],
  E6_3: ['Eneseregulatsiooni oskused', '§ 15 lg 3 p 3', 'suudab pingutust nõudva tööülesande kallal iseseisvalt ja grupis sihipäraselt tegutseda'],
  // Mina ja keskkond
  MK1: ['Mina ja keskkond', '§ 17 lg 2 p 1', 'oskab tutvustada ja kirjeldada iseennast, enda omadusi ning huvisid'],
  MK2: ['Mina ja keskkond', '§ 17 lg 2 p 2', 'oskab nimetada kehaosade nimetusi, teab nende vajalikkust ja mille poolest erinevad privaatsed kehaosad teistest'],
  MK3: ['Mina ja keskkond', '§ 17 lg 2 p 3', 'oskab kirjeldada oma kodu, perekonda ja peretraditsioone'],
  MK5: ['Mina ja keskkond', '§ 17 lg 2 p 5', 'oskab nimetada Eesti riiklikke sümboleid, rahva- ja kultuuritraditsioone ning olulisemaid kultuuritegelasi'],
  MK6: ['Mina ja keskkond', '§ 17 lg 2 p 6', 'saab aru, et inimesed on erinevad ning neil on erinevad vajadused ja kultuuritraditsioonid'],
  MK11: ['Mina ja keskkond', '§ 17 lg 2 p 11', 'märkab ja kirjeldab enda ja teiste tegevuse mõju keskkonnale ning käitub keskkonda säästvalt'],
  MK12: ['Mina ja keskkond', '§ 17 lg 2 p 12', 'tunneb oma kodukoha eripära ja oskab kirjeldada kodukoha loodust'],
  MK13: ['Mina ja keskkond', '§ 17 lg 2 p 13', 'oskab kirjeldada loodust ja inimeste tegevusi erinevates ajatsüklites'],
  MK14: ['Mina ja keskkond', '§ 17 lg 2 p 14', 'oskab kirjeldada loodusnähtusi ja selgitada ilmastikunähtuste sõltuvust aastaaegadest'],
  // Keel ja kõne
  KK2: ['Keel ja kõne', '§ 18 lg 2 p 2', 'saab aru kuuldu sisust ja suudab sellele sobivalt reageerida'],
  KK4: ['Keel ja kõne', '§ 18 lg 2 p 4', 'oskab jutustada pildi, kuuldud teksti või oma kogemuse alusel, anda edasi põhisisu ja olulised detailid'],
  KK6: ['Keel ja kõne', '§ 18 lg 2 p 6', 'valdab suhtlemiseks piisavat sõnavara ja suudab vajadusel ise sõnu moodustada'],
  KK8: ['Keel ja kõne', '§ 18 lg 2 p 8', 'tunneb tähti, suudab lugeda kokku 1–2-silbilisi sõnu'],
  KK9: ['Keel ja kõne', '§ 18 lg 2 p 9', 'oskab kirjutada 1–2-silbilisi lihtsamaid sõnu õigesti järjestatud ühekordsete joonistähtedega'],
  // Matemaatika
  MA1: ['Matemaatika', '§ 19 lg 2 p 1', 'oskab määrata esemete hulga ühiseid tunnuseid ja jaotada esemeid hulkadesse, arvestades samaaegselt kahte tunnust'],
  MA2: ['Matemaatika', '§ 19 lg 2 p 2', 'oskab võrrelda hulki, kasutades mõisteid rohkem, vähem, võrdselt'],
  MA3: ['Matemaatika', '§ 19 lg 2 p 3', 'oskab 12 piires loendamise teel kindlaks teha esemete arvu, teab arvude 1–12 järjestust, tunneb numbrimärke ning oskab neid kirjutada'],
  MA4: ['Matemaatika', '§ 19 lg 2 p 4', 'oskab liita ja lahutada viie piires ning tunneb märke +, –, ='],
  MA5: ['Matemaatika', '§ 19 lg 2 p 5', 'oskab koostada kahe esemete hulga järgi matemaatilisi jutukesi'],
  MA6: ['Matemaatika', '§ 19 lg 2 p 6', 'oskab järjestada kuni viite eset suuruse järgi (pikkus, laius, kõrgus jm)'],
  MA8: ['Matemaatika', '§ 19 lg 2 p 8', 'orienteerub ruumis, õuealal ja paberil ning oskab määrata eseme asukohta teise eseme suhtes'],
  MA9: ['Matemaatika', '§ 19 lg 2 p 9', 'oskab määrata kellaaega täistundides'],
  MA10: ['Matemaatika', '§ 19 lg 2 p 10', 'oskab nimetada nädalapäevi, kuid, aastaaegu õiges järjestuses'],
  MA14: ['Matemaatika', '§ 19 lg 2 p 14', 'tunneb ära ringi, kolmnurga, nelinurga, kera ja kuubi ning oskab neid kirjeldada'],
  MA15: ['Matemaatika', '§ 19 lg 2 p 15', 'märkab ümbritsevas keskkonnas mustreid, rütme ja kordusi, oskab neid loogiliselt jätkata ja luua'],
  // Kunst
  KU1: ['Kunst', '§ 20 lg 2 p 1', 'oskab leida ümbritseva vaatlemisel detaile, objekte ja nendevahelisi seoseid ning kujutab ümbritsevat vabalt valitud ja isikupärasel viisil'],
  KU2: ['Kunst', '§ 20 lg 2 p 2', 'oskab mitmekülgseid kunstitehnikaid, -materjale ja -vahendeid kasutades väljendada meeleolusid ja kujutlusvõimet'],
  KU3: ['Kunst', '§ 20 lg 2 p 3', 'kasutab erinevaid vahendeid ja võtteid ohutult ning sihipäraselt'],
};

// Tööleht → { y3: kolmeaastase üldoskused, y6: kuue- kuni seitsmeaastase tulemused }
const ARK = {
  varvipilt: { y3: ['T3_2'], y6: ['KU2', 'KU3'] },
  jooned: { y3: ['T3_2', 'T3_9'], y6: ['KU3', 'E6_3'] },
  kujundid: { y3: ['T3_7'], y6: ['MA14', 'KU3'] },
  ruudustik: { y6: ['MA8', 'T6_1'] },
  tapid: { y3: ['T3_9'], y6: ['MA3', 'KU3'] },
  peegel: { y6: ['MA8', 'KU3'] },
  numbrivarv: { y3: ['T3_9'], y6: ['MA3', 'KU3'] },
  joonista: { y3: ['T3_2'], y6: ['KU1', 'KU2'] },
  paarid: { y3: ['T3_7'], y6: ['T6_5'] },
  suurvaike: { y3: ['T3_7'], y6: ['MA6'] },
  erinev: { y3: ['T3_7'], y6: ['T6_5'] },
  hulk: { y3: ['T3_8'], y6: ['T6_5', 'MA1'] },
  kuselab: { y3: ['T3_1'], y6: ['T6_6', 'MK12'] },
  midasoob: { y3: ['T3_1'], y6: ['T6_6', 'MK12'] },
  vari: { y3: ['T3_7'], y6: ['T6_6'] },
  muster: { y3: ['T3_7'], y6: ['MA15'] },
  sudoku: { y3: ['T3_9'], y6: ['T6_8', 'T6_5'] },
  labyrint: { y3: ['T3_2'], y6: ['MA8', 'T6_8'] },
  loenda: { y3: ['T3_9'], y6: ['MA3'] },
  varvimitu: { y3: ['T3_9'], y6: ['MA3'] },
  numbrid: { y6: ['MA3'] },
  uhenda: { y6: ['MA3'] },
  vordle: { y6: ['MA2'] },
  liida: { y6: ['MA4', 'MA5'] },
  lahuta: { y6: ['MA4', 'MA5'] },
  arvumaja: { y6: ['MA4'] },
  arvuristik: { y6: ['MA4'] },
  kell: { y6: ['MA9'] },
  nimi: { y6: ['KK9', 'MK1'] },
  haalik: { y6: ['KK8'] },
  silbid: { y6: ['KK8'] },
  tahed: { y6: ['KK9', 'KK8'] },
  jaht: { y6: ['KK8'] },
  varvisona: { y6: ['KK9', 'KK8'] },
  sonad: { y6: ['KK9'] },
  taidasona: { y6: ['KK9', 'KK8'] },
  peidetud: { y6: ['KK8'] },
  rag: { y6: ['KK8'] },
  lugemine: { y6: ['KK8'] },
  riigid: { y3: ['T3_1'], y6: ['MK6', 'S6_6'] },
  malu: { y3: ['M3_7', 'M3_1'], y6: ['M6_8', 'M6_9'] },
  bingo: { y3: ['M3_7'], y6: ['M6_8', 'KK2'] },
  sort: { y3: ['T3_8'], y6: ['T6_5'] },
  sonakaardid: { y3: ['T3_4'], y6: ['KK6', 'KK8'] },
  pusle: { y3: ['T3_10'], y6: ['T6_6', 'KU3'] },
  kaart: { y3: ['T3_2'], y6: ['KU2', 'MK3'] },
  diplom: { y3: ['S3_1'], y6: ['MK1'] },
  plakat: { y3: ['T3_4'], y6: ['KK6'] },
  suurkaardid: { y3: ['T3_4'], y6: ['KK6', 'KK4'] },
  loom: { y3: ['T3_1'], y6: ['MK12'] },
  aastaajad: { y3: ['T3_1'], y6: ['MK14', 'MA10'] },
  ilmanadal: { y3: ['T3_1'], y6: ['MK14', 'MA10'] },
  jarjesta: { y3: ['T3_7'], y6: ['MK13', 'T6_6'] },
  prygi: { y3: ['T3_8'], y6: ['MK11', 'T6_5'] },
  keha: { y3: ['S3_1'], y6: ['MK2'] },
  meeled: { y3: ['T3_1'], y6: ['MK2', 'T6_6'] },
  mangukaardid: { y3: ['M3_7', 'M3_5'], y6: ['M6_8', 'S6_3'] },
};

/** Viited valitud vanusele: 2–3 a ja 3–4 a → kolmeaastane; 4–5 ja 5–6 → suund 6–7; 6–7 → 6–7. */
function arkViited(id, vanus) {
  const a = ARK[id];
  if (!a) return null;
  let voti = vanus <= 3 && a.y3 ? 'y3' : 'y6';
  const silt = voti === 'y3' ? 'Kolmeaastase lapse eeldatav üldoskus' : vanus === 6 ? 'Kuue- kuni seitsmeaastase lapse eeldatav tulemus' : 'Suund: kuue- kuni seitsmeaastase lapse eeldatav tulemus';
  return { silt, list: a[voti].map(k => ({ k, v: ARK_T[k][0], p: ARK_T[k][1], t: ARK_T[k][2] })) };
}

/** Lehe alla: eesmärgi tekst ja viide (asendab äpi reklaamirea). */
function arkJalus(o) {
  if (!o.lehtId || o.okLehel === false) return '';
  const r = arkViited(o.lehtId, o.vanus);
  if (!r || !r.list.length) return '';
  const e = r.list[0];
  let t = 'Eesmärk: ' + e.t.charAt(0).toUpperCase() + e.t.slice(1) + '.';
  const max = 78, read = [];
  while (t.length > max && read.length < 1) { const i = t.lastIndexOf(' ', max); read.push(t.slice(0, i)); t = t.slice(i + 1); }
  if (t.length > max) t = t.slice(0, max - 1) + '…';
  read.push(t);
  const viide = `Alushariduse riiklik õppekava ${e.p} · ${e.v}${/^Kolme/.test(r.silt) ? ' (3-aastane)' : /^Suund/.test(r.silt) ? ' (suund 6–7 a)' : ' (6–7 a)'}`;
  const y0 = read.length > 1 ? 281.6 : 283.2;
  return read.map((x, i) => tekst(x, 39, y0 + i * 3.1, 2.55, { color: INK })).join('') + tekst(viide, 39, y0 + read.length * 3.1 + 0.4, 2.1, { color: GREY });
}

let ARK_LAHTI = false;
/** Valitud lehtede eesmärgid menüüs. */
function arkPaneel(lehed, vanus) {
  const read = lehed.map(t => ({ t, r: arkViited(t.id, vanus) })).filter(x => x.r);
  if (!read.length) return '';
  const silt = vanus <= 3 ? 'kolmeaastase lapse eeldatavad üldoskused' : vanus === 6 ? 'kuue- kuni seitsmeaastase lapse eeldatavad tulemused' : 'suund kuue- kuni seitsmeaastase lapse eeldatavate tulemuste poole';
  return `<details class="ark"${ARK_LAHTI ? ' open' : ''} ontoggle="ARK_LAHTI = this.open"><summary>📘 Eesmärgid õppekava järgi <span>(${esc(silt)})</span></summary><ul>${read.map(({ t, r }) =>
    `<li><b>${t.ikoon} ${esc(t.nimi)}</b>${r.list.map(e => `<span class="e">${esc(e.t.charAt(0).toUpperCase() + e.t.slice(1))}. <i>${esc(e.v)}, ${esc(e.p)}</i></span>`).join('')}</li>`).join('')}</ul>
  <p>Allikas: <a href="${ARK_LINK}" target="_blank" rel="noopener">${esc(ARK_ALLIKAS)}</a>. Riiklik õppekava kirjeldab eeldatavad tulemused kolmeaastasele ja kuue- kuni seitsmeaastasele lapsele. Vahepealsete vanuste eesmärgid on iga lasteaia oma õppekavas. Seosed on koostaja tõlgendus.</p></details>`;
}

/** Eesmärgi järgi valimise rippmenüü: valdkonnad, iga eesmärgi juures lehtede arv. */
function arkValikud(sel) {
  const loend = {};
  for (const a of Object.values(ARK)) for (const k of [...(a.y3 || []), ...(a.y6 || [])]) loend[k] = (loend[k] || 0) + 1;
  const ryhmad = [['3-aastane laps: üldoskused', k => /^[MTSE]3_/.test(k)], ['6–7-aastane laps: üldoskused', k => /^[MTSE]6_/.test(k)],
    ['6–7 a: Mina ja keskkond', k => /^MK/.test(k)], ['6–7 a: Keel ja kõne', k => /^KK/.test(k)], ['6–7 a: Matemaatika', k => /^MA/.test(k)], ['6–7 a: Kunst', k => /^KU/.test(k)]];
  sel.innerHTML = '<option value="">🎯 Vali eesmärgi järgi (õppekava) …</option>' + ryhmad.map(([n, f]) =>
    `<optgroup label="${esc(n)}">${Object.keys(ARK_T).filter(k => f(k) && loend[k]).map(k => { const t = ARK_T[k][2]; return `<option value="${k}">${esc((t.length > 70 ? t.slice(0, 68) + '…' : t))} (${loend[k]})</option>`; }).join('')}</optgroup>`).join('');
}
const arkLehed = (k) => Object.keys(ARK).filter(id => [...(ARK[id].y3 || []), ...(ARK[id].y6 || [])].includes(k));
