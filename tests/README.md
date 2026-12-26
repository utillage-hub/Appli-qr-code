# Essais
- `node tests/vecteurs.js` : un contenu connu donne une matrice connue, dont les exemples des normes EAN et Data Matrix.
- `python3 tests/relecture.py` : 449 codes relus par zxing-cpp.
- `python3 tests/pochoir.py` : les pochoirs tiennent d'un seul morceau et se relisent une fois peints.
- `python3 tests/essai_ecran.py` : tous les usages à 320, 360, 390, 740 (couché) et 1280 px ; les PNG et PDF produits sont relus. Captures dans `tests/captures/` (non gardées).

- `python3 tests/essai_fiches.py [--reseau]` : les fiches contacts à 320, 360, 390, 740 et 1280 px, capture de mail inventée lue sur place, fichier Google et vCard vérifiés, QR de la fiche relu ; avec `--reseau`, un lien Google Maps jusqu'au registre des entreprises.

Comparaison faite le 19/12/2026 : 319 QR identiques à `qrcode-generator` à masque égal, 49 sur 56 identiques à `segno` masque compris, 90 Data Matrix identiques à `bwip-js`.
Non essayé : impression sur papier et lecture par un vrai téléphone.
