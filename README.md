# DouZia — Machine Learning pour l'ingénierie IA

Site statique d'entraide : cours de théorie de l'apprentissage (7 chapitres), fiches modèles,
9 simulations interactives, exercices corrigés, QCM, formulaire, ressources et glossaire.

- **Aucune dépendance à l'exécution** : HTML + CSS + JavaScript pur, aucune ressource externe.
- **Formules rendues avec KaTeX au moment de la génération** : typographie de LaTeX, aucun JavaScript chez le lecteur (seuls la feuille de style et les polices KaTeX sont chargées).
- **Hors ligne** : un service worker met tout le site en cache après la première visite (~470 Ko).
- **Liens relatifs partout** : fonctionne à la racine (`localhost:8000/`) comme dans un sous-dossier
  (`utilisateur.github.io/nom-du-depot/`).

## Tester en local

```bash
cd site_ML
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Le service worker ne s'active qu'en `http://localhost` ou en HTTPS (pas en `file://`).
Pendant que vous modifiez le site, cochez « Update on reload » dans
DevTools → Application → Service Workers, sinon la version en cache s'affiche d'abord.

## Publier sur GitHub Pages

1. Pousser le contenu de `site_ML/` à la racine d'un dépôt (ou dans `docs/`).
2. Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/` (ou `/docs`).
3. Le fichier `.nojekyll` empêche GitHub de passer le site dans Jekyll : les pages sont servies telles quelles.

## Modifier le contenu

Les pages HTML à la racine sont **générées** : ne les modifiez pas à la main.
Le contenu source est dans `_build/content/` :

| Dossier | Contenu |
| --- | --- |
| `_build/content/index.html` | Page d'accueil |
| `_build/content/cours/*.md` | Chapitres du cours |
| `_build/content/modeles/*.md` | Fiches modèles |
| `_build/content/simulations/*.html` | Pages de simulation (le code est dans `assets/js/sims/`) |
| `_build/content/exercices/*.md` | Exercices et corrigés |
| `_build/content/qcm/index.html` | QCM (attribut `data-a` = indice de la bonne réponse) |
| `_build/content/{formulaire,ressources,glossaire,a-propos}/` | Autres pages |

Chaque fichier commence par un petit en-tête :

```
title: Titre de la page
description: Une phrase (cartes et balise meta)
script: sims/perceptron.js     (optionnel)
cards: yes                     (optionnel : liste les pages de la section)
toc: no                        (optionnel : pas de sommaire)
---
```

Dans le Markdown : `$...$` pour une formule en ligne, `$$...$$` ou un bloc ```` ```latex ```` pour une
formule centrée. Les écritures simples comme `L_S(h)` ou `e^{-εm}` sont mises en indice / exposant
automatiquement. Pour un corrigé dépliable :

```html
<details class="sol" markdown="1"><summary>Corrigé</summary>

Texte en **Markdown**.

</details>
```

Pour ajouter une page : créer le fichier, puis ajouter son nom dans la liste `SECTIONS` de `_build/build.py`.

### Régénérer le site

```bash
cd site_ML
(cd _build && npm install)          # une seule fois : installe KaTeX (Node.js requis)
uv run --with markdown _build/build.py
# ou : pip install markdown && python3 _build/build.py
```

Les formules s'écrivent en LaTeX entre `$…$` (dans le texte) ou `$$…$$` (centrées). Macros disponibles :
`\argmin`, `\argmax`, `\R`, `\N`, `\E`, `\P`, `\Var`. Les indices de `\min`, `\max`, `\inf`, `\sup`, `\argmin`
sont placés sous le symbole, et `\lceil … \rceil` s'adapte automatiquement à la hauteur du contenu.
Si une formule n'est pas valide, la génération affiche « LaTeX non converti » avec le message de KaTeX.

Le script régénère toutes les pages et le `sw.js` (dont la version change à chaque modification,
ce qui force la mise à jour du cache chez les visiteurs).

## Structure

```
site_ML/
├── index.html, 404.html, sw.js, manifest.webmanifest, .nojekyll   (générés / fixes)
├── cours/ modeles/ simulations/ exercices/ qcm/ formulaire/ ressources/ glossaire/ a-propos/
├── assets/
│   ├── css/style.css        feuille de style unique (thème clair / sombre, impression)
│   ├── js/main.js           thème + enregistrement du service worker
│   ├── js/qcm.js            correction du QCM
│   └── js/sims/             common.js (outils partagés) + une simulation par fichier
└── _build/                  générateur et contenu source (non nécessaire au site publié)
```
