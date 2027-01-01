'use strict';
// Eesti keel lisaleht õppekava järgi: täis- ja kaashäälikud nädala sõnades.

lisaLeht({
  id: 'haalikud', aine: 'eesti', ik: '🅰️', nimi: 'Täis- ja kaashäälikud', kirj: 'Leia täishäälikud, loe kokku, esimene ja viimane täht', klassid: [1, 2, 3, 4], sonad: true,
  valikud: [],
  vaikimisi: () => ({}),
  tee(o, r, v) {
    const S = o.sonad; if (S.length < 3) return eiSonu(o);
    const list = shuffle(r, S).slice(0, 10);
    let k = '';
    const y0 = Y0 + 4, dy = Math.min(20, (252 - y0) / list.length);
    const veerud = [['TÄIS-\nHÄÄLIKUID', 118], ['KAAS-\nHÄÄLIKUID', 140], ['ESIMENE\nTÄHT', 162], ['VIIMANE\nTÄHT', 184]];
    veerud.forEach(([t, x]) => t.split('\n').forEach((r2, i) => { k += tekst(r2, x, y0 + 1.5 + i * 3.2, 2.6, { bold: true, color: B, anchor: 'middle', cls: 'c' }); }));
    list.forEach((s, i) => {
      const t = [...kirjas(o, s.w)], y = y0 + 8 + i * dy, b = Math.min(8.5, 96 / t.length);
      t.forEach((c, j) => {
        const x = 14 + j * b, taish = TAISH.includes(c.toLocaleLowerCase('et'));
        k += tekst(c, x + b / 2, y + 7, Math.min(6.4, b * 0.8), { anchor: 'middle' });
        if (v && taish) k += joon(x + 0.8, y + 8.6, x + b - 0.8, y + 8.6, VAST, 0.7, ' class="v"');
      });
      const tk = t.filter(c => TAISH.includes(c.toLocaleLowerCase('et'))).length, kk = t.filter(c => /\p{L}/u.test(c)).length - tk;
      [[tk, 118], [kk, 140], [t[0], 162], [t[t.length - 1], 184]].forEach(([val, x]) => {
        k += ruut(x - 6, y + 1, 12, 8.5, { stroke: '#8FA19C', sw: 0.35 });
        if (v) k += vt(String(val), x, y + 7.4, 5.2, { anchor: 'middle' });
      });
    });
    k += ruut(12, 256, 186, 16, { r: 2, fill: SOFT, stroke: SOFT, cls: 'hdr' });
    k += tekst('TÄISHÄÄLIKUD:', 17, 262.2, 3.3, { bold: true, color: BD, cls: 'c' });
    k += tekst(kirjas(o, 'a e i o u õ ä ö ü'), 45, 262.4, 4.4, { bold: true });
    k += tekst('Kõik teised tähed märgivad kaashäälikuid.', 17, 268.6, 3.6);
    return { pealkiri: 'Täis- ja kaashäälikud', juhend: 'Tõmba täishäälikutele joon alla. Loe kokku, mitu täis- ja kaashäälikutähte on sõnas.', keha: k };
  },
});
