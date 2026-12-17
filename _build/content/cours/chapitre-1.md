title: Chapitre 1 — Introduction au Machine Learning
description: Cadre statistique de l'apprentissage supervisé : distribution, fonction de perte, risque, risque empirique, algorithme d'apprentissage.
---
Le Machine Learning transforme une expérience (des données) en expertise (une règle de prédiction). On ne programme pas la règle : on la fait *apprendre* à partir d'exemples. Ce chapitre pose le vocabulaire, puis fixe le **cadre mathématique** utilisé dans tout le cours.

### 1.1 Deux exemples motivants

**Crédit bancaire.** À partir de l'historique de ses clients, une banque veut prendre l'une des décisions suivantes.

| Décision | Type de tâche | Ensemble des étiquettes |
| --- | --- | --- |
| Accorder ou refuser le crédit | Classification binaire | $\mathcal{Y} = \{-1, +1\}$ |
| Montant du crédit à allouer | Régression | $\mathcal{Y} = \mathbb{R}$ |
| Probabilité d'accorder le crédit | Estimation de probabilité | $\mathcal{Y} = [0, 1]$ |

Deux clients aux descripteurs identiques peuvent recevoir des décisions différentes : l'étiquette n'est donc pas une fonction déterministe des descripteurs. C'est pourquoi on modélisera une donnée $(x, y)$ par un **couple aléatoire**, et non par une relation $y = f(x)$.

**Chiffres manuscrits.** Classification multi-classe, $\mathcal{Y} = \{0, 1, \dots, 9\}$. Une image de $18 \times 18$ pixels est un vecteur de $\mathcal{X} = \mathbb{R}^{324}$.

### 1.2 Quand utiliser le Machine Learning ?

Le recours au ML se justifie lorsque :

1. il existe une dépendance entre entrées et sorties (sinon il n'y a rien à apprendre) ;
2. on ne sait pas l'expliciter analytiquement ;
3. on dispose d'exemples représentatifs de cette dépendance.

### 1.3 Scénarios et modes d'apprentissage

| Scénario | Données disponibles | Tâches typiques |
| --- | --- | --- |
| Supervisé | couples $(x_i, y_i)$ | classification, régression |
| Non supervisé | entrées $x_i$ seules | partitionnement, réduction de dimension |
| Par renforcement | actions et récompenses | décision séquentielle |

Les données peuvent être choisies par l'apprenant (apprentissage **actif**) ou imposées (**passif**), et arriver toutes ensemble (**hors ligne**, *batch*) ou une par une (**en ligne**). Ce cours se place dans le cadre **supervisé, passif, hors ligne**.

### 1.4 Le cadre statistique

Dans toute la suite, on admet que les ensembles et les fonctions considérés sont mesurables, de sorte que les probabilités et les espérances écrites ont un sens.

<div class="box def" markdown="1">
**Définition 1.1 (cadre de l'apprentissage supervisé).**

- $\mathcal{X}$ est l'**espace des entrées**, $\mathcal{Y}$ l'**ensemble des étiquettes**, et $\mathcal{Z} = \mathcal{X} \times \mathcal{Y}$.
- Les données sont engendrées par une loi de probabilité $D$ sur $\mathcal{Z}$, **inconnue** de l'apprenant.
- Un **échantillon** de taille $m$ est une suite $S = (z_1, \dots, z_m)$ d'éléments de $\mathcal{Z}$, où $z_i = (x_i, y_i)$, dont les termes sont des variables aléatoires **indépendantes et de même loi** $D$. On note $S \sim D^m$.
- Une **hypothèse** (ou prédicteur) est une application $h : \mathcal{X} \to \mathcal{Y}$. Une **classe d'hypothèses** est un ensemble $H$ de telles applications.
</div>

<div class="box def" markdown="1">
**Définition 1.2 (perte, risque, risque empirique).** Une **fonction de perte** est une application $\ell : H \times \mathcal{Z} \to \mathbb{R}_+$. Pour $h \in H$ :

- le **risque** (ou erreur de généralisation) de $h$ est $L_D(h) = \mathbb{E}_{z \sim D}\big[\ell(h, z)\big]$ ;
- le **risque empirique** de $h$ sur $S = (z_1, \dots, z_m)$ est $L_S(h) = \dfrac{1}{m}\displaystyle\sum_{i=1}^{m} \ell(h, z_i)$.
</div>

Les deux pertes de référence sont :

| Tâche | Perte | Risque $L_D(h)$ |
| --- | --- | --- |
| Classification | perte 0-1 : $\ell(h, (x, y)) = \mathbf{1}_{h(x) \neq y}$ | $\mathbb{P}_{(x,y) \sim D}\big(h(x) \neq y\big)$ |
| Régression | perte quadratique : $\ell(h, (x, y)) = (h(x) - y)^2$ | $\mathbb{E}_{(x,y) \sim D}\big[(h(x) - y)^2\big]$ |

**Remarque 1.3.** Pour $h$ **fixée**, c'est-à-dire indépendante de $S$, $L_S(h)$ est la moyenne de $m$ variables aléatoires i.i.d. d'espérance $L_D(h)$. C'est donc un estimateur sans biais de $L_D(h)$, et la loi forte des grands nombres donne $L_S(h) \to L_D(h)$ presque sûrement quand $m \to \infty$. Toute la difficulté de la théorie vient de ce que l'hypothèse retenue, $h_S$, **dépend de $S$** : la remarque ne s'applique plus à elle.

<div class="box def" markdown="1">
**Définition 1.4 (algorithme d'apprentissage, ERM).** Un **algorithme d'apprentissage** est une application $A$ qui, à tout échantillon $S$ (de taille quelconque), associe une hypothèse $h_S = A(S)$.

L'algorithme **ERM** (*Empirical Risk Minimization*) sur la classe $H$ renvoie une hypothèse de risque empirique minimal :
$$\mathrm{ERM}_H(S) \in \underset{h \in H}{\arg\min}\; L_S(h).$$
</div>

Lorsque le minimiseur n'est pas unique, $\mathrm{ERM}_H$ désigne une règle de choix quelconque parmi les minimiseurs : les résultats du cours valent pour toutes. Pour $H$ finie, le minimum existe toujours ; pour la perte 0-1, $L_S$ ne prend qu'un nombre fini de valeurs (les $k/m$), donc le minimum existe aussi.

### 1.5 Le protocole expérimental

En pratique, $D$ étant inconnue, $L_D(h_S)$ est inaccessible. On partage les $M$ données disponibles en un échantillon d'apprentissage $S$ de taille $m$ et un **échantillon de test** $T$ de taille $M - m$, et l'on estime

$$L_D(h_S) \approx L_T(h_S) = \frac{1}{M - m}\sum_{i=m+1}^{M} \ell\big(h_S, z_i\big).$$

Comme $T$ est indépendant de $S$, **conditionnellement à $S$** l'hypothèse $h_S$ est fixée et la remarque 1.3 s'applique : $L_T(h_S)$ est un estimateur sans biais de $L_D(h_S)$. Le chapitre 7 en donne une garantie quantitative.

Analogie : $L_S$ est la note aux exercices de TD, $L_D$ la note à l'examen.

### 1.6 Panorama des modèles

**Régression.** Régression linéaire : $h_{w,b}(x) = \langle w, x \rangle + b$ ; régression polynomiale en dimension 1 : $h_w(x) = \sum_{j=0}^{k} w_j x^j$ avec $w \in \mathbb{R}^{k+1}$ ; modèles non linéaires : SVR, réseaux de neurones.

**Classification.**

| Données | Sans bruit | Avec bruit |
| --- | --- | --- |
| Linéairement séparables | Perceptron, Hard-SVM | Adaline, Perceptron Pocket, Soft-SVM |
| Non linéairement séparables | Transformation non linéaire puis modèle linéaire | Modèles non linéaires (MLP) |

Voir les [fiches modèles](../modeles/index.html).

### 1.7 Approximation et généralisation

On dira, pour l'instant de façon qualitative, qu'un apprentissage :

- **sous-apprend** si $L_S(h_S)$ est grand : la classe $H$ ne permet pas d'approcher les données ;
- **surapprend** si $L_S(h_S)$ est petit mais $L_D(h_S)$ nettement plus grand : $h_S$ colle à l'échantillon et généralise mal.

Ces notions seront rendues précises au chapitre 5, par la décomposition du risque en **erreur d'approximation** et **erreur d'estimation**, puis par la décomposition **biais / variance**.

### 1.8 Plan du cours

| Question | Réponse étudiée |
| --- | --- |
| Que veut dire « apprendre » ? | Modèles PAC et PAC agnostique (ch. 2) |
| Quand ERM généralise-t-il ? | Convergence uniforme, inégalité de Hoeffding (ch. 3) |
| Peut-on tout apprendre ? | Théorème No-Free-Lunch (ch. 4) |
| Comment mesurer la complexité d'une classe infinie ? | Dimension VC, lemme de Sauer (ch. 4) |
| Comment se décompose l'erreur ? | Approximation / estimation, biais / variance (ch. 5) |
| Et si la classe est trop riche ? | SRM, MDL (ch. 6) |
| Comment choisir un modèle en pratique ? | Validation, validation croisée (ch. 7) |


---

**Pour approfondir :** *Understanding Machine Learning*, chapitre 1 ([lire dans le PDF du livre, p. 19](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=19)).
