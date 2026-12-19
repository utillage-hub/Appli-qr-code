# Appli-qr-code

Fabriquer et lire des codes, sans réseau. Les autres applications recopient `dist/`.

## Ce qui marche (0.1.0)
- **Codes** : QR (versions 1 à 40, correction L, M, Q, H), Data Matrix (carrés de 10 à 132, rectangles), Code 128, EAN-13.
- **Contenus** : texte, adresse web, référence interne, Wi-Fi, contact (plusieurs téléphones, adresses et liens), téléphone, SMS, e-mail, position, rendez-vous, virement SEPA.
- **Sorties** : image PNG, SVG et PDF à la taille réelle en millimètres, copie.
- **Habillage** : texte sous le code, logo au centre, couleurs, fond transparent.
- **Série** : liste collée ou CSV, planches A4 ou étiqueteuse, étiquettes déjà prises, repères de découpe.
- **Lecture** : depuis une photo ou une image. QR, Data Matrix, Code 128, EAN et autres codes courants.
- **Historique** : 200 codes, rouverts d'un appui.
- **Avertissements** : contraste, couleurs inversées, code trop petit, logo trop grand.

## Pas encore là
- Visée en direct par la caméra : elle viendra d'`Appli-numerisation`.
- Impression directe : elle viendra d'`Appli-imprimantes` (la place est prête, `hote.imprimer`).
- Logo dans le PDF.

## Choix faits
- La photo d'un contact se met en **lien** : intégrée, elle donnerait un code illisible.
- Le code d'une référence est `utillage:<genre>/<référence>?d=<désignation>`. En Code 128, seule la référence est écrite.
- Le virement impose la correction M, comme le demande la norme EPC069-12.

## Organisation
```
src/        encodeurs, rendus, contenus, écran (assemblés par outils/construire.py)
lecteur/    ZXing 0.23.0 (Apache 2.0) et son adaptateur
dist/       codes.js et lecteur.js : ce que les applications recopient
demo/       page d'essai
docs/       PONT.md, LICENCES-TIERCES.md
tests/      voir tests/README.md
```
