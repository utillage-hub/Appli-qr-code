  /* L'écran. Codes.monter(element, hote) : tout ce qui touche au téléphone passe par « hote » (voir docs/PONT.md). */
  const CSS_CODES = `
.cq{color:var(--cq-fg);font-size:16px;line-height:1.4;--cq-fg:var(--fg,#2b2726);--cq-doux:var(--muted,#6f6965);--cq-carte:var(--card,#fff);--cq-trait:var(--line,#d9d4d1);--cq-champ:var(--field,#f8f6f5);--cq-acc:var(--red,#b8322b);--cq-sur:var(--on-red,#fff);--cq-mal:var(--bad,#b8322b)}
.cq *{box-sizing:border-box}.cq [hidden]{display:none!important}
.cq button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.cq button:focus,.cq input:focus,.cq textarea:focus,.cq select:focus{outline:2px solid var(--cq-acc);outline-offset:1px}
.cq-ong{display:flex;border-bottom:1px solid var(--cq-trait);margin-bottom:14px}
.cq .cq-ong button{flex:1 1 auto;min-width:44px;min-height:46px;padding:0 3px;font-weight:600;font-size:15px;color:var(--cq-doux);border-bottom:3px solid transparent}
.cq .cq-ong button[aria-selected=true]{color:var(--cq-fg);border-color:var(--cq-acc)}
.cq-deux{display:block}
.cq-types{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));grid-gap:6px;margin:0 0 14px}
.cq .cq-types button{min-height:60px;border:1px solid var(--cq-trait);border-radius:10px;background:var(--cq-carte);font-size:13px;line-height:1.15;padding:6px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.cq-types svg{width:22px;height:22px;margin-bottom:4px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.cq .cq-types button[aria-pressed=true]{border:2px solid var(--cq-acc);padding:5px 3px;font-weight:700}
.cq .cq-types button.cq-pris{opacity:.45}
.cq .cq-types button.cq-cible{box-shadow:-4px 0 0 var(--cq-acc)}
.cq label.cq-c{display:block;margin:0 0 12px}.cq label.cq-c>span{display:block;font-size:14px;color:var(--cq-doux);margin:0 0 4px}
.cq input[type=text],.cq input[type=date],.cq input[type=datetime-local],.cq input[type=password],.cq textarea,.cq select{display:block;width:100%;min-width:0;min-height:46px;font:inherit;font-size:16px;color:var(--cq-fg);background:var(--cq-champ);border:1px solid var(--cq-trait);border-radius:10px;padding:10px 12px;margin:0}
.cq textarea{min-height:74px;resize:vertical}.cq small{display:block;font-size:13px;color:var(--cq-doux);margin-top:4px}
.cq-case{display:flex;align-items:center;min-height:44px;margin:0 0 8px}.cq-case input{accent-color:var(--cq-acc);width:22px;height:22px;margin:0 10px 0 0;flex:none}
.cq-seg{display:flex;border:1px solid var(--cq-trait);border-radius:10px;overflow:hidden;margin:0 0 12px}
.cq .cq-seg button{flex:1 1 auto;min-width:44px;min-height:44px;font-size:13.5px;padding:0 3px;line-height:1.1;border-left:1px solid var(--cq-trait)}.cq .cq-seg button:first-child{border-left:0}
.cq .cq-seg button[aria-pressed=true]{background:var(--cq-fg);color:var(--cq-carte);font-weight:700}
.cq .cq-seg button:disabled{opacity:.4;text-decoration:line-through}
.cq-vue{background:#fff;border:1px solid var(--cq-trait);border-radius:12px;padding:10px;text-align:center;margin:0 0 10px;min-height:150px;display:flex;align-items:center;justify-content:center;color:#5d5754}
.cq-vue svg{max-width:100%;max-height:46vh;width:230px;height:auto;display:block}.cq-vue.cq-large svg{width:100%}
.cq-fiche{font-size:14px;color:var(--cq-doux);margin:0 0 10px;font-variant-numeric:tabular-nums}
.cq-avis{border-left:4px solid var(--cq-mal);background:var(--cq-champ);padding:9px 12px;margin:0 0 10px;font-size:15px;border-radius:0 8px 8px 0}
.cq-avis b{display:block}
.cq-sorties{display:grid;grid-template-columns:repeat(2,1fr);grid-gap:8px;margin:0 0 16px}
.cq-sorties button:first-child:nth-last-child(odd){grid-column:1/-1}
.cq .cq-b{min-height:48px;border-radius:10px;border:1px solid var(--cq-trait);background:var(--cq-carte);font-weight:600;font-size:15px;padding:0 12px;text-align:center}
.cq .cq-b.cq-p{background:var(--cq-acc);border-color:var(--cq-acc);color:var(--cq-sur)}.cq .cq-b:disabled{opacity:.45}.cq .cq-plein{width:100%;margin:0 0 12px}
.cq details{border-top:1px solid var(--cq-trait);margin:0 0 12px}.cq summary{min-height:48px;display:flex;align-items:center;font-weight:600;cursor:pointer;list-style:none}
.cq summary::-webkit-details-marker{display:none}.cq summary:before{content:"+";width:24px;font-size:20px;font-weight:400}.cq details[open] summary:before{content:"–"}
.cq-rang{display:flex;margin:0 -5px}.cq-rang>*{flex:1 1 0;min-width:0;margin-left:5px!important;margin-right:5px!important}
.cq input[type=color]{width:100%;height:46px;padding:4px;border:1px solid var(--cq-trait);border-radius:10px;background:var(--cq-champ)}
.cq-l{list-style:none;margin:0;padding:0}.cq-l li{display:flex;align-items:center;border-bottom:1px solid var(--cq-trait)}
.cq .cq-l .cq-o{flex:1;min-width:0;display:flex;align-items:center;text-align:left;min-height:64px;padding:8px 0}
.cq-mini{width:48px;height:48px;flex:none;background:#fff;border:1px solid var(--cq-trait);border-radius:6px;margin-right:12px;display:flex;align-items:center;justify-content:center;overflow:hidden}.cq-mini svg{width:44px;height:auto;max-height:44px}
.cq-o span.cq-t{flex:1;min-width:0}.cq-o b,.cq-o small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cq .cq-x{width:44px;height:44px;flex:none;font-size:22px;color:var(--cq-doux)}
.cq-vide{color:var(--cq-doux);padding:18px 0}
.cq-res{border:1px solid var(--cq-trait);border-radius:12px;padding:14px;background:var(--cq-carte);margin:12px 0}.cq-res h3{margin:0 0 6px;font-size:17px}
.cq-res p{margin:0 0 12px;white-space:pre-wrap;overflow-wrap:break-word;word-break:break-word}
.cq-cam{position:relative;border-radius:20px;overflow:hidden;background:#17181b;margin-bottom:12px}.cq-cam[hidden]{display:none}.cq-cam video{display:block;width:100%;height:62vh;max-height:560px;object-fit:cover}
.cq-vise{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center}.cq-vise i{width:230px;height:230px;border-radius:24px;box-shadow:0 0 0 999px rgba(10,8,12,.42),inset 0 0 0 4px #ffb384}
.cq-cam.cq-vu .cq-vise i{box-shadow:0 0 0 999px rgba(10,8,12,.25),inset 0 0 0 8px #37b26c}.cq-cam p{position:absolute;left:12px;right:12px;bottom:14px;margin:0;text-align:center;color:#fff;font-weight:600;text-shadow:0 1px 4px #000}.cq-lampe{position:absolute;right:12px;top:12px;min-height:44px;border:0;border-radius:22px;padding:0 16px;background:#fff;color:#2b0d22;font:600 .95rem inherit}.cq-lampe[hidden]{display:none!important}.cq-lampe[aria-pressed=true]{background:#ffb384}
.cq-quoi{font-size:14px;color:var(--cq-doux);margin:0 0 12px}.cq-quoi b{color:var(--cq-fg)}
.cq-fmt{border:1px solid var(--cq-trait);border-radius:16px;margin:0 0 16px;padding:12px 12px 4px}.cq-fmt h4{margin:0 0 8px;font-size:15px}.cq .cq-fmt button{display:flex;align-items:center;width:100%;min-height:48px;text-align:left;border-top:1px solid var(--cq-trait);padding:4px 0}.cq-fmt button b{flex:0 0 64px;font-size:16px}.cq-fmt button span{font-size:14px;color:var(--cq-doux);line-height:1.3}
.cq .cq-poc{display:flex;align-items:center;min-height:56px;width:100%;text-align:left;border:1px solid var(--cq-trait);border-radius:16px;padding:8px 14px;margin:0 0 12px}.cq-poc span{flex:1}.cq-poc small{margin:0}.cq-poc i{flex:none;font-style:normal;font-weight:700;margin-left:12px}.cq .cq-poc[aria-pressed=true]{border:2px solid var(--cq-acc);padding:7px 13px}
.cq .cq-gros{display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;min-height:220px;border-radius:28px;background:var(--cq-acc);color:var(--cq-sur);font-weight:700;font-size:21px;margin:0 0 12px;padding:16px}.cq-gros svg{width:104px;height:104px;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round;margin-bottom:8px}.cq-gros span{font-weight:500;font-size:15px;margin-top:4px}.cq .cq-gros:active{transform:scale(.98)}.cq .cq-gros.cq-petit{flex-direction:row;min-height:56px;font-size:17px;border-radius:28px;padding:0 16px}.cq-petit svg{width:28px;height:28px;stroke-width:1.8;margin:0 10px 0 0}.cq-petit span{display:none}.cq-gros[hidden]{display:none!important}
.cq-autre{display:flex;flex-wrap:wrap;margin:4px -4px 0}.cq-autre .cq-b{flex:1 1 140px;margin:4px}
.cq-photo{max-width:100%;max-height:34vh;border-radius:10px;display:block;margin:0 auto 12px}
.cq-info{position:fixed;left:12px;right:12px;bottom:18px;z-index:60;background:#2b2726;color:#fff;border-radius:12px;padding:12px 14px;display:flex;align-items:center;max-width:520px;margin:0 auto;box-shadow:0 6px 24px rgba(0,0,0,.35)}
.cq-info span{flex:1}.cq .cq-info button{min-height:44px;padding:0 12px;font-weight:700;color:#ffd0cc}
@media(min-width:820px){.cq-deux{display:grid;grid-template-columns:minmax(0,1fr) 340px;grid-gap:28px;align-items:start}.cq-droite{position:sticky;top:12px}}
@media(max-width:389px){.cq .cq-ong button{font-size:13.5px;letter-spacing:-.2px}}
@media(max-width:359px){.cq .cq-ong button{font-size:12.5px}.cq-types{grid-template-columns:repeat(3,1fr)}.cq .cq-seg button{font-size:13px}}`;
  const ICO = { texte: 'M5 6h14M12 6v13', url: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', ref: 'M4 4h7l9 9-7 7-9-9zM8 8h.01', wifi: 'M3 9c5-5 13-5 18 0M6.5 12.5c3-3 8-3 11 0M10 16c1-1 3-1 4 0M12 19h.01', contact: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c1-5 15-5 16 0', tel: 'M6 3h3l2 5-2 2c1 2 3 4 5 5l2-2 5 2v3c0 2-2 3-4 2C10 18 5 12 4 6c0-2 1-3 2-3z', sms: 'M4 5h16v11H10l-5 4v-4H4z', mail: 'M3 6h18v13H3zM3 7l9 7 9-7', geo: 'M12 21c-5-6-7-9-7-12a7 7 0 0114 0c0 3-2 6-7 12zM12 11a2 2 0 100-4 2 2 0 000 4z', agenda: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5', sepa: 'M18 7a6 6 0 100 10M4 10.5h9M4 13.5h9' };
  const SORTES = [['qr', 'QR'], ['datamatrix', 'Data Matrix'], ['code128', 'Code 128'], ['ean13', 'EAN-13']];
  const NOMS = { qr: 'QR code', datamatrix: 'Data Matrix', code128: 'Code 128', ean13: 'EAN-13' };
  const fr = (n, d) => n.toFixed(d == null ? 1 : d).replace(/\.0+$/, '').replace('.', ',');
  const QUOI = { qr: 'Le plus courant : tous les téléphones le lisent. Texte, adresse, Wi-Fi, contact…', datamatrix: 'Tout petit : pour marquer une pièce ou un outil, au laser ou à la micropercussion.', code128: 'Des barres pour une référence interne : lettres et chiffres, lu par les douchettes.',
    ean13: '<b>Le code-barres des produits vendus en magasin.</b> 13 chiffres : le dernier est une clé, calculée ici si tu en donnes 12. Pour vendre un produit, le numéro s\'achète auprès de GS1. Pour un usage chez toi seulement, commence par 2 (20 à 29) : ces numéros sont réservés à l\'usage interne.' };
  const FORMATS_FIC = [['png', 'PNG', 'Image nette, lue partout. Le bon choix par défaut'], ['jpeg', 'JPEG', 'Pour les logiciels qui refusent le PNG'], ['webp', 'WebP', 'Image légère, pour un site web'], ['bmp', 'BMP', 'Anciens logiciels et étiqueteuses'], ['svg', 'SVG', 'Dessin qui s\'agrandit sans flou'], ['pdf', 'PDF', 'À sa vraie taille, pour imprimer'], ['dxf', 'DXF', 'Découpe laser, plasma, gravure, CAO']];
  const nombre = s => { const v = parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); return isFinite(v) ? v : NaN; };

  /* Réunit contenu + réglages en un code. Seule porte d'entrée : écran, série et historique passent tous par ici. */
  Codes.fabriquer = function (d) {
    const c = Codes.contenu(d.contenu), v = d.valeurs || {}; let t;
    if (d.sorte === 'ean13') t = v.t; else if (d.sorte === 'code128' && d.contenu === 'ref') t = exige(v.r, 'la référence'); else t = c.faire(v);
    const niveau = c.max && 'LMQH'.indexOf(d.niveau) > 'LMQH'.indexOf(c.max) ? c.max : d.niveau;   // le virement SEPA impose la correction M
    if (d.sorte === 'qr' && c.fiche) {   // une fiche complète est longue : on baisse la correction plutôt que de couper la note
      const L = 'LMQH', n0 = L.indexOf(niveau || 'H'); for (let k = n0; k >= 0; k--) { try { const q = Codes.encodeurs.qr(t, { niveau: L[k], monter: false }); q.contenu = t; if (k < n0) q.baisse = L[k]; return q; } catch (x) { if (!(x instanceof ErreurCode) || !k) throw new ErreurCode('La fiche est trop longue pour un QR code. Coche « Note courte ».'); } }
    }
    const code = Codes.encodeurs[d.sorte](t, d.sorte === 'qr' ? { niveau: niveau || 'H', monter: !c.max } : {}); code.contenu = t; return code;
  };
  Codes.optionsDe = (d, leg) => ({ largeur: Math.max(5, Math.min(600, nombre(d.largeur) || 30)), hauteur: d.sorte === 'code128' || d.sorte === 'ean13' ? Math.max(4, nombre(d.hauteur) || 12) : 0, legende: leg, couleur: d.couleur, fond: d.fond, logo: d.logo || null, logoPart: (+d.logoPart || 20) / 100 });

  Codes.monter = function (racine, hote) {
    const H = Object.assign({
      lire: k => { try { return localStorage.getItem('codes.' + k); } catch (e) { return null; } },
      ecrire: (k, v) => { try { localStorage.setItem('codes.' + k, v); return true; } catch (e) { return false; } },
      fichier: (nom, mime, oct) => { const u = URL.createObjectURL(new Blob([oct], { type: mime })), a = document.createElement('a'); a.href = u; a.download = nom; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000); return nom + ' enregistré'; },
      copier: t => navigator.clipboard.writeText(t), ouvrir: u => { window.open(u, '_blank', 'noopener'); }, lecteur: null, copierImage: null, imprimer: null, partager: null, ouvrirRef: null, exemple: null
    }, hote || {});
    const lireJ = (k, d) => { try { const v = JSON.parse(H.lire(k)); return v == null ? d : v; } catch (e) { return d; } }, ecrireJ = (k, v) => H.ecrire(k, JSON.stringify(v));
    const DEFAUT = { contenu: 'texte', valeurs: {}, sorte: 'qr', niveau: 'H', pochoir: false, pont: '.2', bord: '10', largeur: '30', hauteur: '12', leg: 'auto', legende: '', couleur: '#000000', fond: '#ffffff', logo: '', logoPart: 20 };
    let fichesV = null;
    let D = Object.assign({}, DEFAUT, lireJ('reglages', {}), { valeurs: {} }), ong = 'faire', histo = lireJ('historique', []), ordre = lireJ('ordre', []), saisies = {}, code = null, erreur = '', idOuvert = null;
    let S = Object.assign({ texte: '', format: 'a4-3x8', depart: '0', reperes: false, l: '50', h: '30', sorte: 'qr', largeur: '25', niveau: 'H', legende: true }, lireJ('serie', {})), lu = null, enr = false, sansDirect = false;
    if (!document.getElementById('cq-css')) { const s = document.createElement('style'); s.id = 'cq-css'; s.textContent = CSS_CODES; document.head.appendChild(s); }
    racine.innerHTML = ''; const R = document.createElement('div'); R.className = 'cq'; racine.appendChild(R); const q = s => R.querySelector(s), e = echap;
    const info = (t, btn, f) => { const a = q('.cq-info'); if (a) a.remove(); const d = document.createElement('div'); d.className = 'cq-info'; d.setAttribute('role', 'status'); d.innerHTML = '<span>' + e(t) + '</span>' + (btn ? '<button type="button">' + e(btn) + '</button>' : ''); if (btn) d.lastChild.onclick = () => { d.remove(); f(); }; R.appendChild(d); setTimeout(() => d.remove(), btn ? 7000 : 3500); };
    const legende = d => { const c = Codes.contenu(d.contenu), v = d.valeurs || {}; return d.leg === 'non' ? '' : d.leg === 'perso' ? d.legende : d.sorte === 'ean13' ? '' : propre(c.legende ? c.legende(v) : c.titre(v)).split('\n').slice(0, 2).join('\n').slice(0, 90); };
    const titre = d => propre(Codes.contenu(d.contenu).titre(d.valeurs || {})).split('\n')[0] || propre((d.valeurs || {}).r) || 'Sans titre';
    const nomFic = (d, x) => ((d.sorte + '-' + titre(d)).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'code') + '.' + x;
    const octets = s => new Uint8Array(utf8(s)), ordonnes = () => { const l = Codes.CONTENUS.slice(), p = i => { const k = ordre.indexOf(i.id); return k < 0 ? 99 : k; }; return l.map((c, i) => [p(c), i, c]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]); };
    const seg = (n, l, v, non) => '<div class="cq-seg" role="group" data-seg="' + n + '">' + l.map(o => '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (v === o[0]) + '"' + (non && non(o[0]) ? ' disabled' : '') + '>' + e(o[1]) + '</button>').join('') + '</div>';

    function champ(c, v) {
      const at = ' data-k="' + c.id + '"', ph = c.ex ? ' placeholder="' + e(c.ex) + '"' : '';
      if (c.case) return '<label class="cq-case"><input type="checkbox"' + at + (v ? ' checked' : '') + '>' + e(c.nom) + '</label>';
      const t = c.choix ? '<select' + at + '>' + c.choix.map(o => '<option value="' + o[0] + '"' + (v === o[0] ? ' selected' : '') + '>' + e(o[1]) + '</option>').join('') + '</select>'
        : c.long ? '<textarea rows="2"' + at + ph + (c.mode ? ' inputmode="' + c.mode + '"' : '') + '>' + e(v || '') + '</textarea>'
          : '<input type="' + (c.date ? 'date' : c.moment ? 'datetime-local' : 'text') + '"' + at + ph + (c.mode ? ' inputmode="' + c.mode + '"' : c.nombre ? ' inputmode="decimal"' : '') + ' autocomplete="off" autocapitalize="' + (c.mode || c.secret ? 'none' : 'sentences') + '" value="' + e(v || '') + '">';
      return '<label class="cq-c"><span>' + e(c.nom) + '</span>' + t + (c.aide ? '<small>' + e(c.aide) + '</small>' : '') + '</label>';
    }
    const impossible = s => (s === 'ean13' && D.contenu !== 'texte') || (s === 'code128' && D.contenu !== 'texte' && D.contenu !== 'ref') || (s === 'datamatrix' && D.contenu === 'sepa');

    const listeFiches = () => fichesV ? fichesV.liste() : lireJ('fiches', []);
    function formFiche() {
      const L = listeFiches(), v = D.valeurs, id = v.fiche && v.fiche.id;
      if (!L.length && !v.fiche) return '<p class="cq-vide" style="padding:4px 0 12px">Le QR code d\'un contact reprend sa fiche, note comprise.</p><button type="button" class="cq-b cq-p cq-plein" data-fich="nouvelle">Créer une fiche contact</button>';
      return '<label class="cq-c"><span>Fiche</span><select data-fichsel>' + (v.fiche && !L.some(x => x.id === id) ? '<option value="">' + e(Codes.fiche.titre(v.fiche)) + '</option>' : '') + L.map(x => '<option value="' + x.id + '"' + (x.id === id ? ' selected' : '') + '>' + e(Codes.fiche.titre(x) + (Codes.fiche.sousTitre(x) ? ' · ' + Codes.fiche.sousTitre(x) : '')) + '</option>').join('') + '</select></label>'
        + '<label class="cq-case"><input type="checkbox" data-court' + (v.court ? ' checked' : '') + '>Note courte (sans liens ni historique)</label><div class="cq-sorties"><button type="button" class="cq-b" data-fich="modifier">Modifier la fiche</button><button type="button" class="cq-b" data-fich="nouvelle">Nouvelle fiche</button></div>';
    }
    function vueFaire() {
      const c = Codes.contenu(D.contenu), barre = D.sorte === 'code128' || D.sorte === 'ean13';
      if (impossible(D.sorte)) D.sorte = 'qr';
      return '<div class="cq-deux"><div><div class="cq-types" role="group" aria-label="Contenu du code">' + ordonnes().map(x => '<button type="button" data-type="' + x.id + '" aria-pressed="' + (x.id === D.contenu) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICO[x.id] + '"/></svg>' + e(x.nom) + '</button>').join('') + '</div>'
        + '<div data-form>' + (c.fiche && D.sorte !== 'ean13' ? formFiche() : D.sorte === 'ean13' ? champ({ id: 't', nom: 'Numéro : 12 ou 13 chiffres', mode: 'numeric', ex: '376000000001' }, D.valeurs.t) : c.champs.map(x => champ(x, D.valeurs[x.id])).join('')) + '</div></div>'
        + '<div class="cq-droite">' + seg('sorte', SORTES, D.sorte, impossible) + '<p class="cq-quoi">' + QUOI[D.sorte] + '</p>' + '<div class="cq-vue"></div><div class="cq-fiche"></div><div data-avis></div><div class="cq-sorties" data-sorties>'
        + '<button type="button" class="cq-b cq-p" data-enr aria-expanded="' + enr + '">Enregistrer</button><button type="button" class="cq-b" data-s="copier">Copier</button>' + (H.partager ? '<button type="button" class="cq-b" data-s="partager">Partager</button>' : '') + (H.imprimer ? '<button type="button" class="cq-b" data-s="imprimer">Imprimer</button>' : '') + '</div>'
        + '<div class="cq-fmt" data-fmt' + (enr ? '' : ' hidden') + '><h4>Sous quel format ?</h4>' + FORMATS_FIC.map(f => '<button type="button" data-s="' + f[0] + '"><b>' + f[1] + '</b><span>' + f[2] + '</span></button>').join('') + '</div>'
        + '<button type="button" class="cq-poc" data-poc aria-pressed="' + !!D.pochoir + '"><span><b>Faire un pochoir</b><small>À découper puis à peindre : tout reste relié, rien ne tombe</small></span><i>' + (D.pochoir ? 'Oui' : 'Non') + '</i></button>'
        + (D.pochoir ? (barre ? '' : '<label class="cq-c" style="margin-bottom:4px"><span>Ponts qui tiennent les morceaux</span></label>' + seg('pont', [['.2', 'Fins, lecture sûre'], ['.3', 'Plus solides']], D.pont)) + '<div class="cq-rang"><label class="cq-c"><span>Largeur du code en mm</span><input type="text" inputmode="decimal" data-d="largeur" value="' + e(D.largeur) + '"></label><label class="cq-c"><span>Bord autour en mm</span><input type="text" inputmode="decimal" data-d="bord" value="' + e(D.bord) + '"></label></div>' : '')
        + '<details data-reg' + (vueFaire.ouvert ? ' open' : '') + '><summary>Taille et habillage</summary><div class="cq-rang">' + (D.pochoir ? '' : '<label class="cq-c"><span>Largeur en mm</span><input type="text" inputmode="decimal" data-d="largeur" value="' + e(D.largeur) + '"></label>') + (barre ? '<label class="cq-c"><span>Hauteur en mm</span><input type="text" inputmode="decimal" data-d="hauteur" value="' + e(D.hauteur) + '"></label>' : '') + '</div>'
        + (D.sorte === 'qr' ? (c.max ? '<small style="margin-bottom:12px">Correction moyenne (M), imposée par la norme du virement.</small>' : '<label class="cq-c" style="margin-bottom:4px"><span>Correction : part du code qui peut être abîmée</span></label>' + seg('niveau', [['L', '7 %'], ['M', '15 %'], ['Q', '25 %'], ['H', '30 %']], D.niveau)) : '')
        + (D.sorte === 'ean13' ? '' : '<label class="cq-c" style="margin-bottom:4px"><span>Texte sous le code</span></label>' + seg('leg', [['auto', 'Automatique'], ['perso', 'Le mien'], ['non', 'Aucun']], D.leg) + (D.leg === 'perso' ? '<label class="cq-c"><span>Mon texte</span><textarea rows="2" data-d="legende">' + e(D.legende) + '</textarea></label>' : ''))
        + '<div class="cq-rang"><label class="cq-c"><span>Couleur</span><input type="color" data-d="couleur" value="' + e(D.couleur) + '"></label><label class="cq-c"><span>Fond</span><input type="color" data-d="fond" value="' + e(D.fond === 'aucun' ? '#ffffff' : D.fond) + '"></label></div><label class="cq-case"><input type="checkbox" data-sansfond' + (D.fond === 'aucun' ? ' checked' : '') + '>Fond transparent</label>'
        + (D.sorte === 'qr' ? '<button type="button" class="cq-b cq-plein" data-logo>' + (D.logo ? 'Retirer le logo' : 'Mettre un logo au centre') + '</button>' : '') + '<input type="file" accept="image/*" hidden data-flogo></details></div></div>';
    }
    function actualiser() {
      if (ong !== 'faire') return; code = null; erreur = ''; const v = q('.cq-vue'), vide = Codes.contenu(D.contenu).fiche && D.sorte !== 'ean13' ? !D.valeurs.fiche && !propre(D.valeurs.p) && !propre(D.valeurs.n) && !propre(D.valeurs.o) : Object.keys(D.valeurs).every(k => !propre(D.valeurs[k] === true || D.valeurs[k] === false ? '' : D.valeurs[k]) || /^(k|g)$/.test(k));
      const o = Codes.optionsDe(D, legende(D)); if (D.sorte !== 'qr') o.logo = null;
      if (!vide && !(D.sorte === 'ean13' && !propre(D.valeurs.t))) try { code = Codes.fabriquer(D); } catch (x) { if (!(x instanceof ErreurCode)) throw x; erreur = x.message; }
      v.className = 'cq-vue' + (code && code.barres ? ' cq-large' : ''); const po = code && D.pochoir ? Codes.pochoir(code, optsP(o)) : null; v.innerHTML = po ? Codes.pochoirSvg(po, true) : code ? Codes.svg(code, o) : '<span>' + (vide || (D.sorte === 'ean13' && !propre(D.valeurs.t)) ? D.sorte === 'ean13' ? 'Tape 12 ou 13 chiffres : le code-barres apparaît ici.' : 'Le code apparaît ici pendant que tu remplis.' : 'Le code apparaîtra quand ce qui est signalé dessous sera corrigé.') + '</span>';
      const p = code && plan(code, o); q('.cq-fiche').textContent = code ? NOMS[D.sorte] + ' · ' + fr(p.L) + ' × ' + fr(p.H) + ' mm · ' + (code.barres ? 'barre fine de ' : 'carrés de ') + fr(p.module, 2) + ' mm' : ''; if (po) q('.cq-fiche').textContent = 'Pochoir · plaque de ' + fr(po.L) + ' × ' + fr(po.H) + ' mm · ' + po.trous.length + ' trous' + (po.ponts ? ' · ' + po.ponts + ' ponts de ' + fr(po.pont, 1) + ' mm' : '') + '. En noir : ce qui est découpé.';
      const l = po ? conseilsP(po) : code ? Codes.conseils(code, o) : erreur ? [erreur] : []; if (code && code.baisse) l.unshift('Correction baissée à ' + { L: '7 %', M: '15 %', Q: '25 %' }[code.baisse] + ' pour que toute la fiche tienne. Imprime-le assez grand, ou coche « Note courte ».'); q('[data-avis]').innerHTML = l.length ? '<div class="cq-avis" role="alert"><b>' + (po ? 'Pour un pochoir solide' : code ? 'Attention à la lecture' : 'À corriger') + '</b>' + l.map(e).join('<br>') + '</div>' : '';
      Array.from(R.querySelectorAll('[data-s]')).forEach(b => { b.disabled = !code; });
    }
    const optsP = o => Object.assign({}, o, { pont: +D.pont || .2, bord: Math.max(2, nombre(D.bord) || 10) });
    const conseilsP = p => { const l = []; if (p.ponts && p.pont < 1) l.push('Ponts très fins (' + fr(p.pont, 1) + ' mm). Pour une plaque de métal, vise 1 mm au moins : ' + Math.ceil((p.L - 2 * (nombre(D.bord) || 10)) / p.pont / 5) * 5 + ' mm de large pour le code.'); if (D.logo) l.push('Le logo n\'est pas repris dans le pochoir.'); if (p.ponts) l.push('La peinture referme en partie les ponts : essaie de lire le code peint avant d\'en faire une série.'); if (D.sorte === 'qr' && code && code.niveau !== 'H') l.push('Remets la correction sur 30 % : la peinture bave toujours un peu.'); return l; };
    function garder(id) {
      const d = JSON.parse(JSON.stringify(D)), cle = x => JSON.stringify([x.contenu, x.valeurs, x.sorte]); histo = histo.filter(x => cle(x.d) !== cle(d) && x.id !== id); histo.unshift({ id: Date.now(), d }); histo = histo.slice(0, 200);
      while (!ecrireJ('historique', histo) && histo.length > 1) histo.pop();
      const r = {}; ['sorte', 'niveau', 'largeur', 'hauteur', 'leg', 'couleur', 'fond'].forEach(k => r[k] = D[k]); ecrireJ('reglages', r);
    }
    const octetsDe = b => new Promise(ok => { const f = new FileReader(); f.onload = () => ok(new Uint8Array(f.result)); f.readAsArrayBuffer(b); });
    const bytesPng = c => new Promise(ok => c.toBlob(b => { const f = new FileReader(); f.onload = () => ok([new Uint8Array(f.result), b]); f.readAsArrayBuffer(b); }, 'image/png'));
    async function sortir(quoi) {
      const o = Codes.optionsDe(D, legende(D)); if (D.sorte !== 'qr') o.logo = null;
      try {
        let m = ''; const po = D.pochoir ? Codes.pochoir(code, optsP(o)) : null, nom = x => (po ? 'pochoir-' : '') + nomFic(D, x);
        if (quoi === 'dxf') { if (o.logo && !po) info('Le DXF sort sans le logo.'); m = await H.fichier(nom('dxf'), 'application/dxf', po ? Codes.pochoirDxf(po) : Codes.dxf(code, o)); }
        else if (quoi === 'svg') m = await H.fichier(nom('svg'), 'image/svg+xml', octets(po ? Codes.pochoirSvg(po) : Codes.svg(code, o)));
        else if (quoi === 'pdf' && po) m = await H.fichier(nom('pdf'), 'application/pdf', Codes.pochoirPdf(po));
        else if (quoi === 'pdf') { const p = plan(code, o); if (o.logo) info('Le PDF sort sans le logo. Pour le garder, prends l\'image ou le SVG.'); m = await H.fichier(nomFic(D, 'pdf'), 'application/pdf', Codes.pdf([{ code, options: o }], { page: [p.L + 2, p.H + 2], cols: 1, ligs: 1, larg: p.L + 2, haut: p.H + 2, gauche: 0, haute: 0, pasX: 0, pasY: 0 })); if (o.logo) m = ''; }
        else if (quoi === 'jpeg' || quoi === 'webp' || quoi === 'bmp') { const oo = quoi !== 'webp' && o.fond === 'aucun' ? Object.assign({}, o, { fond: '#ffffff' }) : o, c = po ? Codes.pochoirCanvas(po, 1600) : await Codes.canvas(code, oo, 1200);   // JPEG et BMP n'ont pas de transparence
          if (quoi === 'bmp') m = await H.fichier(nom('bmp'), 'image/bmp', Codes.bmp(c)); else { const b = await new Promise(ok => c.toBlob(ok, 'image/' + quoi, .95)); if (!b || b.type !== 'image/' + quoi) throw new ErreurCode('Cet appareil ne sait pas écrire du ' + (quoi === 'webp' ? 'WebP' : 'JPEG') + '. Prends le PNG.'); m = await H.fichier(nom(quoi === 'jpeg' ? 'jpg' : 'webp'), b.type, await octetsDe(b)); } }
        else { const c = po ? Codes.pochoirCanvas(po, 1600) : await Codes.canvas(code, o, 1200), b = await bytesPng(c);
          if (quoi === 'copier') { if (H.copierImage) m = await H.copierImage(b[0]) || 'Image copiée'; else if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) { await navigator.clipboard.write([new ClipboardItem({ 'image/png': b[1] })]); m = 'Image copiée'; } else { await H.copier(code.contenu); m = 'Texte du code copié (ce téléphone ne copie pas les images)'; } }
          else if (quoi === 'partager') m = await H.partager(nom('png'), 'image/png', b[0]); else if (quoi === 'imprimer') m = await H.imprimer(b[0], po || plan(code, o)); else m = await H.fichier(nom('png'), 'image/png', b[0]); }
        garder(idOuvert); idOuvert = null; if (m) info(m);
      } catch (x) { info(x instanceof ErreurCode ? x.message : 'Impossible : ' + (x && x.message || x)); }
    }

    /* Série */
    const formatS = () => { const f = Codes.FORMATS.filter(x => x.id === S.format)[0] || Codes.FORMATS[0]; if (!f.perso) return Object.assign({}, f, { depart: Math.max(0, Math.min(f.cols * f.ligs - 1, Math.floor(nombre(S.depart) || 0))), reperes: S.reperes }); const l = Math.max(10, nombre(S.l) || 50), h = Math.max(8, nombre(S.h) || 30); return { page: [l, h], cols: 1, ligs: 1, larg: l, haut: h, gauche: 0, haute: 0, pasX: 0, pasY: 0, depart: 0 }; };
    function calculSerie() {
      const l = Codes.serie(S.texte), bons = [], faux = [], f = formatS(); let petit = 0;
      l.forEach(x => { try { const c = Codes.encodeurs[S.sorte](x.contenu, S.sorte === 'qr' ? { niveau: S.niveau } : {}), o = { largeur: Math.max(5, nombre(S.largeur) || 25), hauteur: 12, legende: S.legende && S.sorte !== 'ean13' ? x.legende || x.contenu : '' }; for (let i = 0; i < x.copies; i++) bons.push({ code: c, options: o }); } catch (k) { if (!(k instanceof ErreurCode)) throw k; faux.push('Ligne ' + x.ligne + ' : ' + k.message); } });
      if (bons.length > 3000) { faux.push('Au plus 3000 étiquettes à la fois.'); bons.length = 3000; }
      return { l, bons, faux, f, pages: Math.ceil((bons.length + f.depart) / (f.cols * f.ligs)), petit };
    }
    function vueSerie() {
      const f = Codes.FORMATS.filter(x => x.id === S.format)[0] || Codes.FORMATS[0];
      return '<div class="cq-deux"><div><label class="cq-c"><span>Une ligne par code</span><textarea rows="7" data-sk="texte" placeholder="A15-0042 ; Bride tournée ; 2&#10;A15-0043 ; Flasque" autocapitalize="none" spellcheck="false">' + e(S.texte) + '</textarea><small>Dans l\'ordre : contenu ; texte sous le code ; nombre d\'étiquettes. Seul le contenu est obligatoire. Tu peux coller depuis un tableur.</small></label><button type="button" class="cq-b cq-plein" data-csv>Ouvrir un fichier CSV</button><input type="file" accept=".csv,.txt,text/csv,text/plain" hidden data-fcsv>'
        + seg('ssorte', SORTES, S.sorte) + '<label class="cq-c"><span>Papier</span><select data-sk="format">' + Codes.FORMATS.map(x => '<option value="' + x.id + '"' + (x.id === S.format ? ' selected' : '') + '>' + e(x.nom) + '</option>').join('') + '</select></label>'
        + '<div class="cq-rang"><label class="cq-c"><span>Largeur du code, mm</span><input type="text" inputmode="decimal" data-sk="largeur" value="' + e(S.largeur) + '"></label>' + (f.perso ? '' : '<label class="cq-c"><span>Étiquettes déjà prises</span><input type="text" inputmode="numeric" data-sk="depart" value="' + e(S.depart) + '"></label>') + '</div>'
        + (f.perso ? '<div class="cq-rang"><label class="cq-c"><span>Étiquette, largeur mm</span><input type="text" inputmode="decimal" data-sk="l" value="' + e(S.l) + '"></label><label class="cq-c"><span>Hauteur mm</span><input type="text" inputmode="decimal" data-sk="h" value="' + e(S.h) + '"></label></div>' : '<label class="cq-case"><input type="checkbox" data-sk="reperes"' + (S.reperes ? ' checked' : '') + '>Repères de découpe</label>')
        + (S.sorte === 'ean13' ? '' : '<label class="cq-case"><input type="checkbox" data-sk="legende"' + (S.legende ? ' checked' : '') + '>Texte sous le code</label>') + '</div><div class="cq-droite"><div data-bilan></div></div></div>';
    }
    function bilan() {
      const z = q('[data-bilan]'); if (!z) return; const r = calculSerie(), n = r.bons.length, f = r.f, w = f.page[0], h = f.page[1]; let a = '';
      if (n) { const pris = f.depart, t = f.cols * f.ligs; a = '<div class="cq-vue"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Première page" style="width:auto;height:' + (w > h ? 150 : 260) + 'px">'; a += '<rect width="' + w + '" height="' + h + '" fill="#fff" stroke="#999"/>';
        for (let i = 0; i < t; i++) { const x = f.gauche + (i % f.cols) * f.pasX, y = f.haute + Math.floor(i / f.cols) * f.pasY, b = r.bons[i - pris]; a += '<rect x="' + r3(x) + '" y="' + r3(y) + '" width="' + f.larg + '" height="' + f.haut + '" rx="1" fill="' + (i < pris ? '#ddd' : 'none') + '" stroke="#bbb" stroke-width=".4"/>'; if (b && (i - pris < 24 || t < 30)) { const p = plan(b.code, b.options), k = Math.min(1, (f.larg - 2) / p.L, (f.haut - 2) / p.H); a += '<g transform="translate(' + r3(x + (f.larg - p.L * k) / 2) + ' ' + r3(y + (f.haut - p.H * k) / 2) + ') scale(' + r3(k) + ')"><path d="' + p.rect.map(u => 'M' + r3(u[0]) + ' ' + r3(u[1]) + 'h' + r3(u[2]) + 'v' + r3(u[3]) + 'h-' + r3(u[2]) + 'z').join('') + '"/>' + p.textes.map(u => '<text x="' + r3(u.x) + '" y="' + r3(u.y) + '" font-size="' + r3(u.c) + '" font-family="Arial,sans-serif" text-anchor="' + u.a + '">' + e(u.t) + '</text>').join('') + '</g>'; } else if (b) a += '<rect x="' + r3(x + 3) + '" y="' + r3(y + 3) + '" width="' + r3(f.haut * .55) + '" height="' + r3(f.haut * .55) + '" fill="#777"/>'; } a += '</svg></div>'; }
      let mn = 99, fit = false; r.bons.slice(0, 200).forEach(b => { const p = plan(b.code, b.options), k = Math.min(1, (f.larg - 2) / p.L, (f.haut - 2) / p.H); if (k < 1) fit = true; mn = Math.min(mn, p.module * k); }); const lim = S.sorte === 'qr' ? .35 : S.sorte === 'datamatrix' ? .25 : .19, av = r.faux.slice(0, 6).concat(r.faux.length > 6 ? ['… et ' + (r.faux.length - 6) + ' autres lignes'] : []);
      if (n && mn < lim) av.push('Codes trop fins pour être lus à coup sûr (' + fr(mn, 2) + ' mm). Agrandis-les ou prends de plus grandes étiquettes.');
      z.innerHTML = a + '<div class="cq-fiche">' + (n ? n + ' étiquette' + (n > 1 ? 's' : '') + ' sur ' + r.pages + ' page' + (r.pages > 1 ? 's' : '') + (fit ? ' · codes réduits pour tenir dans l\'étiquette' : '') : S.texte.trim() ? '' : 'La première page apparaît ici.') + '</div>' + (av.length ? '<div class="cq-avis" role="alert"><b>À vérifier</b>' + av.map(e).join('<br>') + '</div>' : '') + '<button type="button" class="cq-b cq-p cq-plein" data-planche' + (n ? '' : ' disabled') + '>Faire le PDF</button><small>À l\'impression, choisis « taille réelle » ou 100 %, sinon les étiquettes se décalent.</small>';
    }

    /* Lire */
    /* Un gros bouton ouvre l'appareil photo, qui lit en continu. Il ne s'ouvre jamais de lui-même : revenir sur cet écran ne le rallume pas. */
    const vueLire = () => '<button type="button" class="cq-gros' + (lu ? ' cq-petit' : '') + '" data-relire><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8.500a2 2 0 0 1 2-2h2.500L9 4h6l1.500 2.500H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/></svg>' + (lu ? 'Lire un autre code' : 'Lire un code') + '<span>Touche, vise : il se lit tout seul</span></button><div class="cq-cam" data-cam hidden><video playsinline muted autoplay></video><div class="cq-vise" aria-hidden="true"><i></i></div><p role="status" data-camtxt>Vise le code</p><button type="button" class="cq-lampe" data-lampe hidden aria-pressed="false">Lampe</button></div><button type="button" class="cq-b cq-plein" data-fermecam hidden>Fermer l\'appareil photo</button><div class="cq-autre"' + (lu ? ' hidden' : '') + '><button type="button" class="cq-b" data-image>Depuis une image</button><button type="button" class="cq-b" data-photo>Prendre une photo</button></div><input type="file" accept="image/*" capture="environment" hidden data-fl="1"><input type="file" accept="image/*" hidden data-fl="2"><div data-lu>' + resLu() + '</div>';
    const resLu = () => !lu ? '' : (lu.img ? '<img class="cq-photo" alt="" src="' + lu.img + '">' : '') + (lu.attente ? '<p class="cq-vide" role="status">Recherche du code…</p>' : lu.texte == null ? '<div class="cq-avis" role="alert"><b>Aucun code trouvé</b>' + e(lu.raison || 'Rapproche-toi, évite les reflets et cadre le code bien droit, avec un peu de blanc autour.') + '</div>'
      : '<div class="cq-res"><h3>' + e(lu.r.nom) + '</h3><p>' + e(lu.r.resume) + '</p><div class="cq-sorties" style="margin:0">' + (lu.r.ouvrir || (lu.r.genre === 'ref' && H.ouvrirRef) ? '<button type="button" class="cq-b cq-p" data-lo>Ouvrir</button>' : '') + (lu.r.genre === 'contact' ? '<button type="button" class="cq-b cq-p" data-lf>Créer une fiche</button>' : '') + (lu.r.genre === 'wifi' && Codes.decomposer(lu.texte).valeurs.p ? '<button type="button" class="cq-b cq-p" data-lp>Copier le mot de passe</button>' : '')
        + '<button type="button" class="cq-b" data-lc>Copier</button><button type="button" class="cq-b" data-lg>Partager</button><button type="button" class="cq-b" data-lt>Enregistrer en texte</button><button type="button" class="cq-b" data-lr>Reproduire ce code</button>' + (lu.r.genre === 'contact' ? '' : '<button type="button" class="cq-b" data-lm>Modifier</button>') + '</div><small style="margin-top:10px">' + e(lu.format || '') + '</small></div>');
    let flux = null, camN = 0;
    function arreterCam() { camN++; if (flux) { flux.getTracks().forEach(t => t.stop()); flux = null; } const c = q('[data-cam]'); if (c) c.hidden = true; const g = q('[data-relire]'), x = q('[data-fermecam]'), a = q('.cq-autre'); if (g) g.hidden = false; if (x) x.hidden = true; if (a) a.hidden = !!lu; }
    const voirLu = () => { if (ong === 'lire' && R.isConnected) dessiner(); Codes.dernierLu = lu && lu.texte != null ? lu : null; const z = q('.cq-res,.cq-avis'); if (z) z.scrollIntoView({ block: 'nearest' }); };
    async function ouvrirCam() {
      arreterCam(); const n = camN, c = q('[data-cam]'); if (!c || !H.lecteur) return; const v = c.querySelector('video'), txt = t => { const z = q('[data-camtxt]'); if (z) z.textContent = t; };
      if (sansDirect) { q('[data-fl="1"]').click(); return; }
      lu = null; q('[data-lu]').innerHTML = ''; q('[data-relire]').hidden = true; q('.cq-autre').hidden = true; q('[data-fermecam]').hidden = false; c.classList.remove('cq-vu'); c.hidden = false; txt('Ouverture de l\'appareil photo…');
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('absent');
        const f = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 960 } } });
        if (n !== camN || !R.isConnected) { f.getTracks().forEach(t => t.stop()); return; }
        flux = f; v.srcObject = f; await v.play();
      } catch (x) {
        if (n !== camN) return; arreterCam(); sansDirect = true; try { q('[data-fl="1"]').click(); } catch (y) { /* il touchera le bouton */ }
        q('[data-lu]').innerHTML = '<div class="cq-avis" role="alert"><b>L\'appareil photo ne s\'ouvre pas</b>' + (x && x.name === 'NotAllowedError' ? 'Il n\'est pas autorisé pour la lecture en direct. ' : '') + 'Le gros bouton prend maintenant une photo : elle est lue aussitôt.</div>'; return;
      }
      const piste = flux.getVideoTracks()[0], cap = piste.getCapabilities ? piste.getCapabilities() : {};
      try { if (cap.focusMode && cap.focusMode.indexOf('continuous') >= 0) await piste.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }); } catch (x) { /* mise au point du téléphone */ }
      const lampe = q('[data-lampe]'); if (lampe) { lampe.hidden = !cap.torch; lampe.onclick = () => { const on = lampe.getAttribute('aria-pressed') !== 'true'; piste.applyConstraints({ advanced: [{ torch: on }] }).then(() => lampe.setAttribute('aria-pressed', on), () => {}); }; }
      txt('Vise le code : la lecture est automatique'); let natif = null; try { if (window.BarcodeDetector) natif = new BarcodeDetector(); } catch (x) { natif = null; }
      const FN = { qr_code: 'QR code', data_matrix: 'Data Matrix', code_128: 'Code 128', ean_13: 'EAN-13', ean_8: 'EAN-8', upc_a: 'UPC-A', code_39: 'Code 39', itf: 'ITF', pdf417: 'PDF417', aztec: 'Aztec' };
      (async function boucle() {
        if (n !== camN) return; if (!R.isConnected || ong !== 'lire') { arreterCam(); return; }
        let r = null; if (document.visibilityState !== 'hidden' && v.videoWidth) {
          if (natif) { try { const d = await natif.detect(v); if (d.length) r = { texte: d[0].rawValue, format: FN[d[0].format] || d[0].format }; } catch (x) { natif = null; } }
          if (!r) { try { r = await H.lecteur(v, true); } catch (x) { r = null; } }
        }
        if (n !== camN) return;
        // une seconde d'arrêt sur image : on voit ce qui a été lu
        if (r && r.texte) { v.pause(); const k = q('[data-cam]'); if (k) k.classList.add('cq-vu'); txt('Code lu : ' + Codes.reconnaitre(r.texte).nom); await new Promise(z => setTimeout(z, 1000)); if (n !== camN) return; if (navigator.vibrate) { try { navigator.vibrate(60); } catch (x) { /* facultatif */ } } arreterCam(); lu = { texte: r.texte, format: r.format, r: Codes.reconnaitre(r.texte) }; voirLu(); return; }
        setTimeout(boucle, 90);
      })();
    }
    async function lireImage(f) {
      if (!f) return; arreterCam(); lu = { attente: 1, img: URL.createObjectURL(f) }; q('[data-lu]').innerHTML = resLu();
      try {
        if (!H.lecteur) throw new ErreurCode('La lecture n\'est pas installée ici.'); const i = new Image(); await new Promise((ok, ko) => { i.onload = ok; i.onerror = () => ko(new ErreurCode('Cette image ne s\'ouvre pas.')); i.src = lu.img; });
        const r = await H.lecteur(i); lu = r ? { img: lu.img, texte: r.texte, format: r.format, r: Codes.reconnaitre(r.texte) } : { img: lu.img, texte: null };
      } catch (x) { lu = { img: lu.img, texte: null, raison: x instanceof ErreurCode ? x.message : 'Erreur : ' + x.message }; }
      voirLu();
    }

    /* Historique */
    function vueHisto() {
      if (!histo.length) return '<p class="cq-vide">Chaque code que tu enregistres, copies ou imprimes arrive ici. Tu le rouvres d\'un appui.</p>';
      return '<ul class="cq-l">' + histo.slice(0, 80).map(h => { let m = ''; try { const c = Codes.fabriquer(Object.assign({}, h.d, { niveau: 'L' })); m = Codes.svg(c, { largeur: 30, hauteur: 18 }); } catch (x) { /* vignette facultative */ } const j = new Date(h.id); return '<li><button type="button" class="cq-o" data-h="' + h.id + '"><span class="cq-mini">' + m + '</span><span class="cq-t"><b>' + e(titre(h.d)) + '</b><small>' + e(Codes.contenu(h.d.contenu).nom) + ' · ' + NOMS[h.d.sorte] + ' · ' + j.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + '</small></span></button><button type="button" class="cq-x" data-hx="' + h.id + '" aria-label="Retirer ' + e(titre(h.d)) + '">×</button></li>'; }).join('') + '</ul>';
    }

    function dessiner() {
      R.innerHTML = '<div class="cq-ong" role="tablist">' + [['faire', 'Codes'], ['fiches', 'Fiches'], ['serie', 'Série'], ['lire', 'Lire'], ['histo', 'Historique']].map(o => '<button type="button" role="tab" data-ong="' + o[0] + '" aria-selected="' + (ong === o[0]) + '">' + o[1] + '</button>').join('') + '</div>' + (ong === 'faire' ? vueFaire() : ong === 'serie' ? vueSerie() : ong === 'lire' ? vueLire() : ong === 'fiches' ? '<div data-fiches></div>' : vueHisto());
      arreterCam();
      if (ong === 'fiches') fichesV = Codes.ecranFiches(q('[data-fiches]'), H, { info, fichier: (n, m, o) => Promise.resolve(H.fichier(n, m, o)), versQR: versQR });
      actualiser(); bilan();
    }
    const versQR = fiche => { saisies[D.contenu] = D.valeurs; D.contenu = 'contact'; D.valeurs = { fiche, court: false }; if (D.sorte !== 'qr' && D.sorte !== 'datamatrix') D.sorte = 'qr'; ong = 'faire'; dessiner(); window.scrollTo(0, 0); };
    const choisirType = id => { saisies[D.contenu] = D.valeurs; D.contenu = id; D.valeurs = saisies[id] || {}; idOuvert = null; if (impossible(D.sorte)) D.sorte = 'qr'; dessiner(); };
    let debut = 0;
    R.addEventListener('click', v => {
      const b = v.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.fich) { const id = D.valeurs.fiche && D.valeurs.fiche.id; ong = 'fiches'; dessiner(); if (d.fich === 'nouvelle') fichesV.nouvelle(); else if (id) fichesV.ouvrir(id); }
      else if ('lf' in d) { ong = 'fiches'; dessiner(); fichesV.depuisVcard(lu.texte); }
      else if (d.ong) { if (d.ong === 'lire') lu = null; ong = d.ong; dessiner(); } else if (d.type) { if (Date.now() - debut > 400) choisirType(d.type); }
      else if (d.s) sortir(d.s); else if ('enr' in d) { enr = !enr; b.setAttribute('aria-expanded', enr); q('[data-fmt]').hidden = !enr; if (enr) q('[data-fmt]').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      else if ('poc' in d) { D.pochoir = !D.pochoir; if (D.pochoir) { D.avantP = D.largeur; if (nombre(D.largeur) < 80) D.largeur = '150'; if (D.sorte === 'qr') D.niveau = 'H'; } else if (D.avantP) D.largeur = D.avantP; dessiner(); }
      else if (d.v) { const n = b.parentNode.dataset.seg; if (n === 'ssorte') { S.sorte = d.v; ecrireJ('serie', S); } else { D[n] = d.v; if (n === 'leg' && d.v === 'perso' && !D.legende) D.legende = legende(Object.assign({}, D, { leg: 'auto' })); if (n === 'sorte' && (d.v === 'code128' || d.v === 'ean13') && nombre(D.largeur) < 40) D.largeur = '40'; } dessiner(); }
      else if ('logo' in d) { if (D.logo) { D.logo = ''; dessiner(); } else q('[data-flogo]').click(); }
      else if ('relire' in d) { lu = null; dessiner(); ouvrirCam(); } else if ('fermecam' in d) arreterCam();
      else if ('csv' in d) q('[data-fcsv]').click(); else if ('photo' in d) q('[data-fl="1"]').click(); else if ('image' in d) q('[data-fl="2"]').click();
      else if ('planche' in d) { const r = calculSerie(); Promise.resolve().then(() => H.fichier('etiquettes-' + r.bons.length + '.pdf', 'application/pdf', Codes.pdf(r.bons, r.f))).then(m => m && info(m), x => info('Impossible : ' + x.message)); }
      else if ('lc' in d) Promise.resolve(H.copier(lu.texte)).then(() => info('Copié'), () => info('La copie a été refusée.'));
      else if ('lo' in d) { if (lu.r.genre === 'ref') H.ouvrirRef(lu.texte); else H.ouvrir(lu.r.ouvrir); }
      else if ('lp' in d) Promise.resolve(H.copier(Codes.decomposer(lu.texte).valeurs.p)).then(() => info('Mot de passe copié'), () => info('La copie a été refusée.'));
      else if ('lt' in d) Promise.resolve().then(() => H.fichier('code-lu-' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + '.txt', 'text/plain', octets(lu.texte))).then(m => m && info(m), x => info('Impossible : ' + x.message));
      else if ('lg' in d) { const t = lu.texte; if (H.partagerTexte) H.partagerTexte(t); else if (navigator.share) navigator.share({ text: t }).catch(x => { if (x && x.name !== 'AbortError') Promise.resolve(H.copier(t)).then(() => info('Le partage n\'est pas possible ici : texte copié.')); }); else Promise.resolve(H.copier(t)).then(() => info('Le partage n\'est pas possible ici : texte copié.')); }
      else if ('lr' in d || 'lm' in d) { const f = lu.format || '', x = 'lm' in d ? Codes.decomposer(lu.texte) : { contenu: 'texte', valeurs: { t: lu.texte } }; saisies[D.contenu] = D.valeurs; D.contenu = x.contenu; D.valeurs = x.valeurs; D.sorte = /data.?matrix/i.test(f) ? 'datamatrix' : /128/.test(f) ? 'code128' : /ean.?13/i.test(f) ? 'ean13' : 'qr'; if (impossible(D.sorte)) D.sorte = 'qr'; idOuvert = null; ong = 'faire'; dessiner(); window.scrollTo(0, 0); }
      else if (d.h) { const h = histo.filter(x => x.id === +d.h)[0]; D = Object.assign({}, DEFAUT, JSON.parse(JSON.stringify(h.d))); idOuvert = h.id; ong = 'faire'; dessiner(); }
      else if (d.hx) { const k = histo.map(x => x.id).indexOf(+d.hx), h = histo.splice(k, 1)[0]; ecrireJ('historique', histo); dessiner(); info('Retiré de l\'historique', 'Annuler', () => { histo.splice(k, 0, h); ecrireJ('historique', histo); if (ong === 'histo') dessiner(); }); }
    });
    let att = 0;
    const saisie = v => {
      const t = v.target, d = t.dataset, val = t.type === 'checkbox' ? t.checked : t.value;
      if ('fichsel' in d) { const x = listeFiches().filter(y => y.id === val)[0]; if (x) D.valeurs = { fiche: JSON.parse(JSON.stringify(x)), court: D.valeurs.court }; actualiser(); }
      else if ('court' in d) { D.valeurs.court = val; actualiser(); }
      else if (d.k) { D.valeurs[d.k] = val; actualiser(); } else if (d.d) { D[d.d] = val; actualiser(); }
      else if ('sansfond' in d) { D.fond = val ? 'aucun' : '#ffffff'; actualiser(); }
      else if (d.sk) { S[d.sk] = val; ecrireJ('serie', S); if (d.sk === 'format') dessiner(); else { clearTimeout(att); att = setTimeout(bilan, 250); } }
    };
    R.addEventListener('input', saisie);
    R.addEventListener('change', v => {
      const t = v.target, d = t.dataset, f = t.files && t.files[0];
      if ('flogo' in d && f) { const r = new FileReader(); r.onload = () => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'), k = Math.min(1, 256 / Math.max(i.width, i.height)); c.width = Math.max(1, i.width * k); c.height = Math.max(1, i.height * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); D.logo = c.toDataURL('image/png'); D.niveau = 'H'; dessiner(); }; i.onerror = () => info('Ce logo ne s\'ouvre pas.'); i.src = r.result; }; r.readAsDataURL(f); }
      else if ('fcsv' in d && f) { const r = new FileReader(); r.onload = () => { let s; const u = new Uint8Array(r.result); try { s = new TextDecoder('utf-8', { fatal: true }).decode(u); } catch (x) { s = new TextDecoder('windows-1252').decode(u); } S.texte = s; ecrireJ('serie', S); dessiner(); }; r.readAsArrayBuffer(f); }
      else if (d.fl) { lireImage(f); t.value = ''; } else if (t.tagName === 'SELECT' || t.type === 'color' || t.type === 'checkbox') saisie(v);
    });
    R.addEventListener('toggle', v => { if (v.target.matches && v.target.matches('[data-reg]')) vueFaire.ouvert = v.target.open; }, true);

    /* Appui long sur une tuile : on la déplace, l'ordre est gardé. */
    let pris = null, min = 0, x0 = 0, y0 = 0, cible = null;
    const fin = ok => { clearTimeout(min); if (pris) { if (ok && cible && cible !== pris) { const l = ordonnes().map(c => c.id).filter(i => i !== pris.dataset.type); l.splice(l.indexOf(cible.dataset.type), 0, pris.dataset.type); ordre = l; ecrireJ('ordre', ordre); dessiner(); } else { pris.classList.remove('cq-pris'); if (cible) cible.classList.remove('cq-cible'); } debut = Date.now(); } pris = cible = null; };
    R.addEventListener('pointerdown', v => { const b = v.target.closest('[data-type]'); if (!b) return; x0 = v.clientX; y0 = v.clientY; min = setTimeout(() => { pris = b; b.classList.add('cq-pris'); if (navigator.vibrate) navigator.vibrate(15); }, 450); });
    const bouge = v => { if (!R.isConnected) { document.removeEventListener('pointermove', bouge); document.removeEventListener('pointerup', leve); document.removeEventListener('pointercancel', annule); return; } if (!pris) { if (Math.abs(v.clientX - x0) + Math.abs(v.clientY - y0) > 10) clearTimeout(min); return; } const a = document.elementFromPoint(v.clientX, v.clientY), b = a && a.closest('[data-type]'); if (b !== cible) { if (cible) cible.classList.remove('cq-cible'); cible = b; if (b && b !== pris) b.classList.add('cq-cible'); } }, leve = () => fin(true), annule = () => fin(false);   // se retirent seuls quand l'hôte enlève l'écran
    document.addEventListener('pointermove', bouge); document.addEventListener('pointerup', leve); document.addEventListener('pointercancel', annule);
    R.addEventListener('touchmove', v => { if (pris) v.preventDefault(); }, { passive: false }); R.addEventListener('contextmenu', v => { if (v.target.closest('[data-type]')) v.preventDefault(); });
    dessiner();
    return { lire: garde => { ong = 'lire'; lu = garde && Codes.dernierLu || null; dessiner(); }, faire: () => { if (ong === 'lire' || ong === 'fiches') { ong = 'faire'; dessiner(); } }, fermer: arreterCam, fiches: () => { ong = 'fiches'; dessiner(); return fichesV; }, retour: () => ong === 'fiches' && fichesV ? fichesV.retour() : false,
      recevoir: o => { ong = 'fiches'; dessiner(); fichesV.recevoir(o); },
      aller: o => { ong = o; dessiner(); }, ouvrir: (contenu, valeurs, sorte) => { D = Object.assign({}, D, { contenu, valeurs: valeurs || {}, sorte: sorte || 'qr' }); ong = 'faire'; dessiner(); }, lu: (texte, format) => { lu = { texte, format, r: Codes.reconnaitre(texte) }; ong = 'lire'; dessiner(); }, onglet: () => ong, etat: () => ({ onglet: ong, contenu: D.contenu, sorte: D.sorte, niveau: D.niveau, largeur: D.largeur }) };
  };
