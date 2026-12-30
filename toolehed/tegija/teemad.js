// Tähtpäevad ja projektõppe teemad. Teema paneb lehtedele oma pildid,
// õnnitluskaardile tervituse ja joonistuslehele ülesande.
// Allikad: lasteaedade õppekavade aastakavad (rahvakalender, riiklikud
// tähtpäevad, aastaajad) ja alushariduse õppekava valdkonnad.

// Liikuvad pühad: lihavõtted (Gaussi valem), vastlapäev 47 päeva enne.
function lihavotted(a) {
  const b = a % 19, c = Math.floor(a / 100), d = a % 100, e = Math.floor(c / 4), f = c % 4;
  const g = Math.floor((8 * c + 13) / 25), h = (19 * b + c - e - g + 15) % 30;
  const i = Math.floor(d / 4), k = d % 4, l = (32 + 2 * f + 2 * i - h - k) % 7;
  const m = Math.floor((b + 11 * h + 19 * l) / 433);
  const kuu = Math.floor((h + l - 7 * m + 90) / 25), paev = (h + l - 7 * m + 33 * kuu + 19) % 32;
  return new Date(a, kuu - 1, paev);
}
// Kuu teine pühapäev (isadepäev, emadepäev, vanavanemate päev).
function teinePyhapaev(a, kuu) {
  const d = new Date(a, kuu - 1, 1);
  const esimene = 1 + ((7 - d.getDay()) % 7);
  return new Date(a, kuu - 1, esimene + 7);
}
const kp = (p, k) => (a) => new Date(a, k - 1, p);

const TEEMAD = [
  // --- Tähtpäevad (õppeaasta järjekorras) ---
  { id: 'teadmistepaev', nimi: 'Teadmistepäev', ikoon: '🎒', liik: 'paev', kuupaev: kp(1, 9), sildid: 'kool 1. september',
    pildid: ['koolikott', 'pliiats', 'raamat', 'kell', 'oun', 'pall', 'tool', 'lill'], tervitus: 'HEAD KOOLIAASTA ALGUST!',
    joonista: ['Joonista, mida sa suvel tegid.', 'Joonista oma rühm.', 'Joonista, mida sa tahad sel aastal õppida.'] },
  { id: 'vanavanemad', nimi: 'Vanavanemate päev', lyhi: 'Vanavanemad', ikoon: '👵', liik: 'paev', kuupaev: (a) => teinePyhapaev(a, 9), sildid: 'vanaema vanaisa',
    pildid: ['syda', 'lill', 'tulp', 'tort', 'raamat', 'kiri', 'kell', 'kass', 'maja', 'oun'], tervitus: 'HEAD VANAVANEMATE PÄEVA!',
    joonista: ['Joonista oma vanaema või vanaisa.', 'Joonista, mida sa vanavanematega koos teed.'] },
  { id: 'mihklipaev', nimi: 'Mihklipäev', ikoon: '🍎', liik: 'paev', kuupaev: kp(29, 9), sildid: 'lõikus saak sügis',
    pildid: ['oun', 'porgand', 'kapsas', 'kartul', 'korvits', 'leib', 'seen', 'lammas', 'leht', 'kabi', 'rukis', 'jahu'], lehed: ['jarjesta'], tervitus: 'HEAD MIHKLIPÄEVA!',
    joonista: ['Joonista, mis aias kasvab.', 'Joonista oma lemmik köögivili.'] },
  { id: 'opetajad', nimi: 'Õpetajate päev', ikoon: '🍎', liik: 'paev', kuupaev: kp(5, 10), sildid: 'õpetaja',
    pildid: ['raamat', 'pliiats', 'koolikott', 'kell', 'lill', 'tulp', 'kiri', 'syda'], tervitus: 'AITÄH, ÕPETAJA!',
    joonista: ['Joonista oma õpetaja.', 'Joonista, mida sulle lasteaias kõige rohkem meeldib.'] },
  { id: 'hingedepaev', nimi: 'Hingedeaeg', ikoon: '🕯️', liik: 'paev', kuupaev: kp(2, 11), sildid: 'küünal mälestus',
    pildid: ['kuunal', 'kuu', 'taht', 'leht', 'puu', 'oks', 'pilv'],
    joonista: ['Joonista vaikne sügisõhtu.'] },
  { id: 'mardipaev', nimi: 'Mardipäev', ikoon: '🎭', liik: 'paev', kuupaev: kp(10, 11), sildid: 'mardisant santimine',
    pildid: ['mask', 'lammas', 'kana', 'leib', 'oun', 'kartul', 'kuunal', 'kink'], tervitus: 'HEAD MARDIPÄEVA!',
    joonista: ['Joonista endale mardimask.', 'Joonista, kelleks sa mardipäeval riietud.'] },
  { id: 'isadepaev', nimi: 'Isadepäev', ikoon: '👔', liik: 'paev', kuupaev: (a) => teinePyhapaev(a, 11), sildid: 'isa issi',
    pildid: ['lips', 'haamer', 'auto', 'syda', 'kink', 'kiri', 'jalgratas', 'kala', 'tool', 'pall'], tervitus: 'HEAD ISADEPÄEVA!',
    joonista: ['Joonista oma isa.', 'Joonista, mida sa isaga koos teed.', 'Joonista isale kingitus.'] },
  { id: 'kadripaev', nimi: 'Kadripäev', ikoon: '🐑', liik: 'paev', kuupaev: kp(25, 11), sildid: 'kadrisant',
    pildid: ['lammas', 'lehm', 'kana', 'mask', 'leib', 'kuunal', 'lumehelves', 'kink'], tervitus: 'HEAD KADRIPÄEVA!',
    joonista: ['Joonista kadrisant.', 'Joonista loomad, kellele kadrid head soovivad.'] },
  { id: 'advent', nimi: 'Advent', ikoon: '🕯️', liik: 'paev', kuupaev: kp(1, 12), sildid: 'advendiaeg ootus',
    pildid: ['kuunal', 'kuusk', 'taht', 'kink', 'piparkook', 'kell', 'lumehelves', 'kindas'], tervitus: 'ILUSAT ADVENDIAEGA!',
    joonista: ['Joonista, mida sa jõule oodates teed.'] },
  { id: 'joulud', nimi: 'Jõulud', ikoon: '🎄', liik: 'paev', kuupaev: kp(24, 12), sildid: 'jõuluvana päkapikk kuusk',
    pildid: ['kuusk', 'kink', 'piparkook', 'kuunal', 'komm', 'taht', 'lumememm', 'kelk', 'kindas', 'myts', 'lumehelves', 'kell'], tervitus: 'HÄID JÕULE!',
    joonista: ['Joonista oma jõulukuusk.', 'Joonista jõuluvana.', 'Joonista, mida sa jõuluks soovid.'] },
  { id: 'uusaasta', nimi: 'Uusaasta', ikoon: '🎆', liik: 'paev', kuupaev: kp(1, 1), sildid: 'aastavahetus ilutulestik',
    pildid: ['kell', 'taht', 'ohupall', 'kink', 'tort', 'kuu', 'lumehelves', 'kuunal'], tervitus: 'HEAD UUT AASTAT!',
    joonista: ['Joonista ilutulestik.', 'Joonista, mida sa uuel aastal teha tahad.'] },
  { id: 'vastlapaev', nimi: 'Vastlapäev', ikoon: '🛷', liik: 'paev', kuupaev: (a) => new Date(lihavotted(a).getTime() - 47 * 864e5), sildid: 'liug kelk vastlakukkel',
    pildid: ['kelk', 'kukkel', 'lumememm', 'kindas', 'myts', 'saabas', 'lumehelves', 'sokk'], tervitus: 'HEAD VASTLAPÄEVA!',
    joonista: ['Joonista, kuidas sa liugu lased.', 'Joonista oma vastlakukkel.'] },
  { id: 'sobrapaev', nimi: 'Sõbrapäev', ikoon: '💌', liik: 'paev', kuupaev: kp(14, 2), sildid: 'sõber valentin',
    pildid: ['syda', 'kiri', 'kink', 'lill', 'tulp', 'ohupall', 'tort', 'komm', 'roomus'], tervitus: 'HEAD SÕBRAPÄEVA!',
    joonista: ['Joonista oma sõber.', 'Joonista, mida sa sõbraga koos teed.'] },
  { id: 'eesti', nimi: 'Vabariigi aastapäev', lyhi: 'Eesti sünnipäev', ikoon: '🇪🇪', liik: 'paev', kuupaev: kp(24, 2), sildid: 'eesti kodumaa lipp 24. veebruar pikk hermann rukkilill pääsuke kannel',
    pildid: ['lipp', 'torn', 'rukkilill', 'lind', 'eesti', 'tamm', 'kannel', 'leib', 'kuunal', 'syda', 'tort', 'maja', 'kuusk', 'raamat', 'kiri'], tervitus: 'PALJU ÕNNE, EESTI!',
    joonista: ['Joonista Eesti lipp.', 'Joonista oma kodukoht.', 'Joonista Pikk Hermann ja lipp.', 'Joonista suitsupääsuke.'] },
  { id: 'emakeel', nimi: 'Emakeelepäev', ikoon: '📖', liik: 'paev', kuupaev: kp(14, 3), sildid: 'eesti keel raamat',
    pildid: ['raamat', 'pliiats', 'kiri', 'taht', 'maja', 'oun', 'kass', 'lind'], tervitus: 'HEAD EMAKEELEPÄEVA!',
    joonista: ['Joonista oma lemmikraamat.', 'Joonista sõna, mis sulle meeldib.'] },
  { id: 'lihavotted', nimi: 'Lihavõtted', ikoon: '🐣', liik: 'paev', kuupaev: lihavotted, sildid: 'munad tibu jänes kevad',
    pildid: ['muna', 'tibu', 'janes', 'urb', 'kana', 'lill', 'tulp', 'liblikas'], lehed: ['jarjesta'], tervitus: 'HÄID LIHAVÕTTEID!',
    joonista: ['Joonista ja kaunista lihavõttemuna.', 'Joonista lihavõttejänes.'] },
  { id: 'emadepaev', nimi: 'Emadepäev', ikoon: '🌷', liik: 'paev', kuupaev: (a) => teinePyhapaev(a, 5), sildid: 'ema emme',
    pildid: ['tulp', 'lill', 'syda', 'kiri', 'kink', 'tort', 'liblikas', 'roomus'], tervitus: 'HEAD EMADEPÄEVA!',
    joonista: ['Joonista oma ema.', 'Joonista, mida sa emaga koos teed.', 'Joonista emale lill.'] },
  { id: 'lastekaitse', nimi: 'Lastekaitsepäev', ikoon: '🎈', liik: 'paev', kuupaev: kp(1, 6), sildid: 'laps suvi',
    pildid: ['pall', 'ohupall', 'jaatis', 'paike', 'vikerkaar', 'roomus', 'tort', 'liblikas'], tervitus: 'HEAD LASTEKAITSEPÄEVA!',
    joonista: ['Joonista, mis teeb sind rõõmsaks.'] },
  { id: 'jaanipaev', nimi: 'Jaanipäev', ikoon: '🔥', liik: 'paev', kuupaev: kp(24, 6), sildid: 'jaanituli suvi',
    pildid: ['loke', 'lill', 'kuu', 'taht', 'puu', 'konn', 'paike', 'liblikas'], tervitus: 'HEAD JAANIPÄEVA!',
    joonista: ['Joonista jaanituli.'] },
  { id: 'synnipaev', nimi: 'Sünnipäev', ikoon: '🎂', liik: 'paev', sildid: 'pidu õnnitlus',
    pildid: ['tort', 'kink', 'ohupall', 'kuunal', 'komm', 'roomus', 'jaatis', 'pall'], tervitus: 'PALJU ÕNNE!',
    joonista: ['Joonista oma sünnipäevatort.', 'Joonista sünnipäevapidu.'] },

  // --- Projektõppe teemad (alushariduse õppekava valdkonnad) ---
  { id: 'mina', nimi: 'Mina ja minu pere', lyhi: 'Minu pere', ikoon: '👨‍👩‍👧', liik: 'teema', ryhm: 'Mina ja kodu', sildid: 'pere perekond',
    pildid: ['maja', 'syda', 'roomus', 'tool', 'kell', 'uks', 'tort', 'kass', 'koer'], lehed: ['keha'], joonista: ['Joonista oma pere.', 'Joonista ennast.'] },
  { id: 'kodu', nimi: 'Kodu', ikoon: '🏠', liik: 'teema', ryhm: 'Mina ja kodu', sildid: 'maja tuba mööbel',
    pildid: ['maja', 'uks', 'tool', 'kell', 'amber', 'redel', 'haamer', 'kass'], joonista: ['Joonista oma kodu.', 'Joonista oma tuba.'] },
  { id: 'tunded', nimi: 'Tunded', ikoon: '😊', liik: 'teema', ryhm: 'Mina ja kodu', sildid: 'emotsioonid rõõm kurbus',
    pildid: ['roomus', 'kurb', 'vihane', 'yllatunud', 'syda'], lehed: ['mangukaardid'], joonista: ['Joonista, mis teeb sind rõõmsaks.', 'Joonista, kuidas sa näed välja, kui oled kurb.'] },
  { id: 'tervis', nimi: 'Tervis ja hügieen', lyhi: 'Tervis', ikoon: '🪥', liik: 'teema', ryhm: 'Mina ja kodu', sildid: 'hambad pesemine terve toit',
    pildid: ['hambahari', 'hammas', 'seep', 'piisk', 'oun', 'porgand', 'kurk', 'tomat', 'silm', 'korv', 'nina', 'suu', 'kasi', 'arst'], lehed: ['keha', 'meeled'], joonista: ['Joonista, kuidas sa hambaid pesed.', 'Joonista tervislik toit.'] },
  { id: 'keha', nimi: 'Minu keha ja meeled', lyhi: 'Minu keha', ikoon: '🖐️', liik: 'teema', ryhm: 'Mina ja kodu', sildid: 'kehaosad meeled silm kõrv nina käsi jalg',
    pildid: ['silm', 'korv', 'nina', 'suu', 'kasi', 'jalg', 'hammas', 'hambahari', 'seep'], lehed: ['keha', 'meeled'], joonista: ['Joonista ennast.', 'Joonista, mida sa oma kätega teha oskad.'] },
  { id: 'paasteamet', nimi: 'Päästeamet ja tuleohutus', lyhi: 'Päästeamet', tervitus: 'AITÄH, PÄÄSTJAD!', ikoon: '🚒', liik: 'teema', ryhm: 'Turvalisus', sildid: 'tuletõrje päästja 112 tulekahju',
    pildid: ['paasteauto', 'kustuti', 'tuli', 'telefon', 'kiiver', 'redel', 'loke', 'kuunal', 'paastja'], lehed: ['mangukaardid'], joonista: ['Joonista päästja.', 'Joonista päästeauto.'] },
  { id: 'liiklus', nimi: 'Liiklus', ikoon: '🚦', liik: 'teema', ryhm: 'Turvalisus', sildid: 'foor helkur ülekäigurada turvalisus',
    pildid: ['foor', 'auto', 'buss', 'jalgratas', 'helkur', 'kiiver', 'rong', 'politseinik'], lehed: ['mangukaardid'], joonista: ['Joonista, kuidas sa üle tee lähed.', 'Joonista helkur oma jopele.'] },
  { id: 'aastaajad', nimi: 'Aastaajad', ikoon: '🍂', liik: 'teema', ryhm: 'Loodus', sildid: 'kevad suvi sügis talv',
    pildid: ['lill', 'paike', 'leht', 'lumehelves', 'tulp', 'jaatis', 'lumememm', 'vihmavari', 'saabas', 'voilill', 'kukeseen'], lehed: ['aastaajad', 'ilmanadal', 'jarjesta'], joonista: ['Joonista oma lemmik aastaaeg.'] },
  { id: 'sugis', nimi: 'Sügis', ikoon: '🍁', liik: 'teema', ryhm: 'Loodus', sildid: 'lehed seened',
    pildid: ['leht', 'seen', 'kabi', 'oun', 'korvits', 'vihmavari', 'saabas', 'siil', 'vihm', 'kukeseen', 'puravik', 'riisikas', 'orav', 'vaher', 'pihlakas'], lehed: ['aastaajad', 'loom'], joonista: ['Joonista sügisene puu.', 'Joonista seenemets.'] },
  { id: 'talv', nimi: 'Talv', ikoon: '❄️', liik: 'teema', ryhm: 'Loodus', sildid: 'lumi külm',
    pildid: ['lumememm', 'kelk', 'kindas', 'myts', 'lumehelves', 'kuusk', 'saabas', 'sokk'], lehed: ['aastaajad', 'jarjesta', 'ilmanadal'], joonista: ['Joonista lumememm.', 'Joonista, mida sa talvel õues teed.'] },
  { id: 'kevad', nimi: 'Kevad', ikoon: '🌷', liik: 'teema', ryhm: 'Loodus', sildid: 'lilled linnud',
    pildid: ['tulp', 'liblikas', 'tibu', 'urb', 'lind', 'lill', 'vihmavari', 'konn', 'mesilane', 'sinilill', 'ulane', 'seeme', 'idu', 'kulles', 'rovik'], lehed: ['jarjesta', 'aastaajad', 'ilmanadal'], joonista: ['Joonista kevadine aed.'] },
  { id: 'suvi', nimi: 'Suvi', ikoon: '☀️', liik: 'teema', ryhm: 'Loodus', sildid: 'päike puhkus',
    pildid: ['paike', 'jaatis', 'lill', 'maasikas', 'liblikas', 'pall', 'kala', 'laev', 'mustikas', 'voilill', 'kullerkupp', 'rohutirts'], lehed: ['aastaajad'], joonista: ['Joonista, mida sa suvel teed.'] },
  { id: 'ilm', nimi: 'Ilm', ikoon: '🌦️', liik: 'teema', ryhm: 'Loodus', sildid: 'vihm päike pilv lumi tuul',
    pildid: ['paike', 'pilv', 'vihm', 'valk', 'vihmavari', 'vikerkaar', 'lumehelves', 'piisk', 'saabas', 'tuul', 'poolpilv', 'aike'], lehed: ['ilmanadal', 'aastaajad'], joonista: ['Joonista, milline ilm täna on.'] },
  { id: 'mets', nimi: 'Mets ja metsloomad', lyhi: 'Metsloomad', ikoon: '🦔', liik: 'teema', ryhm: 'Loodus', sildid: 'loomad karu jänes rebane siil',
    pildid: ['janes', 'karu', 'rebane', 'siil', 'seen', 'kabi', 'kuusk', 'puu', 'tamm', 'mustikas', 'lind', 'koobas', 'urg', 'orav', 'poder', 'hunt', 'ilves', 'kukeseen', 'puravik', 'kask', 'mand'], lehed: ['loom', 'kuselab', 'midasoob'], joonista: ['Joonista metsloom.', 'Joonista mets.'] },
  { id: 'koduloomad', nimi: 'Koduloomad', ikoon: '🐄', liik: 'teema', ryhm: 'Loodus', sildid: 'talu lemmikloom',
    pildid: ['kass', 'koer', 'lehm', 'siga', 'lammas', 'kana', 'tibu', 'hiir', 'laut', 'kuut', 'hein'], lehed: ['loom', 'kuselab', 'midasoob'], joonista: ['Joonista oma lemmikloom.', 'Joonista talu.'] },
  { id: 'linnud', nimi: 'Linnud', ikoon: '🐦', liik: 'teema', ryhm: 'Loodus', sildid: 'pesa muna',
    pildid: ['lind', 'pesa', 'kana', 'tibu', 'muna', 'puu', 'oks', 'pilv'], lehed: ['loom', 'kuselab', 'jarjesta'], joonista: ['Joonista lind ja tema pesa.'] },
  { id: 'putukad', nimi: 'Putukad', ikoon: '🐞', liik: 'teema', ryhm: 'Loodus', sildid: 'mesilane liblikas lepatriinu',
    pildid: ['liblikas', 'mesilane', 'lepatriinu', 'amblik', 'uss', 'lill', 'leht', 'taru', 'vork', 'sipelgas', 'rohutirts', 'rovik', 'nukk'], lehed: ['loom', 'kuselab', 'jarjesta'], joonista: ['Joonista putukas.'] },
  { id: 'taimed', nimi: 'Lilled ja taimed', lyhi: 'Taimed', ikoon: '🌼', liik: 'teema', ryhm: 'Loodus', sildid: 'lill taim seeme kasvamine sinilill ülane võilill',
    pildid: ['sinilill', 'ulane', 'voilill', 'kullerkupp', 'maikelluke', 'tulp', 'rukkilill', 'lill', 'seeme', 'idu'], lehed: ['jarjesta', 'aastaajad'], joonista: ['Joonista oma lemmiklill.', 'Joonista, kuidas seemnest kasvab taim.'] },
  { id: 'vesi', nimi: 'Meri ja vesi', ikoon: '🌊', liik: 'teema', ryhm: 'Loodus', sildid: 'kala laev rand',
    pildid: ['kala', 'krabi', 'meritaht', 'laev', 'konn', 'piisk', 'vihm', 'haug', 'ahven', 'lest', 'raim', 'kulles'], lehed: ['loom', 'jarjesta'], joonista: ['Joonista, kes elab meres.'] },
  { id: 'keskkond', nimi: 'Keskkond ja prügi', lyhi: 'Keskkond', ikoon: '♻️', liik: 'teema', ryhm: 'Loodus', sildid: 'sorteerimine taaskasutus loodushoid',
    pildid: ['prygikast', 'pudel', 'leht', 'puu', 'piisk', 'oun', 'paike', 'purk', 'piimapakk', 'ajaleht', 'karp', 'ounasyda', 'banaanikoor', 'munakoor', 'klaaspurk', 'klaaspudel'], lehed: ['prygi', 'sort'], joonista: ['Joonista puhas loodus.'] },
  { id: 'aed', nimi: 'Aed ja köögiviljad', lyhi: 'Köögiviljad', ikoon: '🥕', liik: 'teema', ryhm: 'Toit', sildid: 'peenar saak',
    pildid: ['porgand', 'kartul', 'tomat', 'kurk', 'kapsas', 'korvits', 'amber'], lehed: ['jarjesta'], joonista: ['Joonista oma peenar.'] },
  { id: 'puuviljad', nimi: 'Puuviljad ja marjad', lyhi: 'Puuviljad', ikoon: '🍓', liik: 'teema', ryhm: 'Toit', sildid: 'õun maasikas mustikas',
    pildid: ['oun', 'pirn', 'banaan', 'kirss', 'ploom', 'viinamari', 'maasikas', 'mustikas'], joonista: ['Joonista puuviljakorv.'] },
  { id: 'toit', nimi: 'Toit', ikoon: '🍞', liik: 'teema', ryhm: 'Toit', sildid: 'söök leib',
    pildid: ['leib', 'muna', 'tort', 'kukkel', 'jaatis', 'oun', 'porgand', 'tomat', 'komm', 'rukis', 'jahu', 'kokk'], lehed: ['jarjesta'], joonista: ['Joonista oma lemmiktoit.'] },
  { id: 'riigid', nimi: 'Maailma riigid', lyhi: 'Maailm', ikoon: '🌍', liik: 'teema', ryhm: 'Maailm', sildid: 'maailmakuu riigid keeled lipud reisimine naabrid tere',
    pildid: ['gloobus', 'lennuk', 'kohver', 'eesti', 'lipp', 'laev', 'rong', 'buss', 'auto', 'syda'], lehed: ['riigid'], joonista: ['Joonista, kuhu sa tahaksid reisida.', 'Joonista oma sõber mõnest teisest maast.'] },
  { id: 'transport', nimi: 'Sõidukid', ikoon: '🚌', liik: 'teema', ryhm: 'Maailm', sildid: 'transport auto rong lennuk',
    pildid: ['auto', 'buss', 'rong', 'lennuk', 'laev', 'jalgratas', 'rakett', 'paasteauto'], joonista: ['Joonista, millega sa sõita tahaksid.'] },
  { id: 'kosmos', nimi: 'Kosmos', ikoon: '🚀', liik: 'teema', ryhm: 'Maailm', sildid: 'planeet täht kuu rakett',
    pildid: ['rakett', 'planeet', 'taht', 'kuu', 'paike', 'pilv'], joonista: ['Joonista rakett ja planeedid.', 'Joonista, mida sa kosmoses näeksid.'] },
  { id: 'riided', nimi: 'Riided', ikoon: '🧤', liik: 'teema', ryhm: 'Maailm', sildid: 'riietus',
    pildid: ['sokk', 'myts', 'kindas', 'saabas', 'lips', 'kiiver'], joonista: ['Joonista, mis riided sul täna seljas on.'] },
  { id: 'mangud', nimi: 'Mänguasjad', ikoon: '🧸', liik: 'teema', ryhm: 'Maailm', sildid: 'mäng',
    pildid: ['pall', 'ohupall', 'auto', 'laev', 'rong', 'trumm', 'kelk'], joonista: ['Joonista oma lemmikmänguasi.'] },
  { id: 'muusika', nimi: 'Muusika', ikoon: '🎵', liik: 'teema', ryhm: 'Maailm', sildid: 'laul pill',
    pildid: ['trumm', 'noot', 'kannel', 'kell', 'lind'], joonista: ['Joonista pill, mida sa mängida tahaksid.'] },
  { id: 'ametid', nimi: 'Ametid', ikoon: '👷', liik: 'teema', ryhm: 'Maailm', sildid: 'amet töö kokk arst politsei päästja ehitaja',
    pildid: ['kokk', 'arst', 'politseinik', 'paastja', 'ehitaja', 'paasteauto', 'haamer', 'raamat', 'pliiats'], lehed: ['mangukaardid'], joonista: ['Joonista, kelleks sa suurena saada tahad.', 'Joonista oma vanema töö.'] },
  { id: 'kool', nimi: 'Kooliks valmis', ikoon: '✏️', liik: 'teema', ryhm: 'Maailm', sildid: 'eelkool koolilaps',
    pildid: ['koolikott', 'pliiats', 'raamat', 'kell', 'tool', 'oun'], joonista: ['Joonista ennast koolis.'] },
];

// Tähtpäeva järgmine kuupäev alates [tana].
function jargmineKord(t, tana = new Date()) {
  if (!t.kuupaev) return null;
  const p = new Date(tana.getFullYear(), tana.getMonth(), tana.getDate());
  let d = t.kuupaev(p.getFullYear());
  if (d < p) d = t.kuupaev(p.getFullYear() + 1);
  return d;
}
const KUUD = ['jaanuar', 'veebruar', 'märts', 'aprill', 'mai', 'juuni', 'juuli', 'august', 'september', 'oktoober', 'november', 'detsember'];
const kuupaevTekst = (d) => `${d.getDate()}. ${KUUD[d.getMonth()]}`;
