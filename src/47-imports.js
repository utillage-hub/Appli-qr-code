  /* Imports : lire un texte (signature de mail, texte partagé, capture lue), un lien Google Maps ou LinkedIn,
     chercher la société dans les registres publics, lire le site de la société.
     Le réseau passe par « web » : { json(url), texte(url) } fourni par l'écran. Seules des sources gratuites. */
  const I = Codes.imports = {};

  /* ---------- un texte quelconque → trouvailles ---------- */
  const MOTS_SOC = /\b(SAS|SASU|SARL|EURL|SA|SNC|SCI|GIE|S\.A\.S\.?|S\.A\.R\.L\.?|Groupe|Group|Industrie|Industries|Ets|Établissements|Etablissements|Atelier|Ateliers|Société|Societe|Usinage|Mécanique|Mecanique|Chaudronnerie|Métallerie|Metallerie|Sarl|Sas)\b/;
  const FONCTIONS = /\b(directeur|directrice|responsable|gérant|gérante|gerant|président|présidente|president|chargé|chargée|commercial|commerciale|ingénieur|ingenieur|technicien|technicienne|assistant|assistante|acheteur|acheteuse|chef|manager|ceo|cto|coo|dg|pdg|fondateur|fondatrice|associé|associée|comptable|conducteur|conductrice|opérateur|operateur|dessinateur|dessinatrice|projeteur|technico|business|sales|account|purchasing|buyer|head|owner|founder)\b/i;
  const ETIQ_PRE = [[/standard|accueil|switchboard|tél\.?\s*(?:fixe|bureau)/i, 'Standard'], [/fax|télécopie/i, 'Fax'], [/ligne directe|direct/i, 'Ligne directe'], [/mobile|portable|port\.|gsm|cell/i, 'Mobile']];
  const RE_TEL = /(?:(?:\+|00)33\s?\(?0?\)?[\s.-]?[1-9]|\b0[1-9])(?:[\s.-]?\d{2}){4}\b|\+(?!33)\d{1,3}(?:[\s.-]?\d{1,4}){2,5}/g;
  const RE_TEL1 = new RegExp(RE_TEL.source), aUnTel = l => RE_TEL1.test(l);
  const RE_MAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
  const RE_URL = /\b(?:https?:\/\/|www\.)[^\s<>"'()]+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:fr|com|eu|net|org|io|be|ch|de)(?:\/[^\s<>"'()]*)?/gi;

  I.texte = (t, source) => {
    t = String(t || '').replace(/\u00a0/g, ' ').replace(/[|•·]/g, '\n'); const r = { tels: [], mails: [], sites: [], adresses: [], personnes: [], societe: {}, source: source || '', maps: [], linkedin: [] };
    const lignesT = t.split(/\r?\n/).map(x => x.replace(/\s+/g, ' ').trim()).filter(x => x);
    lignesT.forEach((l, i) => {
      (l.match(RE_TEL) || []).forEach(x => {
        const n = F.tel(x); if (!n || n.brut.replace(/\D/g, '').length < 9) return;
        let av = l.slice(0, l.indexOf(x)); if (!propre(av.replace(/[:.\s-]/g, '')) && lignesT[i - 1] && !aUnTel(lignesT[i - 1]) && lignesT[i - 1].length < 30) av = lignesT[i - 1];
        let qui = ''; ETIQ_PRE.some(e => { if (e[0].test(av)) { qui = e[1]; return true; } return false; }); r.tels.push({ v: n.local, qui });
      });
    });
    (t.match(RE_MAIL) || []).forEach(m => r.mails.push({ v: m.replace(/\.$/, ''), qui: /^(contact|info|accueil|bonjour|hello)@/i.test(m) ? 'Contact' : /^(compta|comptabilite|factur)/i.test(m) ? 'Comptabilité' : /^(commercial|vente|sales|devis)@/i.test(m) ? 'Commercial' : '' }));
    const sansMail = t.replace(RE_MAIL, ' ');
    (sansMail.match(RE_URL) || []).forEach(u => {
      u = u.replace(/[.,;:]+$/, ''); if (/^\d/.test(u) || /\.(png|jpe?g|gif|pdf)$/i.test(u)) return;
      if (I.estMaps(u)) r.maps.push(u); else if (/linkedin\.com\//i.test(u)) r.linkedin.push(u);
      r.sites.push({ v: u, lib: I.estMaps(u) ? 'Google Maps' : /linkedin\.com\//i.test(u) ? 'LinkedIn' : /facebook\.com/i.test(u) ? 'Facebook' : 'Site web' });
    });
    // SIRET, SIREN, TVA
    const chiffres = t.replace(/(\d)[ .](?=\d)/g, '$1');
    let m = /FR\s?(\d{2})\s?(\d{9})/i.exec(t.replace(/(\d) (?=\d)/g, '$1')); if (m && F.sirenValide(m[2])) { r.societe.tva = 'FR' + m[1] + m[2]; r.societe.siren = m[2]; }
    (chiffres.match(/\b\d{14}\b/g) || []).some(s => { if (F.siretValide(s)) { r.societe.siret = s; r.societe.siren = s.slice(0, 9); return true; } return false; });
    if (!r.societe.siren) { m = /(?:SIREN|RCS[A-Za-zÀ-ÿ\s]*?)\s*:?\s*(\d{9})\b/i.exec(chiffres); if (m && F.sirenValide(m[1])) r.societe.siren = m[1]; }
    m = /\b(?:APE|NAF)\s*:?\s*(\d{2}\.?\d{2}[A-Z])\b/i.exec(t); if (m) r.ape = m[1].toUpperCase().replace(/^(\d\d)(\d\d)/, '$1.$2');
    // adresses : « … 63000 Clermont-Ferrand »
    lignesT.forEach((l, i) => {
      const a = /^(.*?)[,\s]*\b((?:0[1-9]|[1-8]\d|9[0-8])\d{3})\s+([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ' -]{1,40}?)(?:\s+cedex(?:\s*\d+)?)?(?:,?\s*France)?$/i.exec(l);
      if (!a || aUnTel(l) || /@/.test(l)) return;
      let rue = propre(a[1]).replace(/^(adresse|siège|siege)\s*:?\s*/i, ''); if (!rue && lignesT[i - 1] && /\d/.test(lignesT[i - 1]) && !aUnTel(lignesT[i - 1]) && !/@/.test(lignesT[i - 1])) rue = lignesT[i - 1];
      r.adresses.push({ lib: /si[eè]ge/i.test(l + (lignesT[i - 1] || '')) ? 'Siège' : '', rue, cp: a[2], ville: a[3].replace(/\s+cedex.*$/i, '').trim(), pays: 'France' });
    });
    // nom, fonction, société : dans une signature, le nom vient d'habitude en premier, la fonction juste après
    lignesT.slice(0, 14).some((l, i) => {
      if (/[@\d:/]/.test(l) || MOTS_SOC.test(l) || FONCTIONS.test(l) || l.length > 40) return false;
      const w = l.split(' '); if (w.length < 2 || w.length > 4 || !w.every(x => /^[A-ZÀ-Ý][A-Za-zÀ-ÿ'’-]+$/.test(x))) return false;
      if (/^(bonjour|cordialement|merci|bien|madame|monsieur|objet|de|à|le|la)$/i.test(w[0])) return false;
      const n = F.couperNom(l), f = lignesT[i + 1] && FONCTIONS.test(lignesT[i + 1]) && !/[@]/.test(lignesT[i + 1]) ? lignesT[i + 1] : '';
      r.personnes.push({ prenom: n.prenom, nom: n.nom, fonction: f }); return true;
    });
    const so = lignesT.filter(l => MOTS_SOC.test(l) && l.length < 60 && !/[@]/.test(l) && !/^\d/.test(l))[0];
    if (so) r.societe.nom = so.replace(/^(société|societe)\s*:?\s*/i, '');
    if (!r.societe.nom) { const d = r.mails.map(x => x.v.split('@')[1]).filter(x => x && !/(gmail|hotmail|outlook|yahoo|orange|free|sfr|wanadoo|laposte|icloud|live|bbox|neuf)\./i.test(x))[0]; if (d) r.indice = d.split('.').slice(-2, -1)[0].replace(/-/g, ' '); }
    if (r.tels.length === 1 && !r.tels[0].qui && r.personnes.length && F.estMobile(r.tels[0].v)) r.tels[0].qui = F.nomComplet(r.personnes[0]);
    r.tels.forEach(x => { if (x.qui === 'Mobile' && r.personnes.length) x.qui = F.nomComplet(r.personnes[0]); });
    r.mails.forEach(x => { if (!x.qui && r.personnes.length) { const p = r.personnes[0], lo = x.v.split('@')[0].toLowerCase(); if (lo.indexOf(propre(p.nom).toLowerCase()) >= 0 || lo.indexOf(propre(p.prenom).toLowerCase().split(' ')[0]) >= 0) x.qui = F.nomComplet(p); } });
    return r;
  };
  I.vide = r => !(r.tels.length || r.mails.length || r.sites.length || r.adresses.length || r.personnes.length || Object.keys(r.societe).length || r.ape);

  /* ---------- liens Google Maps ---------- */
  I.estMaps = u => /^(?:https?:\/\/)?(?:maps\.app\.goo\.gl|goo\.gl\/maps|(?:www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|g\.co\/kgs)/i.test(u);
  I.estCourt = u => /^(?:https?:\/\/)?(?:maps\.app\.goo\.gl|goo\.gl\/maps|g\.co\/kgs)/i.test(u);
  /* Lien long → { nom, lat, lng, requete }. Le lien de consentement de Google contient le vrai lien dans « continue ». */
  I.lireMaps = u => {
    u = String(u || '').trim(); let m = /[?&]continue=([^&]+)/.exec(u); if (m && /consent\./.test(u)) u = decodeURIComponent(m[1]);
    const r = {}, dec = s => { try { return decodeURIComponent(s.replace(/\+/g, ' ')); } catch (e) { return s; } };
    m = /\/maps\/place\/([^/@?]+)/.exec(u); if (m && !/^data=/.test(m[1])) r.nom = dec(m[1]);
    m = /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/.exec(u) || /@(-?\d+\.\d+),(-?\d+\.\d+)/.exec(u) || /[?&](?:q|ll|query|center)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/.exec(dec(u)); if (m) { r.lat = +m[1]; r.lng = +m[2]; }
    m = /[?&](?:q|query)=([^&]+)/.exec(u); if (m && !/^-?\d+\.\d+,/.test(dec(m[1]))) { const q = dec(m[1]); r.requete = q; if (!r.nom) r.nom = q.split(',')[0]; }
    m = /\/maps\/search\/([^/@?]+)/.exec(u); if (m && !r.nom) r.nom = dec(m[1]);
    return r;
  };
  /* Texte partagé depuis l'appli Google Maps : « Nom », puis l'adresse, puis le lien. */
  I.partageMaps = t => { const l = String(t).split(/\r?\n/).map(x => x.trim()).filter(x => x && !/^https?:/.test(x)); return { nom: l[0] || '', adresse: l.slice(1).join(', ') }; };

  /* ---------- liens LinkedIn : on lit le lien seulement, LinkedIn n'ouvre pas ses pages sans compte ---------- */
  I.lireLinkedIn = u => {
    const m = /linkedin\.com\/(in|pub|company|school)\/([^/?#]+)/i.exec(u || ''); if (!m) return null;
    let s = decodeURIComponent(m[2]).replace(/[-_]+/g, ' ').trim(); if (m[1].toLowerCase() === 'company' || m[1].toLowerCase() === 'school') return { genre: 'societe', nom: majuscule(s), url: 'https://www.linkedin.com/' + m[1] + '/' + m[2] };
    s = s.split(' ').filter(w => !/\d/.test(w) && !/^[a-f0-9]{6,}$/i.test(w)).join(' '); const n = F.couperNom(s); return { genre: 'personne', prenom: n.prenom, nom: n.nom, url: 'https://www.linkedin.com/in/' + m[2] };
  };

  /* ---------- registres publics : API Recherche d'entreprises (État, gratuite, sans clé) ---------- */
  I.API = 'https://recherche-entreprises.api.gouv.fr';
  const nomEts = e => propre([e.numero_voie, e.indice_repetition, e.type_voie, e.libelle_voie].filter(x => x).join(' '));
  const PETITS = /\b(Rue|Avenue|Av|Boulevard|Bd|Chemin|Route|Place|Impasse|Allée|Allee|All|Lieu Dit|Quai|Cours|Square|Rond Point|De|Des|Du|La|Le|Les|Et|Sur|Sous|En|Aux|Au|L|D)\b/g;
  const rueJolie = s => majuscule(s).replace(PETITS, (x, y, i) => i ? x.toLowerCase() : x).replace(/\b(Za|Zi|Zac|Zae|Cd|Rn|Rd)\b/g, x => x.toUpperCase()).replace(/\b([ld]) (?=[aeiouyhéè])/gi, '$1\'');
  const adresseEts = (e, lib) => ({ lib, rue: rueJolie(nomEts(e)) || rueJolie(propre(e.adresse).replace(/\s*\d{5}.*$/, '')), complement: majuscule(propre(e.complement_adresse)), cp: propre(e.code_postal), ville: majuscule(propre(e.libelle_commune)), pays: 'France', siret: e.siret });
  /* Chercher : texte libre, SIREN ou SIRET, avec code postal ou département facultatif. Rend la liste des résultats bruts. */
  I.chercherSociete = async (web, q, o) => {
    o = o || {}; const n = String(q || '').replace(/\s/g, ''); let u = I.API + '/search?per_page=8&q=';
    if (/^\d{9}$|^\d{14}$/.test(n)) u += n; else u += encodeURIComponent(propre(q)) + (o.cp ? '&code_postal=' + o.cp : o.dep ? '&departement=' + o.dep : '');
    const r = await web.json(u); return (r && r.results) || [];
  };
  I.chercherAutour = async (web, lat, lng) => { const r = await web.json(I.API + '/near_point?per_page=12&radius=0.2&lat=' + lat + '&long=' + lng); return (r && r.results) || []; };
  /* Résultat de l'API → trouvailles pour la fiche. siret : l'établissement visé (sinon le siège). */
  I.depuisRegistre = (e, siret) => {
    const s = e.siege || {}, ets = (e.matching_etablissements || []).filter(x => x.siret === siret)[0] || (siret && s.siret === siret ? s : null);
    const dir = (e.dirigeants || []).filter(d => !/commissaire|suppléant/i.test(d.qualite || '')).slice(0, 5).map(d => d.type_dirigeant === 'personne morale' ? propre(d.denomination) + (d.qualite ? ' (' + d.qualite + ')' : '') : [F.prenom(propre(d.prenoms).split(' ')[0]), F.nom(d.nom)].filter(x => x).join(' ') + (d.qualite ? ' (' + d.qualite + ')' : '')).filter(x => x);
    const ape = propre(e.activite_principale || s.activite_principale), t = {
      source: 'Registre des entreprises', ecraser: false, ape, secteur: F.activite(ape),
      societe: { nom: propre(e.nom_raison_sociale || e.nom_complet), enseigne: propre((s.liste_enseignes || [])[0] || s.nom_commercial || e.sigle), siren: e.siren, siret: (ets || s).siret, siretLib: ets && !ets.est_siege ? 'établissement' : 'siège', tva: F.tva(e.siren), forme: F.forme(e.nature_juridique), creation: e.date_creation, effectif: e.tranche_effectif_salarie && e.tranche_effectif_salarie !== 'NN' ? F.EFFECTIFS[e.tranche_effectif_salarie] + (e.annee_tranche_effectif_salarie ? ' (' + e.annee_tranche_effectif_salarie + ')' : '') : '', dirigeants: dir.join(', '), etablissements: e.nombre_etablissements_ouverts > 1 ? e.nombre_etablissements_ouverts + ' ouverts' : '', ferme: e.etat_administratif === 'C' ? 'Société fermée' : '' },
      adresses: [adresseEts(s, 'Siège')].concat(ets && !ets.est_siege ? [adresseEts(ets, 'Établissement')] : []),
      sites: [{ v: 'https://annuaire-entreprises.data.gouv.fr/entreprise/' + e.siren, lib: 'Annuaire' }]
    };
    const fin = e.finances && Object.keys(e.finances).sort().pop(); if (fin && e.finances[fin].ca) t.societe.infos = 'Chiffre d\'affaires ' + fin + ' : ' + Math.round(e.finances[fin].ca / 1000).toLocaleString('fr-FR') + ' k€' + (e.finances[fin].resultat_net != null ? ' · résultat ' + Math.round(e.finances[fin].resultat_net / 1000).toLocaleString('fr-FR') + ' k€' : '');
    return t;
  };
  I.resume = e => [propre(e.nom_complet), e.siren ? 'SIREN ' + F.groupes(e.siren) : '', majuscule(propre((e.siege || {}).libelle_commune)), e.etat_administratif === 'C' ? 'fermée' : ''].filter(x => x).join(' · ');

  /* ---------- Base Adresse Nationale (État, gratuite) ---------- */
  I.adresseDe = async (web, lat, lng) => { const r = await web.json('https://api-adresse.data.gouv.fr/reverse/?lat=' + lat + '&lon=' + lng); const p = r && r.features && r.features[0] && r.features[0].properties; return p ? { rue: p.name, cp: p.postcode, ville: p.city, pays: 'France', distance: p.distance } : null; };

  /* ---------- OpenStreetMap (gratuit, données ODbL) : téléphone, site, mail quand ils y sont ---------- */
  I.osm = async (web, nom, lat, lng) => {
    const d = .004, u = 'https://nominatim.openstreetmap.org/search?format=jsonv2&extratags=1&addressdetails=1&limit=5&bounded=1&viewbox=' + (lng - d) + ',' + (lat + d) + ',' + (lng + d) + ',' + (lat - d) + '&q=' + encodeURIComponent(nom);
    const l = await web.json(u); if (!l || !l.length) return null; const x = l[0], e = x.extratags || {}, a = x.address || {}, t = { tels: [], mails: [], sites: [], adresses: [] };
    [e.phone, e['contact:phone']].filter(v => v).join(';').split(/;/).forEach(v => { if (F.tel(v)) t.tels.push({ v, qui: 'Standard' }); });
    [e.email, e['contact:email']].filter(v => v).forEach(v => t.mails.push({ v, qui: 'Contact' }));
    [e.website, e['contact:website'], e.url].filter(v => v).forEach(v => t.sites.push({ v, lib: 'Site web' }));
    if (a.road && a.postcode) t.adresses.push({ lib: '', rue: [a.house_number, a.road].filter(v => v).join(' '), cp: a.postcode, ville: a.city || a.town || a.village || a.municipality || '', pays: 'France' });
    if (e.opening_hours) t.horaires = e.opening_hours; return t;
  };

  /* ---------- le site de la société : accueil, contact, mentions légales (dans l'appli seulement) ---------- */
  I.lireSite = async (web, site) => {
    let base = propre(site); if (!/^https?:/i.test(base)) base = 'https://' + base; const o = new URL(base).origin, vus = {}, tout = [];
    const chemins = ['', '/contact', '/contact/', '/nous-contacter', '/mentions-legales', '/mentions-legales/', '/mentions-legales.html', '/legal'];
    for (let i = 0; i < chemins.length && tout.length < 4; i++) {
      const u = i ? o + chemins[i] : base; if (vus[u]) continue; vus[u] = 1;
      try { const t = await web.texte(u); if (t && t.length > 200) tout.push(I.htmlTexte(t)); } catch (e) { if (!i) throw e; }
    }
    const r = I.texte(tout.join('\n'), 'Site web'); r.personnes = []; r.sites = r.sites.filter(x => /linkedin\.com\/company/i.test(x.v)); r.societe = { siren: r.societe.siren, siret: r.societe.siret, tva: r.societe.tva }; return r;
  };
  I.htmlTexte = h => String(h).replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, ' ').replace(/<a [^>]*href="(?:tel|mailto):([^"]+)"[^>]*>/gi, ' $1 ').replace(/<br\s*\/?>|<\/(p|div|li|h\d|tr|td|span|address|footer|section)>/gi, '\n').replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;|&apos;|&rsquo;/g, '\'').replace(/&eacute;/g, 'é').replace(/&egrave;/g, 'è').replace(/&agrave;/g, 'à').replace(/&ccedil;/g, 'ç').replace(/&#(\d+);/g, (x, n) => String.fromCharCode(+n)).replace(/[ \t]+/g, ' ');
