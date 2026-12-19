/* Vecteurs : un contenu connu doit donner une matrice connue. node tests/vecteurs.js
   Les empreintes ont été relevées le 19/12/2026 après comparaison avec d'autres encodeurs (voir tests/README.md). */
const C = require('../dist/codes.js'), crypto = require('crypto'), fs = require('fs'), F = __dirname + '/vecteurs.json';
const CAS = [['qr', 'HELLO WORLD', { niveau: 'Q', monter: false }], ['qr', '01234567', { niveau: 'M', monter: false }], ['qr', 'PIÈCE 0042 · lot 7', { niveau: 'H' }], ['qr', 'utillage:piece/A15-0042?d=Bride+tourn%C3%A9e', { niveau: 'H' }], ['qr', 'x'.repeat(1200), { niveau: 'L' }],
  ['datamatrix', '123456', {}], ['datamatrix', 'A15-0042', {}], ['datamatrix', 'Pièce Ø 120', {}], ['datamatrix', 'LOT '.repeat(60), {}], ['code128', 'A15-0042', {}], ['code128', '0123456789', {}], ['code128', 'Lot 42 / b', {}], ['ean13', '376000000001', {}], ['ean13', '4006381333931', {}]];
const image = c => c.barres ? Array.from(c.barres, x => x ? 1 : 0).join('') : Array.from({ length: c.m }, (_, y) => Array.from({ length: c.n }, (_, x) => c.noir(x, y) ? 1 : 0).join('')).join('/');
const r = CAS.map(([t, s, o]) => { const c = C.encodeurs[t](s, o); return { type: t, texte: s.slice(0, 40), taille: c.barres ? c.barres.length : c.n + 'x' + c.m, empreinte: crypto.createHash('sha256').update(image(c)).digest('hex').slice(0, 24) }; });
if (process.argv[2] === '--relever') { fs.writeFileSync(F, JSON.stringify(r, null, 1) + '\n'); console.log('Relevé :', r.length); process.exit(); }
const a = JSON.parse(fs.readFileSync(F)); let n = 0; r.forEach((x, i) => { if (JSON.stringify(x) !== JSON.stringify(a[i])) { n++; console.log('FAUX', x, a[i]); } });
// EAN : le motif officiel de 4006381333931, écrit à la main depuis la table de la norme
const ean = image(C.encodeurs.ean13('4006381333931', {})), attendu = '101' + '0001101' + '0100111' + '0101111' + '0111101' + '0001001' + '0110011' + '01010' + '1000010' + '1000010' + '1000010' + '1110100' + '1000010' + '1100110' + '101';
if (ean !== attendu) { n++; console.log('FAUX EAN de la norme'); }
// Data Matrix « 123456 » : les mots de l'exemple de la norme ISO 16022
const m = Array.from(C.encodeurs.datamatrix('123456', {}).mots).join(' '); if (m.indexOf('142 164 186') !== 0) { n++; console.log('FAUX Data Matrix de la norme', m); }
// refus attendus
[['ean13', '3760000000019'], ['ean13', '12'], ['code128', 'é€'], ['qr', 'x'.repeat(5000)]].forEach(([t, s]) => { try { C.encodeurs[t](s, { niveau: 'H' }); n++; console.log('FAUX : aurait dû refuser', t, s.slice(0, 20)); } catch (e) { if (!(e instanceof Error) || e.name !== 'ErreurCode') throw e; } });
console.log(n ? n + ' faute(s)' : 'Vecteurs : ' + (r.length + 6) + ' vérifications, tout est bon'); process.exit(n ? 1 : 0);
