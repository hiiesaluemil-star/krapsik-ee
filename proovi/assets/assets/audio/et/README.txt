KRAPSIKU SALVESTATUD HELID
==========================

Siia kausta tulevad salvestised. Rakendus kasutab neid ise: kui kõik ühe lause
osad on olemas, kõlab see lause salvestistest, muidu loeb selle ette telefoni
kõnemootor. Nii saab helindada järk-järgult.

Mida salvestada ja failinimed: docs/Krapsik_helid_sisselugemiseks.docx
  - Terve lause: üks fail, nt K_001.m4a ("Jah!").
  - Osadena salvestatav lause: nummerdatud osad, nt L02_004_1.m4a ("Kuula:")
    ja L02_004_2.m4a ("Millega see algab?"). Lünka tuleb sõna, täht, arv või
    häälik oma nimekirjast.
  - Pildisõnad (S), tähed (T) ja arvud (N): kaks varianti,
      _a = lause keskel (lause jätkub), nt S_018_a.m4a
      _b = lause lõpus (punkt või küsimärk järel), nt S_018_b.m4a
    Kui on ainult üks variant (ilma _a/_b lõputa), kasutatakse seda mõlemas.
  - Häälikud (H): kui need on olemas, ütleb Krapsik häälikumängudes päris
    hääliku ("t, nagu täht").

Vormingud: .m4a, .mp3, .wav või .ogg. Mono, vaikus alguses ja lõpus ~0,15 s,
ühtlane helitugevus.

manifest.json seob laused failidega. Seda ei muudeta käsitsi: see tehakse
koos Wordi dokumendiga uuesti, kui rakenduse laused muutuvad.

Häälikud loeb kõige õigemini inimene: lühidalt ja ilma täishäälikuta
(t, mitte "tee" ega "tõ"; l, mitte "ell").

SALVESTAMINE TELEFONIS
Lihtsaim viis: Krapsik → Vanemale → Salvesta hääl. Seal saab iga lause otse
telefoni sisse lugeda; rakendus kasutab neid kohe ja eelistab neid siinse
kausta failidele. Telefonis on need kaustas Android/data/com.example.krapsik/
files/recordings (failinimed on samad mis siin), nii et need saab arvutisse
kopeerida ja siia kausta panna, et kõik kasutajad kuuleksid sama häält.
