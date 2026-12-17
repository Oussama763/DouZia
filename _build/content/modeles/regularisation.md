title: Régularisation
description: Ridge (L2), Lasso (L1), lien avec SRM, stabilité et compromis ajustement / stabilité.
---
La régularisation combat le surapprentissage en ajoutant à l'erreur empirique une pénalité sur la complexité du modèle. C'est la version pratique de SRM (chapitre 6) : on minimise « erreur + prix de la complexité ».

### Minimisation régularisée (RLM)

$$h_S = \arg\min_{w} \Big( L_S(w) + R(w) \Big)$$

| Régularisation | Pénalité R(w) | Effet |
| --- | --- | --- |
| Ridge / Tikhonov (L2) | $\lambda \|w\|_2^2$ | Réduit tous les poids, solution unique et stable |
| Lasso (L1) | $\lambda \|w\|_1$ | Met beaucoup de poids exactement à zéro : sélection de features |
| Elastic net | $\lambda_1 \|w\|_1 + \lambda_2 \|w\|_2^2$ | Compromis entre les deux |
| Weight decay (réseaux) | $\lambda \|w\|_2^2$ | Ridge appliqué à la SGD : $w \leftarrow (1 - 2\eta\lambda) w - \eta \nabla L_S$ |

### Ridge : solution explicite

Pour la perte quadratique, le minimum de $\frac1m\|Xw - y\|^2 + \lambda\|w\|^2$ vérifie

$$w^* = \big(X^\top X + \lambda m\, I\big)^{-1} X^\top y$$

La matrice $X^\top X + \lambda m I$ est toujours inversible pour $\lambda > 0$ : la régularisation corrige aussi le mauvais conditionnement.

### Pourquoi ça marche : la stabilité

<div class="box thm" markdown="1">

**Idée (livre, ch. 13).** Une règle est *stable* si remplacer un seul exemple de S change peu sa sortie. Une règle stable ne surapprend pas : $\mathbb{E}[L_D(h_S) - L_S(h_S)]$ est petit. La pénalité $\lambda\|w\|^2$ rend la perte fortement convexe, donc la règle stable, avec un écart de généralisation en $O\big(\rho^2/(\lambda m)\big)$ pour une perte $\rho$-lipschitzienne.

</div>

λ règle le **compromis ajustement / stabilité**, qui est le compromis biais / variance du chapitre 5 :

- λ petit : bon ajustement à S (biais faible), faible stabilité (variance forte) ;
- λ grand : modèle stable (variance faible) mais qui ajuste mal (biais fort).

On choisit λ par [validation croisée](../simulations/validation-croisee.html).

### Lien avec les chapitres 6 et 7

- **SRM** : $H_n = \{w : \|w\| \le n\}$ forme une suite emboîtée de classes ; pénaliser $\|w\|$ revient à préférer les petites classes.
- **MDL / Occam** : un modèle aux poids petits ou nuls est « plus court à décrire ».

### En pratique

```python
from sklearn.linear_model import RidgeCV, LassoCV
ridge = RidgeCV(alphas=[1e-3, 1e-2, 1e-1, 1, 10]).fit(X_train, y_train)   # λ par validation croisée
lasso = LassoCV(cv=5).fit(X_train, y_train)
print("features gardées :", (lasso.coef_ != 0).sum())
```

Simulation : [régression polynomiale, curseur λ](../simulations/regression-polynomiale.html). Livre : chapitre 13 ([p. 171](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=171)).
