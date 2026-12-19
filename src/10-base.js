  /* Codes : fabrication et lecture. Aucun appel réseau. Chrome 78 (Android 7).
     Un encodeur rend { type, n, m, noir(x, y) } pour un code carré, ou { type, barres:[0|1…], gardes } pour un code à barres. */
  const Codes = { VERSION: '@VERSION@', encodeurs: {} };
  class ErreurCode extends Error { constructor(m) { super(m); this.name = 'ErreurCode'; } }

  const utf8 = t => { const o = []; for (const c of unescape(encodeURIComponent(t))) o.push(c.charCodeAt(0)); return o; };
  const latin1 = t => /^[\x00-\xff]*$/.test(t) ? Array.from(t, c => c.charCodeAt(0)) : null;

  // Corps de Galois GF(256), polynôme au choix : 0x11D pour le QR code, 0x12D pour Data Matrix.
  function galois(poly) {
    const exp = new Uint8Array(512), log = new Uint8Array(256); let x = 1;
    for (let i = 0; i < 255; i++) { exp[i] = x; log[x] = i; x <<= 1; if (x & 256) x ^= poly; }
    for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];
    const mul = (a, b) => a && b ? exp[log[a] + log[b]] : 0, memo = {};
    // polynôme générateur de degré n, racines a^base … a^(base+n-1) ; coefficient de tête omis
    const gen = (n, base) => { const k = n + '.' + base; if (memo[k]) return memo[k];
      let g = [1]; for (let i = 0; i < n; i++) { const r = exp[base + i], h = new Array(g.length + 1).fill(0); g.forEach((c, j) => { h[j] ^= c; h[j + 1] ^= mul(c, r); }); g = h; }
      return (memo[k] = g.slice(1)); };
    const correction = (data, n, base) => { const g = gen(n, base), r = new Array(n).fill(0);
      data.forEach(d => { const f = d ^ r.shift(); r.push(0); if (f) g.forEach((c, i) => { r[i] ^= mul(c, f); }); }); return r; };
    return { correction };
  }
