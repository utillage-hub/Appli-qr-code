# Logiciels repris

| Logiciel | Version | Licence | Où |
|---|---|---|---|
| ZXing pour JavaScript (`@zxing/library`) | 0.23.0 | Apache 2.0 (`lecteur/LICENCE-zxing.txt`) | `lecteur/zxing.min.js`, non modifié hors ligne « sourceMappingURL » |

| Tesseract.js | 7.0.0 | Apache 2.0 | `lecteur/ocr/tesseract.min.js`, `worker.min.js` |
| tesseract.js-core (moteur Tesseract en WebAssembly, version sans SIMD) | 6.1.2 | Apache 2.0 (`lecteur/ocr/LICENCE-apache-2.0.txt`) | `lecteur/ocr/tesseract-core-lstm.js/.wasm` |
| Données « fra » de Tesseract (`@tesseract.js-data/fra`, modèle best_int) | 1.0.0 | Apache 2.0 (données), MIT (paquet) | `lecteur/ocr/fra.traineddata.gz` |
| Nomenclature NAF rév. 2 (libellés) | 2008 | Licence Ouverte 2.0, Insee | `src/46-tables.js` |

Données lues à la demande, jamais copiées dans le dépôt : registre des entreprises et Base Adresse Nationale
(Licence Ouverte, État), OpenStreetMap (ODbL, © les contributeurs d'OpenStreetMap).

Les encodeurs, les rendus et l'écran sont écrits ici. « QR Code » est une marque déposée de DENSO WAVE.
