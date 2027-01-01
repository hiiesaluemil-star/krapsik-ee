'use strict';
// Viited põhikooli riiklikule õppekavale (Vabariigi Valitsuse 6.01.2011 määrus nr 1).
// Tekstid on õppekava lisadest sõna-sõnalt (vajadusel lühendatud „…“-ga):
//   lisa 1 „Keel ja kirjandus“ (23.02.2023 määruse nr 18 sõnastuses)
//   lisa 4 „Loodusained“ (23.03.2023 määruse nr 18 sõnastuses)
//   lisa 5 „Matemaatika“ (13.06.2025 määruse nr 44 sõnastuses)
// I kooliaste = 1.–3. klass (õpitulemused 3. klassi lõpuks), II kooliaste = 4.–6. klass.

const OK_ALLIKAS = 'Põhikooli riiklik õppekava (VV 6.01.2011 määrus nr 1): lisa 1 „Keel ja kirjandus“ (2023), lisa 4 „Loodusained“ (2023), lisa 5 „Matemaatika“ (2025).';

const M1 = (osa, nr, t) => ({ v: `Matemaatika, I kooliaste, ${osa} ${nr}`, t });
const M2 = (osa, nr, t) => ({ v: `Matemaatika, II kooliaste, ${osa} ${nr}`, t });
const E1 = (nr, t) => ({ v: `Eesti keel, I kooliaste, õpitulemus ${nr}`, t });
const E2 = (osa, nr, t) => ({ v: `Eesti keel, II kooliaste, ${osa} ${nr}`, t });
const L1 = (nr, t) => ({ v: `Loodusõpetus, I kooliaste, õpitulemus ${nr}`, t });
const L2 = (nr, t) => ({ v: `Loodusõpetus, II kooliaste, õpitulemus ${nr}`, t });

const M_ARV7 = M1('arvutamine', 7, 'liidab ja lahutab peast arve 100 piires, kirjalikult 10 000 piires');
const M2_ARV8 = M2('arvutamine', 8, 'arvutab peast (liitmine ja lahutamine 1000 piires, korrutamine ja jagamine 100 piires) ja kirjalikult (liitmine ja lahutamine 10 000 piires, korrutamine ja jagamine 1000 piires) …');
const M2_PROB6 = M2('probleemide lahendamine', 6, 'lahendab mitmetehtelisi tekstülesandeid');
const E_KIRJ = E1(12, 'kirjutab õpitud keelendite ja keelereeglite piires õigesti ning loetava käekirjaga, vormistab kirjaliku töö korrektselt');
const E2_OIGE = E2('keeleteadlikkus', 5, 'järgib eesti õigekirja aluseid ja õpitud põhireegleid');

/** lehe id → { I: [viited], II: [viited], markus? } */
const OPPEKAVA = {
  tehted: { I: [M_ARV7], II: [M2_ARV8] },
  korrutamine: { I: [M1('arvutamine', 8, 'valdab korrutustabelit (korrutab ja jagab peast ühekohalise arvuga 100 piires)'), M1('arvutamine', 12, 'selgitab korrutamist liitmise kaudu ja jagamist kui korrutamise pöördtehet')], II: [M2_ARV8] },
  kirjalik: { I: [M_ARV7], II: [M2_ARV8] },
  kohad: { I: [M1('arvutamine', 6, 'esitab arvu üheliste, kümneliste, sajaliste ja tuhandeliste summana')], II: [M2('arvutamine', 2, 'kirjutab naturaalarve järkarvude summana')] },
  vordle: { I: [M1('arvutamine', 5, 'järjestab ja võrdleb naturaalarve 0–10 000')], II: [M2('arvutamine', 4, 'järjestab ja võrdleb naturaalarve (kuni miljonini), täisarve ning positiivseid ratsionaalarve …')] },
  arvurida: { I: [M1('arvutamine', 5, 'järjestab ja võrdleb naturaalarve 0–10 000'), M1('arvutamine', 2, 'loeb ja kirjutab naturaalarve 0–10 000')], II: [M2('arvutamine', 4, 'järjestab ja võrdleb naturaalarve (kuni miljonini), täisarve ning positiivseid ratsionaalarve …')] },
  kell: { I: [M1('mõõtmine', 3, 'tunneb kella ja kalendrit ning seostab neid teadmisi oma elu tegevuste ja sündmustega')], II: [M2('geomeetrilised kujundid ja mõõtmine', 2, 'teab ning teisendab pikkus-, pindala-, ruumala- ja ajaühikuid')] },
  raha: { I: [M1('mõõtmine', 10, 'liidab ja lahutab nimega arve'), M1('probleemide lahendamine', 4, 'analüüsib ja lahendab iseseisvalt eri tüüpi ühe- ja kahetehtelisi tekstülesandeid')], II: [M2_PROB6], markus: 'Raha ei ole õppekavas eraldi nimetatud; eurod ja sendid on siin nimega arvud.' },
  mootmine: { I: [M1('mõõtmine', 6, 'mõõdab lõigu pikkuse ja joonestab etteantud pikkusega lõigu'), M1('mõõtmine', 5, 'teisendab pikkus-, massi- ja ajaühikutega (valdavalt ainult naaberühikuid)')], II: [M2('geomeetrilised kujundid ja mõõtmine', 2, 'teab ning teisendab pikkus-, pindala-, ruumala- ja ajaühikuid')] },
  tekst: { I: [M1('probleemide lahendamine', 4, 'analüüsib ja lahendab iseseisvalt eri tüüpi ühe- ja kahetehtelisi tekstülesandeid')], II: [M2_PROB6] },
  varvi: { I: [M_ARV7], II: [M2_ARV8] },
  puramiid: { I: [M_ARV7, M1('probleemide lahendamine', 6, 'rakendab omandatud teadmisi ja oskusi uute tundmatute probleemülesannete lahendamisel')], II: [M2_ARV8] },
  murrud: { I: [M1('arvutamine', 13, 'selgitab murdude 1/2, 1/3, 1/4 ja 1/5 tähendust osana kujundist ja osana hulgast'), M1('arvutamine', 10, 'leiab 1/2, 1/3, 1/4 ja 1/5 arvust')], II: [M2('arvutamine', 6, 'kujutab joonisel harilikku murdu osana tervikust')] },
  jarjekord: { I: [M1('arvutamine', 9, 'määrab õige tehete järjekorra avaldises (sulud, korrutamine/jagamine, liitmine/lahutamine)')], II: [M2('arvutamine', 10, 'rakendab tehete järjekorda')] },
  ymbermoot: { I: [M1('mõõtmine', 7, 'mõõdab hulknurga külgede pikkused ja arvutab ümbermõõdu'), M1('mõõtmine', 8, 'arvutab murdjoone pikkuse')], II: [M1('mõõtmine', 7, 'mõõdab hulknurga külgede pikkused ja arvutab ümbermõõdu'), M2('geomeetrilised kujundid ja mõõtmine', 1, 'mõistab ja selgitab mõõtühikutevahelisi seoseid')], markus: '4. klassis on see I kooliastme õpitulemuse kordamine.' },
  taht: { I: [M1('arvutamine', 11, 'leiab võrdustes tähe arvväärtuse proovimise teel')], II: [M2('algebra', 3, 'leiab antud arvude seast võrrandi lahendi, lahendab lihtsamaid võrrandeid')] },
  lunk: { I: [E_KIRJ], II: [E2_OIGE] },
  segatud: { I: [E_KIRJ], II: [E2_OIGE] },
  abc: { I: [E1(16, 'rikastab lugemise kaudu oma sõnavara, kasutab sõnaraamatuid ja leiab sõnaartiklist vajalikku teavet')], II: [E2('keeleteadlikkus', 7, 'kasutab õigekirja kontrollimiseks ja tähenduste leidmiseks trüki- ja digisõnastikke, leiab sõnaartiklist vajaliku teabe')] },
  ragastik: { I: [E1(5, 'omandab lugemistehnilise vilumuse ja teadliku lugemisoskuse')], II: [E2_OIGE] },
  ristsona: { I: [E1(16, 'rikastab lugemise kaudu oma sõnavara, kasutab sõnaraamatuid ja leiab sõnaartiklist vajalikku teavet'), E_KIRJ], II: [E2_OIGE] },
  haalikud: { I: [E1(4, 'eristab helisid, hääli ja häälikuid'), E_KIRJ], II: [E2('keeleteadlikkus', 3, 'kirjeldab eesti keele häälikusüsteemi, eristab sõnaliikide tüüpjuhte ning põhilisi käänd- ja pöördsõna vorme')] },
  vooluring: { I: [L1(3, 'teeb oletusi tuttavate materjalide omaduste ning kehade käitumise kohta, teeb oletuste kontrollimiseks õpetaja juhendamisel katseid ning katsete põhjal lihtsaid järeldusi …')], II: [L2(23, 'võrdleb igapäevaelus kasutatavate materjalide omadusi ning seostab need kasutusaladega'), L2(4, '… kasutab katseid tehes turvalisi töövõtteid')], markus: 'Vooluringi osad on õppekavas füüsikas (III kooliaste, elektriõpetus 4). Siin on see lisateema.' },
  loomad: { I: [L1(11, 'eristab selgroogseid (kala, kahepaikne, roomaja, lind ja imetaja) ning selgrootuid (putukad ja ämblikud) organisme')], II: [L2(15, 'selgitab keskkonnatingimuste mõju elusorganismidele (sh inimesele); iseloomustab taimede ja loomade kohastumusi')] },
  toiduahel: { I: [L1(13, 'toob näiteid organismide seoste kohta looduses ning koostab lihtsamaid toiduahelaid')], II: [L2(17, 'koostab koosluste kohta toiduahelaid ja toiduvõrke; selgitab toitumissuhteid ökosüsteemides (tootjad, tarbijad ja lagundajad)')] },
};

/** Lehe õppekava viited selle klassi jaoks. */
function okViited(id, klass) {
  const x = OPPEKAVA[id];
  if (!x) return null;
  const aste = klass <= 3 ? 'I' : 'II';
  return { list: x[aste] || x.I, markus: x.markus || '' };
}
