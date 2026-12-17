# DouZia — Machine Learning pour l'ingénierie IA

**Site : https://oussama763.github.io/DouZia/**

DouZia est un site gratuit pour réviser le Machine Learning, pensé pour les étudiants en
ingénierie de l'IA. Il réunit le cours, des fiches, des simulations à manipuler et des exercices
corrigés.

## Ce que vous y trouverez

| Rubrique | Contenu |
| --- | --- |
| **Cours** | 7 chapitres de théorie de l'apprentissage, avec définitions, théorèmes et démonstrations complètes, plus une synthèse des résultats clés |
| **Modèles** | Fiches sur la régression (linéaire, polynomiale, logistique), le perceptron, les k plus proches voisins, les arbres de décision, les SVM et noyaux, la régularisation, la descente de gradient et les réseaux de neurones |
| **Simulations** | 9 expériences interactives : surapprentissage en régression polynomiale, biais et variance, complexité d'échantillon, dimension VC, validation croisée, perceptron, k-NN, k-means, descente de gradient |
| **Exercices** | Exercices de théorie et sur les modèles, avec corrigés à déplier |
| **QCM** | Questions pour tester sa compréhension, avec correction immédiate |
| **Formulaire** | Toutes les formules importantes sur une page, avec renvoi au théorème correspondant |
| **Glossaire** | Le vocabulaire du cours en français et en anglais, avec une définition courte |
| **Ressources** | Le livre de référence (avec liens vers les bonnes pages) et d'autres lectures |

Les 7 chapitres du cours :

1. Introduction au Machine Learning
2. Cadre d'apprentissage : ERM, PAC et APAC
3. Convergence uniforme
4. Apprenabilité des classes d'hypothèses infinies (dimension VC)
5. Compromis biais / variance
6. Apprentissage non uniforme (SRM, MDL)
7. Surapprentissage : validation et validation croisée

## Conseils d'utilisation

- **Par où commencer** : suivez les chapitres dans l'ordre. Après chaque chapitre, ouvrez la
  simulation liée pour voir le résultat en action, puis faites les exercices et le QCM.
- **Avant un examen** : le **Formulaire** et la **Synthèse** donnent l'essentiel en quelques pages.
- **Sans connexion** : chaque page visitée une fois reste disponible hors ligne sur le même
  appareil. Parcourez les pages dont vous aurez besoin pendant que vous avez du réseau.
- **Comme une application** : sur téléphone, utilisez « Ajouter à l'écran d'accueil » dans le menu
  du navigateur pour ouvrir DouZia comme une application.
- **Thème sombre** : le bouton en haut de la page bascule entre thème clair et sombre.
- **Imprimer** : les pages du cours s'impriment proprement (Ctrl+P), sans menus ni boutons.

## Signaler une erreur ou proposer une amélioration

Une coquille, une démonstration fausse, une simulation qui ne marche pas ? Ouvrez une
[issue](https://github.com/Oussama763/DouZia/issues) en indiquant la page concernée et ce qui
ne va pas. Les idées de nouveaux exercices ou de nouvelles simulations sont aussi les bienvenues.

## Sources

Le cours s'appuie sur les supports du module de Machine Learning et sur le livre
*Understanding Machine Learning: From Theory to Algorithms* de Shai Shalev-Shwartz et
Shai Ben-David (Cambridge University Press, 2014), dont la version PDF est
[mise en ligne gratuitement par les auteurs](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/).

DouZia n'est pas une publication officielle de l'école ni des auteurs du livre. En cas de doute,
le cours de votre enseignant fait foi.

---

## Contribuer au contenu

Les pages du site sont générées à partir de fichiers Markdown : ne modifiez pas directement les
fichiers `.html` à la racine.

1. Le contenu se trouve dans `_build/content/` (`cours/`, `modeles/`, `exercices/`, `qcm/`, etc.).
   Les formules s'écrivent en LaTeX entre `$…$` (dans le texte) ou `$$…$$` (centrées).
2. Régénérez le site (Python 3 et Node.js sont nécessaires) :

   ```bash
   (cd _build && npm install)               # une seule fois
   uv run --with markdown _build/build.py   # ou : pip install markdown && python3 _build/build.py
   ```

3. Vérifiez le résultat en local :

   ```bash
   python3 -m http.server 8000              # puis ouvrir http://localhost:8000
   ```

4. Proposez vos modifications par une pull request.
