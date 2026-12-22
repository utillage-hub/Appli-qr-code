  /* Fiche contact : une personne ou une société, ses numéros et adresses étiquetés, et une note
     qui suit toujours la même trame. Mêmes données pour les contacts du téléphone, Google Contacts,
     la vCard et le QR code. Fonctions pures : aucun écran, aucun réseau ici. */
  const F = Codes.fiche = {};
  const aujourdhui = () => { const d = new Date(), z = n => ('0' + n).slice(-2); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); };
  F.aujourdhui = aujourdhui;
  F.dateFr = s => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); return m ? m[3] + '/' + m[2] + '/' + m[1] : propre(s); };

  F.nouvelle = () => ({ id: 'f' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36), cree: aujourdhui(), modifie: aujourdhui(),
    personnes: [], tels: [], mails: [], adresses: [], sites: [], societe: {}, secteur: '', ape: '', machines: [],
    rencontre: {}, donnePar: {}, imports: [], notes: '' });
  /* Complète une fiche venue d'ailleurs (ancienne version, fichier) avec les champs manquants. */
  F.complete = f => { const n = F.nouvelle(); Object.keys(n).forEach(k => { if (f[k] == null) f[k] = n[k]; }); return f; };

  /* ---------- noms ---------- */
  const majuscule = m => m.toLowerCase().replace(/(^|[\s'’-])([a-zà-öø-ÿ])/g, (x, a, b) => a + b.toUpperCase());
  F.prenom = s => majuscule(propre(s));
  F.nom = s => propre(s).toUpperCase();
  F.nomComplet = p => p ? [F.prenom(p.prenom), F.nom(p.nom)].filter(x => x).join(' ') : '';
  /* « pierre dupont », « DUPONT Pierre », « Pierre Dupont » → { prenom, nom }. Le nom est le mot écrit en majuscules, sinon le dernier. */
  F.couperNom = s => {
    const m = propre(s).replace(/\s+/g, ' ').split(' ').filter(x => x); if (!m.length) return { prenom: '', nom: '' };
    if (m.length === 1) return { prenom: '', nom: F.nom(m[0]) };
    const maj = m.filter(x => x.length > 1 && x === x.toUpperCase() && /[A-ZÀ-Ý]/.test(x));
    if (maj.length && maj.length < m.length) return { prenom: F.prenom(m.filter(x => maj.indexOf(x) < 0).join(' ')), nom: F.nom(maj.join(' ')) };
    return { prenom: F.prenom(m.slice(0, -1).join(' ')), nom: F.nom(m[m.length - 1]) };
  };

  /* ---------- téléphones ---------- */
  /* Rend { local: « 06 12 34 56 78 », inter: « +33 6 12 34 56 78 », brut: « +33612345678 » } ou null. */
  F.tel = s => {
    let n = propre(s).replace(/\(0\)/g, '').replace(/[^\d+]/g, ''); if (/^00/.test(n)) n = '+' + n.slice(2);
    if (/^0[1-9]\d{8}$/.test(n)) n = '+33' + n.slice(1);
    if (/^\+33[1-9]\d{8}$/.test(n)) { const l = '0' + n.slice(3); return { local: l.replace(/(\d\d)(?=\d)/g, '$1 '), inter: '+33 ' + l[1] + ' ' + l.slice(2).replace(/(\d\d)(?=\d)/g, '$1 '), brut: n }; }
    if (/^\+\d{7,15}$/.test(n)) return { local: n, inter: n, brut: n };
    if (/^\d{3,6}$/.test(n)) return { local: n, inter: n, brut: n };   // numéro court
    return null;
  };
  F.estMobile = s => /^\+33[67]/.test((F.tel(s) || {}).brut || '');

  /* ---------- numéros d'entreprise ---------- */
  const luhn = s => { let t = 0; for (let i = 0; i < s.length; i++) { let v = +s[s.length - 1 - i]; if (i % 2) { v *= 2; if (v > 9) v -= 9; } t += v; } return t % 10 === 0; };
  F.sirenValide = s => /^\d{9}$/.test(s) && luhn(s);
  F.siretValide = s => /^\d{14}$/.test(s) && (luhn(s) || /^356000000/.test(s));   // La Poste fait exception
  F.tva = siren => { if (!/^\d{9}$/.test(siren)) return ''; const c = (12 + 3 * (+siren % 97)) % 97; return 'FR' + ('0' + c).slice(-2) + siren; };
  F.groupes = (s, t) => { s = String(s || '').replace(/\D/g, ''); return t === 'siret' ? s.replace(/^(\d{3})(\d{3})(\d{3})(\d{5})$/, '$1 $2 $3 $4') : s.replace(/^(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3'); };
  F.EFFECTIFS = { NN: 'non renseigné', '00': '0 salarié', '01': '1 ou 2 salariés', '02': '3 à 5 salariés', '03': '6 à 9 salariés', 11: '10 à 19 salariés', 12: '20 à 49 salariés', 21: '50 à 99 salariés', 22: '100 à 199 salariés', 31: '200 à 249 salariés', 32: '250 à 499 salariés', 41: '500 à 999 salariés', 42: '1 000 à 1 999 salariés', 51: '2 000 à 4 999 salariés', 52: '5 000 à 9 999 salariés', 53: '10 000 salariés et plus' };
  /* Catégories juridiques (Insee) : les plus courantes au niveau 3, sinon le niveau 2. */
  F.FORMES = { 1000: 'Entrepreneur individuel', 5202: 'Société en nom collectif', 5306: 'Société en commandite simple', 5498: 'EURL', 5499: 'SARL', 5505: 'SA à participation ouvrière', 5599: 'SA à conseil d\'administration', 5699: 'SA à directoire', 5710: 'SAS', 5720: 'SASU', 5800: 'Société européenne', 6220: 'GIE', 6540: 'SCI', 6599: 'Société civile', 9220: 'Association déclarée', 9300: 'Fondation',
    10: 'Entrepreneur individuel', 21: 'Indivision', 22: 'Société créée de fait', 23: 'Société en participation', 31: 'Personne morale étrangère immatriculée au RCS', 32: 'Personne morale étrangère', 41: 'Établissement public industriel ou commercial', 51: 'Société coopérative commerciale', 52: 'Société en nom collectif', 53: 'Société en commandite', 54: 'SARL', 55: 'SA à conseil d\'administration', 56: 'SA à directoire', 57: 'SAS', 58: 'Société européenne', 61: 'Caisse d\'épargne', 62: 'GIE', 63: 'Coopérative agricole', 64: 'Mutuelle d\'assurance', 65: 'Société civile', 69: 'Autre personne morale au RCS', 71: 'Administration de l\'État', 72: 'Collectivité territoriale', 73: 'Établissement public administratif', 74: 'Personne morale de droit public', 81: 'Organisme de protection sociale', 82: 'Mutuelle', 83: 'Comité d\'entreprise', 84: 'Organisme professionnel', 85: 'Organisme de retraite', 91: 'Syndicat de copropriété', 92: 'Association', 93: 'Fondation', 99: 'Personne morale de droit privé' };
  F.forme = c => F.FORMES[c] || F.FORMES[String(c).slice(0, 2)] || '';
  F.activite = ape => { const c = propre(ape).toUpperCase().replace(/^(\d\d)\.?(\d\d)([A-Z])$/, '$1.$2$3'); return (Codes.NAF || {})[c] || ''; };

  /* ---------- étiquettes proposées ---------- */
  F.ETIQ_TEL = ['Standard', 'Accueil', 'Ligne directe', 'Mobile', 'Atelier', 'Commercial', 'Comptabilité', 'SAV', 'Fax'];
  F.ETIQ_MAIL = ['Contact', 'Commercial', 'Comptabilité', 'Devis', 'SAV'];
  F.ETIQ_ADR = ['Siège', 'Succursale', 'Établissement', 'Atelier', 'Dépôt', 'Livraison', 'Facturation'];
  F.ETIQ_SITE = ['Site web', 'LinkedIn', 'Google Maps', 'Facebook', 'Pappers', 'Annuaire'];
  F.RENCONTRES = ['Salon', 'Portes ouvertes', 'Visite', 'Rendez-vous', 'Appel', 'Prospection', 'Conférence', 'Formation', 'Chantier', 'Autre'];
  F.MACHINES = ['Tour CN', 'Tour conventionnel', 'Décolleteuse', 'Centre d\'usinage vertical', 'Centre d\'usinage horizontal', 'Centre 5 axes', 'Fraiseuse', 'Rectifieuse', 'Électroérosion à fil', 'Électroérosion par enfonçage', 'Presse plieuse', 'Cisaille', 'Découpe laser tôle', 'Découpe laser tube', 'Découpe plasma', 'Découpe jet d\'eau', 'Poinçonneuse', 'Rouleuse', 'Cintreuse', 'Robot de soudure', 'Poste à souder', 'Scie', 'Perceuse', 'Presse', 'Machine à mesurer', 'Imprimante 3D', 'Autre'];
  F.ETATS = ['Neuf', 'Bon état', 'Usé', 'À remplacer', 'À vendre'];
  /* Noms des personnes de la fiche, pour étiqueter un numéro ou un mail. */
  F.etiquettesPersonnes = f => (f.personnes || []).map(F.nomComplet).filter(x => x);

  /* ---------- nom affiché ---------- */
  F.titre = f => F.nomComplet((f.personnes || [])[0]) || propre((f.societe || {}).nom) || 'Fiche sans nom';
  F.sousTitre = f => { const p = (f.personnes || [])[0], s = propre((f.societe || {}).nom); return [p && F.nomComplet(p) ? propre(p.fonction) : '', p && F.nomComplet(p) ? s : propre((f.adresses || [])[0] && f.adresses[0].ville)].filter(x => x).join(' · '); };
  F.adresseTexte = a => [propre(a.rue), propre(a.complement), [propre(a.cp), propre(a.ville)].filter(x => x).join(' '), /^france$/i.test(propre(a.pays)) ? '' : propre(a.pays)].filter(x => x).join(', ');

  /* ---------- la note, toujours dans le même ordre ----------
     Ce qu'on cherche en ouvrant une fiche : qui, d'où on le connaît, la société, son métier, ses machines,
     puis ce qu'on a noté, et en dernier d'où viennent les informations. */
  const ligne = (l, x) => { x = propre(x); if (x) l.push(x); };
  F.machineTexte = m => {
    const n = parseInt(m.nombre, 10) > 1 ? parseInt(m.nombre, 10) + ' × ' : '', mm = [propre(m.marque), propre(m.modele)].filter(x => x).join(' ');
    return n + [propre(m.type) || 'Machine', mm + (propre(m.annee) ? ' (' + propre(m.annee) + ')' : ''), propre(m.cn) ? 'CN ' + propre(m.cn) : '', propre(m.capacites), propre(m.options), propre(m.etat), propre(m.projet), propre(m.remarques)].filter(x => x).join(' – ');
  };
  F.rencontreTexte = r => { r = r || {}; const quoi = [propre(r.type), propre(r.evenement) + (propre(r.nature) ? ' (' + propre(r.nature) + ')' : '')].filter(x => x).join(' – '); return [quoi, F.dateFr(r.date), propre(r.lieu)].filter(x => x).join(', '); };
  F.donneParTexte = d => { d = d || {}; const qui = [propre(d.qui), propre(d.societe) ? '(' + propre(d.societe) + ')' : ''].filter(x => x).join(' '); return qui ? qui + (d.date ? ', le ' + F.dateFr(d.date) : '') + (propre(d.comment) ? ' – ' + propre(d.comment) : '') : ''; };
  F.liens = s => { const n = String(s || '').replace(/\D/g, ''); return n.length >= 9 ? ['https://www.pappers.fr/entreprise/' + n.slice(0, 9), 'https://annuaire-entreprises.data.gouv.fr/entreprise/' + n.slice(0, 9)] : []; };

  /* o.court : version pour un QR code lisible (sans les liens ni l'historique, machines résumées). */
  F.note = (f, o) => {
    o = o || {}; const b = [], s = f.societe || {};
    const P = (f.personnes || []).filter(p => F.nomComplet(p) || propre(p.fonction));
    if (P.length) { b.push('🕵️ Contacts :'); P.forEach(p => { b.push('• ' + [F.nomComplet(p), propre(p.fonction)].filter(x => x).join(' – ')); if (propre(p.interets)) b.push('  Centres d\'intérêt : ' + propre(p.interets)); if (propre(p.notes)) b.push('  ' + propre(p.notes)); }); }
    const r = F.rencontreTexte(f.rencontre), d = F.donneParTexte(f.donnePar);
    if (r) b.push('Rencontre : ' + r); if (d) b.push('Donné par : ' + d);
    const so = [];
    ligne(so, s.nom ? 'Raison sociale : ' + propre(s.nom) + (propre(s.enseigne) && propre(s.enseigne) !== propre(s.nom) ? ' (' + propre(s.enseigne) + ')' : '') : '');
    ligne(so, [s.siren ? 'SIREN : ' + F.groupes(s.siren) : '', s.siret ? 'SIRET : ' + F.groupes(s.siret, 'siret') + (s.siretLib ? ' (' + s.siretLib + ')' : '') : ''].filter(x => x).join(' · '));
    ligne(so, s.tva ? 'N° TVA : ' + s.tva : '');
    ligne(so, [propre(s.forme) ? 'Forme : ' + propre(s.forme) : '', s.creation ? 'Créée le ' + F.dateFr(s.creation) : '', propre(s.effectif) ? 'Effectif : ' + propre(s.effectif) : ''].filter(x => x).join(' · '));
    ligne(so, propre(s.capital) ? 'Capital : ' + propre(s.capital) : '');
    ligne(so, propre(s.dirigeants) ? 'Dirigeants : ' + propre(s.dirigeants) : '');
    ligne(so, propre(s.etablissements) ? 'Établissements : ' + propre(s.etablissements) : '');
    (f.adresses || []).forEach(a => { const t = F.adresseTexte(a); if (t && !o.court) ligne(so, (propre(a.lib) || 'Adresse') + ' : ' + t); });
    ligne(so, propre(s.infos));
    if (!o.court) F.liens(s.siren || s.siret).forEach(l => so.push(l));
    if (so.length) { if (b.length) b.push(''); b.push('🗂️ Infos société :'); so.forEach(x => b.push(x)); }
    const sec = [propre(f.secteur), propre(f.ape) ? 'code APE ' + propre(f.ape).toUpperCase() : ''].filter(x => x);
    if (sec.length) { if (b.length) b.push(''); b.push('🛒 Secteur d\'activité : ' + (sec.length > 1 ? sec[0] + ' (' + sec[1] + ')' : sec[0])); }
    const M = (f.machines || []).filter(m => propre(m.type) || propre(m.marque) || propre(m.modele));
    if (M.length) { if (b.length) b.push(''); b.push('⚙️ Parc Machines :'); M.forEach(m => b.push('• ' + (o.court ? [parseInt(m.nombre, 10) > 1 ? parseInt(m.nombre, 10) + ' ×' : '', propre(m.type), propre(m.marque), propre(m.modele)].filter(x => x).join(' ') : F.machineTexte(m)))); }
    if (propre(f.notes)) { if (b.length) b.push(''); b.push('Notes : ' + propre(f.notes)); }
    if (!o.court) {
      const im = (f.imports || []).map(i => i.source + (i.date ? ' (' + F.dateFr(i.date) + ')' : '')).filter((x, i, l) => l.indexOf(x) === i);
      if (b.length) b.push(''); b.push('Fiche créée le ' + F.dateFr(f.cree) + (f.modifie && f.modifie !== f.cree ? ', modifiée le ' + F.dateFr(f.modifie) : '')); if (im.length) b.push('Importé : ' + im.join(', '));
    }
    return b.join('\n');
  };

  /* ---------- vCard 3.0 ----------
     Les étiquettes libres (« Standard », « Pierre DUPONT », « Siège ») passent par X-ABLabel, que lisent Google Contacts et l'iPhone. */
  const vcf = s => propre(s).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
  F.vcard = (f, o) => {
    o = o || {}; const p = (f.personnes || [])[0] || {}, s = f.societe || {}, l = ['BEGIN:VCARD', 'VERSION:3.0'], nom = F.nomComplet(p); let k = 0;
    const item = (ligne, lab, std) => { if (lab && std.indexOf(lab) < 0) { k++; l.push('item' + k + '.' + ligne); l.push('item' + k + '.X-ABLabel:' + vcf(lab)); } else l.push(ligne); };
    l.push('N:' + vcf(F.nom(p.nom)) + ';' + vcf(F.prenom(p.prenom)) + ';;;'); l.push('FN:' + vcf(nom || s.nom || 'Contact'));
    if (propre(s.nom)) l.push('ORG:' + vcf(s.nom)); if (propre(p.fonction) && nom) l.push('TITLE:' + vcf(p.fonction));
    (f.tels || []).forEach(t => { const n = F.tel(t.v); if (!n) return; const lab = propre(t.qui), ty = /^fax/i.test(lab) ? 'WORK,FAX' : /mobile|portable/i.test(lab) || (F.estMobile(t.v) && !lab) ? 'CELL' : 'WORK,VOICE'; item('TEL;TYPE=' + ty + ':' + n.inter, lab, ['Mobile', 'Fax']); });
    (f.mails || []).forEach(m => { if (propre(m.v)) item('EMAIL;TYPE=INTERNET,WORK:' + propre(m.v), propre(m.qui), []); });
    (f.adresses || []).forEach(a => { if (F.adresseTexte(a)) item('ADR;TYPE=WORK:;' + vcf(a.complement) + ';' + vcf(a.rue) + ';' + vcf(a.ville) + ';;' + vcf(a.cp) + ';' + vcf(propre(a.pays) || 'France'), propre(a.lib), []); });
    (f.sites || []).forEach(u => { const v = propre(u.v); if (v && !(o.court && /maps|pappers|annuaire/i.test(u.lib || ''))) item('URL:' + (/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : 'https://' + v), propre(u.lib), []); });
    if (o.note !== false) { const n = F.note(f, o); if (n) l.push('NOTE:' + vcf(n)); }
    return l.concat('END:VCARD').join('\r\n') + '\r\n';
  };

  /* ---------- Google Contacts (.csv) : le fichier de « Importer » dans contacts.google.com ---------- */
  F.csvGoogle = (fiches, libelle) => {
    const max = k => Math.max(1, Math.max.apply(0, fiches.map(f => (f[k] || []).length))), nT = max('tels'), nM = max('mails'), nA = max('adresses'), nS = max('sites'), CH = 4;
    const t = ['First Name', 'Middle Name', 'Last Name', 'Name Prefix', 'Name Suffix', 'Nickname', 'File As', 'Organization Name', 'Organization Title', 'Organization Department', 'Birthday', 'Notes', 'Labels'];
    for (let i = 1; i <= nM; i++) t.push('E-mail ' + i + ' - Label', 'E-mail ' + i + ' - Value');
    for (let i = 1; i <= nT; i++) t.push('Phone ' + i + ' - Label', 'Phone ' + i + ' - Value');
    for (let i = 1; i <= nA; i++) t.push('Address ' + i + ' - Label', 'Address ' + i + ' - Formatted', 'Address ' + i + ' - Street', 'Address ' + i + ' - City', 'Address ' + i + ' - PO Box', 'Address ' + i + ' - Region', 'Address ' + i + ' - Postal Code', 'Address ' + i + ' - Country', 'Address ' + i + ' - Extended Address');
    for (let i = 1; i <= nS; i++) t.push('Website ' + i + ' - Label', 'Website ' + i + ' - Value');
    for (let i = 1; i <= CH; i++) t.push('Custom Field ' + i + ' - Label', 'Custom Field ' + i + ' - Value');
    const lignes = fiches.map(f => {
      const p = (f.personnes || [])[0] || {}, s = f.societe || {}, r = [F.prenom(p.prenom), '', F.nom(p.nom), '', '', '', '', propre(s.nom), F.nomComplet(p) ? propre(p.fonction) : '', '', '', F.note(f), ['* myContacts'].concat(libelle ? [libelle] : []).join(' ::: ')];
      for (let i = 0; i < nM; i++) { const m = (f.mails || [])[i] || {}; r.push(propre(m.v) ? propre(m.qui) || 'Travail' : '', propre(m.v)); }
      for (let i = 0; i < nT; i++) { const x = (f.tels || [])[i] || {}, n = F.tel(x.v); r.push(n ? propre(x.qui) || (F.estMobile(x.v) ? 'Mobile' : 'Travail') : '', n ? n.inter : ''); }
      for (let i = 0; i < nA; i++) { const a = (f.adresses || [])[i] || {}, v = F.adresseTexte(a); r.push(v ? propre(a.lib) || 'Travail' : '', v, propre(a.rue), propre(a.ville), '', '', propre(a.cp), v ? propre(a.pays) || 'France' : '', propre(a.complement)); }
      for (let i = 0; i < nS; i++) { const u = (f.sites || [])[i] || {}; r.push(propre(u.v) ? propre(u.lib) || 'Site web' : '', propre(u.v)); }
      const c = [['SIRET', s.siret ? F.groupes(s.siret, 'siret') : ''], ['N° TVA', s.tva], ['Code APE', propre(f.ape).toUpperCase()], ['Rencontre', F.rencontreTexte(f.rencontre)]].filter(x => propre(x[1]));
      for (let i = 0; i < CH; i++) r.push(c[i] ? c[i][0] : '', c[i] ? propre(c[i][1]) : '');
      return r;
    });
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    return '\ufeff' + [t].concat(lignes).map(r => r.map(q).join(',')).join('\r\n') + '\r\n';
  };

  /* ---------- relire une vCard (code lu, fichier) ---------- */
  F.depuisVcard = txt => {
    const f = F.nouvelle(), l = String(txt).replace(/\r?\n[ \t]/g, '').split(/\r?\n/), lab = {}, d = v => v.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1');
    l.forEach(x => { const m = /^(item\d+)\.X-ABLABEL:(.*)$/i.exec(x); if (m) lab[m[1].toLowerCase()] = d(m[2]); });
    const p = {}; f.personnes.push(p);
    l.forEach(x => {
      const m = /^(?:(item\d+)\.)?([A-Z-]+)((?:;[^:]*)?):(.*)$/i.exec(x); if (!m) return; const k = m[2].toUpperCase(), par = m[3].toUpperCase(), v = m[4], et = m[1] ? lab[m[1].toLowerCase()] || '' : '';
      if (k === 'N') { const n = v.split(';'); p.nom = F.nom(d(n[0] || '')); p.prenom = F.prenom(d(n[1] || '')); }
      else if (k === 'FN' && !p.nom) { const n = F.couperNom(d(v)); p.prenom = n.prenom; p.nom = n.nom; }
      else if (k === 'ORG') f.societe.nom = d(v.split(';')[0]); else if (k === 'TITLE') p.fonction = d(v);
      else if (k === 'TEL') { const n = F.tel(v); if (n) f.tels.push({ v: n.local, qui: et || (/FAX/.test(par) ? 'Fax' : /CELL/.test(par) ? 'Mobile' : '') }); }
      else if (k === 'EMAIL') f.mails.push({ v: d(v), qui: et }); else if (k === 'URL') f.sites.push({ v: d(v), lib: et || (/linkedin/i.test(v) ? 'LinkedIn' : 'Site web') });
      else if (k === 'ADR') { const a = v.split(';').map(d); f.adresses.push({ lib: et, complement: a[1] || '', rue: a[2] || '', ville: a[3] || '', cp: a[5] || '', pays: a[6] || '' }); }
      else if (k === 'NOTE') f.notes = d(v);
    });
    if (!F.nomComplet(p) && !propre(p.fonction)) f.personnes = [];
    return f;
  };
  /* Ancien contenu « contact » des codes 0.1.0 → fiche. */
  F.depuisAncien = c => { const f = F.nouvelle(); if (propre(c.p) || propre(c.n)) f.personnes.push({ prenom: F.prenom(c.p), nom: F.nom(c.n), fonction: propre(c.f) }); f.societe.nom = propre(c.o);
    lignes(c.tel).forEach(v => f.tels.push({ v, qui: '' })); lignes(c.mail).forEach(v => f.mails.push({ v, qui: '' })); lignes(c.url).forEach(v => f.sites.push({ v, lib: '' }));
    lignes(c.adr).forEach(a => { const m = /^(.*?)[, ]+(\d{5})\s+(.+)$/.exec(a); f.adresses.push(m ? { rue: m[1], cp: m[2], ville: m[3] } : { rue: a }); }); f.notes = propre(c.note); return f; };

  /* Fusionne des trouvailles dans une fiche sans rien écraser ni doubler. */
  F.fusionner = (f, t) => {
    const deja = (l, v, cle) => l.some(x => cle(x) === cle({ v }));
    const telCle = x => (F.tel(x.v) || {}).brut || propre(x.v), mailCle = x => propre(x.v).toLowerCase(), siteCle = x => propre(x.v).toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '');
    (t.tels || []).forEach(x => { if (F.tel(x.v) && !deja(f.tels, x.v, telCle)) f.tels.push({ v: F.tel(x.v).local, qui: x.qui || '' }); });
    (t.mails || []).forEach(x => { if (propre(x.v) && !deja(f.mails, x.v, mailCle)) f.mails.push({ v: propre(x.v), qui: x.qui || '' }); });
    (t.sites || []).forEach(x => { if (propre(x.v) && !deja(f.sites, x.v, siteCle)) f.sites.push({ v: propre(x.v), lib: x.lib || '' }); });
    (t.adresses || []).forEach(a => { const k = F.adresseTexte(a).toLowerCase(); if (k && !f.adresses.some(b => F.adresseTexte(b).toLowerCase() === k)) f.adresses.push(Object.assign({ lib: '', rue: '', complement: '', cp: '', ville: '', pays: '' }, a)); });
    (t.personnes || []).forEach(p => { const n = F.nomComplet(p).toLowerCase(); if (!n) return; const q = f.personnes.filter(x => F.nomComplet(x).toLowerCase() === n)[0]; if (q) { ['fonction', 'interets', 'linkedin'].forEach(k => { if (!propre(q[k]) && propre(p[k])) q[k] = p[k]; }); } else f.personnes.push(Object.assign({ prenom: '', nom: '', fonction: '', interets: '' }, p)); });
    if (t.societe) Object.keys(t.societe).forEach(k => { if (propre(t.societe[k]) && !propre(f.societe[k])) f.societe[k] = t.societe[k]; else if (t.ecraser && propre(t.societe[k])) f.societe[k] = t.societe[k]; });
    if (propre(t.secteur) && !propre(f.secteur)) f.secteur = t.secteur; if (propre(t.ape) && !propre(f.ape)) f.ape = t.ape;
    if (t.source) f.imports.push({ source: t.source, date: aujourdhui() });
    f.modifie = aujourdhui(); return f;
  };
