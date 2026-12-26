# Contrat avec l'application

Deux noms : `Codes` et `CodesLecteur`. Casser ce contrat = version majeure.

```js
const ecran = Codes.monter(element, {
  lire: cle => …, ecrire: (cle, texte) => true,     // mémoire ; ecrire rend false si elle est pleine
  fichier: (nom, mime, octets) => message,          // enregistrer ou partager ; peut rendre une promesse
  partager: (nom, mime, octets) => …,               // fait apparaître le bouton Partager
  partagerTexte: texte => …,                        // facultatif : partager le texte lu
  copier: texte => …, copierImage: octetsPng => …,
  ouvrir: adresse => …,                             // http, tel, mailto, geo
  ouvrirRef: texte => …,                            // « utillage:… » lu : ouvrir la fiche
  imprimer: (octetsPng, { L, H }) => …,             // fait apparaître le bouton Imprimer
  lecteur: (image, direct) => direct ? CodesLecteur.direct(image) : CodesLecteur.lire(image), // → { texte, format } ou null ; direct = une image de la caméra
  ocr: Codes.lecteurTexte('ocr/'),                  // image → texte (fiches : capture d'écran) ; dossier = dist/ocr
  lireWeb: (url, { suivre }) => Promise<{ ok, url, texte, message }>,   // facultatif : lire une page sans le blocage entre sites
  ajouterContact: fiche => message                  // facultatif : « Nouveau contact » de l'appli Contacts
});
ecran.aller('serie'); ecran.fiches(); ecran.recevoir({ texte } | { image: Blob }); ecran.retour(); ecran.ouvrir('ref', { g: 'benne', r: 'B-07' }); ecran.lu(texte, format); ecran.etat();
```
Tout est facultatif : sans hôte, l'écran marche dans un navigateur.

Sans écran : `Codes.encodeurs.qr(texte, { niveau })`, `Codes.svg(code, { largeur, legende })`, `Codes.canvas(…)`, `Codes.pdf(etiquettes, format)`, `Codes.reconnaitre(texte)`, `Codes.serie(texte)`.
Une erreur à montrer à l'utilisateur est une `ErreurCode`, son message est déjà en français.

Couleurs lues : `--fg, --muted, --card, --line, --field, --red, --on-red, --bad`.

## Fiches contacts (0.2.0)

- Sans écran : `Codes.fiche` (modèle, `note`, `vcard`, `csvGoogle`, `depuisVcard`, `fusionner`, `tva`) et `Codes.imports`
  (`texte`, `lireMaps`, `lireLinkedIn`, `chercherSociete`, `depuisRegistre`, `adresseDe`, `osm`, `lireSite`).
- Mémoire : clé `fiches` de `hote.lire/ecrire` (JSON).
- Côté Android : `java/fr/utillage/codes/Fiches.java`. `Fiches.lire(url, suivre)` dans un fil, réponse à la page ;
  `Fiches.contact(json)` rend l'intention « Nouveau contact ». Aucune permission. Voir la Caisse à Outils
  (`NB.lireWeb`, `NB.ajouterContact`, partage reçu `window.__partageRecu`).
- Sources appelées, gratuites et sans clé : `recherche-entreprises.api.gouv.fr`, `api-adresse.data.gouv.fr`,
  `nominatim.openstreetmap.org` (une requête par import, comme le demandent ses règles), et le site de la société.
  Rien d'autre ne sort : la capture est lue sur l'appareil.
