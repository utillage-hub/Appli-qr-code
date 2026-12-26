  /* Contours, pochoir et DXF. Toutes les cotes sont en millimètres.
     Un pochoir est une plaque : les carrés noirs sont des trous, le reste est la matière. Sans précaution, la matière
     entourée de trous (l'intérieur des trois grands repères, par exemple) tomberait à la découpe. On relie donc chaque
     îlot par des ponts qui traversent les trous, jusqu'à ce qu'il ne reste qu'un seul morceau. */

  /* Contours d'une grille. plein(x, y), w × h cases, xs et ys : positions des lignes. retrait : rentre les bords vers le plein.
     Rend des boucles de points ; b.vide est vrai quand la boucle entoure de la matière restée au milieu d'un trou. */
  function contours(w, h, plein, xs, ys, retrait) {
    const P = (x, y) => x >= 0 && y >= 0 && x < w && y < h && plein(x, y), N = w + 1, dep = new Map(), D = [[1, 0], [0, 1], [-1, 0], [0, -1]], boucles = [];
    const ajoute = (x, y, d) => { const k = y * N + x; if (!dep.has(k)) dep.set(k, []); dep.get(k).push(d); };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (P(x, y)) { if (!P(x, y - 1)) ajoute(x, y, 0); if (!P(x + 1, y)) ajoute(x + 1, y, 1); if (!P(x, y + 1)) ajoute(x + 1, y + 1, 2); if (!P(x - 1, y)) ajoute(x, y + 1, 3); }
    dep.forEach((l, k0) => { while (l.length) {
      let x = k0 % N, y = Math.floor(k0 / N), d = l.pop(); const pts = [], x0 = x, y0 = y, d0 = d;
      for (;;) {
        x += D[d][0]; y += D[d][1]; if (x === x0 && y === y0) { if (d !== d0) pts.push([x, y, d, d0]); break; }
        const s = dep.get(y * N + x), v = [1, 0, 3].map(t => (d + t) % 4).filter(t => s.indexOf(t) >= 0)[0]; s.splice(s.indexOf(v), 1);   // à un croisement, on tourne vers sa propre case
        if (v !== d) pts.push([x, y, d, v]); d = v;
      }
      let a = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; });
      const e = retrait || 0, b = pts.map(p => [xs[p[0]] + e * (-D[p[2]][1] - D[p[3]][1]), ys[p[1]] + e * (D[p[2]][0] + D[p[3]][0])]); b.vide = a < 0; boucles.push(b);
    } });
    return boucles;
  }

  /* o : options d'un code + { pont : largeur des ponts en part de carré (0,2 : lecture la plus sûre ; 0,3 : plus solide ; au-delà la lecture souffre, mesuré par tests/pochoir.py), bord : cadre ajouté autour, en mm } */
  Codes.pochoir = function (code, o) {
    const p = plan(code, Object.assign({}, o, { legende: '', logo: null })), bord = o.bord == null ? 10 : o.bord, part = Math.max(.15, Math.min(.35, o.pont || .2)), trous = []; let ponts = 0, H = p.H;
    if (code.barres) {   // barres : la matière tient déjà en haut et en bas
      const b = Math.max.apply(null, p.rect.map(r => r[1] + r[3])); H = b + 1; p.rect.forEach(r => trous.push([[r[0], r[1]], [r[0] + r[2], r[1]], [r[0] + r[2], r[1] + r[3]], [r[0], r[1] + r[3]]]));
    } else {
      const n = code.n, m = code.m, W = n + 2, T = m + 2, clair = (x, y) => x < 1 || y < 1 || x > n || y > m || !code.noir(x - 1, y - 1), id = new Int32Array(W * T).fill(-1), taille = [], V = [[0, -1], [1, 0], [0, 1], [-1, 0]];
      for (let k = 0; k < W * T; k++) { if (id[k] >= 0 || !clair(k % W, Math.floor(k / W))) continue; const c = taille.length, f = [k]; id[k] = c; taille.push(0); while (f.length) { const q = f.pop(), x = q % W, y = Math.floor(q / W); taille[c]++; V.forEach(v => { const a = x + v[0], b = y + v[1], z = b * W + a; if (a >= 0 && b >= 0 && a < W && b < T && id[z] < 0 && clair(a, b)) { id[z] = c; f.push(z); } }); } }
      // rayons possibles : d'un îlot, tout droit à travers les trous, jusqu'à une autre matière
      const R = []; for (let y = 1; y < T - 1; y++) for (let x = 1; x < W - 1; x++) { if (!clair(x, y) || !id[y * W + x]) continue; V.forEach((v, d) => { let a = x + v[0], b = y + v[1], l = 0; while (a >= 0 && b >= 0 && a < W && b < T && !clair(a, b)) { a += v[0]; b += v[1]; l++; } if (!l || a < 0 || b < 0 || a >= W || b >= T) return; const c1 = id[y * W + x], c2 = id[b * W + a]; if (c1 === c2) return;
        const g = (x + v[1] >= 0 && !clair(x + v[1], y + v[0]) ? 1 : 0) + (!clair(x - v[1], y - v[0]) ? 1 : 0);   // dans un coin d'îlot : le milieu des repères, que le lecteur vise, reste intact
        R.push({ x, y, d, l, a: c1, b: c2, prix: l * 10 - g * 3 }); }); }
      R.sort((a, b) => a.prix - b.prix || a.y - b.y || a.x - b.x);
      const pere = taille.map((t, i) => i), tete = i => { while (pere[i] !== i) i = pere[i] = pere[pere[i]]; return i; }, nb = taille.map(() => 0), pris = new Map(), poses = [];
      const poser = r => { const v = V[r.d]; for (let i = 1; i <= r.l; i++) { const k = (r.y + v[1] * i) * W + r.x + v[0] * i; pris.set(k, (pris.get(k) || 0) | (r.d % 2 ? 2 : 1)); } nb[r.a]++; nb[r.b]++; poses.push(r); pere[tete(r.a)] = tete(r.b); };
      const loin = r => poses.filter(q => q.a === r.a || q.b === r.a).reduce((s, q) => Math.min(s, Math.abs(q.x - r.x) + Math.abs(q.y - r.y) + (q.d !== r.d ? 2 : 0)), 99);
      const croise = r => { const v = V[r.d]; for (let i = 1; i <= r.l; i++) { const z = pris.get((r.y + v[1] * i) * W + r.x + v[0] * i); if (z && z !== (r.d % 2 ? 2 : 1)) return true; } return false; };   // deux ponts en croix hacheraient le carré
      [false, true].forEach(tout => R.forEach(r => { if (tete(r.a) !== tete(r.b) && (tout || !croise(r))) poser(r); }));
      taille.forEach((t, c) => { if (!c) return; const but = t >= 6 ? 2 : 1; while (nb[c] < but) { const l = R.filter(r => r.a === c && poses.indexOf(r) < 0 && r.l < 3 && !croise(r) && loin(r) > 1).sort((a, b) => loin(b) - loin(a) || a.prix - b.prix)[0]; if (!l) break; poser(l); } });   // un grand îlot tenu en un seul point plierait
      ponts = poses.length;
      const s = p.module, x0 = code.marge * s, bornes = q => { const l = []; for (let i = 0; i < q; i++) l.push(x0 + i * s, x0 + (i + (1 - part) / 2) * s, x0 + (i + (1 + part) / 2) * s); l.push(x0 + q * s); return l; };
      const xs = bornes(n), ys = bornes(m), trou = (x, y) => { const c = Math.floor(x / 3), l = Math.floor(y / 3); if (!code.noir(c, l)) return false; const v = pris.get((l + 1) * W + c + 1) || 0; return !((v & 1 && x % 3 === 1) || (v & 2 && y % 3 === 1)); };
      contours(3 * n, 3 * m, trou, xs, ys, s * .03).forEach(b => { if (b.vide) throw new Error('pochoir : un morceau n\'est pas relié'); trous.push(b); });
    }
    const dec = trous.map(t => t.map(q => [q[0] + bord, q[1] + bord])), L = p.L + 2 * bord; H += 2 * bord;
    return { L, H, trous: dec, cadre: [[0, 0], [L, 0], [L, H], [0, H]], ponts, pont: part * p.module, module: p.module };
  };
  const chemin = l => l.map(b => 'M' + b.map(q => r3(q[0]) + ' ' + r3(q[1])).join('L') + 'z').join('');
  /* apercu : trous noirs sur plaque blanche. Sinon : traits de coupe fins, comme les attend une découpe laser. */
  Codes.pochoirSvg = (p, apercu) => '<svg xmlns="http://www.w3.org/2000/svg" width="' + r3(p.L) + 'mm" height="' + r3(p.H) + 'mm" viewBox="0 0 ' + r3(p.L) + ' ' + r3(p.H) + '">' + (apercu ? '<rect width="100%" height="100%" fill="#fff"/><path d="' + chemin(p.trous) + '" fill="#17181b"/><path d="' + chemin([p.cadre]) + '" fill="none" stroke="#17181b" stroke-width="' + r3(p.L / 150) + '"/>' : '<path d="' + chemin([p.cadre].concat(p.trous)) + '" fill="none" stroke="#ff0000" stroke-width="0.1"/>') + '</svg>';
  Codes.pochoirCanvas = (p, px) => { const c = document.createElement('canvas'), k = (px || 1200) / p.L; c.width = Math.round(p.L * k); c.height = Math.round(p.H * k); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#000'; g.beginPath(); p.trous.forEach(b => { b.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0] * k, q[1] * k)); g.closePath(); }); g.fill(); g.strokeStyle = '#000'; g.lineWidth = Math.max(2, k * .4); g.strokeRect(1, 1, c.width - 2, c.height - 2); return c; };
  Codes.pochoirPdf = function (p) {
    const K = 72 / 25.4, m = 5, n = v => +(v * K).toFixed(2), t = b => b.map((q, i) => n(q[0] + m) + ' ' + n(p.H + m - q[1]) + (i ? ' l' : ' m')).join(' ') + ' h', c = '0 g ' + p.trous.map(t).join('\n') + ' f\n0 G .3 w ' + t(p.cadre) + ' S';
    const o = ['<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</PrintScaling/None>>>>', '<</Type/Pages/Count 1/Kids[3 0 R]>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + n(p.L + 2 * m) + ' ' + n(p.H + 2 * m) + ']/Resources<<>>/Contents 4 0 R>>', '<</Length ' + c.length + '>>\nstream\n' + c + '\nendstream'];
    let s = '%PDF-1.4\n'; const pos = o.map((x, i) => { const q = s.length; s += (i + 1) + ' 0 obj\n' + x + '\nendobj\n'; return q; }), x = s.length;
    s += 'xref\n0 5\n0000000000 65535 f \n' + pos.map(q => ('0000000000' + q).slice(-10) + ' 00000 n \n').join('') + 'trailer\n<</Size 5/Root 1 0 R>>\nstartxref\n' + x + '\n%%EOF'; return new Uint8Array(utf8(s));
  };
  /* DXF R12, le plus largement lu : polylignes fermées, en mm, axe Y vers le haut. couches : [{ nom, couleur, boucles }] */
  function dxf(L, H, couches, textes) {
    const s = [], e = (c, v) => s.push(c, v), f = v => (+v.toFixed(4)).toString();
    e(0, 'SECTION'); e(2, 'HEADER'); e(9, '$ACADVER'); e(1, 'AC1009'); e(9, '$INSUNITS'); e(70, 4); e(9, '$MEASUREMENT'); e(70, 1); e(9, '$EXTMIN'); e(10, 0); e(20, 0); e(30, 0); e(9, '$EXTMAX'); e(10, f(L)); e(20, f(H)); e(30, 0); e(0, 'ENDSEC');
    e(0, 'SECTION'); e(2, 'TABLES'); e(0, 'TABLE'); e(2, 'LAYER'); e(70, couches.length); couches.forEach(c => { e(0, 'LAYER'); e(2, c.nom); e(70, 0); e(62, c.couleur); e(6, 'CONTINUOUS'); }); e(0, 'ENDTAB'); e(0, 'ENDSEC'); e(0, 'SECTION'); e(2, 'ENTITIES');
    couches.forEach(c => c.boucles.forEach(b => { e(0, 'POLYLINE'); e(8, c.nom); e(66, 1); e(10, 0); e(20, 0); e(30, 0); e(70, 1); b.forEach(q => { e(0, 'VERTEX'); e(8, c.nom); e(10, f(q[0])); e(20, f(H - q[1])); e(30, 0); }); e(0, 'SEQEND'); e(8, c.nom); }));
    (textes || []).forEach(t => { const j = t.a === 'middle' ? 1 : t.a === 'end' ? 2 : 0, X = f(t.x), Y = f(H - t.y); e(0, 'TEXT'); e(8, 'TEXTE'); e(10, X); e(20, Y); e(30, 0); e(40, f(t.c * .72)); e(1, t.t.replace(/[^\x20-\x7e]/g, c => { const n = c.charCodeAt(0).toString(16).toUpperCase(); return '\\U+' + ('0000' + n).slice(-4); })); if (j) { e(72, j); e(11, X); e(21, Y); e(31, 0); } });
    e(0, 'ENDSEC'); e(0, 'EOF'); return new Uint8Array(utf8(s.join('\r\n') + '\r\n'));
  }
  Codes.pochoirDxf = p => dxf(p.L, p.H, [{ nom: 'DECOUPE', couleur: 1, boucles: p.trous }, { nom: 'CONTOUR', couleur: 5, boucles: [p.cadre] }]);
  /* Le code lui-même : contours des parties noires, à graver ou à découper dans un adhésif. */
  Codes.dxf = function (code, o) {
    const p = plan(code, Object.assign({}, o, { logo: null })), s = p.module; let b;
    if (code.barres) b = p.rect.map(r => [[r[0], r[1]], [r[0] + r[2], r[1]], [r[0] + r[2], r[1] + r[3]], [r[0], r[1] + r[3]]]);
    else { const l = n => { const t = []; for (let i = 0; i <= n; i++) t.push((code.marge + i) * s); return t; }; b = contours(code.n, code.m, (x, y) => code.noir(x, y), l(code.n), l(code.m), 0); }
    return dxf(p.L, p.H, [{ nom: 'CODE', couleur: 7, boucles: b }].concat(p.textes.length ? [{ nom: 'TEXTE', couleur: 3, boucles: [] }] : []), p.textes);
  };
  /* BMP 24 bits, pour les vieux logiciels et les étiqueteuses. */
  Codes.bmp = function (c) {
    const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data, l = (w * 3 + 3) & ~3, u = new Uint8Array(54 + l * h), v = new DataView(u.buffer);
    u[0] = 66; u[1] = 77; v.setUint32(2, u.length, true); v.setUint32(10, 54, true); v.setUint32(14, 40, true); v.setInt32(18, w, true); v.setInt32(22, h, true); v.setUint16(26, 1, true); v.setUint16(28, 24, true); v.setUint32(34, l * h, true); v.setUint32(38, 11811, true); v.setUint32(42, 11811, true);
    for (let y = 0; y < h; y++) for (let x = 0, q = 54 + (h - 1 - y) * l, k = y * w * 4; x < w; x++, q += 3, k += 4) { u[q] = d[k + 2]; u[q + 1] = d[k + 1]; u[q + 2] = d[k]; } return u;
  };
