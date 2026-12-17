title: Perceptron et séparateurs linéaires
description: Demi-espaces, algorithme PLA, théorème de Novikoff, Pocket et Adaline.
---
Un séparateur linéaire (demi-espace) classe un point selon le côté d'un hyperplan où il tombe. C'est le modèle de base de la classification binaire : simple, rapide, et de dimension VC égale au nombre de paramètres.

### Classe d'hypothèses

On ajoute une coordonnée constante $x_0 = 1$ pour absorber le biais : $x = (1, x_1, \dots, x_d) \in \mathbb{R}^{d+1}$.

$$H_{\text{lin}} = \{\, x \mapsto \operatorname{sign}(\langle w, x \rangle) \;:\; w \in \mathbb{R}^{d+1} \,\}$$

<div class="box thm" markdown="1">

**Dimension VC.** Les demi-espaces de $\mathbb{R}^d$ avec biais ont $d_{VC} = d + 1$. Le nombre de paramètres est donc ici exactement la « complexité » au sens VC.

</div>

### Algorithme du perceptron (PLA)

On cherche $w$ tel que $y_i \langle w, x_i \rangle > 0$ pour tout $i$ (cas réalisable).

1. Initialiser $w^{(0)} = 0$.
2. Tant qu'il existe $i$ avec $y_i \langle w^{(t)}, x_i \rangle \le 0$ : $\; w^{(t+1)} = w^{(t)} + y_i\, x_i$.
3. Renvoyer $w^{(t)}$.

**Pourquoi la correction marche.** Après la mise à jour, $y_i \langle w^{(t+1)}, x_i \rangle = y_i \langle w^{(t)}, x_i \rangle + \|x_i\|^2$ : le score du point corrigé augmente.

<div class="box thm" markdown="1">

**Théorème (Novikoff).** Si les données sont séparables avec une marge $\gamma$ (il existe $w^*$, $\|w^*\| = 1$, avec $y_i \langle w^*, x_i \rangle \ge \gamma$) et $\|x_i\| \le R$, le PLA s'arrête après au plus $(R/\gamma)^2$ corrections.

</div>

**Idée de preuve.** À chaque correction, $\langle w^*, w \rangle$ augmente d'au moins $\gamma$, alors que $\|w\|^2$ augmente d'au plus $R^2$. Après $T$ corrections : $T\gamma \le \langle w^*, w \rangle \le \|w\| \le \sqrt{T}\,R$, d'où $T \le (R/\gamma)^2$.

### Données bruitées : Pocket et Adaline

- **Pocket.** Le PLA ne converge pas si les données ne sont pas séparables. Pocket exécute le PLA et garde « en poche » le $w$ de plus petite erreur empirique rencontré. Trouver l'ERM exact pour les demi-espaces dans le cas non séparable est NP-difficile : Pocket est une heuristique.
- **Adaline (Widrow-Hoff).** On remplace la perte 0-1 par la perte quadratique $(\langle w, x_i \rangle - y_i)^2$, différentiable, et on la minimise par descente de gradient : $w \leftarrow w - \eta\,(\langle w, x_i \rangle - y_i)\,x_i$.

### En pratique

```python
from sklearn.linear_model import Perceptron
clf = Perceptron(max_iter=1000, tol=None).fit(X_train, y_train)
print("erreur test :", 1 - clf.score(X_test, y_test))
```

Simulation : [perceptron et Pocket](../simulations/perceptron.html) · [dimension VC des demi-plans](../simulations/dimension-vc.html). Livre : chapitre 9.1 ([p. 118](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=118)).
