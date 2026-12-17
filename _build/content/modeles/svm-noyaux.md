title: SVM et méthodes à noyaux
description: Marge, Hard-SVM, Soft-SVM et perte hinge, astuce du noyau, SVR.
---
Parmi tous les hyperplans qui séparent les données, le SVM choisit celui de plus grande **marge**. Une grande marge donne une borne de généralisation qui ne dépend pas de la dimension, et l'astuce du noyau rend le modèle non linéaire sans calculer explicitement les features.

### Hard-SVM (données séparables)

La marge d'un hyperplan $(w, b)$ est la distance du point le plus proche : $\min_i |\langle w, x_i\rangle + b| / \|w\|$. Maximiser la marge revient à résoudre :

$$\min_{w, b}\ \|w\|^2 \quad \text{sous} \quad y_i\big(\langle w, x_i \rangle + b\big) \ge 1 \quad \forall i$$

### Soft-SVM (données bruitées)

On autorise des violations $\xi_i \ge 0$, payées dans l'objectif. C'est équivalent à une régularisation L2 de la **perte hinge** :

$$\min_{w}\ \lambda \|w\|^2 + \frac{1}{m}\sum_{i=1}^{m} \max\big(0,\ 1 - y_i \langle w, x_i \rangle\big)$$

La perte hinge majore la perte 0-1 et elle est convexe : c'est une **perte de substitution** (surrogate). Le problème se résout par SGD (algorithme Pegasos) ou par l'optimisation du problème dual.

<div class="box thm" markdown="1">

**Généralisation par la marge (livre, ch. 15).** Si $\|x\| \le \rho$ et que les données sont séparables avec $\|w^*\| \le B$ pour une marge 1, l'erreur de Hard-SVM est en $O\big(\sqrt{\rho^2 B^2 / m}\big)$, **indépendamment de la dimension** $d$. On peut donc apprendre dans des espaces de très grande dimension.

</div>

**Vecteurs de support.** La solution s'écrit $w = \sum_i \alpha_i y_i x_i$, avec $\alpha_i \ne 0$ seulement pour les points sur la marge ou du mauvais côté : les vecteurs de support.

### L'astuce du noyau

Pour un plongement non linéaire $\phi$, l'algorithme n'utilise que des produits scalaires $\langle \phi(x), \phi(x') \rangle$. On les remplace par un **noyau** $K(x, x')$ calculé directement :

| Noyau | K(x, x′) | Espace implicite |
| --- | --- | --- |
| Linéaire | $\langle x, x' \rangle$ | $\mathbb{R}^d$ |
| Polynomial | $(1 + \langle x, x' \rangle)^k$ | Tous les monômes de degré ≤ k |
| Gaussien (RBF) | $\exp\big(-\|x - x'\|^2 / (2\sigma^2)\big)$ | Dimension infinie |

Le prédicteur devient $h(x) = \operatorname{sign}\big(\sum_i \alpha_i y_i K(x_i, x) + b\big)$. Une fonction $K$ est un noyau valide si et seulement si toutes ses matrices de Gram sont symétriques semi-définies positives (théorème de Mercer).

### SVR (régression)

La SVR applique la même idée en régression avec la perte ε-insensible $\max(0, |h(x) - y| - \varepsilon)$ : les erreurs inférieures à ε ne coûtent rien.

### En pratique

```python
from sklearn.svm import SVC
from sklearn.model_selection import GridSearchCV
grid = GridSearchCV(SVC(kernel="rbf"), {"C": [0.1, 1, 10], "gamma": [0.01, 0.1, 1]}, cv=5)
grid.fit(X_train, y_train)          # C ≈ 1/λ : grand C = peu de régularisation
print(grid.best_params_, grid.score(X_test, y_test))
```

Livre : chapitres 15 et 16 ([p. 202](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=202)).
