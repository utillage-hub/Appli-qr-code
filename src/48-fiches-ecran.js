  /* Écran des fiches contacts : liste, fiche, remplissage automatique, sorties.
     Codes.ecranFiches(zone, H, outils) ; outils : { info(texte, bouton, action), versQR(fiche), fichier(nom, mime, octets) }. */
  const CSS_FICHES = `
.cf h2{font-size:18px;margin:0}.cf small{display:block;font-size:13px;color:var(--cq-doux);margin-top:4px}
.cf-barre{display:flex;align-items:center;margin:0 0 12px}.cf-barre h2{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:0 8px}
.cf .cf-ret{width:48px;flex:none;font-size:22px}
.cf-cherche{margin:0 0 10px}
.cf-li{list-style:none;margin:0 0 14px;padding:0}.cf-li li{display:flex;align-items:center;border-bottom:1px solid var(--cq-trait);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:pan-y}
.cf .cf-li .cf-o{flex:1;min-width:0;display:flex;align-items:center;text-align:left;min-height:64px;padding:8px 0}
.cf-ini{width:44px;height:44px;flex:none;border-radius:22px;background:var(--cq-champ);border:1px solid var(--cq-trait);display:flex;align-items:center;justify-content:center;font-weight:700;margin-right:12px}
.cf-o .cf-t{flex:1;min-width:0}.cf-o b,.cf-o small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cf-li li.cf-pris{opacity:.45}.cf-li li.cf-cible{box-shadow:0 -3px 0 var(--cq-acc)}
.cf details{border:1px solid var(--cq-trait);border-radius:12px;background:var(--cq-carte);margin:0 0 10px;padding:0 12px}
.cf summary{min-height:50px;display:flex;align-items:center;font-weight:700;font-size:16px;cursor:pointer;list-style:none}.cf summary::-webkit-details-marker{display:none}
.cf summary:before{content:"+";flex:none;width:22px;font-weight:400;font-size:20px}.cf details[open]>summary:before{content:"–"}
.cf summary em{font-style:normal;font-weight:400;color:var(--cq-doux);margin-left:auto;padding-left:8px;font-size:14px;white-space:nowrap}
.cf-dedans{padding:2px 0 12px}
.cf-carte{border:1px solid var(--cq-trait);border-radius:10px;padding:10px 10px 0;margin:0 0 10px;background:var(--cq-champ)}
.cf-carte .cf-ent{display:flex;align-items:center;margin:-4px 0 6px}.cf-carte .cf-ent b{flex:1;min-width:0}
.cf-ligne{display:flex;align-items:flex-end;margin:0 0 8px}.cf-ligne>label{flex:1 1 0;min-width:0;margin:0 4px 0 0!important}
.cf .cf-x{width:44px;height:46px;flex:none;font-size:22px;color:var(--cq-doux);border-radius:10px}
.cf .cf-grip{width:44px;height:46px;flex:none;color:var(--cq-doux);font-size:20px;touch-action:none}
.cf-paire{border-left:3px solid var(--cq-trait);padding-left:8px;margin:0 0 14px}.cf-paire>label{margin:6px 0 0!important}.cf-paire .cf-ligne{margin:0}
.cf-paire.cf-pris,.cf-carte.cf-pris{opacity:.45}.cf-paire.cf-cible,.cf-carte.cf-cible{box-shadow:0 -3px 0 var(--cq-acc)}
.cf .cf-plus{display:block;width:100%;min-height:46px;border:1px dashed var(--cq-trait);border-radius:10px;font-weight:600;color:var(--cq-fg);margin:0 0 4px}
.cf-deux{display:flex;margin:0 -4px}.cf-deux>*{flex:1 1 0;min-width:0;margin-left:4px!important;margin-right:4px!important}
@media(max-width:460px){.cf-deux:not(.cf-tient){display:block;margin:0}.cf-deux:not(.cf-tient)>*{margin-left:0!important;margin-right:0!important}.cf-deux:not(.cf-tient)>.cq-b{width:100%;margin-bottom:8px!important}}
.cf .cf-mini{min-height:44px;padding:0 10px;border-radius:8px;border:1px solid var(--cq-trait);font-size:14px;background:var(--cq-carte)}
.cf-auto{border-color:var(--cq-acc)!important}
.cf-res{list-style:none;margin:8px 0;padding:0}.cf-res li{border-top:1px solid var(--cq-trait)}.cf .cf-res button{display:block;width:100%;text-align:left;min-height:52px;padding:8px 0}
.cf-trouve{border:1px solid var(--cq-trait);border-radius:10px;padding:8px 10px;margin:10px 0;background:var(--cq-champ)}
.cf-trouve label{display:flex;align-items:flex-start;min-height:44px;padding:8px 0;border-bottom:1px solid var(--cq-trait);font-size:15px}.cf-trouve label:last-of-type{border-bottom:0}
.cf-trouve input{width:22px;height:22px;flex:none;margin:0 10px 0 0;accent-color:var(--cq-acc)}.cf-trouve span{min-width:0;overflow-wrap:break-word;word-break:break-word}.cf-trouve i{font-style:normal;color:var(--cq-doux);display:block;font-size:13px}
.cf-note{white-space:pre-wrap;overflow-wrap:break-word;word-break:break-word;font:14px/1.45 inherit;background:var(--cq-champ);border:1px solid var(--cq-trait);border-radius:10px;padding:10px;margin:0 0 10px;max-height:60vh;overflow:auto}
.cf-sorties{display:grid;grid-template-columns:1fr 1fr;grid-gap:8px;margin:12px 0}.cf-sorties .cq-p{grid-column:1/-1}
.cf textarea.cf-a1{min-height:46px;height:46px;resize:none;overflow:hidden;line-height:1.35;padding:11px 12px;word-break:break-word}
.cf textarea.cf-ag{resize:none;overflow:hidden}
.cf label.cf-cp{flex:0 0 96px!important}
.cf-etat{font-size:13px;color:var(--cq-doux);min-height:20px;margin:-4px 0 8px}
.cf-att{color:var(--cq-doux);padding:8px 0}
.cf .cf-danger{color:var(--cq-mal);border-color:var(--cq-mal)}
@media(min-width:820px){.cf-ed{display:grid;grid-template-columns:minmax(0,1fr) 360px;grid-gap:24px;align-items:start}.cf-droite{position:sticky;top:12px}}`;

  Codes.ecranFiches = function (zone, H, O) {
    if (!document.getElementById('cf-css')) { const s = document.createElement('style'); s.id = 'cf-css'; s.textContent = CSS_FICHES; document.head.appendChild(s); }
    const e = echap, lireJ = (k, d) => { try { const v = JSON.parse(H.lire(k)); return v == null ? d : v; } catch (x) { return d; } };
    let fiches = lireJ('fiches', []).map(F.complete), vue = 'liste', f = null, filtre = '', trouve = null, resSoc = null, att = '', minut = 0, ouverts = {};
    const garder = () => { if (f) f.modifie = F.aujourdhui(); if (!H.ecrire('fiches', JSON.stringify(fiches))) O.info('Le téléphone n\'a plus de place : la fiche n\'est pas enregistrée.'); };
    const plusTard = () => { clearTimeout(minut); minut = setTimeout(() => { garder(); const n = zone.querySelector('.cf-note'); if (n) n.textContent = F.note(f); const t = zone.querySelector('.cf-barre h2'); if (t) t.textContent = F.titre(f); }, 350); };
    const date = () => new Date().toISOString();
    /* Réseau : le pont de l'appli lit toutes les pages (pas de blocage entre sites) ; sinon le navigateur, pour les services qui l'acceptent. */
    const web = {
      texte: async u => { if (H.lireWeb) { const r = await H.lireWeb(u); if (!r.ok) throw new Error(r.message || 'page illisible'); return r.texte; } let r; try { r = await fetch(u, { credentials: 'omit' }); } catch (x) { throw new Error(navigator.onLine === false ? 'pas de connexion Internet' : 'recherche bloquée dans cette page, elle marche dans l\'appli'); } if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); },
      json: async u => { const t = await web.texte(u); try { return JSON.parse(t); } catch (x) { throw new Error('réponse illisible'); } },
      suivre: async u => { if (!H.lireWeb) return null; const r = await H.lireWeb(u, { suivre: true }); return r.url || null; }
    };

    /* ---------- liste ---------- */
    const initiales = x => (F.titre(x).match(/\b[A-ZÀ-Ý0-9]/g) || ['?']).slice(0, 2).join('');
    function vueListe() {
      const l = fiches.filter(x => !filtre || (F.titre(x) + ' ' + F.sousTitre(x) + ' ' + ((x.societe || {}).nom || '')).toLowerCase().indexOf(filtre.toLowerCase()) >= 0);
      return '<div class="cf"><button type="button" class="cq-b cq-p cq-plein" data-f="nouvelle">Nouvelle fiche contact</button>'
        + (fiches.length > 3 ? '<label class="cq-c cf-cherche"><span>Chercher</span><input type="text" data-filtre value="' + e(filtre) + '" autocomplete="off"></label>' : '')
        + (fiches.length ? '<ul class="cf-li">' + l.map(x => '<li data-id="' + x.id + '"><button type="button" class="cf-o" data-ouvre="' + x.id + '"><span class="cf-ini" aria-hidden="true">' + e(initiales(x)) + '</span><span class="cf-t"><b>' + e(F.titre(x)) + '</b><small>' + e(F.sousTitre(x) || 'Créée le ' + F.dateFr(x.cree)) + '</small></span></button></li>').join('') + '</ul>' + (fiches.length > 1 && !filtre ? '<small style="margin:-6px 0 12px">Appui long sur une fiche, puis glisse pour la déplacer.</small>' : '')
          : '<p class="cf-att">Une fiche rassemble une personne ou une société : numéros et mails étiquetés, adresses, société, secteur, machines, et d\'où vient le contact. Elle part dans les contacts du téléphone, dans Google Contacts ou dans un QR code.</p>')
        + '<div class="cf-sorties">' + (fiches.length ? '<button type="button" class="cq-b" data-f="toutcsv">Toutes vers Google (.csv)</button>' : '') + '<button type="button" class="cq-b" data-f="ouvrirvcf">Ouvrir des cartes (.vcf)</button></div><input type="file" accept=".vcf,text/vcard,text/x-vcard" hidden data-fvcf></div>';
    }

    /* ---------- fiche ---------- */
    const champ = (nom, chemin, val, o) => { o = o || {}; const at = ' data-c="' + chemin + '"' + (o.liste ? ' list="' + o.liste + '"' : '') + (o.mode ? ' inputmode="' + o.mode + '"' : '') + (o.ph ? ' placeholder="' + e(o.ph) + '"' : '');
      const t = o.choix ? '<select' + at + '><option value=""></option>' + o.choix.map(c => '<option' + (c === val ? ' selected' : '') + '>' + e(c) + '</option>').join('') + (val && o.choix.indexOf(val) < 0 ? '<option selected>' + e(val) + '</option>' : '') + '</select>'
        : !o.liste && (!o.type || /^(text|email|url)$/.test(o.type)) && !/^(numeric|tel|decimal)$/.test(o.mode || '') && !o.long ? '<textarea rows="1" class="cf-a1"' + at + ' autocapitalize="' + (o.maj || 'sentences') + '" spellcheck="false">' + e(val || '') + '</textarea>'
        : o.long ? '<textarea rows="2" class="cf-ag"' + at + '>' + e(val || '') + '</textarea>' : '<input type="' + (o.type || 'text') + '"' + at + ' autocomplete="off" autocapitalize="' + (o.maj || 'sentences') + '" value="' + e(val || '') + '">';
      return '<label class="cq-c' + (o.cls ? ' ' + o.cls : '') + '"><span>' + e(nom) + '</span>' + t + '</label>'; };
    const listes = () => '<datalist id="cf-dl-tel">' + F.etiquettesPersonnes(f).concat(F.ETIQ_TEL).map(x => '<option value="' + e(x) + '">').join('') + '</datalist><datalist id="cf-dl-mail">' + F.etiquettesPersonnes(f).concat(F.ETIQ_MAIL).map(x => '<option value="' + e(x) + '">').join('') + '</datalist><datalist id="cf-dl-adr">' + F.ETIQ_ADR.map(x => '<option value="' + e(x) + '">').join('') + '</datalist><datalist id="cf-dl-site">' + F.ETIQ_SITE.map(x => '<option value="' + e(x) + '">').join('') + '</datalist><datalist id="cf-dl-mach">' + F.MACHINES.map(x => '<option value="' + e(x) + '">').join('') + '</datalist>';
    const bloc = (id, titre, compte, corps) => '<details data-bloc="' + id + '"' + (ouverts[id] ? ' open' : '') + '><summary>' + titre + (compte ? '<em>' + compte + '</em>' : '') + '</summary><div class="cf-dedans">' + corps + '</div></details>';
    const grip = (liste, i) => '<button type="button" class="cf-grip" data-grip="' + liste + '.' + i + '" aria-label="Appui long pour déplacer">⠿</button>';
    const suppr = (liste, i, quoi) => '<button type="button" class="cf-x" data-suppr="' + liste + '.' + i + '" aria-label="Retirer ' + e(quoi) + '">×</button>';
    const lignes2 = (liste, cle, dl, nomV, mode, typ) => (f[liste] || []).map((x, i) => '<div class="cf-paire" data-l="' + liste + '" data-i="' + i + '"><div class="cf-ligne">' + grip(liste, i) + champ(nomV, liste + '.' + i + '.v', x.v, { mode, type: typ, maj: 'none' }) + suppr(liste, i, nomV + ' ' + (i + 1)) + '</div>' + champ('Pour', liste + '.' + i + '.' + cle, x[cle], { liste: dl }) + '</div>').join('');

    function vueFiche() {
      const s = f.societe, nP = f.personnes.length, vide = !nP && !f.tels.length && !f.mails.length && !propre(s.nom);
      if (vide) ouverts.auto = true;
      const auto = '<label class="cq-c"><span>Lien Google Maps, LinkedIn, site, ou texte d\'un mail</span><textarea rows="3" data-coller placeholder="Colle ici ce que tu as"></textarea></label><div class="cf-deux cf-tient"><button type="button" class="cq-b cq-p" data-f="analyser">Lire</button><button type="button" class="cq-b" data-f="capture">Capture d\'écran</button></div><input type="file" accept="image/*" hidden data-fcapture>'
        + '<label class="cq-c" style="margin-top:12px"><span>Société : nom, SIREN ou SIRET</span><input type="text" data-soc autocomplete="off" value="' + e(s.siret || s.siren || s.nom || '') + '"></label><button type="button" class="cq-b cq-plein" data-f="societe">Chercher dans le registre des entreprises</button>'
        + (H.lireWeb && f.sites.some(x => !/linkedin|google|maps|facebook|pappers|annuaire/i.test(x.v)) ? '<button type="button" class="cq-b cq-plein" data-f="site">Lire le site de la société</button>' : '')
        + '<div data-att class="cf-att" role="status">' + e(att) + '</div><div data-trouve>' + vueTrouve() + '</div><small>Sources gratuites : registre des entreprises et Base Adresse Nationale de l\'État, OpenStreetMap' + (H.lireWeb ? ', le site de la société' : '') + '. La capture est lue sur le téléphone.</small>';
      const pers = f.personnes.map((p, i) => '<div class="cf-carte" data-l="personnes" data-i="' + i + '"><div class="cf-ent">' + grip('personnes', i) + '<b>' + e(F.nomComplet(p) || 'Personne ' + (i + 1)) + '</b>' + suppr('personnes', i, F.nomComplet(p) || 'la personne') + '</div><div class="cf-deux">' + champ('Prénom', 'personnes.' + i + '.prenom', p.prenom, { maj: 'words' }) + champ('NOM', 'personnes.' + i + '.nom', p.nom, { maj: 'characters' }) + '</div>' + champ('Fonction', 'personnes.' + i + '.fonction', p.fonction) + champ('Centres d\'intérêt', 'personnes.' + i + '.interets', p.interets, { long: 1 }) + '</div>').join('') + '<button type="button" class="cf-plus" data-ajout="personnes">+ Ajouter une personne</button>';
      const coords = '<b style="display:block;margin:2px 0 6px">Téléphones</b>' + lignes2('tels', 'qui', 'cf-dl-tel', 'Numéro', 'tel', 'tel') + '<button type="button" class="cf-plus" data-ajout="tels">+ Téléphone</button><b style="display:block;margin:14px 0 6px">Mails</b>' + lignes2('mails', 'qui', 'cf-dl-mail', 'Mail', 'email', 'email') + '<button type="button" class="cf-plus" data-ajout="mails">+ Mail</button>'
        + '<b style="display:block;margin:14px 0 6px">Sites et liens</b>' + lignes2('sites', 'lib', 'cf-dl-site', 'Lien', 'url', 'url') + '<button type="button" class="cf-plus" data-ajout="sites">+ Lien</button><small>« Pour » : Standard, ou le prénom et le NOM de la personne. Les noms de la fiche sont proposés.</small>';
      const adr = f.adresses.map((a, i) => '<div class="cf-carte" data-l="adresses" data-i="' + i + '"><div class="cf-ent">' + grip('adresses', i) + '<b>' + e(propre(a.lib) || 'Adresse ' + (i + 1)) + '</b>' + suppr('adresses', i, 'l\'adresse') + '</div>' + champ('Siège, succursale…', 'adresses.' + i + '.lib', a.lib, { liste: 'cf-dl-adr' }) + champ('Rue', 'adresses.' + i + '.rue', a.rue) + champ('Complément', 'adresses.' + i + '.complement', a.complement) + '<div class="cf-deux cf-tient">' + champ('Code postal', 'adresses.' + i + '.cp', a.cp, { mode: 'numeric', cls: 'cf-cp' }) + champ('Ville', 'adresses.' + i + '.ville', a.ville) + '</div>' + champ('Pays', 'adresses.' + i + '.pays', a.pays) + '</div>').join('') + '<button type="button" class="cf-plus" data-ajout="adresses">+ Adresse</button>';
      const r = f.rencontre, d = f.donnePar, orig = '<b style="display:block;margin:2px 0 6px">Rencontre</b>' + champ('Comment', 'rencontre.type', r.type, { choix: F.RENCONTRES }) + champ('Événement (nom du salon…)', 'rencontre.evenement', r.evenement) + champ('Type de salon ou d\'événement', 'rencontre.nature', r.nature) + '<div class="cf-deux">' + champ('Date', 'rencontre.date', r.date, { type: 'date' }) + champ('Lieu', 'rencontre.lieu', r.lieu) + '</div>'
        + '<b style="display:block;margin:10px 0 6px">Donné par</b><div class="cf-deux">' + champ('Prénom NOM', 'donnePar.qui', d.qui) + champ('Société', 'donnePar.societe', d.societe) + '</div><div class="cf-deux">' + champ('Date', 'donnePar.date', d.date, { type: 'date' }) + champ('Comment', 'donnePar.comment', d.comment, { ph: 'au téléphone…' }) + '</div>';
      const soc = champ('Raison sociale', 'societe.nom', s.nom) + champ('Enseigne ou nom commercial', 'societe.enseigne', s.enseigne) + '<div class="cf-deux">' + champ('SIREN', 'societe.siren', s.siren, { mode: 'numeric' }) + champ('SIRET', 'societe.siret', s.siret, { mode: 'numeric' }) + '</div>'
        + '<div class="cf-deux">' + champ('N° TVA', 'societe.tva', s.tva, { maj: 'characters' }) + champ('Forme', 'societe.forme', s.forme) + '</div><div class="cf-deux">' + champ('Créée le', 'societe.creation', s.creation, { type: 'date' }) + champ('Effectif', 'societe.effectif', s.effectif) + '</div>' + champ('Capital', 'societe.capital', s.capital) + champ('Dirigeants', 'societe.dirigeants', s.dirigeants, { long: 1 }) + champ('Établissements', 'societe.etablissements', s.etablissements) + champ('Autres informations', 'societe.infos', s.infos, { long: 1 }) + (s.ferme ? '<div class="cq-avis" role="alert"><b>' + e(s.ferme) + '</b>Le registre la donne comme fermée.</div>' : '');
      const sec = champ('Secteur d\'activité', 'secteur', f.secteur, { long: 1 }) + champ('Code APE', 'ape', f.ape, { maj: 'characters', ph: '25.62B' }) + (propre(f.ape) && F.activite(f.ape) && F.activite(f.ape) !== propre(f.secteur) ? '<button type="button" class="cq-b cq-plein" data-f="apelib">Mettre « ' + e(F.activite(f.ape)) + ' »</button>' : '');
      const mach = f.machines.map((m, i) => '<div class="cf-carte" data-l="machines" data-i="' + i + '"><div class="cf-ent">' + grip('machines', i) + '<b>' + e([propre(m.type), propre(m.marque)].filter(x => x).join(' · ') || 'Machine ' + (i + 1)) + '</b>' + suppr('machines', i, 'la machine') + '</div>'
        + '<div class="cf-deux">' + champ('Type', 'machines.' + i + '.type', m.type, { liste: 'cf-dl-mach' }) + champ('Nombre', 'machines.' + i + '.nombre', m.nombre, { mode: 'numeric', cls: 'cf-n' }) + '</div><div class="cf-deux">' + champ('Marque', 'machines.' + i + '.marque', m.marque) + champ('Modèle', 'machines.' + i + '.modele', m.modele) + '</div><div class="cf-deux">' + champ('Année', 'machines.' + i + '.annee', m.annee, { mode: 'numeric' }) + champ('Commande numérique', 'machines.' + i + '.cn', m.cn) + '</div>'
        + champ('Capacités (courses, Ø, tonnage, longueur, puissance)', 'machines.' + i + '.capacites', m.capacites, { long: 1 }) + champ('Options (embarreur, palettes, robot…)', 'machines.' + i + '.options', m.options) + '<div class="cf-deux">' + champ('État', 'machines.' + i + '.etat', m.etat, { choix: F.ETATS }) + champ('Projet', 'machines.' + i + '.projet', m.projet, { ph: 'remplacement 2027' }) + '</div>' + champ('Remarques', 'machines.' + i + '.remarques', m.remarques, { long: 1 }) + '<button type="button" class="cq-b cf-mini" style="margin:0 0 10px" data-double="' + i + '">Dupliquer</button></div>').join('') + '<button type="button" class="cf-plus" data-ajout="machines">+ Machine</button>';
      const n = x => x ? String(x) : '';
      const gauche = bloc('auto', 'Remplir automatiquement', '', auto) + bloc('pers', '🕵️ Contacts', n(nP), pers) + bloc('coord', 'Téléphones, mails, sites', n(f.tels.length + f.mails.length + f.sites.length), coords) + bloc('orig', 'Rencontre, donné par', F.rencontreTexte(r) || F.donneParTexte(d) ? '✓' : '', orig)
        + bloc('soc', '🗂️ Infos société', propre(s.nom) ? '✓' : '', soc) + bloc('adr', 'Adresses', n(f.adresses.length), adr) + bloc('sec', '🛒 Secteur d\'activité', propre(f.secteur) || propre(f.ape) ? '✓' : '', sec) + bloc('mach', '⚙️ Parc Machines', n(f.machines.length), mach) + bloc('notes', 'Notes', propre(f.notes) ? '✓' : '', champ('Notes libres', 'notes', f.notes, { long: 1 }));
      const droite = '<b style="display:block;margin:0 0 6px">La note</b><div class="cf-note">' + e(F.note(f)) + '</div><div class="cf-sorties">' + (H.ajouterContact ? '<button type="button" class="cq-b cq-p" data-f="tel">Ajouter aux contacts du téléphone</button>' : '') + '<button type="button" class="cq-b' + (H.ajouterContact ? '' : ' cq-p') + '" data-f="qr">QR code</button><button type="button" class="cq-b" data-f="csv">Google (.csv)</button><button type="button" class="cq-b" data-f="vcf">Carte (.vcf)</button>' + (H.partager ? '<button type="button" class="cq-b" data-f="partager">Partager</button>' : '') + '<button type="button" class="cq-b" data-f="copier">Copier la note</button><button type="button" class="cq-b cf-danger" data-f="supprimer">Supprimer</button></div>';
      return '<div class="cf">' + listes() + '<div class="cf-barre"><button type="button" class="cq-b cf-ret" data-f="liste" aria-label="Revenir à la liste">‹</button><h2>' + e(F.titre(f)) + '</h2></div><div class="cf-ed"><div>' + gauche + '</div><div class="cf-droite">' + droite + '</div></div></div>';
    }

    /* ---------- trouvailles : on coche ce qu'on garde ---------- */
    function vueTrouve() {
      if (!trouve) return ''; const t = trouve, o = [];
      if (resSoc && resSoc.length) return '<b>Quelle société ?</b><ul class="cf-res">' + resSoc.map((x, i) => '<li><button type="button" data-soci="' + i + '">' + e(I.resume(x)) + '<small>' + e(propre((x.siege || {}).adresse)) + '</small></button></li>').join('') + '</ul><button type="button" class="cq-b cq-plein" data-f="annuler">Aucune de celles-là</button>';
      (t.personnes || []).forEach((p, i) => o.push(['personnes', i, F.nomComplet(p) || p.fonction, [p.fonction].filter(x => x).join('')]));
      if (t.societe) [['nom', 'Raison sociale'], ['enseigne', 'Enseigne'], ['siren', 'SIREN'], ['siret', 'SIRET'], ['tva', 'N° TVA'], ['forme', 'Forme'], ['creation', 'Créée le'], ['effectif', 'Effectif'], ['dirigeants', 'Dirigeants'], ['etablissements', 'Établissements'], ['infos', 'Chiffres']].forEach(k => { if (propre(t.societe[k[0]])) o.push(['societe', k[0], k[0] === 'creation' ? F.dateFr(t.societe[k[0]]) : t.societe[k[0]], k[1] + (propre(f.societe[k[0]]) && propre(f.societe[k[0]]) !== propre(t.societe[k[0]]) ? ' · remplace « ' + propre(f.societe[k[0]]) + ' »' : '')]); });
      if (propre(t.ape)) o.push(['ape', 0, t.ape + (t.secteur ? ' – ' + t.secteur : ''), 'Secteur d\'activité']);
      (t.tels || []).forEach((x, i) => o.push(['tels', i, x.v, x.qui || 'Téléphone, à étiqueter']));
      (t.mails || []).forEach((x, i) => o.push(['mails', i, x.v, x.qui || 'Mail']));
      (t.adresses || []).forEach((x, i) => o.push(['adresses', i, F.adresseTexte(x), x.lib || 'Adresse']));
      (t.sites || []).forEach((x, i) => o.push(['sites', i, x.v, x.lib || 'Lien']));
      if (!o.length) return '<div class="cq-avis" role="alert"><b>Rien de reconnu</b>' + e(t.vide || 'Essaie la capture d\'écran, ou recopie les informations à la main.') + '</div>';
      return '<div class="cf-trouve"><b>Trouvé' + (t.source ? ' · ' + e(t.source) : '') + '</b>' + o.map(x => '<label><input type="checkbox" checked data-pr="' + x[0] + '.' + x[1] + '"><span>' + e(x[2]) + '<i>' + e(x[3]) + '</i></span></label>').join('') + '<div class="cf-deux cf-tient" style="margin-top:8px"><button type="button" class="cq-b cq-p" data-f="prendre">Ajouter à la fiche</button><button type="button" class="cq-b" data-f="annuler">Laisser</button></div>' + (t.texteLu ? '<details style="margin:10px 0 0"><summary>Texte lu</summary><div class="cf-note" style="max-height:30vh">' + e(t.texteLu) + '</div></details>' : '') + '</div>';
    }
    function prendre() {
      const t = trouve, garde = {}; Array.from(zone.querySelectorAll('[data-pr]')).forEach(c => { if (c.checked) garde[c.dataset.pr] = 1; });
      const pris = { source: t.source, tels: [], mails: [], sites: [], adresses: [], personnes: [], societe: {} };
      ['tels', 'mails', 'sites', 'adresses', 'personnes'].forEach(k => (t[k] || []).forEach((x, i) => { if (garde[k + '.' + i]) pris[k].push(x); }));
      Object.keys(t.societe || {}).forEach(k => { if (garde['societe.' + k]) f.societe[k] = t.societe[k]; });   // ce qui vient du registre remplace la saisie
      if (garde['ape.0']) { f.ape = t.ape; if (!propre(f.secteur) || f.secteur === F.activite(f.ape)) f.secteur = t.secteur || F.activite(t.ape); }
      (t.adresses || []).forEach((a, i) => { if (garde['adresses.' + i] && a.lib) { const k = F.adresseTexte(a).toLowerCase(), b = f.adresses.filter(x => F.adresseTexte(x).toLowerCase() === k)[0]; if (b && !propre(b.lib)) b.lib = a.lib; } });
      F.fusionner(f, pris);
      if (f.tels.filter(x => !propre(x.qui) && !F.estMobile(x.v)).length === 1 && !f.tels.some(x => x.qui === 'Standard')) f.tels.filter(x => !propre(x.qui) && !F.estMobile(x.v))[0].qui = 'Standard';
      trouve = null; resSoc = null; att = ''; ['pers', 'coord', 'soc', 'adr', 'sec'].forEach(k => { ouverts[k] = true; }); garder(); dessinerF(); O.info('Ajouté à la fiche');
    }
    const montrer = (t, a) => { trouve = t; att = a || ''; const z = zone.querySelector('[data-trouve]'), w = zone.querySelector('[data-att]'); if (z) z.innerHTML = vueTrouve(); if (w) w.textContent = att; if (z && t) z.scrollIntoView({ block: 'nearest' }); };
    const attendre = t => { att = t; const w = zone.querySelector('[data-att]'); if (w) w.textContent = t; };

    /* ---------- lire un texte collé : lien Maps, LinkedIn, site, signature ---------- */
    async function analyser(texte) {
      texte = propre(texte); if (!texte) { O.info('Colle d\'abord un lien ou un texte.'); return; }
      const r = I.texte(texte, 'Texte collé'), seul = texte.split(/\s+/).length === 1;
      if (r.maps.length) return lireMaps(r.maps[0], texte);
      if (r.linkedin.length) { const l = I.lireLinkedIn(r.linkedin[0]); if (l) { r.source = 'LinkedIn'; r.sites = [{ v: l.url, lib: 'LinkedIn' }]; if (l.genre === 'personne') { r.personnes = [{ prenom: l.prenom, nom: l.nom }]; r.vide = ''; } else { r.societe.nom = r.societe.nom || l.nom; } montrer(r, l.genre === 'personne' ? 'LinkedIn ne montre pas les profils sans compte : le nom vient du lien. Pour le reste, fais une capture du profil.' : 'Cherche maintenant la société dans le registre.'); const s = zone.querySelector('[data-soc]'); if (s && l.genre === 'societe' && !propre(s.value)) s.value = l.nom; return; } }
      if (seul && r.sites.length === 1 && H.lireWeb) { montrer(null, 'Lecture du site…'); try { const s = await I.lireSite(web, r.sites[0].v); s.sites.unshift(r.sites[0]); s.source = 'Site web'; return montrer(s, ''); } catch (x) { return montrer(r, 'Le site n\'a pas répondu (' + x.message + ').'); } }
      r.source = /@/.test(texte) && texte.split('\n').length > 2 ? 'Mail' : 'Texte collé'; montrer(r, '');
      if (!r.societe.nom && r.indice) { const s = zone.querySelector('[data-soc]'); if (s && !propre(s.value)) s.value = r.indice; }
    }
    async function lireMaps(lien, texte) {
      let u = lien.replace(/[.,;)]+$/, ''); if (!/^https?:/i.test(u)) u = 'https://' + u;
      attendre('Lecture du lien Google Maps…');
      if (I.estCourt(u)) { if (!H.lireWeb) { montrer({ vide: 'Un lien court (maps.app.goo.gl) ne s\'ouvre que dans l\'appli. Ici, ouvre-le, puis copie l\'adresse longue de la page.' }, ''); return; } try { u = await web.suivre(u) || u; } catch (x) { return montrer({ vide: 'Le lien ne répond pas (' + x.message + ').' }, ''); } }
      const m = I.lireMaps(u), part = I.partageMaps(texte), t = { source: 'Google Maps', tels: [], mails: [], sites: [{ v: lien, lib: 'Google Maps' }], adresses: [], personnes: [], societe: {} };
      const nom = propre(m.nom) || part.nom; if (nom) t.societe.nom = nom;
      if (part.adresse) { const a = I.texte(part.adresse).adresses[0]; if (a) t.adresses.push(Object.assign(a, { lib: '' })); }
      if (m.lat == null) { montrer(t, nom ? '' : 'Ce lien ne contient ni nom ni position. Partage le lieu depuis Google Maps vers la Caisse, ou colle le nom et l\'adresse.'); return; }
      try { attendre('Adresse…'); const a = await I.adresseDe(web, m.lat, m.lng); if (a && !t.adresses.length && a.distance < 120) t.adresses.push(a); } catch (x) { /* adresse facultative */ }
      try { if (nom) { attendre('OpenStreetMap…'); const o = await I.osm(web, nom, m.lat, m.lng); if (o) { t.tels = o.tels; t.mails = o.mails; t.sites = t.sites.concat(o.sites); if (!t.adresses.length) t.adresses = o.adresses; } } } catch (x) { /* OSM facultatif */ }
      try {
        attendre('Registre des entreprises…'); const cp = (t.adresses[0] || {}).cp; let l = nom ? await I.chercherSociete(web, nom, { cp }) : [];
        if (!l.length && nom && cp) l = await I.chercherSociete(web, nom, { dep: cp.slice(0, 2) });
        if (!l.length) l = (await I.chercherAutour(web, m.lat, m.lng)).filter(x => nom && I.resume(x).toLowerCase().indexOf(nom.toLowerCase().split(' ')[0]) >= 0);
        if (l.length === 1) { const g = I.depuisRegistre(l[0], (l[0].matching_etablissements || []).filter(x => x.code_postal === cp).map(x => x.siret)[0]); fusion(t, g); }
        else if (l.length > 1) { resSoc = l; montrer(t, ''); trouveMaps = t; return; }
      } catch (x) { attendre('Registre indisponible (' + x.message + ').'); }
      montrer(t, t.tels.length ? '' : 'Pas de téléphone public trouvé pour ce lieu : Google le garde pour son service payant. Lis le site de la société, ou fais une capture de la fiche Maps.');
    }
    let trouveMaps = null;
    const fusion = (t, g) => { t.societe = Object.assign({}, g.societe, t.societe.nom && !g.societe.nom ? { nom: t.societe.nom } : {}); t.ape = g.ape; t.secteur = g.secteur; g.adresses.forEach(a => { const k = F.adresseTexte(a).toLowerCase(); const b = t.adresses.filter(x => propre(x.cp) === propre(a.cp))[0]; if (b && !b.lib) b.lib = a.lib; else if (!t.adresses.some(x => F.adresseTexte(x).toLowerCase() === k)) t.adresses.push(a); }); t.sites = t.sites.concat(g.sites); t.source = t.source ? t.source + ' et registre' : g.source; if (t.adresses.some(x => x.lib === 'Siège')) t.adresses.forEach(x => { if (!x.lib) x.lib = 'Établissement'; }); };

    /* ---------- registre ---------- */
    async function chercherSoc() {
      const q = propre((zone.querySelector('[data-soc]') || {}).value); if (!q) { O.info('Écris le nom de la société, son SIREN ou son SIRET.'); return; }
      attendre('Registre des entreprises…'); trouveMaps = null;
      try { const cp = propre((f.adresses.filter(a => propre(a.cp))[0] || {}).cp), n = q.replace(/\s/g, ''); let l = await I.chercherSociete(web, q, {});
        const rang = x => ((x.siege || {}).code_postal === cp || (x.matching_etablissements || []).some(y => y.code_postal === cp) ? 0 : cp && (x.siege || {}).code_postal && x.siege.code_postal.slice(0, 2) === cp.slice(0, 2) ? 1 : 2) + (x.etat_administratif === 'C' ? 3 : 0);
        l = l.map((x, i) => [rang(x), i, x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
        if (!l.length) { montrer({ vide: 'Aucune société trouvée. Vérifie l\'orthographe, ou essaie le SIREN (sur une facture, en bas de page).' }, ''); return; }
        if (l.length === 1) { const g = I.depuisRegistre(l[0], n.length === 14 ? n : null); montrer(g, ''); return; } resSoc = l; montrer({ societe: {} }, '');
      } catch (x) { montrer({ vide: 'Le registre ne répond pas (' + x.message + '). Réessaie plus tard.' }, ''); }
    }

    /* ---------- capture d'écran ---------- */
    async function capture(fichier) {
      if (!fichier) return; if (!H.ocr) { O.info('La lecture des captures n\'est pas installée ici.'); return; }
      attendre('Lecture de la capture… (la première fois, une dizaine de secondes)');
      try { const t = await H.ocr(fichier, p => attendre('Lecture de la capture… ' + Math.round(p * 100) + ' %')); const r = I.texte(t, 'Capture d\'écran'); r.texteLu = t; if (I.vide(r)) r.vide = 'Le texte est lu, mais rien d\'utile n\'y est reconnu. Il est dans « Texte lu » : copie ce qu\'il te faut.'; montrer(r, '');
      } catch (x) { montrer({ vide: 'Capture illisible (' + x.message + ').' }, ''); }
    }

    /* ---------- sorties ---------- */
    const nomFichier = (x, ext) => (F.titre(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9 _.-]+/g, ' ').trim().slice(0, 60) || 'contact') + '.' + ext;
    async function sortir(q) {
      try {
        if (q === 'csv') O.info(await O.fichier(nomFichier(f, 'csv'), 'text/csv', new Uint8Array(utf8(F.csvGoogle([f])))) || 'Fichier prêt');
        else if (q === 'vcf') O.info(await O.fichier(nomFichier(f, 'vcf'), 'text/vcard', new Uint8Array(utf8(F.vcard(f)))) || 'Fichier prêt');
        else if (q === 'partager') await H.partager(nomFichier(f, 'vcf'), 'text/vcard', new Uint8Array(utf8(F.vcard(f))));
        else if (q === 'tel') O.info(await H.ajouterContact(f) || 'Vérifie puis enregistre dans l\'appli Contacts');
        else if (q === 'copier') { await H.copier(F.note(f)); O.info('Note copiée'); }
        else if (q === 'qr') O.versQR(JSON.parse(JSON.stringify(f)));
      } catch (x) { O.info('Impossible : ' + (x && x.message || x)); }
    }

    /* ---------- dessin, saisie ---------- */
    const ajuster = t => { t.style.height = '46px'; t.style.height = Math.max(46, t.scrollHeight + 2) + 'px'; };
    function dessinerF() { zone.innerHTML = vue === 'liste' ? vueListe() : vueFiche(); Array.from(zone.querySelectorAll('textarea.cf-a1,textarea.cf-ag')).forEach(ajuster); }
    zone.addEventListener('keydown', v => { if (v.key === 'Enter' && v.target.matches('textarea.cf-a1')) { v.preventDefault(); v.target.blur(); } });
    zone.addEventListener('toggle', v => { if (v.target.matches && v.target.matches('details[open]')) Array.from(v.target.querySelectorAll('textarea.cf-a1,textarea.cf-ag')).forEach(ajuster); }, true);
    const ouvrir = id => { f = fiches.filter(x => x.id === id)[0]; if (!f) return; vue = 'fiche'; trouve = null; resSoc = null; att = ''; ouverts = { pers: true, coord: true }; dessinerF(); window.scrollTo(0, 0); };
    const nouvelle = () => { f = F.nouvelle(); fiches.unshift(f); vue = 'fiche'; trouve = null; resSoc = null; att = ''; ouverts = { auto: true, pers: true }; garder(); dessinerF(); window.scrollTo(0, 0); return f; };
    const poser = (chemin, v) => { const p = chemin.split('.'); let o = f; for (let i = 0; i < p.length - 1; i++) { if (o[p[i]] == null) o[p[i]] = {}; o = o[p[i]]; } o[p[p.length - 1]] = v; };
    const NOUVEAU = { personnes: () => ({ prenom: '', nom: '', fonction: '', interets: '' }), tels: () => ({ v: '', qui: '' }), mails: () => ({ v: '', qui: '' }), sites: () => ({ v: '', lib: '' }), adresses: () => ({ lib: f.adresses.length ? 'Succursale' : 'Siège', rue: '', complement: '', cp: '', ville: '', pays: 'France' }), machines: () => ({ type: '', nombre: '1', marque: '', modele: '', annee: '', cn: '', capacites: '', options: '', etat: '', projet: '', remarques: '' }) };
    const BLOC = { personnes: 'pers', tels: 'coord', mails: 'coord', sites: 'coord', adresses: 'adr', machines: 'mach' };
    zone.addEventListener('click', v => {
      const b = v.target.closest('button'); if (!b || !zone.contains(b)) return; const d = b.dataset;
      if (d.ouvre) { if (Date.now() - glisse.t > 400) ouvrir(d.ouvre); }
      else if (d.ajout) { f[d.ajout].push(NOUVEAU[d.ajout]()); ouverts[BLOC[d.ajout]] = true; garder(); dessinerF(); const l = zone.querySelectorAll('[data-l="' + d.ajout + '"]'), z = l[l.length - 1]; if (z) { const i = z.querySelector('input,select'); if (i) i.focus(); } }
      else if (d.suppr) { const p = d.suppr.split('.'), x = f[p[0]].splice(+p[1], 1)[0]; garder(); dessinerF(); O.info('Retiré', 'Annuler', () => { f[p[0]].splice(+p[1], 0, x); garder(); dessinerF(); }); }
      else if (d.double) { const m = JSON.parse(JSON.stringify(f.machines[+d.double])); f.machines.splice(+d.double + 1, 0, m); garder(); dessinerF(); }
      else if (d.soci) { const x = resSoc[+d.soci], t = trouveMaps; resSoc = null; trouveMaps = null; const cp = t && t.adresses[0] && t.adresses[0].cp, g = I.depuisRegistre(x, cp ? (x.matching_etablissements || []).filter(y => y.code_postal === cp && y.etat_administratif !== 'F').map(y => y.siret)[0] : null); if (t) { fusion(t, g); montrer(t, ''); } else montrer(g, ''); }
      else if (d.f === 'nouvelle') nouvelle(); else if (d.f === 'liste') { garder(); vue = 'liste'; f = null; dessinerF(); }
      else if (d.f === 'analyser') analyser(zone.querySelector('[data-coller]').value); else if (d.f === 'capture') zone.querySelector('[data-fcapture]').click();
      else if (d.f === 'societe') chercherSoc(); else if (d.f === 'prendre') prendre(); else if (d.f === 'annuler') { trouve = null; resSoc = null; trouveMaps = null; montrer(null, ''); }
      else if (d.f === 'site') { const s = f.sites.filter(x => !/linkedin|google|maps|facebook|pappers|annuaire/i.test(x.v))[0]; attendre('Lecture du site…'); I.lireSite(web, s.v).then(r => montrer(r, I.vide(r) ? '' : ''), x => montrer({ vide: 'Le site ne répond pas (' + x.message + ').' }, '')); }
      else if (d.f === 'apelib') { f.secteur = F.activite(f.ape); garder(); zone.querySelector('[data-c=secteur]').value = f.secteur; b.remove(); plusTard(); }
      else if (d.f === 'supprimer') { const i = fiches.indexOf(f), x = f; fiches.splice(i, 1); f = null; vue = 'liste'; garder(); dessinerF(); O.info('Fiche supprimée', 'Annuler', () => { fiches.splice(i, 0, x); garder(); dessinerF(); }); }
      else if (d.f === 'toutcsv') O.fichier('contacts-google.csv', 'text/csv', new Uint8Array(utf8(F.csvGoogle(fiches)))).then(m => O.info(m || 'Fichier prêt'), x => O.info('Impossible : ' + x.message));
      else if (d.f === 'ouvrirvcf') zone.querySelector('[data-fvcf]').click();
      else if (d.f) sortir(d.f);
    });
    zone.addEventListener('input', v => { const t = v.target, d = t.dataset; if (t.matches('textarea.cf-a1')) { if (/\n/.test(t.value)) t.value = t.value.replace(/\s*\n\s*/g, ' '); ajuster(t); } else if (t.matches('textarea.cf-ag')) ajuster(t); if (d.c && f) { poser(d.c, t.value); plusTard(); } else if ('filtre' in d) { filtre = t.value; const p = t.selectionStart; dessinerF(); const n = zone.querySelector('[data-filtre]'); n.focus(); n.setSelectionRange(p, p); } });
    zone.addEventListener('change', v => {
      const t = v.target, d = t.dataset, fi = t.files && t.files[0];
      if (d.c && f) {   // mise en forme à la sortie du champ : Prénom, NOM, téléphone, numéros
        let x = t.value; const k = d.c.split('.').pop();
        if (k === 'prenom') x = F.prenom(x); else if (k === 'nom' && /^personnes/.test(d.c)) x = F.nom(x); else if (/^tels\.\d+\.v$/.test(d.c) && F.tel(x)) x = F.tel(x).local; else if (k === 'qui' && /^\S+\s+\S+/.test(x) && F.ETIQ_TEL.concat(F.ETIQ_MAIL).indexOf(x) < 0) { const n = F.couperNom(x); x = F.nomComplet(n); }
        else if (k === 'siren' || k === 'siret') { x = x.replace(/\D/g, ''); if (k === 'siren' && F.sirenValide(x) && !propre(f.societe.tva)) f.societe.tva = F.tva(x); if (k === 'siret' && F.siretValide(x) && !propre(f.societe.siren)) { f.societe.siren = x.slice(0, 9); if (!propre(f.societe.tva)) f.societe.tva = F.tva(f.societe.siren); } }
        else if (k === 'ape') x = x.toUpperCase().replace(/\s/g, '').replace(/^(\d\d)(\d\d)/, '$1.$2');
        poser(d.c, x); if (x !== t.value) t.value = x; garder(); retoucher(d.c);
      }
      else if ('fcapture' in d && fi) { capture(fi); t.value = ''; }
      else if ('fvcf' in d && fi) { const r = new FileReader(); r.onload = () => { const l = String(r.result).split(/END:VCARD/i).filter(x => /BEGIN:VCARD/i.test(x)).map(x => F.depuisVcard(x + 'END:VCARD')); l.forEach(x => { x.imports.push({ source: 'Carte de visite (.vcf)', date: F.aujourdhui() }); fiches.unshift(x); }); garder(); dessinerF(); O.info(l.length + ' fiche' + (l.length > 1 ? 's' : '') + ' ajoutée' + (l.length > 1 ? 's' : '')); }; r.readAsText(fi); t.value = ''; }
    });
    /* Après une saisie, on retouche seulement ce qui en dépend : redessiner ferait perdre le champ suivant. */
    function retoucher(c) {
      const vf = (k, v) => { const i = zone.querySelector('[data-c="' + k + '"]'); if (i && i.value !== (v || '')) { i.value = v || ''; if (i.matches('textarea.cf-a1,textarea.cf-ag')) ajuster(i); } };
      vf('societe.siren', f.societe.siren); vf('societe.tva', f.societe.tva);
      const m = /^(personnes|adresses|machines)\.(\d+)/.exec(c); if (m) { const x = f[m[1]][+m[2]], b = zone.querySelector('[data-l="' + m[1] + '"][data-i="' + m[2] + '"] .cf-ent b');
        if (b) b.textContent = m[1] === 'personnes' ? F.nomComplet(x) || 'Personne ' + (+m[2] + 1) : m[1] === 'adresses' ? propre(x.lib) || 'Adresse ' + (+m[2] + 1) : [propre(x.type), propre(x.marque)].filter(y => y).join(' · ') || 'Machine ' + (+m[2] + 1); }
      if (/^personnes/.test(c)) { const d = zone.querySelector('#cf-dl-tel'); if (d) { const t = document.createElement('div'); t.innerHTML = listes(); ['cf-dl-tel', 'cf-dl-mail'].forEach(id => { const n = t.querySelector('#' + id), o = zone.querySelector('#' + id); if (n && o) o.innerHTML = n.innerHTML; }); } }
      if (c === 'ape') { const z = zone.querySelector('[data-f=apelib]'), l = F.activite(f.ape), html = l && l !== propre(f.secteur) ? '<button type="button" class="cq-b cq-plein" data-f="apelib">Mettre « ' + e(l) + ' »</button>' : ''; if (z) z.outerHTML = html || ''; else if (html) zone.querySelector('[data-c=ape]').closest('label').insertAdjacentHTML('afterend', html); }
    }
    zone.addEventListener('toggle', v => { const b = v.target.closest && v.target.closest('[data-bloc]'); if (b && b === v.target) ouverts[b.dataset.bloc] = b.open; }, true);

    /* Appui long : déplacer une fiche dans la liste, ou une ligne dans sa rubrique (par la poignée ⠿). */
    const glisse = { el: null, cible: null, min: 0, x: 0, y: 0, t: 0 };
    const fin = ok => { clearTimeout(glisse.min); glisse.min = 0; const a = glisse.el, b = glisse.cible; if (!a) return; a.classList.remove('cf-pris'); if (b) b.classList.remove('cf-cible'); glisse.el = glisse.cible = null; glisse.t = Date.now(); if (!ok || !b || b === a) return;
      if (a.dataset.id) { const i = fiches.map(x => x.id).indexOf(a.dataset.id), j = fiches.map(x => x.id).indexOf(b.dataset.id), x = fiches.splice(i, 1)[0]; fiches.splice(j, 0, x); }
      else { const l = f[a.dataset.l], i = +a.dataset.i, j = +b.dataset.i, x = l.splice(i, 1)[0]; l.splice(j, 0, x); }
      garder(); const y = window.scrollY; dessinerF(); window.scrollTo(0, y); };
    zone.addEventListener('pointerdown', v => { const g = v.target.closest('[data-grip]'), li = v.target.closest('.cf-li li'), el = g ? g.closest('[data-l]') : li; if (!el) return; glisse.x = v.clientX; glisse.y = v.clientY; glisse.min = setTimeout(() => { glisse.el = el; el.classList.add('cf-pris'); if (navigator.vibrate) navigator.vibrate(15); }, g ? 300 : 450); });
    const bouge = v => { if (!zone.isConnected) { document.removeEventListener('pointermove', bouge); document.removeEventListener('pointerup', leve); document.removeEventListener('pointercancel', annule); return; }
      if (!glisse.el) { if (glisse.min && Math.abs(v.clientX - glisse.x) + Math.abs(v.clientY - glisse.y) > 10) { clearTimeout(glisse.min); glisse.min = 0; } return; }
      if (v.clientY < 70) window.scrollBy(0, -12); else if (v.clientY > window.innerHeight - 70) window.scrollBy(0, 12);   // près d'un bord, l'écran suit le doigt
      const a = document.elementFromPoint(v.clientX, v.clientY), b = a && (glisse.el.dataset.id ? a.closest('.cf-li li') : a.closest('[data-l="' + glisse.el.dataset.l + '"]')); if (b !== glisse.cible) { if (glisse.cible) glisse.cible.classList.remove('cf-cible'); glisse.cible = b; if (b && b !== glisse.el) b.classList.add('cf-cible'); } }, leve = () => fin(true), annule = () => fin(false);
    document.addEventListener('pointermove', bouge); document.addEventListener('pointerup', leve); document.addEventListener('pointercancel', annule);
    zone.addEventListener('touchmove', v => { if (glisse.el) v.preventDefault(); }, { passive: false }); zone.addEventListener('contextmenu', v => { if (v.target.closest('.cf-li li,[data-grip]')) v.preventDefault(); });

    dessinerF();
    return {
      dessiner: dessinerF, liste: () => fiches, retour: () => { if (vue === 'fiche') { garder(); vue = 'liste'; f = null; dessinerF(); return true; } return false; },
      ouvrir, nouvelle,
      /* Un partage reçu d'une autre appli (texte ou image) : nouvelle fiche, et on la remplit. */
      recevoir: o => { nouvelle(); if (o.texte) { const c = zone.querySelector('[data-coller]'); if (c) c.value = o.texte; analyser(o.texte); } else if (o.image) capture(o.image); },
      depuisVcard: txt => { const x = F.depuisVcard(txt); x.imports.push({ source: 'QR code lu', date: F.aujourdhui() }); fiches.unshift(x); garder(); ouvrir(x.id); },
      etat: () => ({ vue, fiches: fiches.length, ouverte: f ? f.id : null })
    };
  };

  /* Lecture du texte d'une image, sur l'appareil (Tesseract, Apache 2.0, chargé au premier besoin).
     dossier : où sont tesseract.min.js, worker.min.js, tesseract-core-lstm.js/.wasm et fra.traineddata.gz. */
  Codes.lecteurTexte = function (dossier) {
    let ouvrier = null;
    const charger = () => new Promise((ok, ko) => { if (window.Tesseract) return ok(); const s = document.createElement('script'); s.src = dossier + 'tesseract.min.js'; s.onload = ok; s.onerror = () => ko(new Error('lecteur absent')); document.head.appendChild(s); });
    return async (image, progres) => {
      await charger(); const abs = u => new URL(u, location.href).href; let suivi = null;
      if (!ouvrier) ouvrier = window.Tesseract.createWorker('fra', 1, { workerPath: abs(dossier + 'worker.min.js'), corePath: abs(dossier + 'tesseract-core-lstm.js'), langPath: abs(dossier.replace(/\/?$/, '/')), gzip: true, cacheMethod: 'none', workerBlobURL: false, logger: m => { if (suivi && m.status === 'recognizing text') suivi(m.progress); } });
      const w = await ouvrier; suivi = progres || null; const r = await w.recognize(image); suivi = null; return r.data.text;
    };
  };
