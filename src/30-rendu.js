  /* Rendus : SVG et PNG à l'unité, PDF en planches. Les dimensions sont en millimètres : un code se juge à sa taille réelle. */
  const echap = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const r3 = n => +n.toFixed(3);

  /* Plan d'un code : rectangles noirs en mm, texte et logo. Sert aux trois rendus, qui donnent donc exactement la même chose.
     o : { largeur (mm, marge comprise), hauteur (mm, codes à barres), legende, couleur, fond, logo, logoPart } */
  function plan(code, o) {
    const rect = [], L = o.largeur || 30, textes = [];
    let H, mod, x0 = 0;
    if (code.barres) {
      const n = code.barres.length + 2 * code.marge; mod = L / n; H = o.hauteur || Math.max(8, L * .3);
      const bas = i => code.gardes && code.gardes.some(g => i >= g[0] && i < g[1]);
      for (let i = 0; i < code.barres.length;) { if (!code.barres[i]) { i++; continue; } let j = i; while (j < code.barres.length && code.barres[j] && bas(j) === bas(i)) j++; rect.push([(code.marge + i) * mod, 1, (j - i) * mod, H - 1 + (bas(i) ? 5 * mod : 0)]); i = j; }
      if (code.type === 'ean13') {   // chiffres dans les gardes, comme sur un produit
        const t = code.texte, c = mod * 9; textes.push({ t: t[0], x: code.marge * mod - 1.5 * mod, y: H + c * .95, c, a: 'end' });
        [[1, 24], [7, 71]].forEach(p => textes.push({ t: t.slice(p[0], p[0] + 6), x: (code.marge + p[1]) * mod, y: H + c * .95, c, a: 'middle', large: 40 * mod })); H += c + mod;
      }
    } else {
      mod = L / (code.n + 2 * code.marge); H = (code.m + 2 * code.marge) * mod; x0 = code.marge * mod;
      for (let y = 0; y < code.m; y++) for (let x = 0; x < code.n;) { if (!code.noir(x, y)) { x++; continue; } let k = x; while (k < code.n && code.noir(k, y)) k++; rect.push([x0 + x * mod, x0 + y * mod, (k - x) * mod, mod]); x = k; }
    }
    let logo = null;
    if (o.logo && code.type === 'qr') { const c = L * Math.min(.3, o.logoPart || .2); logo = { x: (L - c) / 2, y: (H - c) / 2, c }; }
    const leg = String(o.legende || '').trim();
    if (leg) {
      const c = Math.max(2, Math.min(4.2, L * .1)), max = Math.max(4, Math.floor(L * .94 / (c * .56))), l = [];
      leg.split(/\n/).forEach(p => { let s = ''; p.split(' ').forEach(m => { while (m.length > max) { if (s) { l.push(s); s = ''; } l.push(m.slice(0, max)); m = m.slice(max); } if ((s + ' ' + m).trim().length > max) { l.push(s); s = m; } else s = (s + ' ' + m).trim(); }); l.push(s); });
      const lignes = l.filter(x => x).slice(0, 3); let y = H + c * (code.barres ? 1.1 : .7); lignes.forEach(t => { textes.push({ t, x: L / 2, y, c, a: 'middle' }); y += c * 1.2; }); H = y - c * .6;
    }
    return { L, H, rect, textes, logo, module: mod };
  }

  Codes.svg = function (code, o) {
    o = o || {}; const p = plan(code, o), coul = o.couleur || '#000000', fond = o.fond || '#ffffff';
    return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' + r3(p.L) + 'mm" height="' + r3(p.H) + 'mm" viewBox="0 0 ' + r3(p.L) + ' ' + r3(p.H) + '">'
      + (fond === 'aucun' ? '' : '<rect width="100%" height="100%" fill="' + echap(fond) + '"/>')
      + '<path fill="' + echap(coul) + '" shape-rendering="crispEdges" d="' + p.rect.map(r => 'M' + r3(r[0]) + ' ' + r3(r[1]) + 'h' + r3(r[2]) + 'v' + r3(r[3]) + 'h-' + r3(r[2]) + 'z').join('') + '"/>'
      + (p.logo ? '<rect x="' + r3(p.logo.x) + '" y="' + r3(p.logo.y) + '" width="' + r3(p.logo.c) + '" height="' + r3(p.logo.c) + '" fill="' + echap(fond === 'aucun' ? '#ffffff' : fond) + '"/><image x="' + r3(p.logo.x + p.logo.c * .06) + '" y="' + r3(p.logo.y + p.logo.c * .06) + '" width="' + r3(p.logo.c * .88) + '" height="' + r3(p.logo.c * .88) + '" xlink:href="' + echap(o.logo) + '"/>' : '')
      + p.textes.map(t => '<text x="' + r3(t.x) + '" y="' + r3(t.y) + '" font-family="Helvetica,Arial,sans-serif" font-size="' + r3(t.c) + '" text-anchor="' + t.a + '"' + (t.large ? ' textLength="' + r3(t.large) + '"' : '') + ' fill="' + echap(coul) + '">' + echap(t.t) + '</text>').join('') + '</svg>';
  };

  /* Dessin sur un canvas. Chaque module occupe un nombre entier de points : aucun bord flou, donc une lecture sûre. */
  Codes.canvas = function (code, o, pxVise) {
    o = o || {}; const modules = code.barres ? code.barres.length + 2 * code.marge : code.n + 2 * code.marge, e = Math.max(1, Math.round((pxVise || 1000) / modules)), p = plan(code, Object.assign({}, o, { largeur: o.largeur || 30 })), k = modules * e / p.L;
    const c = document.createElement('canvas'); c.width = modules * e; c.height = Math.ceil(p.H * k); const g = c.getContext('2d');
    if (o.fond !== 'aucun') { g.fillStyle = o.fond || '#ffffff'; g.fillRect(0, 0, c.width, c.height); }
    g.fillStyle = o.couleur || '#000000'; p.rect.forEach(r => { const x = Math.round(r[0] * k), y = Math.round(r[1] * k); g.fillRect(x, y, Math.round((r[0] + r[2]) * k) - x, Math.round((r[1] + r[3]) * k) - y); });
    p.textes.forEach(t => { g.font = r3(t.c * k) + 'px Helvetica,Arial,sans-serif'; g.textAlign = t.a === 'middle' ? 'center' : t.a;
      if (t.large) { const n = t.t.length, pas = t.large * k / n; Array.from(t.t).forEach((ch, i) => g.fillText(ch, t.x * k - t.large * k / 2 + pas * (i + .5), t.y * k)); } else g.fillText(t.t, t.x * k, t.y * k, c.width * .98); });
    const fini = () => c;
    if (!p.logo) return Promise.resolve(c);
    return new Promise((ok, ko) => { const i = new Image(); i.onload = () => { const l = p.logo; g.fillStyle = o.fond && o.fond !== 'aucun' ? o.fond : '#ffffff'; g.fillRect(l.x * k, l.y * k, l.c * k, l.c * k);
      const b = l.c * .88 * k, r = Math.min(b / i.width, b / i.height), w = i.width * r, h = i.height * r; g.drawImage(i, (l.x + l.c / 2) * k - w / 2, (l.y + l.c / 2) * k - h / 2, w, h); ok(fini()); }; i.onerror = () => ko(new ErreurCode('Le logo n\'a pas pu être lu.')); i.src = o.logo; });
  };

  /* PDF vectoriel, écrit à la main : pas de bibliothèque, pas de réseau.
     etiquettes : [{ code, options }], f : { page:[L,H], cols, ligs, larg, haut, gauche, haute, pasX, pasY, reperes, depart } en mm. */
  Codes.FORMATS = [
    { id: 'a4-3x8', nom: 'A4 · 24 étiquettes 70 × 37 mm', page: [210, 297], cols: 3, ligs: 8, larg: 70, haut: 37, gauche: 0, haute: .5, pasX: 70, pasY: 37 },
    { id: 'a4-3x7', nom: 'A4 · 21 étiquettes 63,5 × 38,1 mm', page: [210, 297], cols: 3, ligs: 7, larg: 63.5, haut: 38.1, gauche: 7.2, haute: 15.1, pasX: 66, pasY: 38.1 },
    { id: 'a4-2x7', nom: 'A4 · 14 étiquettes 99,1 × 38,1 mm', page: [210, 297], cols: 2, ligs: 7, larg: 99.1, haut: 38.1, gauche: 4.7, haute: 15.1, pasX: 101.6, pasY: 38.1 },
    { id: 'a4-5x13', nom: 'A4 · 65 étiquettes 38,1 × 21,2 mm', page: [210, 297], cols: 5, ligs: 13, larg: 38.1, haut: 21.2, gauche: 4.7, haute: 10.7, pasX: 40.6, pasY: 21.2 },
    { id: 'unite', nom: 'Une étiquette par page (étiqueteuse)', perso: true }];
  Codes.pdf = function (etiquettes, f) {
    const PT = 72 / 25.4, pages = [], parPage = f.cols * f.ligs, n2 = v => +(v * PT).toFixed(2);
    const rgb = h => [1, 3, 5].map(i => +(parseInt(h.substr(i, 2), 16) / 255).toFixed(3)).join(' ');
    const win = { '€': '\\200', '…': '\\205', '’': '\\222', '‘': '\\221', '“': '\\223', '”': '\\224', '•': '\\225', '–': '\\226', '—': '\\227', 'œ': '\\234', 'Œ': '\\214' };
    const txt = s => Array.from(s).map(c => win[c] || (/[()\\]/.test(c) ? '\\' + c : c.charCodeAt(0) < 127 && c.charCodeAt(0) > 31 ? c : c.charCodeAt(0) < 256 && c.charCodeAt(0) > 159 ? '\\' + c.charCodeAt(0).toString(8) : '?')).join('');
    const HELV = { i: .222, l: .222, j: .222, ' ': .278, '.': .278, ',': .278, ':': .278, t: .278, f: .278, I: .278, '/': .278, r: .333, '-': .333, '(': .333, ')': .333, m: .833, M: .833, W: .944, w: .722, '@': 1.015 };
    const larg = (t, c) => Array.from(t).reduce((s, x) => s + (HELV[x] || (/[A-Z]/.test(x) ? .68 : .55)), 0) * c;
    let i = f.depart || 0;
    etiquettes.forEach(e => {
      const pg = Math.floor(i / parPage), k = i % parPage, cx = f.gauche + (k % f.cols) * f.pasX, cy = f.haute + Math.floor(k / f.cols) * f.pasY; i++;
      while (pages.length <= pg) pages.push([]);
      const o = Object.assign({}, e.options, { logo: null }); let p = plan(e.code, o);
      const m = 2, t = Math.min(1, (f.larg - m) / p.L, (f.haut - m) / p.H); if (t < 1) { p = plan(e.code, Object.assign({}, o, { largeur: p.L * t, hauteur: o.hauteur ? o.hauteur * t : undefined })); const t2 = Math.min(1, (f.haut - m) / p.H); if (t2 < 1) p = plan(e.code, Object.assign({}, o, { largeur: p.L * t2, hauteur: o.hauteur ? o.hauteur * t * t2 : undefined })); }
      e.module = p.module; const X = cx + (f.larg - p.L) / 2, Y = cy + (f.haut - p.H) / 2, yy = y => f.page[1] - Y - y, s = [];
      if (o.fond && o.fond !== 'aucun' && o.fond.toLowerCase() !== '#ffffff') s.push(rgb(o.fond) + ' rg ' + [n2(X), n2(yy(p.H)), n2(p.L), n2(p.H)].join(' ') + ' re f');
      s.push(rgb(o.couleur || '#000000') + ' rg'); p.rect.forEach(q => s.push([n2(X + q[0]), n2(yy(q[1] + q[3])), n2(q[2]), n2(q[3])].join(' ') + ' re')); s.push('f');
      p.textes.forEach(q => { const w = larg(q.t, q.c), x = q.a === 'middle' ? q.x - (q.large || w) / 2 : q.a === 'end' ? q.x - w : q.x; s.push('BT /F1 ' + n2(q.c) + ' Tf ' + (q.large ? n2((q.large - w) / q.t.length) + ' Tc ' : '0 Tc ') + n2(X + x) + ' ' + n2(yy(q.y)) + ' Td (' + txt(q.t) + ') Tj ET'); });
      if (f.reperes) { s.push('.6 G .2 w'); [[cx, cy], [cx + f.larg, cy], [cx, cy + f.haut], [cx + f.larg, cy + f.haut]].forEach(([a, b]) => s.push([n2(a - 1.5), n2(f.page[1] - b), 'm', n2(a + 1.5), n2(f.page[1] - b), 'l', n2(a), n2(f.page[1] - b - 1.5), 'm', n2(a), n2(f.page[1] - b + 1.5), 'l S'].join(' '))); }
      pages[pg].push(s.join('\n'));
    });
    if (!pages.length) pages.push([]);
    const obj = ['<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</PrintScaling/None>>>>', '<</Type/Pages/Count ' + pages.length + '/Kids[' + pages.map((p, k) => (4 + 2 * k) + ' 0 R').join(' ') + ']>>', '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>'];
    pages.forEach((p, k) => { const c = p.join('\n'); obj.push('<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + n2(f.page[0]) + ' ' + n2(f.page[1]) + ']/Resources<</Font<</F1 3 0 R>>>>/Contents ' + (5 + 2 * k) + ' 0 R>>', '<</Length ' + c.length + '>>\nstream\n' + c + '\nendstream'); });
    let s = '%PDF-1.4\n'; const pos = obj.map((o, k) => { const q = s.length; s += (k + 1) + ' 0 obj\n' + o + '\nendobj\n'; return q; }), x = s.length;
    s += 'xref\n0 ' + (obj.length + 1) + '\n0000000000 65535 f \n' + pos.map(q => ('0000000000' + q).slice(-10) + ' 00000 n \n').join('') + 'trailer\n<</Size ' + (obj.length + 1) + '/Root 1 0 R>>\nstartxref\n' + x + '\n%%EOF';
    const u = new Uint8Array(s.length); for (let k = 0; k < s.length; k++) u[k] = s.charCodeAt(k); return u;
  };

  /* Ce qui gêne la lecture. Rend des phrases, les plus graves d'abord. */
  const lum = h => [1, 3, 5].map(i => { const v = parseInt(h.substr(i, 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
  Codes.conseils = function (code, o) {
    const l = [], p = plan(code, o), f = o.fond === 'aucun' ? '#ffffff' : o.fond || '#ffffff', a = lum(o.couleur || '#000000'), b = lum(f), k = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    if (a >= b) l.push('Code clair sur fond foncé : beaucoup de lecteurs ne le lisent pas. Inverse les couleurs.');
    else if (k < 4) l.push('Couleurs trop proches (contraste ' + k.toFixed(1).replace('.', ',') + '). Assombris le code ou éclaircis le fond.');
    const min = code.type === 'datamatrix' ? .25 : code.barres ? .19 : .35;
    if (p.module < min) l.push('Trop petit pour son contenu : chaque ' + (code.barres ? 'barre fine' : 'carré') + ' fait ' + p.module.toFixed(2).replace('.', ',') + ' mm. Vise au moins ' + Math.ceil(p.L * min / p.module) + ' mm de large' + (code.type === 'qr' && code.niveau !== 'L' ? ', ou baisse la correction' : '') + '.');
    if (o.logo && code.type === 'qr') { if (code.niveau !== 'H') l.push('Avec un logo, garde la correction élevée (H).'); if ((o.logoPart || .2) > .22) l.push('Logo trop grand : il cache une partie du code.'); }
    if (code.type === 'qr' && code.version > 25) l.push('Code très dense : il demandera un bon téléphone et une impression nette.');
    if (o.fond === 'aucun') l.push('Sans fond, pose le code sur une surface claire et unie.');
    return l;
  };
