  /* Data Matrix ECC 200, ISO/IEC 16022. Carrés de 10 à 132 et rectangles
     (le 144, dont l'entrelacement est lu différemment selon les lecteurs, est écarté). Encodage ASCII (chiffres par paires), C40 ou octets : le plus court gagne. */
  const DM = (() => {
    const G = galois(0x12D);
    // [lignes, colonnes, lignes par région, colonnes par région, mots de données, mots de correction, blocs]
    const T = [[10, 10, 8, 8, 3, 5, 1], [12, 12, 10, 10, 5, 7, 1], [14, 14, 12, 12, 8, 10, 1], [16, 16, 14, 14, 12, 12, 1], [18, 18, 16, 16, 18, 14, 1], [20, 20, 18, 18, 22, 18, 1], [22, 22, 20, 20, 30, 20, 1], [24, 24, 22, 22, 36, 24, 1], [26, 26, 24, 24, 44, 28, 1],
      [32, 32, 14, 14, 62, 36, 1], [36, 36, 16, 16, 86, 42, 1], [40, 40, 18, 18, 114, 48, 1], [44, 44, 20, 20, 144, 56, 1], [48, 48, 22, 22, 174, 68, 1], [52, 52, 24, 24, 204, 84, 2], [64, 64, 14, 14, 280, 112, 2], [72, 72, 16, 16, 368, 144, 4], [80, 80, 18, 18, 456, 192, 4],
      [88, 88, 20, 20, 576, 224, 4], [96, 96, 22, 22, 696, 272, 4], [104, 104, 24, 24, 816, 336, 6], [120, 120, 18, 18, 1050, 408, 6], [132, 132, 20, 20, 1304, 496, 8]];
    const R = [[8, 18, 6, 16, 5, 7, 1], [8, 32, 6, 14, 10, 11, 1], [12, 26, 10, 24, 16, 14, 1], [12, 36, 10, 16, 22, 18, 1], [16, 36, 14, 16, 32, 24, 1], [16, 48, 14, 22, 49, 28, 1]];

    function ascii(t) { const o = []; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); if (c > 255) return null; if (/^\d\d$/.test(t.substr(i, 2))) { o.push(130 + +t.substr(i, 2)); i++; } else if (c > 127) o.push(235, c - 127); else o.push(c + 1); } return o; }
    // C40 : majuscules, chiffres et espace, trois caractères pour deux mots. On ne l'utilise que pour ces textes-là, fin de message en ASCII.
    function c40(t) {
      if (!/^[0-9A-Z ]+$/.test(t) || t.length < 4) return null;
      const v = c => c === ' ' ? 3 : c <= '9' ? +c + 4 : c.charCodeAt(0) - 51, k = t.length - t.length % 3, o = [230];
      for (let i = 0; i < k; i += 3) { const x = 1600 * v(t[i]) + 40 * v(t[i + 1]) + v(t[i + 2]) + 1; o.push(x >> 8, x & 255); }
      o.push(254); return o.concat(ascii(t.slice(k)));
    }
    function octets(t) {
      let d = latin1(t); const tete = []; if (!d) { d = utf8(t); tete.push(241, 27); }   // ECI 26 : UTF-8
      const o = tete.concat(231), brouille = x => { const p = o.length + 1, r = 149 * p % 255 + 1, y = x + r; o.push(y > 255 ? y - 256 : y); };
      if (d.length < 250) brouille(d.length); else { brouille(Math.floor(d.length / 250) + 249); brouille(d.length % 250); }
      d.forEach(brouille); return o;
    }
    // Placement des modules, norme annexe F : diagonales de « L » (utah) et quatre cas de coin
    function placer(mots, nl, nc) {
      const A = new Array(nl * nc).fill(-1), mod = (l, c, k, b) => { if (l < 0) { l += nl; c += 4 - (nl + 4) % 8; } if (c < 0) { c += nc; l += 4 - (nc + 4) % 8; } A[l * nc + c] = mots[k] >> (8 - b) & 1; };
      const huit = (P, k) => P.forEach((p, i) => mod(p[0], p[1], k, i + 1));
      const utah = (l, c, k) => huit([[l - 2, c - 2], [l - 2, c - 1], [l - 1, c - 2], [l - 1, c - 1], [l - 1, c], [l, c - 2], [l, c - 1], [l, c]], k);
      let k = 0, l = 4, c = 0;
      do {
        if (l === nl && c === 0) huit([[nl - 1, 0], [nl - 1, 1], [nl - 1, 2], [0, nc - 2], [0, nc - 1], [1, nc - 1], [2, nc - 1], [3, nc - 1]], k++);
        if (l === nl - 2 && c === 0 && nc % 4) huit([[nl - 3, 0], [nl - 2, 0], [nl - 1, 0], [0, nc - 4], [0, nc - 3], [0, nc - 2], [0, nc - 1], [1, nc - 1]], k++);
        if (l === nl - 2 && c === 0 && nc % 8 === 4) huit([[nl - 3, 0], [nl - 2, 0], [nl - 1, 0], [0, nc - 2], [0, nc - 1], [1, nc - 1], [2, nc - 1], [3, nc - 1]], k++);
        if (l === nl + 4 && c === 2 && !(nc % 8)) huit([[nl - 1, 0], [nl - 1, nc - 1], [0, nc - 3], [0, nc - 2], [0, nc - 1], [1, nc - 3], [1, nc - 2], [1, nc - 1]], k++);
        do { if (l < nl && c >= 0 && A[l * nc + c] < 0) utah(l, c, k++); l -= 2; c += 2; } while (l >= 0 && c < nc);
        l += 1; c += 3;
        do { if (l >= 0 && c < nc && A[l * nc + c] < 0) utah(l, c, k++); l += 2; c -= 2; } while (l < nl && c >= 0);
        l += 3; c += 1;
      } while (l < nl || c < nc);
      if (A[nl * nc - 1] < 0) { A[nl * nc - 1] = A[nl * nc - nc - 2] = 1; }
      return A.map(x => x > 0 ? 1 : 0);
    }
    /* o : { rectangle: true } pour un code allongé (petites pièces, tranches) */
    return function (texte, o) {
      o = o || {}; texte = String(texte); if (!texte) throw new ErreurCode('Rien à encoder.');
      const d = [ascii(texte), c40(texte), octets(texte)].filter(x => x).sort((a, b) => a.length - b.length)[0];
      const f = (o.rectangle ? R : T).filter(t => t[4] >= d.length)[0];
      if (!f) throw new ErreurCode(o.rectangle ? 'Contenu trop long pour un Data Matrix rectangulaire : prends le carré.' : 'Contenu trop long pour un Data Matrix.');
      const [nl, nc, rl, rc, nd, ne, nb] = f, mots = d.slice();
      if (mots.length < nd) mots.push(129);
      while (mots.length < nd) { const p = mots.length + 1, x = 129 + 149 * p % 253 + 1; mots.push(x > 254 ? x - 254 : x); }
      const ec = new Array(ne), par = ne / nb;
      for (let i = 0; i < nb; i++) { const b = []; for (let j = i; j < nd; j += nb) b.push(mots[j]); G.correction(b, par, 1).forEach((x, j) => { ec[j * nb + i] = x; }); }
      const H = nl / (rl + 2), V = nc / (rc + 2), A = placer(mots.concat(ec), rl * H, rc * V);
      const noir = (x, y) => { const ly = y % (rl + 2), lx = x % (rc + 2);
        if (lx === 0 || ly === rl + 1) return true; if (ly === 0) return lx % 2 === 0; if (lx === rc + 1) return ly % 2 === 1;
        return !!A[(Math.floor(y / (rl + 2)) * rl + ly - 1) * rc * V + Math.floor(x / (rc + 2)) * rc + lx - 1]; };
      return { type: 'datamatrix', n: nc, m: nl, marge: 2, mots: d, noir };
    };
  })();
  Codes.encodeurs.datamatrix = DM;
