  /* Contenus : un formulaire par usage, et la phrase normalisée qui va dans le code. */
  const propre = s => String(s == null ? '' : s).trim(), lignes = s => propre(s).split(/\n/).map(propre).filter(x => x);
  const wifi = s => propre(s).replace(/([\\;,:"])/g, '\\$1');
  const vc = s => propre(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  const dateICS = s => { const m = /^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d))?/.exec(s || ''); return m ? m[1] + m[2] + m[3] + (m[4] ? 'T' + m[4] + m[5] + '00' : '') : ''; };
  const exige = (v, q) => { if (!propre(v)) throw new ErreurCode('Il manque : ' + q + '.'); return propre(v); };
  function ibanJuste(i) { i = i.slice(4) + i.slice(0, 4); let r = 0; for (const c of i) { const v = c >= 'A' ? String(c.charCodeAt(0) - 55) : c; for (const d of v) r = (r * 10 + +d) % 97; } return r === 1; }
  const T = (id, nom, plus) => Object.assign({ id, nom }, plus);
  Codes.CONTENUS = [
    { id: 'texte', nom: 'Texte', ico: 'T', champs: [T('t', 'Texte', { long: 1, ex: 'PIÈCE 0042 · lot 7' })], faire: c => exige(c.t, 'le texte'), titre: c => c.t },
    { id: 'url', nom: 'Adresse web', ico: '🌐', champs: [T('u', 'Adresse', { mode: 'url', ex: 'exemple.fr/notice' })], faire: c => { const u = exige(c.u, 'l\'adresse'); return /^[a-z][a-z0-9+.-]*:/i.test(u) ? u : 'https://' + u; }, titre: c => c.u },
    { id: 'ref', nom: 'Référence interne', ico: '🔧', champs: [T('g', 'De quoi s\'agit-il ?', { choix: [['piece', 'Pièce'], ['machine', 'Machine'], ['benne', 'Benne'], ['conteneur', 'Conteneur'], ['affaire', 'Affaire']] }), T('r', 'Référence', { ex: 'A15-0042' }), T('d', 'Désignation (facultatif)', { ex: 'Bride tournée Ø 120' })],
      faire: c => 'utillage:' + (c.g || 'piece') + '/' + encodeURIComponent(exige(c.r, 'la référence')).replace(/%20/g, '+') + (propre(c.d) ? '?d=' + encodeURIComponent(propre(c.d)).replace(/%20/g, '+') : ''), titre: c => c.r, legende: c => propre(c.r) + (propre(c.d) ? '\n' + propre(c.d) : '') },
    { id: 'wifi', nom: 'Wi-Fi', ico: '📶', champs: [T('s', 'Nom du réseau', { ex: 'Atelier' }), T('p', 'Mot de passe', { secret: 1 }), T('k', 'Sécurité', { choix: [['WPA', 'WPA / WPA2 / WPA3'], ['WEP', 'WEP (ancien)'], ['nopass', 'Réseau ouvert']] }), T('h', 'Réseau masqué', { case: 1 })],
      faire: c => { const k = c.k || 'WPA', s = wifi(exige(c.s, 'le nom du réseau')); if (k !== 'nopass') exige(c.p, 'le mot de passe'); return 'WIFI:T:' + k + ';S:' + s + ';' + (k === 'nopass' ? '' : 'P:' + String(c.p).replace(/([\\;,:"])/g, '\\$1') + ';') + (c.h ? 'H:true;' : '') + ';'; }, titre: c => c.s },
    { id: 'contact', nom: 'Contact', ico: '👤', champs: [T('p', 'Prénom'), T('n', 'Nom'), T('o', 'Société'), T('f', 'Fonction'), T('tel', 'Téléphones, un par ligne', { long: 1, mode: 'tel' }), T('mail', 'Adresses e-mail, une par ligne', { long: 1, mode: 'email' }), T('adr', 'Adresses postales, une par ligne', { long: 1, ex: '12 rue des Lilas, 91000 Évry' }), T('url', 'Liens, un par ligne', { long: 1, mode: 'url' }), T('b', 'Anniversaire', { date: 1 }), T('img', 'Lien vers la photo', { mode: 'url', aide: 'Une photo intégrée ne tient pas dans un QR code lisible : on met son adresse.' }), T('note', 'Note', { long: 1 })],
      faire: c => { if (!propre(c.p) && !propre(c.n) && !propre(c.o)) throw new ErreurCode('Il manque : un nom, un prénom ou une société.');
        const l = ['BEGIN:VCARD', 'VERSION:3.0', 'N:' + vc(c.n) + ';' + vc(c.p) + ';;;', 'FN:' + vc([propre(c.p), propre(c.n)].filter(x => x).join(' ') || c.o)];
        if (propre(c.o)) l.push('ORG:' + vc(c.o)); if (propre(c.f)) l.push('TITLE:' + vc(c.f)); lignes(c.tel).forEach(t => { const n = t.replace(/[^\d+]/g, ''); l.push('TEL;TYPE=' + (/^(0|\+33)[67]/.test(n) ? 'CELL' : 'VOICE') + ':' + n); }); lignes(c.mail).forEach(m => l.push('EMAIL:' + m));
        lignes(c.adr).forEach(a => { const m = /^(.*?)[, ]+(\d{5})\s+(.+)$/.exec(a); l.push('ADR:;;' + (m ? vc(m[1]) + ';' + vc(m[3]) + ';;' + m[2] + ';' : vc(a) + ';;;;')); }); lignes(c.url).forEach(u => l.push('URL:' + (/^[a-z]+:/i.test(u) ? u : 'https://' + u)));
        if (propre(c.b)) l.push('BDAY:' + c.b); if (propre(c.img)) l.push('PHOTO;VALUE=uri:' + propre(c.img)); if (propre(c.note)) l.push('NOTE:' + vc(c.note)); return l.concat('END:VCARD').join('\n'); }, titre: c => [propre(c.p), propre(c.n)].filter(x => x).join(' ') || c.o },
    { id: 'tel', nom: 'Téléphone', ico: '📞', champs: [T('n', 'Numéro', { mode: 'tel', ex: '01 23 45 67 89' })], faire: c => 'tel:' + exige(c.n, 'le numéro').replace(/[^\d+*#]/g, ''), titre: c => c.n },
    { id: 'sms', nom: 'SMS', ico: '💬', champs: [T('n', 'Numéro', { mode: 'tel' }), T('m', 'Message', { long: 1 })], faire: c => 'SMSTO:' + exige(c.n, 'le numéro').replace(/[^\d+]/g, '') + ':' + propre(c.m), titre: c => c.n },
    { id: 'mail', nom: 'E-mail', ico: '✉️', champs: [T('a', 'Adresse', { mode: 'email' }), T('s', 'Objet'), T('m', 'Message', { long: 1 })], faire: c => { const q = [['subject', c.s], ['body', c.m]].filter(x => propre(x[1])).map(x => x[0] + '=' + encodeURIComponent(propre(x[1]))).join('&'); return 'mailto:' + exige(c.a, 'l\'adresse') + (q ? '?' + q : ''); }, titre: c => c.a },
    { id: 'geo', nom: 'Position', ico: '📍', champs: [T('la', 'Latitude', { nombre: 1, ex: '48,6367' }), T('lo', 'Longitude', { nombre: 1, ex: '2,2453' })], faire: c => { const a = +String(exige(c.la, 'la latitude')).replace(',', '.'), o = +String(exige(c.lo, 'la longitude')).replace(',', '.'); if (!(Math.abs(a) <= 90 && Math.abs(o) <= 180)) throw new ErreurCode('Latitude entre -90 et 90, longitude entre -180 et 180.'); return 'geo:' + a + ',' + o; }, titre: c => c.la + ' ; ' + c.lo },
    { id: 'agenda', nom: 'Rendez-vous', ico: '📅', champs: [T('t', 'Titre'), T('d', 'Début', { moment: 1 }), T('f', 'Fin', { moment: 1 }), T('l', 'Lieu'), T('n', 'Note', { long: 1 })], faire: c => { const d = dateICS(exige(c.d, 'le début')), f = dateICS(c.f); if (f && f < d) throw new ErreurCode('La fin est avant le début.'); return ['BEGIN:VEVENT', 'SUMMARY:' + vc(exige(c.t, 'le titre')), 'DTSTART:' + d].concat(f ? ['DTEND:' + f] : [], propre(c.l) ? ['LOCATION:' + vc(c.l)] : [], propre(c.n) ? ['DESCRIPTION:' + vc(c.n)] : [], 'END:VEVENT').join('\n'); }, titre: c => c.t },
    { id: 'sepa', nom: 'Virement', ico: '€', champs: [T('n', 'Bénéficiaire'), T('i', 'IBAN'), T('b', 'BIC (facultatif)'), T('m', 'Montant en euros', { nombre: 1 }), T('r', 'Motif')], max: 'M', faire: c => {
      const n = exige(c.n, 'le bénéficiaire').slice(0, 70), i = exige(c.i, 'l\'IBAN').replace(/\s/g, '').toUpperCase(); if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(i) || !ibanJuste(i)) throw new ErreurCode('IBAN faux : un caractère est sans doute mal recopié.');
      let m = ''; if (propre(c.m)) { const v = +String(c.m).replace(/\s/g, '').replace(',', '.'); if (!(v >= .01 && v <= 999999999.99)) throw new ErreurCode('Montant illisible.'); m = 'EUR' + v.toFixed(2); }
      return ['BCD', '002', '1', 'SCT', propre(c.b).replace(/\s/g, '').toUpperCase(), n, i, m, '', '', propre(c.r).slice(0, 140)].join('\n').replace(/\n+$/, ''); }, titre: c => c.n }];
  Codes.contenu = id => Codes.CONTENUS.filter(c => c.id === id)[0];

  /* Reconnaît un texte lu : { genre, nom, resume, ouvrir } */
  Codes.reconnaitre = function (t) {
    const un = (g, n, r, o) => ({ genre: g, nom: n, resume: r, ouvrir: o || '' }), ch = k => { const m = new RegExp('(?:^|\\n)' + k + '[^:\\n]*:([^\\n\\r]*)', 'i').exec(t); return m ? m[1].replace(/\\n/g, '\n').replace(/\\([,;\\])/g, '$1') : ''; };
    if (/^https?:/i.test(t)) return un('url', 'Adresse web', t, t);
    if (/^utillage:/i.test(t)) { const m = /^utillage:([^/]+)\/([^?]*)(?:\?d=(.*))?/i.exec(t), d = s => { try { return decodeURIComponent((s || '').replace(/\+/g, ' ')); } catch (e) { return s; } }; return m ? un('ref', 'Référence interne', m[1] + ' ' + d(m[2]) + (m[3] ? ' · ' + d(m[3]) : '')) : un('texte', 'Texte', t); }
    if (/^WIFI:/i.test(t)) { const v = k => { const m = new RegExp('[:;]' + k + ':((?:\\\\.|[^;\\\\])*)').exec(t); return m ? m[1].replace(/\\(.)/g, '$1') : ''; }; return un('wifi', 'Wi-Fi', 'Réseau ' + v('S') + (v('P') ? '\nMot de passe ' + v('P') : '\nRéseau ouvert')); }
    if (/^BEGIN:VCARD/i.test(t)) return un('contact', 'Contact', [ch('FN'), ch('ORG'), ch('TEL'), ch('EMAIL')].filter(x => x).join('\n'));
    if (/^BEGIN:VEVENT/i.test(t)) return un('agenda', 'Rendez-vous', [ch('SUMMARY'), ch('DTSTART'), ch('LOCATION')].filter(x => x).join('\n'));
    if (/^BCD\r?\n/.test(t)) { const l = t.split(/\r?\n/); return un('sepa', 'Virement', [l[5], l[6], (l[7] || '').replace('EUR', '') + ' €', l[10]].filter(x => x && x !== ' €').join('\n')); }
    if (/^tel:/i.test(t)) return un('tel', 'Téléphone', t.slice(4), t); if (/^sms(to)?:/i.test(t)) return un('sms', 'SMS', t.replace(/^sms(to)?:/i, '').replace(':', '\n')); if (/^mailto:/i.test(t)) return un('mail', 'E-mail', t.slice(7).split('?')[0], t); if (/^geo:/i.test(t)) return un('geo', 'Position', t.slice(4), t);
    return un('texte', 'Texte', t);
  };

  /* Série : une ligne par code, « contenu ; légende ; copies ». Accepte le copier-coller d'un tableur et les CSV. */
  Codes.serie = function (texte) {
    const l = String(texte || '').replace(/^\ufeff/, '').split(/\r?\n/).filter(x => x.trim()), sep = l.some(x => x.indexOf('\t') >= 0) ? '\t' : l.some(x => x.indexOf(';') >= 0) ? ';' : null;
    const couper = x => { if (!sep) return [x]; const o = []; let s = '', q = false; for (let i = 0; i < x.length; i++) { const c = x[i]; if (c === '"') { if (q && x[i + 1] === '"') { s += '"'; i++; } else if (q || !s) q = !q; else s += c; } else if (c === sep && !q) { o.push(s); s = ''; } else s += c; } return o.concat(s); };
    const r = l.map((x, i) => { const c = couper(x).map(propre), n = parseInt(c[2], 10); return { ligne: i + 1, contenu: c[0], legende: c[1] || '', copies: n > 0 ? Math.min(n, 500) : 1 }; });
    if (r.length > 1 && /^(contenu|code|r[ée]f(érence|erence)?|texte)$/i.test(r[0].contenu)) r.shift();   // ligne de titres
    return r.filter(x => x.contenu);
  };
