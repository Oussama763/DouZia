title: Descente de gradient et SGD
description: Gradient, choix du pas, convergence pour les fonctions convexes, gradient stochastique, momentum.
---
La descente de gradient minimise une perte différentiable en faisant de petits pas dans la direction de plus forte pente descendante. Sa version stochastique (SGD), qui n'utilise qu'un exemple ou un mini-lot par pas, est l'algorithme d'entraînement de presque tous les modèles modernes.

### Descente de gradient

$$w^{(t+1)} = w^{(t)} - \eta\, \nabla L_S\big(w^{(t)}\big)$$

Le pas $\eta$ (learning rate) est l'hyperparamètre clé :

| Pas η | Comportement |
| --- | --- |
| Trop petit | Convergence très lente |
| Adapté | Convergence régulière vers le minimum |
| Trop grand | Oscillations, puis divergence |

Pour une quadratique $f(w) = \tfrac12 w^\top A w$, la descente converge si et seulement si $\eta < 2/\lambda_{\max}(A)$. Si le rapport $\lambda_{\max}/\lambda_{\min}$ (conditionnement) est grand, la descente zigzague : c'est pourquoi on **normalise les features** avant l'entraînement.

<div class="box thm" markdown="1">

**Théorème (cas convexe, livre ch. 14).** Si $f$ est convexe et $\rho$-lipschitzienne, et $\|w^*\| \le B$, alors $T$ pas de gradient avec $\eta = B/(\rho\sqrt{T})$ donnent un point moyen $\bar w$ tel que $f(\bar w) - f(w^*) \le B\rho/\sqrt{T}$. Pour une précision $\varepsilon$, il faut $T \ge B^2\rho^2/\varepsilon^2$ itérations.

</div>

### Descente de gradient stochastique (SGD)

Calculer $\nabla L_S$ coûte $O(m)$ par pas. SGD tire un exemple $i$ au hasard et utilise $\nabla \ell(w, z_i)$, dont l'espérance est le vrai gradient :

$$w^{(t+1)} = w^{(t)} - \eta_t\, \nabla \ell\big(w^{(t)}, z_{i_t}\big) \qquad \mathbb{E}_{i}\big[\nabla \ell(w, z_i)\big] = \nabla L_S(w)$$

- **Mini-lots.** On moyenne le gradient sur $b$ exemples (typiquement 32 à 256) : moins de bruit, calcul vectorisé.
- **Pas décroissant.** Le bruit empêche la convergence exacte avec un pas fixe ; on fait décroître $\eta_t$ (par exemple $\eta_t \propto 1/\sqrt{t}$).
- **SGD minimise directement le risque réel.** Si chaque exemple n'est vu qu'une fois, SGD fait une descente sur $L_D$ et non sur $L_S$ : le livre en tire une garantie de généralisation sans passer par la convergence uniforme.

### Variantes

- **Momentum** : $v \leftarrow \beta v - \eta \nabla f(w)$, $w \leftarrow w + v$ ; amortit les zigzags.
- **Adam, RMSProp** : un pas adapté à chaque coordonnée, à partir des moyennes des gradients passés.

### En pratique

```python
import numpy as np
def sgd(X, y, eta=0.01, epochs=20, batch=32, seed=0):
    rng = np.random.default_rng(seed); w = np.zeros(X.shape[1])
    for _ in range(epochs):
        for idx in np.array_split(rng.permutation(len(y)), max(1, len(y) // batch)):
            grad = 2 * X[idx].T @ (X[idx] @ w - y[idx]) / len(idx)   # perte quadratique
            w -= eta * grad
    return w
```

Simulation : [descente de gradient](../simulations/descente-gradient.html). Livre : chapitre 14 ([p. 184](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=184)).
