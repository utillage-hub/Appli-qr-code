# Consignes pour Claude — Appli-qr-code

Fabrication et lecture de codes. L'utilisateur écrit en français ; l'interface et la
documentation restent en français, tutoiement dans l'interface.

Aucune donnée réelle dans ce dépôt : la démo, les tests et la documentation n'utilisent que
des données inventées. Pas de vrai IBAN, pas de vrai contact.

## Règles de fabrication

- **Aucun appel réseau.** L'encodeur est embarqué, l'application marche hors ligne. Pas d'API
  en ligne, jamais. Licence permissive obligatoire pour toute bibliothèque reprise.
- Chaque type de code a **son encodeur** : QR, Data Matrix, Code 128, EAN-13.
- **Vecteurs de test obligatoires** : un contenu connu doit produire une matrice connue. Un
  code faux qui s'imprime sur mille étiquettes coûte cher.
- **Avertir quand un choix compromet la lecture** : couleurs trop proches, logo trop grand,
  code trop dense pour la taille demandée.
- La marge blanche autour du code n'est pas décorative : elle est obligatoire à la lecture.

## Travailler ici

- Modifier `src/` et `lecteur/adaptateur.js`, jamais `dist/` ni `demo/index.html` : lancer `python3 outils/construire.py`.
- Après chaque changement : les trois essais de `tests/README.md`. Si un vecteur change, comprendre pourquoi avant de le relever de nouveau.
- Data Matrix 144 × 144 est écarté exprès : les logiciels n'entrelacent pas tous cette taille de la même façon.

## Fiches contacts

- **Rien de payant, aucune clé** : registre des entreprises et Base Adresse Nationale de l'État, OpenStreetMap, le site
  de la société. Pas de Pappers ni de societe.com (pages payantes ou interdites à la lecture automatique) : la fiche
  donne seulement leurs liens. Google ne donne ni téléphone ni site gratuitement ; LinkedIn ne s'ouvre pas sans compte :
  on lit le lien, et une capture d'écran pour le reste.
- La trame de la note est fixée par l'utilisateur (22/12) : 🕵️ Contacts, rencontre, donné par, 🗂️ Infos société,
  🛒 Secteur d'activité, ⚙️ Parc Machines, notes, création et imports. Pas d'autre émoticône. Noms en « Prénom NOM ».
- Aucune vraie personne ni vraie société dans les essais, sauf les sociétés publiques interrogées en direct par `--reseau`.

## Reste à trancher

- `utillage-hub/Appli-serveur-FTP` et la Caisse ont chacun un petit encodeur QR : les remplacer par celui-ci à leur prochaine version.

## Règles communes à tous les modules

- **Un seul dépôt de référence.** Toute correction se fait ici, puis est recopiée dans chaque
  application. Jamais de variante propre à une application.
- `VERSION` en semver, historique dans `CHANGELOG.md`, consignes dans ce fichier.
- Chaque application qui intègre le module note la version embarquée (`VERSION_CODES`).
- La frontière avec l'application hôte — pont Android, manifeste, variables CSS de couleur —
  se garde stable. La casser, c'est une version majeure.
- `demo/` contient une application de démonstration pour essayer le module sans toucher aux
  vraies applications.

## Ergonomie (vaut pour tout ce qui s'affiche)

- **Tout se déplace par appui long** : icônes, tuiles, éléments de liste, onglets. L'ordre
  choisi est enregistré.
- **Tout tient sur un écran de 320 px de large.** Aucune valeur coupée, pas de texte qui se
  chevauche. Sur petit écran, on retire le superflu plutôt que de tasser. Vérifier à 320 px
  et 390 px avant chaque version.
- Cibles de 44 px au moins. Rien qui dépende du survol. Jamais la couleur seule pour porter
  un sens.
- Interface et documentation en français, tutoiement dans l'interface.

## Compatibilité

Android 7 et plus, donc **WebView Chrome 78** : pas de `??` ni `?.`, pas de `min()`/`max()`/
`clamp()` sans repli déclaré deux fois, pas de `gap` en flex, pas de `inset`, pas de
`:focus-visible`, pas de `:where()`, pas de `dvh`, pas de `overflow:clip`.

## Outil de débogage

Reprendre la dernière version de `utillage-hub/outil-debogage` (`dist/debogage.js`) avant de
publier. Voir le `CLAUDE.md` de ce dépôt pour l'intégration.
