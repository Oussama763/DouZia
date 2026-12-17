title: Chapitre 7 — Surapprentissage : validation et validation croisée
description: Ensemble de validation, sélection de modèle, validation croisée k-fold.
---
Pour choisir le meilleur modèle ou les meilleurs hyperparamètres, on mesure l’erreur sur des données que l’algorithme n’a pas vues pendant l’entraînement : un ensemble de validation si les données sont abondantes, la validation croisée k-fold si elles sont rares.

### 7.1 Motivation

- Si L\_S(h\_S) est trop grand, on est en sous-apprentissage : il faut faire varier la configuration du modèle.
- On peut aussi faire varier le modèle tout entier, et retenir celui dont l’erreur L\_D(h\_S) estimée est la plus petite.

Question : comment sélectionner le meilleur modèle ou la meilleure configuration ? Deux outils :

| Outil | Quand l’utiliser |
| --- | --- |
| Validation (ensemble de validation) | Données d’apprentissage suffisantes |
| Validation croisée | Données d’apprentissage insuffisantes |

### 7.2 L’ensemble de validation

**Définition.** La validation consiste à extraire de l’échantillon d’apprentissage un second ensemble, l’ensemble de validation :

```latex
V = \{(x_1, y_1), \dots, (x_{m_v}, y_{m_v})\}
```

Ses points sont tirés selon D, indépendamment des données d’entraînement. Le modèle est entraîné sur S \\ V, puis évalué sur V. La validation a deux objectifs :

- sélectionner le meilleur modèle (algorithme ou hyperparamètre) ;
- mieux estimer l’erreur de généralisation.

**Théorème.** Soit h une hypothèse fixée et une fonction de coût à valeurs dans \[0, 1\]. Alors, avec probabilité au moins 1 − δ sur le choix de V ~ D^{m\_v} :

```latex
|L_V(h) - L_D(h)| \le \sqrt{\frac{\ln(2/\delta)}{2\,m_v}}
```

C’est une application directe de l’inégalité de Hoeffding (chapitre 3).

- Cette borne ne dépend ni de l’algorithme d’apprentissage ni de l’ensemble d’entraînement.
- Elle est meilleure que la borne obtenue sur l’ensemble d’entraînement, qui dépend de la complexité de H :

```latex
L_D(h_S) \le L_S(h_S) + \sqrt{C\,\frac{d_{VC}(H) + \ln(1/\delta)}{m}}
```

où C est une constante.

### 7.3 Sélection de modèle

On entraîne plusieurs modèles (ou plusieurs configurations) α\_1, …, α\_r sur S \\ V. On obtient les hypothèses h\_1\*, …, h\_r\*. Si L\_V(h\_i\*) est la plus petite des erreurs de validation, α\_i est le meilleur modèle.

**Théorème.** Soit H = {h\_1\*, …, h\_r\*} et une fonction de coût à valeurs dans \[0, 1\]. Soit V un ensemble de validation de taille m\_v, tiré indépendamment. Alors, avec probabilité au moins 1 − δ :

```latex
\forall h \in H, \quad |L_D(h) - L_V(h)| \le \sqrt{\frac{\ln(2|H|/\delta)}{2\,m_v}}
```

C’est le résultat du chapitre 3 pour les classes finies. La borne fondée sur la validation est meilleure que celle fondée sur l’entraînement, à condition que le nombre de modèles comparés |H| reste petit.

**Exemple : quel est le meilleur polynôme ?** On ajuste des polynômes de degré 2, 3 et 10 sur les mêmes données d’entraînement. Le degré 10 passe par presque tous les points d’entraînement, mais s’écarte fortement des points de validation. On retient le degré dont l’erreur de **validation** est la plus faible, pas celui dont l’erreur d’entraînement est la plus faible.

**Courbe de sélection de modèle.** Elle trace l’erreur d’entraînement et l’erreur de validation en fonction de la complexité du modèle. L’erreur d’entraînement décroît toujours ; l’erreur de validation décroît puis remonte. Le meilleur modèle se trouve au minimum de l’erreur de validation : c’est l’optimum du compromis biais / variance du chapitre 5.

### 7.4 Validation croisée k-fold

Quand les données sont peu nombreuses, sacrifier un ensemble de validation coûte cher. La validation croisée utilise chaque exemple à la fois pour entraîner et pour valider.

**Définition (k-fold).** L’échantillon S est partitionné en k sous-ensembles (folds) de taille m/k. Pour chaque fold Si, l’algorithme est entraîné sur l’union des autres folds, puis son erreur est estimée sur Si. L’erreur de validation totale est la moyenne des k erreurs.

**Définition (leave-one-out).** C’est le cas particulier k = m : chaque fold contient un seul exemple.

**Algorithme : validation croisée k-fold**

```
ENTRÉES : échantillon S = (x1, y1), …, (xm, ym)
          ensemble de valeurs de paramètres Θ
          modèle d'apprentissage A
          entier k
DÉBUT
  Partitionner S en S1, …, Sk
  POUR CHAQUE θ ∈ Θ
    POUR i = 1 … k
      h_{i,θ} = A(S \ Si ; θ)
      Calculer l'erreur L_Si(h_{i,θ})
    FIN POUR
    erreur(θ) = (1/k) · Σ_{i=1..k} L_Si(h_{i,θ})
  FIN POUR
FIN
SORTIES : paramètre optimal   θ* = argmin_{θ ∈ Θ} erreur(θ)
          hypothèse optimale  h_θ* = A(S ; θ*)
```

L’hypothèse finale est réentraînée sur **tout** S avec le paramètre θ\* retenu.

**Exemple avec k = 5.** S est partitionné en S1, …, S5. Pour une valeur θ donnée :

| Itération | Entraînement sur | Validation sur | Erreur calculée |
| --- | --- | --- | --- |
| 1 | S2, S3, S4, S5 | S1 | L\_S1(h\_{1,θ}) |
| 2 | S1, S3, S4, S5 | S2 | L\_S2(h\_{2,θ}) |
| 3 | S1, S2, S4, S5 | S3 | L\_S3(h\_{3,θ}) |
| 4 | S1, S2, S3, S5 | S4 | L\_S4(h\_{4,θ}) |
| 5 | S1, S2, S3, S4 | S5 | L\_S5(h\_{5,θ}) |

```latex
\text{erreur}(\theta) = \frac{1}{5}\sum_{i=1}^{5} L_{S_i}(h_{i,\theta})
```

Simulation : [validation croisée k-fold](../simulations/validation-croisee.html).

### 7.5 Régularisation

La régularisation, second remède annoncé au chapitre 1, combat le surapprentissage en imposant une contrainte au modèle : on minimise l’erreur empirique plus une pénalité sur la complexité de h. C’est la même idée que SRM (chapitre 6). Le chapitre 7 la liste dans son plan, mais les diapositives ne la développent pas : voir la [fiche Régularisation](../modeles/regularisation.html).


---

**Pour approfondir :** *Understanding Machine Learning*, chapitre 11 ([lire dans le PDF du livre, p. 144](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=144)).
