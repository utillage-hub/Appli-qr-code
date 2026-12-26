/* Lit un code dans une image. Essaie plusieurs tailles, les quatre sens, puis l'image en négatif :
   une photo prise à la va-vite est rarement droite ni bien cadrée. Renvoie { texte, format } ou null. */
var CodesLecteur = (function () {
  'use strict';
  var Z = (typeof ZXing !== 'undefined') ? ZXing : null;
  var NOMS = { QR_CODE: 'QR code', DATA_MATRIX: 'Data Matrix', CODE_128: 'Code 128', EAN_13: 'EAN-13', EAN_8: 'EAN-8', UPC_A: 'UPC-A', CODE_39: 'Code 39', ITF: 'ITF', PDF_417: 'PDF417', AZTEC: 'Aztec', CODABAR: 'Codabar', CODE_93: 'Code 93', UPC_E: 'UPC-E' };
  function gris(img, cadre, max, quart) {
    var k = Math.min(1, max / Math.max(cadre[2], cadre[3])), w = Math.max(1, Math.round(cadre[2] * k)), h = Math.max(1, Math.round(cadre[3] * k)), c = document.createElement('canvas'), q = quart % 2;
    c.width = q ? h : w; c.height = q ? w : h; var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.translate(c.width / 2, c.height / 2); g.rotate(quart * Math.PI / 2); g.drawImage(img, cadre[0], cadre[1], cadre[2], cadre[3], -w / 2, -h / 2, w, h);
    var d = g.getImageData(0, 0, c.width, c.height).data, l = new Uint8ClampedArray(c.width * c.height); for (var i = 0, j = 0; j < l.length; i += 4, j++) l[j] = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8;
    return { l: l, w: c.width, h: c.height };
  }
  function essai(g, inverse) {
    var s = new Z.RGBLuminanceSource(g.l, g.w, g.h), h = new Map(); if (inverse) s = new Z.InvertedLuminanceSource(s); h.set(Z.DecodeHintType.TRY_HARDER, true);
    var bin = [Z.HybridBinarizer, Z.GlobalHistogramBinarizer];
    for (var i = 0; i < 2; i++) {
      try { var m = new Z.MultiFormatReader(), r = m.decode(new Z.BinaryBitmap(new bin[i](s)), h), n = Z.BarcodeFormat[r.getBarcodeFormat()]; return { texte: r.getText(), format: NOMS[n] || n }; } catch (e) { /* rien à cette taille */ }
    }
    return null;
  }
  var souffle = function () { return new Promise(function (ok) { setTimeout(ok, 0); }); };
  async function lire(img) {
    var W = img.naturalWidth || img.width, H = img.naturalHeight || img.height, tout = [0, 0, W, H], m = Math.min(W, H) * .6, centre = [(W - m) / 2, (H - m) / 2, m, m];
    var plan = [[tout, 900, 0], [tout, 500, 0], [centre, 800, 0], [tout, 1600, 0], [tout, 900, 1], [tout, 900, 2], [tout, 900, 3], [tout, 900, 0, 1], [tout, 300, 0], [centre, 1400, 0]];
    for (var i = 0; i < plan.length; i++) { await souffle(); var p = plan[i], r = essai(gris(img, p[0], p[1], p[2]), p[3]); if (r) return r; }
    return null;
  }
  /* Lecture en direct : un seul essai rapide par image, en alternant cadre de visée, image entière, sens et négatif. */
  var tour = 0;
  function direct(v) {
    var W = v.videoWidth, H = v.videoHeight; if (!W) return null;
    var m = Math.min(W, H) * .72, c = [(W - m) / 2, (H - m) / 2, m, m], t = [0, 0, W, H], plan = [[c, 520, 0], [t, 720, 0], [c, 800, 0], [c, 520, 1], [c, 520, 0, 1], [t, 1000, 0]], p = plan[tour++ % plan.length];
    return essai(gris(v, p[0], p[1], p[2]), p[3]);
  }
  return { lire: lire, direct: direct };
})();
