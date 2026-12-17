title: Régression linéaire, polynomiale et logistique
description: Moindres carrés, équations normales, transformation non linéaire, régression logistique et entropie croisée.
---
La régression linéaire prédit une valeur réelle par une combinaison linéaire des features ; la régression logistique prédit une probabilité. Les deux minimisent une perte convexe, ce qui garantit un minimum global.

### Régression linéaire (moindres carrés)

$$H = \{\, x \mapsto \langle w, x \rangle : w \in \mathbb{R}^{d+1} \,\} \qquad L_S(w) = \frac{1}{m}\sum_{i=1}^{m}\big(\langle w, x_i \rangle - y_i\big)^2$$

En notant $X \in \mathbb{R}^{m \times (d+1)}$ la matrice des exemples (une ligne par $x_i$) et $y \in \mathbb{R}^m$ le vecteur des cibles, le gradient s'annule pour les **équations normales** :

$$\nabla L_S(w) = \frac{2}{m} X^\top (Xw - y) = 0 \quad\Longleftrightarrow\quad X^\top X\, w = X^\top y$$

Si $X^\top X$ est inversible, $w^* = (X^\top X)^{-1} X^\top y$. Sinon, on prend la pseudo-inverse $w^* = X^{+} y$, ou on régularise (ridge, voir la [fiche Régularisation](regularisation.html)).

**Coût.** Résoudre les équations normales coûte $O(m d^2 + d^3)$. Pour de très grands $d$ ou $m$, on préfère la [descente de gradient](descente-gradient.html).

### Transformation non linéaire : régression polynomiale

Un modèle linéaire en $w$ peut être non linéaire en $x$. Avec $\phi(x) = (1, x, x^2, \dots, x^k)$, on apprend $h(x) = \sum_{j=0}^{k} w_j x^j$ par les mêmes moindres carrés appliqués à $\phi(x_i)$. Le degré $k$ contrôle la complexité : $k$ trop petit → biais, $k$ trop grand → variance.

### Régression logistique

Pour estimer $P(y = 1 \mid x)$ avec $y \in \{-1, +1\}$, on passe le score linéaire dans la sigmoïde $\sigma(z) = 1/(1 + e^{-z})$ :

$$h_w(x) = \sigma(\langle w, x \rangle) \qquad \ell(w, (x, y)) = \ln\big(1 + e^{-y \langle w, x \rangle}\big)$$

Minimiser cette perte logistique équivaut à maximiser la vraisemblance des données (entropie croisée). Elle est convexe mais sans solution fermée : on utilise la descente de gradient, avec

$$\nabla \ell(w, (x, y)) = -\,\frac{y\,x}{1 + e^{\,y \langle w, x \rangle}}$$

C'est la tâche « probabilité d'accord de crédit » du chapitre 1 : deux clients identiques peuvent recevoir des décisions différentes, on prédit donc une probabilité.

### En pratique

```python
import numpy as np
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.preprocessing import PolynomialFeatures
from sklearn.pipeline import make_pipeline

w = np.linalg.lstsq(X, y, rcond=None)[0]            # moindres carrés « à la main »
poly = make_pipeline(PolynomialFeatures(5), LinearRegression()).fit(x[:, None], y)
logit = LogisticRegression().fit(X_train, y_train)
proba = logit.predict_proba(X_test)[:, 1]           # P(y = 1 | x)
```

Simulation : [régression polynomiale](../simulations/regression-polynomiale.html). Livre : chapitres 9.2 et 9.3 ([p. 123](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=123)).
