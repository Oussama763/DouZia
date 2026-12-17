title: Glossaire français – anglais
description: Le vocabulaire du cours en français et en anglais, avec une définition courte.
toc: no
---
Les cours, les articles et la documentation des bibliothèques sont presque tous en anglais. Ce glossaire donne les équivalents et une définition en une ligne. Utilisez Ctrl + F pour chercher un terme.

| Français | Anglais | Définition |
| --- | --- | --- |
| Apprentissage supervisé | Supervised learning | Apprendre à partir d'exemples étiquetés (x, y) |
| Apprentissage non supervisé | Unsupervised learning | Apprendre la structure de données sans étiquettes |
| Apprentissage par renforcement | Reinforcement learning | Apprendre par interaction, à partir de récompenses |
| Caractéristique, variable | Feature | Une coordonnée $x^j$ de l'entrée |
| Étiquette | Label | La sortie y associée à x |
| Échantillon d'apprentissage | Training set | Les m exemples S utilisés pour apprendre |
| Ensemble de validation | Validation set | Données réservées au choix du modèle |
| Ensemble de test | Test set | Données réservées à l'estimation finale de l'erreur |
| Classe d'hypothèses | Hypothesis class | L'ensemble H des prédicteurs considérés |
| Fonction cible | Target function | La fonction inconnue f qui étiquette les données |
| Erreur empirique | Empirical risk, training error | $L_S(h)$, erreur moyenne sur S |
| Erreur de généralisation | True risk, generalization error | $L_D(h)$, erreur attendue sur la distribution |
| Minimisation du risque empirique | Empirical Risk Minimization (ERM) | Choisir h qui minimise $L_S$ |
| Biais inductif | Inductive bias | A priori imposé avant de voir les données (choix de H) |
| Réalisabilité | Realizability | Il existe h ∈ H d'erreur réelle nulle |
| Probablement approximativement correct | PAC | Erreur ≤ ε avec probabilité ≥ 1 − δ |
| Agnostique | Agnostic | Sans hypothèse de réalisabilité |
| Complexité d'échantillon | Sample complexity | Nombre d'exemples nécessaire pour (ε, δ) |
| Convergence uniforme | Uniform convergence | $L_S$ proche de $L_D$ pour toutes les h à la fois |
| Échantillon ε-représentatif | ε-representative sample | $|L_S(h) - L_D(h)| \le \varepsilon$ pour tout h |
| Inégalité de concentration | Concentration inequality | Borne l'écart entre moyenne empirique et espérance |
| Pulvériser | Shatter | Réaliser tous les étiquetages d'un ensemble |
| Dimension VC | VC-dimension | Taille du plus grand ensemble pulvérisé |
| Fonction de croissance | Growth function | Nombre max d'étiquetages réalisables sur m points |
| Biais | Bias | Erreur due au choix de H (approximation) |
| Variance | Variance | Variation de $h_S$ d'un échantillon à l'autre |
| Bruit | Noise | Part aléatoire de y, irréductible |
| Compromis biais / variance | Bias-variance tradeoff | Équilibre entre sous- et surapprentissage |
| Surapprentissage | Overfitting | $L_S$ petit mais $L_D$ grand |
| Sous-apprentissage | Underfitting | $L_S$ grand |
| Apprentissage non uniforme | Nonuniform learnability | m peut dépendre de l'hypothèse de comparaison |
| Minimisation du risque structurel | Structural Risk Minimization (SRM) | Minimiser erreur + pénalité de complexité |
| Longueur de description minimale | Minimum Description Length (MDL) | SRM avec des poids $2^{-|h|}$ |
| Rasoir d'Occam | Occam's razor | Préférer l'explication la plus courte |
| Validation croisée | Cross-validation | Estimer l'erreur en alternant les plis de validation |
| Pli | Fold | Une des k parties de S en validation croisée |
| Hyperparamètre | Hyperparameter | Paramètre choisi hors de l'apprentissage (degré, λ, k) |
| Régularisation | Regularization | Pénalité ajoutée pour limiter la complexité |
| Descente de gradient (stochastique) | (Stochastic) Gradient Descent, SGD | Optimisation par petits pas contre le gradient |
| Pas d'apprentissage | Learning rate | Le pas η de la descente de gradient |
| Mini-lot | Mini-batch | Petit groupe d'exemples pour estimer le gradient |
| Époque | Epoch | Un passage complet sur les données |
| Séparateur linéaire, demi-espace | Halfspace, linear classifier | $x \mapsto \operatorname{sign}(\langle w, x\rangle)$ |
| Marge | Margin | Distance du point le plus proche à l'hyperplan |
| Noyau | Kernel | Produit scalaire implicite $K(x, x') = \langle\phi(x), \phi(x')\rangle$ |
| Vecteurs de support | Support vectors | Points qui déterminent la solution du SVM |
| Perte de substitution | Surrogate loss | Perte convexe qui remplace la perte 0-1 |
| Arbre de décision | Decision tree | Suite de tests sur les features jusqu'à une feuille |
| Élagage | Pruning | Réduire un arbre pour limiter le surapprentissage |
| Forêt aléatoire | Random forest | Vote de nombreux arbres sur des bootstraps |
| Plus proches voisins | Nearest neighbors (k-NN) | Vote des k exemples les plus proches |
| Partitionnement | Clustering | Regrouper des données non étiquetées |
| Réseau de neurones | Neural network | Composition de couches linéaires et non linéaires |
| Rétropropagation | Backpropagation | Calcul du gradient par la règle de chaîne |
| Arrêt précoce | Early stopping | Arrêter quand l'erreur de validation remonte |
