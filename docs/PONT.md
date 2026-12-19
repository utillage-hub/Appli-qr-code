# Contrat avec l'application

Deux noms : `Codes` et `CodesLecteur`. Casser ce contrat = version majeure.

```js
const ecran = Codes.monter(element, {
  lire: cle => …, ecrire: (cle, texte) => true,     // mémoire ; ecrire rend false si elle est pleine
  fichier: (nom, mime, octets) => message,          // enregistrer ou partager ; peut rendre une promesse
  partager: (nom, mime, octets) => …,               // fait apparaître le bouton Partager
  copier: texte => …, copierImage: octetsPng => …,
  ouvrir: adresse => …,                             // http, tel, mailto, geo
  ouvrirRef: texte => …,                            // « utillage:… » lu : ouvrir la fiche
  imprimer: (octetsPng, { L, H }) => …,             // fait apparaître le bouton Imprimer
  lecteur: CodesLecteur.lire                        // image → { texte, format } ou null
});
ecran.aller('serie'); ecran.ouvrir('ref', { g: 'benne', r: 'B-07' }); ecran.lu(texte, format); ecran.etat();
```
Tout est facultatif : sans hôte, l'écran marche dans un navigateur.

Sans écran : `Codes.encodeurs.qr(texte, { niveau })`, `Codes.svg(code, { largeur, legende })`, `Codes.canvas(…)`, `Codes.pdf(etiquettes, format)`, `Codes.reconnaitre(texte)`, `Codes.serie(texte)`.
Une erreur à montrer à l'utilisateur est une `ErreurCode`, son message est déjà en français.

Couleurs lues : `--fg, --muted, --card, --line, --field, --red, --on-red, --bad`.
