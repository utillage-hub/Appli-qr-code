  /* QR code, modèle 2, versions 1 à 40, ISO/IEC 18004. Modes numérique, alphanumérique et octets (UTF-8). */
  const QR = (() => {
    const G = galois(0x11D), NIV = { L: 0, M: 1, Q: 2, H: 3 }, BITS_NIV = [1, 0, 3, 2];
    // Norme, tableau 9 : mots de correction par bloc, puis nombre de blocs (versions 1 à 40, niveaux L M Q H)
    const PAR = ['7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30',
      '10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28',
      '13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30',
      '17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30'].map(l => l.split(',').map(Number));
    const BLOCS = ['1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25',
      '1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49',
      '1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68',
      '1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81'].map(l => l.split(',').map(Number));
    const ALNUM = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
    const alignements = v => { if (v === 1) return []; const n = Math.floor(v / 7) + 2, pas = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, r = [6];
      for (let p = v * 4 + 10; r.length < n; p -= pas) r.splice(1, 0, p); return r; };
    const modulesBruts = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; } return r; };
    const capacite = (v, e) => Math.floor(modulesBruts(v) / 8) - PAR[e][v - 1] * BLOCS[e][v - 1];

    function segment(t) {
      if (/^\d+$/.test(t)) return { mode: 1, n: t.length, lon: [10, 12, 14], bits: b => { for (let i = 0; i < t.length; i += 3) { const s = t.substr(i, 3); b(parseInt(s, 10), s.length * 3 + 1); } }, taille: Math.ceil(t.length * 10 / 3) };
      if (/^[0-9A-Z $%*+\-.\/:]+$/.test(t)) return { mode: 2, n: t.length, lon: [9, 11, 13], taille: Math.ceil(t.length * 5.5), bits: b => { let i = 0; for (; i + 1 < t.length; i += 2) b(ALNUM.indexOf(t[i]) * 45 + ALNUM.indexOf(t[i + 1]), 11); if (i < t.length) b(ALNUM.indexOf(t[i]), 6); } };
      const o = utf8(t); return { mode: 4, n: o.length, lon: [8, 16, 16], taille: o.length * 8, bits: b => o.forEach(x => b(x, 8)) };
    }
    function penalite(M, n) {   // norme § 7.8.3
      let p = 0, noirs = 0; const fen = [1, 0, 1, 1, 1, 0, 1];
      for (let sens = 0; sens < 2; sens++) for (let i = 0; i < n; i++) {
        const l = new Array(n); for (let j = 0; j < n; j++) l[j] = sens ? M[j][i] : M[i][j];
        for (let j = 0, k; j < n; j = k) { k = j; while (k < n && l[k] === l[j]) k++; if (k - j >= 5) p += k - j - 2; }
        for (let j = 0; j + 7 <= n; j++) if (fen.every((f, k) => l[j + k] === f)) {
          const clair = (a, b) => { for (let k = a; k < b; k++) if (k >= 0 && k < n && l[k]) return false; return true; };
          if (clair(j - 4, j)) p += 40; if (clair(j + 7, j + 11)) p += 40; }
      }
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { noirs += M[y][x]; if (x && y && M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) p += 3; }
      return p + Math.floor(Math.abs(noirs * 20 - n * n * 10) / (n * n)) * 10;
    }
    const MASQ = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2,
      (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];

    /* o : { niveau: 'L'|'M'|'Q'|'H', monter: true (prend le niveau supérieur si la taille ne change pas), version: minimum, masque: 0 à 7 (essais seulement) } */
    return function (texte, o) {
      o = o || {}; if (!texte) throw new ErreurCode('Rien à encoder.');
      let e = NIV[o.niveau || 'H']; const s = segment(String(texte)); let v = Math.max(1, o.version || 1), besoin;
      for (; ; v++) { if (v > 40) throw new ErreurCode('Contenu trop long pour un QR code : raccourcis le texte ou baisse la correction.'); besoin = 4 + s.lon[v < 10 ? 0 : v < 27 ? 1 : 2] + bitsDe(s); if (besoin <= capacite(v, e) * 8 && s.n < Math.pow(2, s.lon[v < 10 ? 0 : v < 27 ? 1 : 2])) break; }
      if (o.monter !== false) while (e < 3 && besoin <= capacite(v, e + 1) * 8) e++;
      // flux de bits
      const cap = capacite(v, e), oct = []; let acc = 0, nb = 0;
      const b = (val, k) => { for (let i = k - 1; i >= 0; i--) { acc = acc << 1 | (val >>> i & 1); if (++nb === 8) { oct.push(acc); acc = nb = 0; } } };
      b(s.mode, 4); b(s.n, s.lon[v < 10 ? 0 : v < 27 ? 1 : 2]); s.bits(b);
      b(0, Math.min(4, cap * 8 - oct.length * 8 - nb)); if (nb) b(0, 8 - nb);
      for (let r = 0xEC; oct.length < cap; r ^= 0xEC ^ 0x11) oct.push(r);
      // blocs, correction, entrelacement
      const nbl = BLOCS[e][v - 1], ec = PAR[e][v - 1], brut = Math.floor(modulesBruts(v) / 8), courts = nbl - brut % nbl, lc = Math.floor(brut / nbl) - ec, bl = [];
      for (let i = 0, k = 0; i < nbl; i++) { const d = oct.slice(k, k += lc + (i < courts ? 0 : 1)); bl.push({ d, c: G.correction(d, ec, 0) }); }
      const suite = []; for (let i = 0; i <= lc; i++) bl.forEach(x => { if (i < x.d.length) suite.push(x.d[i]); }); for (let i = 0; i < ec; i++) bl.forEach(x => suite.push(x.c[i]));
      // matrice
      const n = v * 4 + 17, M = [], F = []; for (let y = 0; y < n; y++) { M.push(new Array(n).fill(0)); F.push(new Array(n).fill(0)); }
      const pose = (x, y, c) => { if (x >= 0 && y >= 0 && x < n && y < n) { M[y][x] = c ? 1 : 0; F[y][x] = 1; } };
      for (let i = 0; i < n; i++) { pose(6, i, i % 2 === 0); pose(i, 6, i % 2 === 0); }
      [[3, 3], [n - 4, 3], [3, n - 4]].forEach(([cx, cy]) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); pose(cx + dx, cy + dy, d !== 2 && d !== 4); } });
      const al = alignements(v), der = al.length - 1;
      al.forEach((y, i) => al.forEach((x, j) => { if ((i === 0 && j === 0) || (i === 0 && j === der) || (i === der && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) pose(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
      const format = m => { const d = BITS_NIV[e] << 3 | m; let r = d; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >>> 9) * 0x537; const f = (d << 10 | r) ^ 0x5412, bit = i => f >>> i & 1;
        for (let i = 0; i <= 5; i++) pose(8, i, bit(i)); pose(8, 7, bit(6)); pose(8, 8, bit(7)); pose(7, 8, bit(8)); for (let i = 9; i < 15; i++) pose(14 - i, 8, bit(i));
        for (let i = 0; i < 8; i++) pose(n - 1 - i, 8, bit(i)); for (let i = 8; i < 15; i++) pose(8, n - 15 + i, bit(i)); pose(8, n - 8, 1); };
      format(0);
      if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >>> 11) * 0x1F25; const f = v << 12 | r; for (let i = 0; i < 18; i++) { const a = n - 11 + i % 3, c = Math.floor(i / 3), bit = f >>> i & 1; pose(a, c, bit); pose(c, a, bit); } }
      let k = 0; for (let d = n - 1; d >= 1; d -= 2) { if (d === 6) d = 5; for (let q = 0; q < n; q++) for (let j = 0; j < 2; j++) { const x = d - j, y = (d + 1 & 2) === 0 ? n - 1 - q : q; if (!F[y][x] && k < suite.length * 8) { M[y][x] = suite[k >>> 3] >>> (7 - (k & 7)) & 1; k++; } } }
      const masque = m => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!F[y][x] && MASQ[m](x, y) === 0) M[y][x] ^= 1; };
      let mieux = 0, min = Infinity; for (let m = 0; m < 8; m++) { if (o.masque != null && o.masque !== m) continue; masque(m); format(m); const p = penalite(M, n); if (p < min) { min = p; mieux = m; } masque(m); }
      masque(mieux); format(mieux);
      return { type: 'qr', n, m: n, marge: 4, version: v, niveau: 'LMQH'[e], octets: oct.length, noir: (x, y) => !!M[y][x] };
    };
    function bitsDe(s) { return s.mode === 1 ? Math.floor(s.n / 3) * 10 + [0, 4, 7][s.n % 3] : s.mode === 2 ? Math.floor(s.n / 2) * 11 + (s.n % 2) * 6 : s.n * 8; }
  })();
  Codes.encodeurs.qr = QR;
