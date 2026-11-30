# Appli-qr-code

Fabriquer et lire des codes. Application complète, dont les autres applications viennent tirer
la fonctionnalité.

## État

**Ossature seulement.** Rien n'est codé. Le brief complet est dans le projet Claude
« Application Android », document `claude/qr-code-generateur-a-definir.md`.

## Ce que ça doit faire

### Les types de codes
**QR code**, **Data Matrix** (petites pièces d'usinage, se grave sur quelques millimètres),
**Code 128** (logistique et références internes), **EAN-13** (produits du commerce).

### Ce qu'on encode
Texte libre, adresse web, Wi-Fi, téléphone, SMS, e-mail, position GPS, événement d'agenda,
virement SEPA, **référence interne** (pièce, machine, benne, conteneur, affaire) avec un lien
qui rouvre la bonne fiche dans l'application.

Et une **fiche contact complète** : tout ce qu'on trouve dans un contact Google — plusieurs
adresses mail, plusieurs téléphones, adresses postales, société et fonction, anniversaire,
notes, liens, **photo**.

> Attention : une photo dans une vCard fait exploser la taille du code. Un QR plafonne à
> quelques milliers de caractères, et plus il contient, plus il devient dense et dur à lire,
> surtout en correction élevée. Deux voies à comparer au moment de faire : photo compressée
> très fort et intégrée, ou lien vers la photo.

### Lire aussi
Lecteur par la caméra, en face du générateur.

### Ce qui sort
Écran, presse-papier, PNG, **SVG** (gravure, découpe, impression en grand), **PDF**,
**planche d'étiquettes**, et impression directe par `Appli-imprimantes`.

### Fabrication en série
Un code par ligne depuis une **liste collée ou un CSV** : inventaire de pièces, parc de
bennes, numéros d'affaire.

### Réglages
Correction d'erreur **réglable, élevée (H) par défaut** — lisible avec un tiers effacé, mais
plus dense. **Légende sous le code**, **logo au centre**, **couleurs** avec contrôle du
contraste. **Historique réutilisable** des codes fabriqués.

## Dépendance

Ce module **dépend de `utillage-hub/Appli-imprimantes`** pour les planches d'étiquettes et
l'impression directe. C'est pour ça que l'impression se fait en premier.

## Organisation du dépôt

```
web/encodeurs/     un encodeur par type de code, sans aucun appel réseau
web/formulaires/   un petit formulaire par type de contenu
web/              l'écran, l'historique, la fabrication en série
java/fr/utillage/codes/   lecture par la caméra, partage, pont vers l'impression
demo/             application de démonstration
tests/            vecteurs de test : un contenu connu doit donner une matrice connue
```
