  /* Codes à barres. Les motifs donnent les largeurs barre, espace, barre… */
  const etendre = l => { const o = []; let n = 1; for (const c of l) { for (let i = 0; i < +c; i++) o.push(n); n ^= 1; } return o; };

  const C128 = (() => {   // ISO/IEC 15417
    const P = ('212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112').split(' ');
    const DEB = { A: 103, B: 104, C: 105 }, VERS = { A: 101, B: 100, C: 99 };
    const val = (s, t, i) => { const c = t.charCodeAt(i);
      if (s === 'C') return /^\d\d$/.test(t.substr(i, 2)) ? [+t.substr(i, 2), 2] : null;
      if (s === 'B') return c >= 32 && c < 128 ? [c - 32, 1] : null;
      return c < 32 ? [c + 64, 1] : c < 96 ? [c - 32, 1] : null; };
    return function (t) {
      t = String(t); if (!t) throw new ErreurCode('Rien à encoder.');
      const mauvais = t.match(/[^\x00-\x7f]/); if (mauvais) throw new ErreurCode('Le Code 128 n\'accepte pas « ' + mauvais[0] + ' » : lettres sans accent, chiffres et signes courants seulement.');
      if (t.length > 80) throw new ErreurCode('Un Code 128 de plus de 80 caractères ne se lit plus : prends un QR code ou un Data Matrix.');
      // chemin le plus court entre les jeux A, B et C (programmation dynamique, depuis la fin)
      const S = ['B', 'C', 'A'], n = t.length, M = []; M[n] = { A: [0], B: [0], C: [0] };
      for (let i = n - 1; i >= 0; i--) { const m = {}; S.forEach(s => { const v = val(s, t, i); m[s] = v && M[i + v[1]] && M[i + v[1]][s] ? [1 + M[i + v[1]][s][0], null] : [Infinity]; });
        const b = S.slice().sort((x, y) => m[x][0] - m[y][0])[0]; S.forEach(s => { if (m[b][0] + 1 < m[s][0]) m[s] = [m[b][0] + 1, b]; }); M[i] = m; }
      let s = S.slice().sort((x, y) => M[0][x][0] - M[0][y][0])[0], i = 0; const o = [DEB[s]];
      while (i < n) { const c = M[i][s][1]; if (c) { o.push(VERS[c]); s = c; } const v = val(s, t, i); o.push(v[0]); i += v[1]; }
      o.push(o.reduce((a, x, k) => a + x * (k || 1), 0) % 103, 106);
      return { type: 'code128', barres: etendre(o.map(x => P[x]).join('')), marge: 10, texte: t };
    };
  })();
  Codes.encodeurs.code128 = C128;

  const cleEAN = t => (10 - Array.from(t.slice(0, 12)).reduce((s, c, i) => s + +c * (i % 2 ? 3 : 1), 0) % 10) % 10;
  Codes.cleEAN = cleEAN;
  Codes.encodeurs.ean13 = function (t) {   // ISO/IEC 15420
    t = String(t).replace(/[\s.-]/g, '');
    if (!/^\d{12,13}$/.test(t)) throw new ErreurCode('Un EAN-13 compte 12 chiffres, plus une clé calculée (13 en tout).');
    const cle = cleEAN(t); if (t.length === 13 && +t[12] !== cle) throw new ErreurCode('Clé fausse : le dernier chiffre devrait être ' + cle + ', pas ' + t[12] + '. Un chiffre est sans doute mal recopié.');
    t = t.slice(0, 12) + cle;
    const L = '3211 2221 2122 1411 1132 1231 1114 1312 1213 3112'.split(' '), PAR = 'LLLLLL LLGLGG LLGGLG LLGGGL LGLLGG LGGLLG LGGGLL LGLGLG LGLGGL LGGLGL'.split(' ')[+t[0]];
    const barres = [1, 0, 1], bits = (m, n) => { for (const c of m) { for (let i = 0; i < +c; i++) barres.push(n); n ^= 1; } };
    for (let i = 1; i <= 6; i++) bits(PAR[i - 1] === 'L' ? L[+t[i]] : Array.from(L[+t[i]]).reverse().join(''), 0);
    barres.push(0, 1, 0, 1, 0); for (let i = 7; i <= 12; i++) bits(L[+t[i]], 1); barres.push(1, 0, 1);
    return { type: 'ean13', barres, marge: 11, texte: t, gardes: [[0, 3], [45, 50], [92, 95]] };
  };
