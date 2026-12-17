title: Chapitre 3 — Convergence uniforme
description: Échantillon ε-représentatif, inégalité de Hoeffding, apprenabilité des classes finies.
---
Toute classe finie H est agnostiquement PAC-apprenable par ERM, même sans hypothèse de réalisabilité, avec m ≥ 2·ln(2|H|/δ)/ε² exemples. L’outil de la preuve est la convergence uniforme : avec assez de données, l’erreur empirique est proche de l’erreur réelle pour toutes les hypothèses à la fois.

La chaîne logique du chapitre est la suivante :

```latex
S \text{ est } \varepsilon\text{-représentatif} \;\Rightarrow\; H \text{ a la convergence uniforme} \;\Rightarrow\; H \text{ est APAC-apprenable par } ERM_H
```

### 3.1 Échantillon ε-représentatif

**Définition.** Un échantillon S est ε-représentatif (par rapport à H, Z, ℓ et D) si :

```latex
\forall h \in H, \quad |L_S(h) - L_D(h)| \le \varepsilon
```

Si S est ε-représentatif, alors ERM\_H est une bonne stratégie : minimiser L\_S revient presque à minimiser L\_D.

**Lemme.** Si S est (ε/2)-représentatif, alors toute sortie h\_S de ERM\_H vérifie :

```latex
L_D(h_S) \le \min_{h \in H} L_D(h) + \varepsilon
```

**Démonstration.** Pour tout h ∈ H, on enchaîne trois inégalités :

```latex
L_D(h_S) \le L_S(h_S) + \tfrac{\varepsilon}{2} \le L_S(h) + \tfrac{\varepsilon}{2} \le L_D(h) + \tfrac{\varepsilon}{2} + \tfrac{\varepsilon}{2} = L_D(h) + \varepsilon
```

La première et la troisième viennent de la représentativité de S ; la deuxième vient du fait que h\_S minimise L\_S. Comme c’est vrai pour tout h, on passe au minimum. ∎

### 3.2 Propriété de convergence uniforme

**Définition.** H a la propriété de convergence uniforme (CU) par rapport à (Z, ℓ) s’il existe une fonction m\_H^CU : (0, 1)² → ℕ telle que, pour tous ε, δ ∈ (0, 1) et toute distribution D sur Z, un échantillon i.i.d. de taille m ≥ m\_H^CU(ε, δ) est ε-représentatif avec probabilité au moins 1 − δ :

```latex
\mathbb{P}_{S \sim D^m}\big[\forall h \in H,\; |L_S(h) - L_D(h)| \le \varepsilon\big] \ge 1 - \delta
```

Le mot « uniforme » signifie que la taille m\_H^CU ne dépend ni de h ni de D. Une classe qui possède cette propriété est appelée **classe de Glivenko-Cantelli**.

**Théorème 1.** Si H a la convergence uniforme avec complexité m\_H^CU, alors H est APAC-apprenable par ERM\_H, avec :

```latex
m_H^{APAC}(\varepsilon, \delta) \le m_H^{CU}(\varepsilon/2, \delta)
```

C’est une conséquence directe du lemme précédent.

### 3.3 Outils probabilistes

**Loi des grands nombres.** Soient θ1, …, θm des variables i.i.d. de moyenne μ. La moyenne empirique (1/m)·Σ θi converge vers μ avec probabilité 1 quand m → ∞. Elle ne dit rien pour m fini.

Les **inégalités de concentration** quantifient l’écart entre moyenne empirique et moyenne réelle pour m fini. La plus utilisée est celle de Hoeffding.

**Inégalité de Hoeffding.** Soient θ1, …, θm des variables i.i.d. de moyenne μ, à valeurs dans \[a, b\]. Pour tout ε > 0 :

```latex
\mathbb{P}\left[\left|\frac{1}{m}\sum_{i=1}^{m} \theta_i - \mu\right| > \varepsilon\right] \le 2\exp\left(\frac{-2m\varepsilon^2}{(b-a)^2}\right)
```

Cette probabilité décroît exponentiellement avec la taille de l’échantillon. Ici, la moyenne empirique joue le rôle de L\_S(h) et la moyenne réelle celui de L\_D(h).

Simulation : [vérifiez Hoeffding par l’expérience](../simulations/complexite-echantillon.html#hoeffding).

### 3.4 Démonstration : les classes finies ont la convergence uniforme

Objectif : montrer que si H est finie et m assez grand, S est ε-représentatif avec probabilité au moins 1 − δ. La preuve se fait en trois étapes.

**Étape 1 — une seule hypothèse.** Fixons h et posons θi = ℓ(h, zi), à valeurs dans \[0, 1\]. Alors L\_S(h) = (1/m)·Σ θi et L\_D(h) = E\[θi\] = μ. Hoeffding donne :

```latex
\mathbb{P}_{S \sim D^m}\big[|L_S(h) - L_D(h)| > \varepsilon\big] \le 2e^{-2m\varepsilon^2} \quad (\text{Eq. 1})
```

**Étape 2 — toutes les hypothèses.** S n’est pas ε-représentatif dès qu’une hypothèse au moins s’écarte de plus de ε :

```latex
\{S : \exists h \in H,\; |L_S(h) - L_D(h)| > \varepsilon\} = \bigcup_{h \in H} \{S : |L_S(h) - L_D(h)| > \varepsilon\}
```

L’inégalité de Boole puis l’Eq. 1 donnent :

```latex
\mathbb{P}[S \text{ non } \varepsilon\text{-représentatif}] \le \sum_{h \in H} 2e^{-2m\varepsilon^2} = 2|H|\,e^{-2m\varepsilon^2} \quad (\text{Eq. 2})
```

**Étape 3 — taille d’échantillon nécessaire.** On impose 2|H|·e^{−2mε²} ≤ δ, ce qui donne :

```latex
m \ge \frac{\ln(2|H|/\delta)}{2\varepsilon^2}
```

### 3.5 Théorème final et récapitulatif

**Théorème 2.** Soit H une classe finie, Z un domaine et ℓ : H × Z → \[0, 1\]. Alors H a la convergence uniforme avec :

```latex
m_H^{CU}(\varepsilon, \delta) \le \left\lceil \frac{\ln(2|H|/\delta)}{2\varepsilon^2} \right\rceil
```

Et H est APAC-apprenable par ERM\_H avec :

```latex
m_H^{APAC}(\varepsilon, \delta) \le m_H^{CU}(\varepsilon/2, \delta) \le \left\lceil \frac{2\ln(2|H|/\delta)}{\varepsilon^2} \right\rceil
```

| Notion | Garantie avec probabilité ≥ 1 − δ | Complexité d’échantillon (H finie) |
| --- | --- | --- |
| PAC (réalisable) | L\_{D,f}(h\_S) ≤ ε | ln(\|H\|/δ) / ε |
| Convergence uniforme | \|L\_S(h) − L\_D(h)\| ≤ ε pour tout h ∈ H | ln(2\|H\|/δ) / (2ε²) |
| APAC (agnostique) | L\_D(h\_S) ≤ min\_{h∈H} L\_D(h) + ε | 2·ln(2\|H\|/δ) / ε² |

Le passage du cadre réalisable au cadre agnostique coûte cher : la dépendance en 1/ε devient 1/ε².


---

**Pour approfondir :** *Understanding Machine Learning*, chapitre 4 ([lire dans le PDF du livre, p. 54](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=54)).
