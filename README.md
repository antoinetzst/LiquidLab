# 💧 LiquidLab

LiquidLab est une petite webapp en **HTML / CSS / JavaScript pur** pour gérer ses stocks et préparer des e-liquides DIY.

L'application fonctionne entièrement côté navigateur, sans serveur applicatif ni base de données distante.

## 🌐 Démo en ligne

👉 [Ouvrir LiquidLab](https://antoinetzst.github.io/LiquidLab/)

## ✨ Fonctionnalités

- 📦 Gestion du stock de base neutre
- ⚡ Gestion du stock de boosters de nicotine
- 🍓 Gestion de plusieurs arômes
- 🧪 Calcul et préparation guidée d'un liquide
- 📊 Calcul du taux effectif de nicotine et d'arôme
- ⚖️ Choix de l'arrondi de nicotine lorsque l'écart avec la cible est important
- 🕘 Historique des préparations
- 🗑️ Enregistrement des mélanges jetés afin de déduire malgré tout les ingrédients utilisés
- 💾 Sauvegarde et restauration des données
- 📋 Export / import par copier-coller
- 📂 Export / import au format JSON
- 🔗 Transfert des données via un lien lorsque l'application est hébergée
- 📱 Interface adaptée à Safari sur iPhone
- 📴 Possibilité de fonctionnement hors ligne avec un Service Worker
- 📲 Installation comme webapp / PWA
- 🔧 Suivi des recharges, de l'usure de la résistance, de l'épargne et de la prochaine commande
- ↩️ Annulation immédiate de chaque action depuis la notification
- 🪄 Ajustement automatique de la quantité d'arôme au stock disponible
- ↻ « Refaire » une préparation depuis l'historique

## 🆕 Nouveautés 4.1

- 🚭 **Sans tabac** : jours depuis la dernière cigarette, cigarettes évitées, économie nette (tabac non acheté − coût réel de la vape), caps franchis.
- 📉 **Réduire la nicotine** : objectif progressif sur 4 semaines à 6 mois ; LiquidLab propose le taux du jour dans Préparer, avec courbe de progression.
- ⏳ **Maturation** : durée conseillée par arôme, liquides « au repos » sur l'accueil, alerte quand ils sont prêts, rappel dans le Calendrier (.ics).
- 🎙️ **Raccourcis & Siri** : adresses `?action=refill`, `?action=refill&ml=1`, `?action=coil`, `?tab=prepare` à utiliser dans l'app Raccourcis (Siri, Toucher le dos, icône, widget).
  Sur iPhone, Safari et l'app installée sur l'écran d'accueil ont des données séparées : les raccourcis ouvrent Safari.
- 📅 Rappel de la date de commande dans le Calendrier.

## 🆕 Nouveautés 4.0 — refonte de l'interface

LiquidLab 4 est pensé autour des gestes du quotidien :

- **Accueil** : un grand bouton « J'ai rechargé » (un seul toucher), l'usure de la résistance en anneau, les seules alertes utiles du moment (résistance à changer, commande à passer, sauvegarde), le liquide prêt, la somme à mettre de côté et la prochaine commande.
- **Préparer** en deux décisions : l'arôme, puis la nicotine (sélecteur −/+ et préréglages). Bouton « ↻ Refaire mon dernier liquide ». Quantité et dosage d'arôme rangés dans « Options ». Recette affichée en barre de proportions base / boosters / arôme.
- **Préparation guidée** plein écran : une étape = un grand chiffre coloré, bouton « C'est versé », retour possible, écran maintenu allumé.
- **Stocks** : une ligne par ingrédient (base, boosters, résistances, arômes) ; un toucher ouvre un panneau ±. Autonomie en jours et date de commande conseillée.
- **Plus** : historique, argent (cagnotte, coût par ml), journal, sauvegarde, réglages.
- Thème clair inspiré de l'icône, **thème sombre automatique**.
- Plus aucune fenêtre `alert` / `confirm` / `prompt` ; chaque action peut être **annulée** depuis la notification.
- Saisie décimale avec virgule, partage natif de la sauvegarde (Fichiers, AirDrop…), rappel de sauvegarde après 30 jours.
- Service Worker : bascule sur le cache après 3,5 s de réseau lent, notification de nouvelle version.

Les données des versions 2.x et 3.x sont reprises telles quelles (même clé `localStorage`, même format de sauvegarde `LIQUIDLAB2:`).

## 🧮 Logique de calcul

LiquidLab utilise les règles suivantes :

- la **base neutre** est utilisée par multiples de **10 ml** ;
- un **booster** correspond à **10 ml à 20 mg/ml de nicotine** ;
- les boosters sont donc utilisés par multiples de **10 ml** ;
- l'arôme peut être utilisé avec une quantité décimale ;
- le volume est calculé afin de respecter au mieux le dosage d'arôme demandé ;
- LiquidLab calcule le nombre de boosters donnant le taux de nicotine le plus proche de la cible.

Lorsque le meilleur arrondi disponible entraîne un écart supérieur au seuil configuré (par défaut **10 %**), l'utilisateur peut choisir entre :

- l'arrondi inférieur ;
- l'arrondi supérieur.

Le taux effectif de nicotine est recalculé à partir du mélange final :

```text
Nicotine effective (mg/ml)
= (volume de booster × 20) / volume final
```

Le taux effectif d'arôme est calculé ainsi :

```text
Arôme effectif (%)
= volume d'arôme / volume final × 100
```

## 💾 Stockage des données

Les données sont enregistrées dans le navigateur avec **`localStorage`**.

Sont notamment conservés :

- le stock de base ;
- le nombre de boosters ;
- les arômes et leurs stocks ;
- l'historique ;
- les préférences mémorisées par l'application.

Les données ne sont pas enregistrées dans le dépôt GitHub et ne sont pas envoyées à un serveur par LiquidLab.

> [!IMPORTANT]
> `localStorage` n'est pas une sauvegarde absolue. Une suppression des données de Safari ou du site peut effacer les informations enregistrées. Il est recommandé d'exporter régulièrement une sauvegarde.

## 🔄 Sauvegardes et transfert

LiquidLab propose plusieurs méthodes.

### Copier / coller

L'application peut générer une chaîne de sauvegarde du type :

```text
LIQUIDLAB2:...
```

Cette chaîne peut être copiée puis collée dans LiquidLab sur un autre appareil.

### Fichier JSON

Une sauvegarde complète peut être téléchargée sous la forme :

```text
LiquidLab-backup-AAAA-MM-JJ.json
```

Elle peut ensuite être réimportée dans l'application.

### Lien de transfert

Lorsque LiquidLab est hébergé sur une adresse HTTPS, les données peuvent être placées dans le fragment de l'URL :

```text
https://exemple.github.io/liquidlab/#ll=...
```

Le contenu situé après `#` n'est utilisé que par l'application pour reconstruire la sauvegarde.

## 🌐 Publication avec GitHub Pages

Le projet peut être hébergé gratuitement avec GitHub Pages.

Structure recommandée :

```text
LiquidLab/
├── index.html
├── manifest.webmanifest
├── service-worker.js
├── icon-192.png
├── icon-512.png
└── apple-touch-icon.png
```

Dans GitHub :

1. ouvrir **Settings** ;
2. ouvrir **Pages** ;
3. choisir **Deploy from a branch** ;
4. sélectionner la branche `main` ;
5. sélectionner `/(root)` ;
6. enregistrer.

L'application sera ensuite disponible à une adresse de la forme :

```text
https://UTILISATEUR.github.io/NOM-DU-DEPOT/
```

## 📲 Installation sur iPhone

Ouvrir LiquidLab dans **Safari**, puis :

1. appuyer sur **Partager** ;
2. choisir **Ajouter à l'écran d'accueil** ;
3. confirmer avec **Ajouter**.

LiquidLab peut alors être lancé depuis l'écran d'accueil comme une application.

Le projet peut utiliser :

```html
<meta
    name="viewport"
    content="width=device-width, initial-scale=1.0, viewport-fit=cover">
```

ainsi que les `safe-area-inset-*` afin d'adapter correctement l'interface aux iPhone avec encoche ou Dynamic Island.

## 📴 Fonctionnement hors ligne

Un `service-worker.js` peut mettre en cache les fichiers nécessaires au fonctionnement de LiquidLab.

Le Service Worker met en cache **le code de l'application**.

Il ne remplace pas `localStorage` :

```text
Service Worker / Cache
→ index.html, manifest, icônes...

localStorage
→ stocks, arômes, historique, préférences...
```

Lors d'une mise à jour importante de l'application, penser à changer le nom/version du cache du Service Worker afin que les appareils récupèrent la nouvelle version.

Exemple :

```javascript
const APP_VERSION = "4.1.0"; // à garder identique dans index.html
```

## 📱 Saisie sur iPhone

Pour afficher directement le clavier numérique dans Safari, les champs numériques peuvent utiliser :

```html
<input
    type="number"
    inputmode="decimal">
```

Pour les valeurs exclusivement entières :

```html
<input
    type="number"
    inputmode="numeric">
```

## ⚠️ Avertissement

LiquidLab est un outil personnel de calcul et de gestion de stock.

Les résultats affichés dépendent des données saisies et des hypothèses configurées dans le code. Il est conseillé de vérifier les quantités avant toute préparation.

Le taux de nicotine affiché correspond à la **concentration théorique du liquide final en mg/ml**. Il ne représente pas la quantité de nicotine effectivement absorbée par l'organisme.

## 🛠️ Technologies

- HTML5
- CSS3
- JavaScript
- `localStorage`
- Web App Manifest
- Service Worker / Cache API
- GitHub Pages

Aucun framework n'est nécessaire.

## 🤖 Vibe coding

LiquidLab a été **vibe codé** : une partie importante de sa conception, de son interface et de son code a été réalisée de manière itérative avec l'aide d'outils d'intelligence artificielle générative.

Le projet a ensuite été ajusté, testé et adapté en fonction des besoins d'utilisation.

Cette mention est ajoutée par souci de transparence sur la manière dont le projet a été développé.

## 📄 Licence

LiquidLab est distribué sous **licence MIT**.

La licence MIT est une licence open source permissive : elle autorise notamment l'utilisation, la copie, la modification, la distribution et l'utilisation commerciale du logiciel, sous réserve de conserver la notice de copyright et la licence.

Pour que le dépôt soit clairement identifié comme open source sur GitHub, ajouter également un fichier `LICENSE` contenant le texte officiel de la licence MIT à la racine du projet.

```text
LiquidLab
├── index.html
├── README.md
├── LICENSE
├── manifest.webmanifest
└── service-worker.js
```

SPDX : `MIT`
