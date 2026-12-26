# Historique

## 0.4.0 — 26/12/2026
- **Enregistrer** : PNG, JPEG, WebP, BMP, SVG, PDF et **DXF** (en millimètres, pour la découpe).
- **Pochoir** : chaque îlot est retenu par des ponts, la plaque reste en un seul morceau. Deux épaisseurs de pont.
  50 pochoirs essayés : tous d'un seul tenant et relus une fois peints. Pas encore découpés en vrai.
- **Lire** : l'appareil photo ne s'ouvre plus seul (il se rouvrait en revenant en arrière). Un gros bouton en haut. L'image se
  fige une seconde sur le code lu.
- Après lecture : ouvrir, copier, partager, enregistrer en texte, reproduire à l'identique, modifier.
- « Pas encore de code » dit ce qui manque et à quoi sert le code choisi (EAN-13 surtout).
- Hôte : `partagerTexte(texte)`, facultatif. `Codes.dernierLu`, `Codes.pochoir`, `Codes.dxf`, `Codes.bmp`, `Codes.decomposer`.

## 0.3.0 — 26/12/2026
- **Lire : l'appareil photo s'ouvre tout seul et lit en continu.** Plus de photo à prendre. Lampe si le téléphone la propose,
  mise au point continue, vibration à la lecture, « Lire un autre code ». Une image enregistrée se lit toujours.
- Si l'appareil photo est refusé ou absent, un message clair et le bouton photo prennent le relais.
- L'hôte Android doit accorder la caméra à la page (`onPermissionRequest`) ; `H.lecteur(image, direct)` reçoit un second
  paramètre pour la lecture rapide. L'écran expose `lire()`, `faire()` et `fermer()`.

## 0.2.0 — 22 décembre 2026
- **Fiches contacts** (onglet Fiches) : une personne ou une société, téléphones et mails étiquetés (« Standard »,
  « Pierre DUPONT »), adresses (siège, succursale…), sites, société (SIREN, SIRET, TVA calculée, forme, effectif,
  dirigeants), secteur d'activité et code APE, parc machines détaillé, rencontre et « donné par », notes.
- La note suit toujours la même trame : 🕵️ Contacts, rencontre, donné par, 🗂️ Infos société, 🛒 Secteur
  d'activité, ⚙️ Parc Machines, notes, puis la création et les imports.
- Remplissage gratuit : texte collé (signature de mail), capture d'écran lue sur l'appareil (Tesseract), lien
  Google Maps (nom et position, adresse par la Base Adresse Nationale), lien LinkedIn (nom tiré du lien), registre
  des entreprises de l'État, OpenStreetMap, site de la société (dans l'appli).
- Sorties : fichier Google Contacts (.csv), vCard 3.0 avec étiquettes, contacts du téléphone (pont), QR code avec la
  note entière (correction baissée s'il le faut) ou une note courte.
- Le contenu « Contact » des codes reprend la fiche. Les contacts de la 0.1.0 dans l'historique restent lisibles.
- Onglet « Fabriquer » renommé « Codes ».

## 0.1.0 — 19 décembre 2026
Première version utilisable : quatre types de codes, onze contenus, sorties PNG, SVG et PDF, planches d'étiquettes, lecture d'une photo, historique.

## 0.0.1
Ossature du dépôt.
