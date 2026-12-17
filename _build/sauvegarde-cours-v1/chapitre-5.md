title: Chapitre 5 — Compromis biais / variance
description: Décomposition biais² + variance + bruit, courbes d'apprentissage, bootstrap.
---
L’erreur de généralisation moyenne se décompose en trois termes : biais² + variance + bruit. Un modèle trop simple a un fort biais (sous-apprentissage), un modèle trop complexe une forte variance (surapprentissage) ; le bon modèle équilibre les deux, et le bruit reste irréductible.

### 5.1 Motivation

Prenons deux échantillons S1 et S2 tirés des mêmes données, avec la même classe H. Sur S1, L\_D(h\_S1) ≈ L\_S1(h\_S1) : pas de surapprentissage. Sur S2, L\_D(h\_S2) ≫ L\_S2(h\_S2) : surapprentissage. L’erreur dépend donc de l’échantillon tiré. La question devient : comment estimer l’erreur de généralisation *en moyenne sur les échantillons* ? L’outil est la décomposition biais / variance.

**Modèle des données.** On suppose y = f(x) + ε, où ε est un **bruit blanc centré** :

- E\[ε\] = 0 ;
- Var(ε) = σ² constante ;
- les bruits de deux points différents sont indépendants.

### 5.2 Décomposition de l’erreur : cas de la régression

Soit h\_S l’hypothèse choisie par ERM\_H. En régression, on mesure l’écart entre h\_S et y par l’erreur quadratique :

```latex
L_S(h_S) = \frac{1}{m}\sum_{i=1}^{m}\big(h_S(x_i) - y_i\big)^2 \qquad L_D(h_S) = \mathbb{E}_{(x,y) \sim D}\big[(h_S(x) - y)^2\big]
```

**Hypothèse moyenne.** Si l’on entraîne le même modèle α sur k échantillons équiprobables S1, …, Sk, on obtient h\_S1, …, h\_Sk. L’hypothèse que l’on s’attend à apprendre est leur moyenne :

```latex
\bar{h}(x) = \mathbb{E}_S\big[h_S(x)\big] = \frac{1}{k}\sum_{j=1}^{k} h_{S_j}(x)
```

**Calcul.** On développe (h\_S(x) − y)² = (h\_S(x) − f(x) − ε)². Comme ε est centré et indépendant de h\_S, le double produit s’annule :

```latex
\mathbb{E}\big[(h_S(x) - y)^2\big] = \mathbb{E}\big[(h_S(x) - f(x))^2\big] + \sigma^2
```

On insère ensuite h̄ : h\_S − f = (h\_S − h̄) + (h̄ − f). Le double produit s’annule encore, car E\_S\[h\_S(x) − h̄(x)\] = 0. On obtient :

```latex
\mathbb{E}_S\big[L_D(h_S)\big] = \underbrace{\mathbb{E}_x\big[(\bar{h}(x) - f(x))^2\big]}_{\text{biais}^2} + \underbrace{\mathbb{E}_x\Big[\mathbb{E}_S\big[(h_S(x) - \bar{h}(x))^2\big]\Big]}_{\text{variance}} + \underbrace{\sigma^2}_{\text{bruit}}
```

| Terme | Définition | Ce qu’il mesure | Autre nom | Estimation empirique |
| --- | --- | --- | --- | --- |
| Biais² | E\_x\[(h̄(x) − f(x))²\] | Écart entre l’hypothèse moyenne et la cible : l’erreur du meilleur modèle de H | Bruit (erreur) déterministe | (1/m)·Σ (h̄(xi) − f(xi))² |
| Variance | E\_x\[E\_S\[(h\_S(x) − h̄(x))²\]\] | Variation de h\_S d’un échantillon à l’autre : l’instabilité du modèle | — | (1/m)·Σ\_i (1/k)·Σ\_j (h\_Sj(xi) − h̄(xi))² |
| Bruit | E\[(y − f(x))²\] = σ² | Écart entre la cible et la valeur mesurée | Bruit (erreur) stochastique | — |

**Bruit déterministe contre bruit stochastique.**

|  | Erreur déterministe (biais) | Erreur stochastique (bruit) |
| --- | --- | --- |
| Source | H ne peut pas représenter f : c’est un choix de modèle | Mesures aléatoires : la part de y qu’on ne peut pas modéliser |
| Si l’on refait la mesure | Reste la même | Change |
| Si l’on change H | Change | Reste la même |

Le bruit ne peut pas être éliminé, même avec une infinité de données ou un modèle parfait.

### 5.3 Décomposition de l’erreur : cas général

**Hypothèse bayésienne.** h\* est l’hypothèse bayésienne si h\*(x) = f(x). En général, son erreur n’est pas nulle (à cause du bruit).

**Hypothèse principale.** Pour une fonction de coût ℓ, l’hypothèse principale est celle qui est, en moyenne, la plus proche des h\_S :

```latex
\bar{h} = \arg\min_{h \in H} \mathbb{E}_S\big[\ell(h_S, h)\big]
```

- avec l’erreur quadratique, h̄ est la **moyenne** des h\_Sj ;
- avec la perte 0-1, h̄ est le **mode** : la prédiction la plus fréquente parmi les h\_Sj.

**Définitions pour un point x**, généralisées à tous les points en prenant l’espérance sur (x, y) ~ D :

- biais : B(x) = ℓ(h\*(x), h̄(x)) = ℓ(f(x), h̄(x)) ;
- variance : V(x) = E\_S\[ℓ(h̄(x), h\_S(x))\] ;
- bruit : N(x) = E\_y\[ℓ(y, h\*(x))\].

**Décomposition générale (Eq. 1).** Pour toute fonction de coût, l’erreur moyenne en un point s’écrit :

```latex
\mathbb{E}_{S,y}\big[\ell(y, h_S(x))\big] = c_1\,N(x) + B(x) + c_2\,V(x)
```

c1 et c2 sont des facteurs multiplicatifs qui dépendent de la fonction de coût :

| Tâche | c1 | c2 |
| --- | --- | --- |
| Régression (erreur quadratique) | 1 | 1 |
| Classification binaire (perte 0-1) | 2·P\_S(h\_S(x) = h\*(x)) − 1 | +1 si h̄(x) = h\*(x), −1 sinon |
| Classification multi-classe (perte 0-1) | P\_S(h\_S = h\*) − P\_S(h\_S ≠ h\*)·P(h\_S = y ∣ h\* ≠ y) | +1 si h̄ = h\*, sinon −P\_S(h\_S = h\* ∣ h\_S ≠ h̄) |

En classification binaire, c2 = −1 quand h̄ se trompe : la variance *réduit* alors l’erreur, car elle fait parfois tomber h\_S sur la bonne réponse.

### 5.4 Le compromis biais / variance

L’objectif est une forte capacité de généralisation : L\_D(h\_S) petit. Deux facteurs la déterminent :

- **la complexité de H** : le nombre minimal de paramètres nécessaires pour atteindre une performance de généralisation donnée ;
- **la complexité de S** : le nombre minimal d’exemples d’apprentissage nécessaires pour atteindre cette performance.

**Effet de la complexité de H (taille de S fixée).** Quand le nombre de paramètres augmente, L\_S diminue toujours. L\_D diminue d’abord (le biais baisse), passe par un **optimum**, puis remonte (la variance explose). À gauche de l’optimum on sous-apprend, à droite on surapprend.

|  | Hypothèse simple (petit degré de polynôme) | Hypothèse complexe (grand degré de polynôme) |
| --- | --- | --- |
| Biais | Élevé | Faible |
| Variance | Faible : modèle stable | Élevée : modèle instable |
| Risque | Sous-apprentissage | Surapprentissage |

Le biais disparaît quand on choisit le modèle parfait (f ∈ H). La variance ne dépend pas directement du vrai modèle ; elle disparaît quand m → ∞.

**Deux façons de caractériser H :**

- H **flexible** : biais faible, variance forte ; H **rigide** : biais fort, variance faible ; H **optimale** : équilibre entre les deux.
- H **simple** : peu de paramètres ; H **complexe** : beaucoup de paramètres.

**Effet de la complexité de S (complexité de H fixée).** Quand m augmente, L\_S augmente (il devient plus difficile de coller à tous les points) et L\_D diminue ; les deux courbes convergent vers une même valeur. Pour un modèle simple, les courbes convergent plus vite, mais vers une erreur plus élevée que pour un modèle complexe.

Simulation : [biais, variance et bruit](../simulations/biais-variance.html).

### 5.5 Estimation du biais et de la variance : Bootstrap Replicate

Le Bootstrap Replicate estime le biais et la variance d’un algorithme quand on ne dispose que d’un seul échantillon S. On suppose le bruit nul (y = f(x)).

1. Tirer k échantillons bootstrap S1, …, Sk de taille m, **avec remise**, dans S.
2. Entraîner le modèle sur chaque Sj pour obtenir h\_Sj.
3. Calculer l’hypothèse principale h̄ (moyenne en régression, mode en classification).
4. Estimer le biais et la variance sur les points de S :

```latex
\widehat{\text{biais}}^2 = \frac{1}{m}\sum_{i=1}^{m}\big(\bar{h}(x_i) - y_i\big)^2 \qquad \widehat{\text{variance}} = \frac{1}{m}\sum_{i=1}^{m}\frac{1}{k}\sum_{j=1}^{k}\big(h_{S_j}(x_i) - \bar{h}(x_i)\big)^2
```


---

**Pour approfondir :** *Understanding Machine Learning*, section 5.2 ([lire dans le PDF du livre, p. 64](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=64)).
