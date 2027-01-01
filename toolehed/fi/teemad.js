// Krapsikin tehtäväpaperit: suomalaiset juhlapäivät ja teemat.
// Teema tuo tehtäviin omat kuvat, onnittelukorttiin tervehdyksen ja piirustustehtävään aiheen.

// Liikkuvat pyhät: pääsiäinen (Gaussin kaava), laskiainen 47 päivää ennen.
function lihavotted(a) {
  const b = a % 19, c = Math.floor(a / 100), d = a % 100, e = Math.floor(c / 4), f = c % 4;
  const g = Math.floor((8 * c + 13) / 25), h = (19 * b + c - e - g + 15) % 30;
  const i = Math.floor(d / 4), k = d % 4, l = (32 + 2 * f + 2 * i - h - k) % 7;
  const m = Math.floor((b + 11 * h + 19 * l) / 433);
  const kuu = Math.floor((h + l - 7 * m + 90) / 25), paev = (h + l - 7 * m + 33 * kuu + 19) % 32;
  return new Date(a, kuu - 1, paev);
}
// Kuukauden toinen sunnuntai (isänpäivä, äitienpäivä).
function teinePyhapaev(a, kuu) {
  const d = new Date(a, kuu - 1, 1);
  const esimene = 1 + ((7 - d.getDay()) % 7);
  return new Date(a, kuu - 1, esimene + 7);
}
/** Ensimmäinen viikonpäivä [vp] (0 = su, 6 = la) päivästä p.k. alkaen. */
function ekaPaiva(a, kuu, p, vp) {
  const d = new Date(a, kuu - 1, p);
  return new Date(a, kuu - 1, p + ((vp - d.getDay() + 7) % 7));
}
const kp = (p, k) => (a) => new Date(a, k - 1, p);

const TEEMAD = [
  // --- Juhlapäivät (toimintavuoden järjestyksessä) ---
  { id: 'koulunalku', nimi: 'Syksyn alku', lyhi: 'Uusi toimintavuosi', ikoon: '🎒', liik: 'paev', kuupaev: kp(10, 8), sildid: 'koulu eskari päiväkoti elokuu',
    pildid: ['koolikott', 'pliiats', 'raamat', 'kell', 'oun', 'pall', 'tool', 'lill'], tervitus: 'HYVÄÄ SYKSYN ALKUA!',
    joonista: ['Piirrä, mitä teit kesällä.', 'Piirrä oma ryhmäsi.', 'Piirrä, mitä haluat oppia tänä vuonna.'] },
  { id: 'mihklipaev', nimi: 'Sadonkorjuu ja mikkelinpäivä', lyhi: 'Sadonkorjuu', ikoon: '🍎', liik: 'paev', kuupaev: kp(29, 9), sildid: 'sato syksy mikkeli',
    pildid: ['oun', 'porgand', 'kapsas', 'kartul', 'korvits', 'leib', 'seen', 'lammas', 'leht', 'kabi', 'rukis', 'jahu'], lehed: ['jarjesta'], tervitus: 'HYVÄÄ SADONKORJUUTA!',
    joonista: ['Piirrä, mitä puutarhassa kasvaa.', 'Piirrä lempivihanneksesi.'] },
  { id: 'opetajad', nimi: 'Opettajien päivä', ikoon: '🍎', liik: 'paev', kuupaev: kp(5, 10), sildid: 'opettaja kasvattaja',
    pildid: ['raamat', 'pliiats', 'koolikott', 'kell', 'lill', 'tulp', 'kiri', 'syda'], tervitus: 'KIITOS, OPETTAJA!',
    joonista: ['Piirrä opettajasi.', 'Piirrä, mistä pidät päiväkodissa eniten.'] },
  { id: 'kekri', nimi: 'Kekri', ikoon: '🎃', liik: 'paev', kuupaev: kp(1, 11), sildid: 'sadonkorjuujuhla naamio syksy',
    pildid: ['korvits', 'mask', 'kuunal', 'oun', 'kartul', 'leib', 'lammas', 'leht', 'kuu'], tervitus: 'HYVÄÄ KEKRIÄ!',
    joonista: ['Piirrä itsellesi kekrinaamio.', 'Piirrä kekrijuhla.'] },
  { id: 'hingedepaev', nimi: 'Pyhäinpäivä', ikoon: '🕯️', liik: 'paev', kuupaev: (a) => ekaPaiva(a, 10, 31, 6), sildid: 'kynttilä muisto',
    pildid: ['kuunal', 'kuu', 'taht', 'leht', 'puu', 'oks', 'pilv'],
    joonista: ['Piirrä hiljainen syysilta.'] },
  { id: 'isadepaev', nimi: 'Isänpäivä', ikoon: '👔', liik: 'paev', kuupaev: (a) => teinePyhapaev(a, 11), sildid: 'isä iskä',
    pildid: ['lips', 'haamer', 'auto', 'syda', 'kink', 'kiri', 'jalgratas', 'kala', 'tool', 'pall'], tervitus: 'HYVÄÄ ISÄNPÄIVÄÄ!',
    joonista: ['Piirrä isäsi.', 'Piirrä, mitä teet isän kanssa.', 'Piirrä isälle lahja.'] },
  { id: 'lastekaitse', nimi: 'Lapsen oikeuksien päivä', ikoon: '🎈', liik: 'paev', kuupaev: kp(20, 11), sildid: 'lapsi oikeudet leikki',
    pildid: ['pall', 'ohupall', 'syda', 'paike', 'vikerkaar', 'roomus', 'tort', 'liblikas', 'maja', 'raamat'], tervitus: 'JOKAINEN LAPSI ON TÄRKEÄ!',
    joonista: ['Piirrä, mikä tekee sinut iloiseksi.', 'Piirrä lempileikkisi.'] },
  { id: 'advent', nimi: 'Adventti', ikoon: '🕯️', liik: 'paev', kuupaev: (a) => ekaPaiva(a, 11, 27, 0), sildid: 'adventtiaika odotus',
    pildid: ['kuunal', 'kuusk', 'taht', 'kink', 'piparkook', 'kell', 'lumehelves', 'kindas'], tervitus: 'IHANAA ADVENTTIAIKAA!',
    joonista: ['Piirrä, mitä teet joulua odottaessa.'] },
  { id: 'itsenaisyys', nimi: 'Itsenäisyyspäivä', lyhi: 'Suomen syntymäpäivä', ikoon: '🇫🇮', liik: 'paev', kuupaev: kp(6, 12), sildid: 'suomi isänmaa lippu 6. joulukuuta kynttilä',
    pildid: ['lipp', 'kuunal', 'syda', 'tort', 'maja', 'kuusk', 'lind', 'kannel', 'raamat', 'kiri', 'taht', 'maikelluke'], tervitus: 'HYVÄÄ SYNTYMÄPÄIVÄÄ, SUOMI!',
    joonista: ['Piirrä Suomen lippu.', 'Piirrä kotipaikkasi.', 'Piirrä kaksi kynttilää ikkunalle.'] },
  { id: 'joulud', nimi: 'Joulu', ikoon: '🎄', liik: 'paev', kuupaev: kp(24, 12), sildid: 'joulupukki tonttu kuusi',
    pildid: ['kuusk', 'kink', 'piparkook', 'kuunal', 'komm', 'taht', 'lumememm', 'kelk', 'kindas', 'myts', 'lumehelves', 'kell'], tervitus: 'HYVÄÄ JOULUA!',
    joonista: ['Piirrä joulukuusesi.', 'Piirrä joulupukki.', 'Piirrä, mitä toivot jouluksi.'] },
  { id: 'uusaasta', nimi: 'Uusi vuosi', ikoon: '🎆', liik: 'paev', kuupaev: kp(1, 1), sildid: 'vuodenvaihde ilotulitus',
    pildid: ['kell', 'taht', 'ohupall', 'kink', 'tort', 'kuu', 'lumehelves', 'kuunal'], tervitus: 'HYVÄÄ UUTTA VUOTTA!',
    joonista: ['Piirrä ilotulitus.', 'Piirrä, mitä haluat tehdä uutena vuonna.'] },
  { id: 'vastlapaev', nimi: 'Laskiainen', ikoon: '🛷', liik: 'paev', kuupaev: (a) => new Date(lihavotted(a).getTime() - 47 * 864e5), sildid: 'mäenlasku pulkka laskiaispulla',
    pildid: ['kelk', 'kukkel', 'lumememm', 'kindas', 'myts', 'saabas', 'lumehelves', 'sokk'], tervitus: 'HYVÄÄ LASKIAISTA!',
    joonista: ['Piirrä, miten lasket mäkeä.', 'Piirrä laskiaispulla.'] },
  { id: 'sobrapaev', nimi: 'Ystävänpäivä', ikoon: '💌', liik: 'paev', kuupaev: kp(14, 2), sildid: 'ystävä ystävyys',
    pildid: ['syda', 'kiri', 'kink', 'lill', 'tulp', 'ohupall', 'tort', 'komm', 'roomus'], tervitus: 'HYVÄÄ YSTÄVÄNPÄIVÄÄ!',
    joonista: ['Piirrä ystäväsi.', 'Piirrä, mitä teet ystäväsi kanssa.'] },
  { id: 'kalevala', nimi: 'Kalevalan päivä', lyhi: 'Kalevala', ikoon: '📜', liik: 'paev', kuupaev: kp(28, 2), sildid: 'suomalaisen kulttuurin päivä kantele satu',
    pildid: ['kannel', 'raamat', 'lipp', 'lind', 'tamm', 'kuusk', 'kala', 'kuu', 'taht', 'paike'], tervitus: 'HYVÄÄ KALEVALAN PÄIVÄÄ!',
    joonista: ['Piirrä kantele.', 'Piirrä oma satuhahmosi.'] },
  { id: 'emakeel', nimi: 'Suomen kielen päivä', ikoon: '📖', liik: 'paev', kuupaev: kp(9, 4), sildid: 'suomen kieli kirja agricola',
    pildid: ['raamat', 'pliiats', 'kiri', 'taht', 'maja', 'oun', 'kass', 'lind'], tervitus: 'HYVÄÄ SUOMEN KIELEN PÄIVÄÄ!',
    joonista: ['Piirrä lempikirjasi.', 'Piirrä sana, josta pidät.'] },
  { id: 'lihavotted', nimi: 'Pääsiäinen', ikoon: '🐣', liik: 'paev', kuupaev: lihavotted, sildid: 'munat tipu pupu virpominen kevät',
    pildid: ['muna', 'tibu', 'janes', 'urb', 'kana', 'lill', 'tulp', 'liblikas'], lehed: ['jarjesta'], tervitus: 'HYVÄÄ PÄÄSIÄISTÄ!',
    joonista: ['Piirrä ja koristele pääsiäismuna.', 'Piirrä pääsiäispupu.', 'Piirrä virpovarpu.'] },
  { id: 'vappu', nimi: 'Vappu', ikoon: '🎈', liik: 'paev', kuupaev: kp(1, 5), sildid: 'ilmapallo kevät juhla',
    pildid: ['ohupall', 'mask', 'lill', 'paike', 'pall', 'tort', 'roomus', 'vikerkaar'], tervitus: 'HAUSKAA VAPPUA!',
    joonista: ['Piirrä vappupallo.', 'Piirrä vappujuhla.'] },
  { id: 'emadepaev', nimi: 'Äitienpäivä', ikoon: '🌷', liik: 'paev', kuupaev: (a) => teinePyhapaev(a, 5), sildid: 'äiti äiskä',
    pildid: ['tulp', 'lill', 'syda', 'kiri', 'kink', 'tort', 'liblikas', 'roomus'], tervitus: 'HYVÄÄ ÄITIENPÄIVÄÄ!',
    joonista: ['Piirrä äitisi.', 'Piirrä, mitä teet äidin kanssa.', 'Piirrä äidille kukka.'] },
  { id: 'jaanipaev', nimi: 'Juhannus', ikoon: '🔥', liik: 'paev', kuupaev: (a) => ekaPaiva(a, 6, 20, 6), sildid: 'kokko kesä koivu',
    pildid: ['loke', 'lill', 'kask', 'paike', 'konn', 'liblikas', 'laev', 'kala'], tervitus: 'HYVÄÄ JUHANNUSTA!',
    joonista: ['Piirrä juhannuskokko.', 'Piirrä kesäinen järvi.'] },
  { id: 'synnipaev', nimi: 'Syntymäpäivä', ikoon: '🎂', liik: 'paev', sildid: 'juhla onnittelu synttärit',
    pildid: ['tort', 'kink', 'ohupall', 'kuunal', 'komm', 'roomus', 'jaatis', 'pall'], tervitus: 'PALJON ONNEA!',
    joonista: ['Piirrä syntymäpäiväkakkusi.', 'Piirrä syntymäpäiväjuhlat.'] },

  // --- Teemat (varhaiskasvatussuunnitelman oppimisen alueet) ---
  { id: 'mina', nimi: 'Minä ja perheeni', lyhi: 'Perheeni', ikoon: '👨‍👩‍👧', liik: 'teema', ryhm: 'Minä ja koti', sildid: 'perhe',
    pildid: ['maja', 'syda', 'roomus', 'tool', 'kell', 'uks', 'tort', 'kass', 'koer'], lehed: ['keha'], joonista: ['Piirrä perheesi.', 'Piirrä itsesi.'] },
  { id: 'kodu', nimi: 'Koti', ikoon: '🏠', liik: 'teema', ryhm: 'Minä ja koti', sildid: 'talo huone huonekalut',
    pildid: ['maja', 'uks', 'tool', 'kell', 'amber', 'redel', 'haamer', 'kass'], joonista: ['Piirrä kotisi.', 'Piirrä huoneesi.'] },
  { id: 'tunded', nimi: 'Tunteet', ikoon: '😊', liik: 'teema', ryhm: 'Minä ja koti', sildid: 'tunnetaidot ilo suru',
    pildid: ['roomus', 'kurb', 'vihane', 'yllatunud', 'syda'], lehed: ['mangukaardid'], joonista: ['Piirrä, mikä tekee sinut iloiseksi.', 'Piirrä, miltä näytät, kun olet surullinen.'] },
  { id: 'tervis', nimi: 'Terveys ja hygienia', lyhi: 'Terveys', ikoon: '🪥', liik: 'teema', ryhm: 'Minä ja koti', sildid: 'hampaat peseminen terveellinen ruoka',
    pildid: ['hambahari', 'hammas', 'seep', 'piisk', 'oun', 'porgand', 'kurk', 'tomat', 'silm', 'korv', 'nina', 'suu', 'kasi', 'arst'], lehed: ['keha', 'meeled'], joonista: ['Piirrä, miten peset hampaat.', 'Piirrä terveellistä ruokaa.'] },
  { id: 'keha', nimi: 'Kehoni ja aistit', lyhi: 'Kehoni', ikoon: '🖐️', liik: 'teema', ryhm: 'Minä ja koti', sildid: 'kehonosat aistit silmä korva nenä käsi jalka',
    pildid: ['silm', 'korv', 'nina', 'suu', 'kasi', 'jalg', 'hammas', 'hambahari', 'seep'], lehed: ['keha', 'meeled'], joonista: ['Piirrä itsesi.', 'Piirrä, mitä osaat tehdä käsilläsi.'] },
  { id: 'paasteamet', nimi: 'Pelastuslaitos ja paloturvallisuus', lyhi: 'Pelastuslaitos', tervitus: 'KIITOS, PELASTAJAT!', ikoon: '🚒', liik: 'teema', ryhm: 'Turvallisuus', sildid: 'palokunta palomies 112 tulipalo',
    pildid: ['paasteauto', 'kustuti', 'tuli', 'telefon', 'kiiver', 'redel', 'loke', 'kuunal', 'paastja'], lehed: ['mangukaardid'], joonista: ['Piirrä palomies.', 'Piirrä paloauto.'] },
  { id: 'liiklus', nimi: 'Liikenne', ikoon: '🚦', liik: 'teema', ryhm: 'Turvallisuus', sildid: 'liikennevalo heijastin suojatie turvallisuus',
    pildid: ['foor', 'auto', 'buss', 'jalgratas', 'helkur', 'kiiver', 'rong', 'politseinik'], lehed: ['mangukaardid'], joonista: ['Piirrä, miten ylität kadun.', 'Piirrä heijastin takkiisi.'] },
  { id: 'aastaajad', nimi: 'Vuodenajat', ikoon: '🍂', liik: 'teema', ryhm: 'Luonto', sildid: 'kevät kesä syksy talvi',
    pildid: ['lill', 'paike', 'leht', 'lumehelves', 'tulp', 'jaatis', 'lumememm', 'vihmavari', 'saabas', 'voilill', 'kukeseen'], lehed: ['aastaajad', 'ilmanadal', 'jarjesta'], joonista: ['Piirrä lempivuodenaikasi.'] },
  { id: 'sugis', nimi: 'Syksy', ikoon: '🍁', liik: 'teema', ryhm: 'Luonto', sildid: 'lehdet sienet',
    pildid: ['leht', 'seen', 'kabi', 'oun', 'korvits', 'vihmavari', 'saabas', 'siil', 'vihm', 'kukeseen', 'puravik', 'riisikas', 'orav', 'vaher', 'pihlakas'], lehed: ['aastaajad', 'loom'], joonista: ['Piirrä syksyinen puu.', 'Piirrä sienimetsä.'] },
  { id: 'talv', nimi: 'Talvi', ikoon: '❄️', liik: 'teema', ryhm: 'Luonto', sildid: 'lumi pakkanen',
    pildid: ['lumememm', 'kelk', 'kindas', 'myts', 'lumehelves', 'kuusk', 'saabas', 'sokk'], lehed: ['aastaajad', 'jarjesta', 'ilmanadal'], joonista: ['Piirrä lumiukko.', 'Piirrä, mitä teet talvella ulkona.'] },
  { id: 'kevad', nimi: 'Kevät', ikoon: '🌷', liik: 'teema', ryhm: 'Luonto', sildid: 'kukat linnut',
    pildid: ['tulp', 'liblikas', 'tibu', 'urb', 'lind', 'lill', 'vihmavari', 'konn', 'mesilane', 'sinilill', 'ulane', 'seeme', 'idu', 'kulles', 'rovik'], lehed: ['jarjesta', 'aastaajad', 'ilmanadal'], joonista: ['Piirrä keväinen puutarha.'] },
  { id: 'suvi', nimi: 'Kesä', ikoon: '☀️', liik: 'teema', ryhm: 'Luonto', sildid: 'aurinko loma',
    pildid: ['paike', 'jaatis', 'lill', 'maasikas', 'liblikas', 'pall', 'kala', 'laev', 'mustikas', 'voilill', 'kullerkupp', 'rohutirts'], lehed: ['aastaajad'], joonista: ['Piirrä, mitä teet kesällä.'] },
  { id: 'ilm', nimi: 'Sää', ikoon: '🌦️', liik: 'teema', ryhm: 'Luonto', sildid: 'sade aurinko pilvi lumi tuuli',
    pildid: ['paike', 'pilv', 'vihm', 'valk', 'vihmavari', 'vikerkaar', 'lumehelves', 'piisk', 'saabas', 'tuul', 'poolpilv', 'aike'], lehed: ['ilmanadal', 'aastaajad'], joonista: ['Piirrä, millainen sää tänään on.'] },
  { id: 'mets', nimi: 'Metsä ja metsän eläimet', lyhi: 'Metsän eläimet', ikoon: '🦔', liik: 'teema', ryhm: 'Luonto', sildid: 'eläimet karhu jänis kettu siili',
    pildid: ['janes', 'karu', 'rebane', 'siil', 'seen', 'kabi', 'kuusk', 'puu', 'tamm', 'mustikas', 'lind', 'koobas', 'urg', 'orav', 'poder', 'hunt', 'ilves', 'kukeseen', 'puravik', 'kask', 'mand'], lehed: ['loom', 'kuselab', 'midasoob'], joonista: ['Piirrä metsän eläin.', 'Piirrä metsä.'] },
  { id: 'koduloomad', nimi: 'Kotieläimet', ikoon: '🐄', liik: 'teema', ryhm: 'Luonto', sildid: 'maatila lemmikki',
    pildid: ['kass', 'koer', 'lehm', 'siga', 'lammas', 'kana', 'tibu', 'hiir', 'laut', 'kuut', 'hein'], lehed: ['loom', 'kuselab', 'midasoob'], joonista: ['Piirrä lemmikkieläimesi.', 'Piirrä maatila.'] },
  { id: 'linnud', nimi: 'Linnut', ikoon: '🐦', liik: 'teema', ryhm: 'Luonto', sildid: 'pesä muna',
    pildid: ['lind', 'pesa', 'kana', 'tibu', 'muna', 'puu', 'oks', 'pilv'], lehed: ['loom', 'kuselab', 'jarjesta'], joonista: ['Piirrä lintu ja sen pesä.'] },
  { id: 'putukad', nimi: 'Hyönteiset', ikoon: '🐞', liik: 'teema', ryhm: 'Luonto', sildid: 'mehiläinen perhonen leppäkerttu ötökät',
    pildid: ['liblikas', 'mesilane', 'lepatriinu', 'amblik', 'uss', 'lill', 'leht', 'taru', 'vork', 'sipelgas', 'rohutirts', 'rovik', 'nukk'], lehed: ['loom', 'kuselab', 'jarjesta'], joonista: ['Piirrä ötökkä.'] },
  { id: 'taimed', nimi: 'Kukat ja kasvit', lyhi: 'Kasvit', ikoon: '🌼', liik: 'teema', ryhm: 'Luonto', sildid: 'kukka kasvi siemen kasvaminen sinivuokko valkovuokko voikukka',
    pildid: ['sinilill', 'ulane', 'voilill', 'kullerkupp', 'maikelluke', 'tulp', 'rukkilill', 'lill', 'seeme', 'idu'], lehed: ['jarjesta', 'aastaajad'], joonista: ['Piirrä lempikukkasi.', 'Piirrä, miten siemenestä kasvaa kasvi.'] },
  { id: 'vesi', nimi: 'Meri ja vesi', ikoon: '🌊', liik: 'teema', ryhm: 'Luonto', sildid: 'kala laiva ranta järvi',
    pildid: ['kala', 'krabi', 'meritaht', 'laev', 'konn', 'piisk', 'vihm', 'haug', 'ahven', 'lest', 'raim', 'kulles'], lehed: ['loom', 'jarjesta'], joonista: ['Piirrä, kuka asuu meressä.'] },
  { id: 'keskkond', nimi: 'Ympäristö ja jätteet', lyhi: 'Ympäristö', ikoon: '♻️', liik: 'teema', ryhm: 'Luonto', sildid: 'lajittelu kierrätys luonnonsuojelu',
    pildid: ['prygikast', 'pudel', 'leht', 'puu', 'piisk', 'oun', 'paike', 'purk', 'piimapakk', 'ajaleht', 'karp', 'ounasyda', 'banaanikoor', 'munakoor', 'klaaspurk', 'klaaspudel'], lehed: ['prygi', 'sort'], joonista: ['Piirrä puhdas luonto.'] },
  { id: 'aed', nimi: 'Puutarha ja vihannekset', lyhi: 'Vihannekset', ikoon: '🥕', liik: 'teema', ryhm: 'Ruoka', sildid: 'kasvimaa sato',
    pildid: ['porgand', 'kartul', 'tomat', 'kurk', 'kapsas', 'korvits', 'amber'], lehed: ['jarjesta'], joonista: ['Piirrä oma kasvimaasi.'] },
  { id: 'puuviljad', nimi: 'Hedelmät ja marjat', lyhi: 'Hedelmät', ikoon: '🍓', liik: 'teema', ryhm: 'Ruoka', sildid: 'omena mansikka mustikka',
    pildid: ['oun', 'pirn', 'banaan', 'kirss', 'ploom', 'viinamari', 'maasikas', 'mustikas'], joonista: ['Piirrä hedelmäkori.'] },
  { id: 'toit', nimi: 'Ruoka', ikoon: '🍞', liik: 'teema', ryhm: 'Ruoka', sildid: 'ateria leipä',
    pildid: ['leib', 'muna', 'tort', 'kukkel', 'jaatis', 'oun', 'porgand', 'tomat', 'komm', 'rukis', 'jahu', 'kokk'], lehed: ['jarjesta'], joonista: ['Piirrä lempiruokasi.'] },
  { id: 'riigid', nimi: 'Maailman maat', lyhi: 'Maailma', ikoon: '🌍', liik: 'teema', ryhm: 'Maailma', sildid: 'maat kielet liput matkustaminen naapurit hei',
    pildid: ['gloobus', 'lennuk', 'kohver', 'lipp', 'laev', 'rong', 'buss', 'auto', 'syda'], lehed: ['riigid'], joonista: ['Piirrä, minne haluaisit matkustaa.', 'Piirrä ystäväsi jostain toisesta maasta.'] },
  { id: 'transport', nimi: 'Kulkuneuvot', ikoon: '🚌', liik: 'teema', ryhm: 'Maailma', sildid: 'liikenne auto juna lentokone',
    pildid: ['auto', 'buss', 'rong', 'lennuk', 'laev', 'jalgratas', 'rakett', 'paasteauto'], joonista: ['Piirrä, millä haluaisit matkustaa.'] },
  { id: 'kosmos', nimi: 'Avaruus', ikoon: '🚀', liik: 'teema', ryhm: 'Maailma', sildid: 'planeetta tähti kuu raketti',
    pildid: ['rakett', 'planeet', 'taht', 'kuu', 'paike', 'pilv'], joonista: ['Piirrä raketti ja planeetat.', 'Piirrä, mitä näkisit avaruudessa.'] },
  { id: 'riided', nimi: 'Vaatteet', ikoon: '🧤', liik: 'teema', ryhm: 'Maailma', sildid: 'pukeutuminen',
    pildid: ['sokk', 'myts', 'kindas', 'saabas', 'lips', 'kiiver'], joonista: ['Piirrä, mitä vaatteita sinulla on tänään päällä.'] },
  { id: 'mangud', nimi: 'Lelut', ikoon: '🧸', liik: 'teema', ryhm: 'Maailma', sildid: 'leikki peli',
    pildid: ['pall', 'ohupall', 'auto', 'laev', 'rong', 'trumm', 'kelk'], joonista: ['Piirrä lempilelusi.'] },
  { id: 'muusika', nimi: 'Musiikki', ikoon: '🎵', liik: 'teema', ryhm: 'Maailma', sildid: 'laulu soitin',
    pildid: ['trumm', 'noot', 'kannel', 'kell', 'lind'], joonista: ['Piirrä soitin, jota haluaisit soittaa.'] },
  { id: 'ametid', nimi: 'Ammatit', ikoon: '👷', liik: 'teema', ryhm: 'Maailma', sildid: 'ammatti työ kokki lääkäri poliisi palomies rakentaja',
    pildid: ['kokk', 'arst', 'politseinik', 'paastja', 'ehitaja', 'paasteauto', 'haamer', 'raamat', 'pliiats'], lehed: ['mangukaardid'], joonista: ['Piirrä, mikä haluat olla isona.', 'Piirrä vanhempasi työ.'] },
  { id: 'kool', nimi: 'Kohti koulua', ikoon: '✏️', liik: 'teema', ryhm: 'Maailma', sildid: 'esikoulu eskari koululainen',
    pildid: ['koolikott', 'pliiats', 'raamat', 'kell', 'tool', 'oun'], joonista: ['Piirrä itsesi koulussa.'] },
];

// Juhlapäivän seuraava päivämäärä päivästä [tana] alkaen.
function jargmineKord(t, tana = new Date()) {
  if (!t.kuupaev) return null;
  const p = new Date(tana.getFullYear(), tana.getMonth(), tana.getDate());
  let d = t.kuupaev(p.getFullYear());
  if (d < p) d = t.kuupaev(p.getFullYear() + 1);
  return d;
}
const kuupaevTekst = (d) => `${d.getDate()}.${d.getMonth() + 1}.`;
