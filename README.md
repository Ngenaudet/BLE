# Site de Stellie, coach thérapeute

Site vitrine statique (HTML, CSS, un peu de JS, aucune dépendance) issu des maquettes « Homepage v2 » validées dans Claude Design.

## Pages

| Fichier | Page |
|---|---|
| `site/index.html` | Accueil |
| `site/parcours-ble.html` | Business Life Experience (tarif, FAQ) |
| `site/evenements.html` | Agenda avec filtre par type |
| `site/qui-suis-je.html` | Parcours de Stellie |
| `site/temoignages.html` | Avis et témoignages |
| `site/entreprises.html` | Offre entreprises (vouvoiement) et formulaire |
| `site/communication-animale.html` | Formation communication animale |
| `site/contact.html` | Contact et formulaire |
| `site/mentions-legales.html` | Mentions légales et confidentialité |

## Structure

```
site/
  *.html               une page par fichier
  assets/css/fonts.css polices auto-hébergées (Caprasimo, Figtree), pas d'appel à Google Fonts
  assets/css/ds.css    design system « Organic » (tokens, .btn, .input...)
  assets/css/site.css  base, conteneur, visibilité desktop/mobile
  assets/css/pages.css styles qui changent entre desktop et mobile (bascule à 900px)
  assets/js/site.js    menu mobile, FAQ, filtre de l'agenda, formulaires
  assets/img/          photos
.github/workflows/deploy.yml  CI : vérification des liens puis mise en ligne
```

Le responsive suit la maquette : une seule bascule à **900px**. Les classes `.only-desktop` / `.only-mobile` affichent les blocs propres à chaque version (bouton « Prochaines dates » ou burger, barre d'appel en bas sur mobile...).

## Travailler en local

Aucun build. Ouvrir `site/index.html` dans le navigateur, ou servir le dossier :

```sh
npx serve site
# ou
python3 -m http.server -d site 8080
```

## Mise en ligne (CI)

Chaque push sur `main` lance le workflow **Déploiement GitHub Pages** :

1. `check` : vérifie hors ligne que tous les liens internes, ancres et images existent (lychee). Il tourne aussi sur les pull requests.
2. `deploy` : publie le dossier `site/` sur GitHub Pages.

Réglage à faire une fois : **Settings › Pages › Build and deployment › Source : GitHub Actions**.

Pour un nom de domaine (ex. `stellie-coach.fr`) : l'ajouter dans Settings › Pages › Custom domain, puis créer chez le registrar un enregistrement `CNAME www → ngenaudet.github.io` (et les enregistrements `A` de GitHub pour le domaine nu).

## Formulaires

Le site est statique, il n'a pas de serveur pour envoyer les messages. Dans `assets/js/site.js` :

- `FORM_ENDPOINT` vide (par défaut) : « Envoyer » ouvre la messagerie de la personne avec le message prérempli vers stelliecoach@icloud.com.
- `FORM_ENDPOINT` renseigné (Formspree, Getform, Basin...) : le message est envoyé en JSON, puis le bloc de confirmation s'affiche.

## Reste à faire

- Brancher un service de formulaires (`FORM_ENDPOINT`) et la newsletter (champs du footer, de l'agenda et du questionnaire : non connectés pour l'instant).
- Vidéo témoignage à fournir (emplacement vide sur l'accueil).
- Agenda modifiable par Stellie : prévu côté WordPress (type de contenu Événement). En statique, les cartes se modifient dans `evenements.html` et `index.html`.
- Conditions de la garantie, questionnaire cadeau, nouveaux témoignages (voir le document de textes du 20 novembre).
